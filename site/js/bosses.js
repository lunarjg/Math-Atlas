// Encounter scope follows the map's primary placements. Books with no chapters cannot be
// played, so they are left out of boss scopes and do not hold back the final boss.
'use strict';
MA.bosses = (() => {
  const fieldId = key => 'field.' + key;
  const names = cat => new Map([
    ...cat.categories.map(f => [fieldId(f.key), 'field']),
    ...MA.world.areasFor(cat).map(a => ['continent.' + a.key, 'continent']),
    ['final', 'final']
  ]);
  // Derive gold from the unique book/chapter ledger, including existing clears. Replays and save
  // reloads cannot mint gold. An account's first valid clear (a chapter with questions) earns
  // a one-time bonus on top, so the first victory pays 100 gold; it counts once in the ledger.
  const chapterGold=50, firstClearGold=50;
  function validClears(cat, progress) {
    let n = 0;
    for (const [id,clears] of Object.entries(progress.cleared || {})) {
      const book=cat.byId.get(id);
      if (!book) continue;
      for (const stage of book.stages) if (Object.hasOwn(clears,stage.n) && MA.challenge.ready(id,stage.n)) n++;
    }
    return n;
  }
  // Gold a first clear of this chapter would pay now, before it is recorded.
  const chapterGoldFor = (cat,p,book,n) => MA.challenge.ready(book.id,n) ? chapterGold + (validClears(cat,p) ? 0 : firstClearGold) : 0;
  function chapterPrize(xp,first=true,gold=first?chapterGold:0) {
    const sign=first?'+':'';
    return sign+xp+' XP · '+sign+(first?gold:0)+MA.lang.t(' 골드',' Gold');
  }
  function earnings(cat, progress) {
    const totals = {gold: 0, bonusXP: 0, diamonds: 0};
    const clears = validClears(cat, progress);
    if (clears) totals.gold += clears * chapterGold + firstClearGold;
    const kinds = names(cat);
    for (const id of new Set(progress.bossWins)) {
      if (!kinds.has(id)) continue;
      const amount = MA.combat.reward(kinds.get(id));
      for (const key of Object.keys(totals)) totals[key] += amount[key];
    }
    return totals;
  }
  // IDs encode the original price. A future price change needs a new offer ID.
  const offers = [
    {id:'induction', ko:'귀납의 조끼', en:'Induction vest', gold:300, diamonds:0, reduction:10, tint:'#71c4a1', shadow:'#256669'},
    {id:'vector', ko:'벡터 흉갑', en:'Vector cuirass', gold:900, diamonds:0, reduction:20, tint:'#6fcbfe', shadow:'#354981'},
    {id:'topology', ko:'위상의 갑주', en:'Topology mail', gold:1500, diamonds:3, reduction:30, tint:'#da95ff', shadow:'#723894'},
    {id:'infinity', ko:'무한의 갑주', en:'Infinity plate', gold:3000, diamonds:10, reduction:40, tint:'#ffd975', shadow:'#b85335'}
  ].map((item,rank)=>({...item,kind:'armor',rank,shape:['sprout','mech','phantom','royal'][rank],
    mid:item.tint,dark:item.shadow,light:'#fffce2',accent:'#fd9c37'}));
  const affordable = (funds, item) => funds.gold >= item.gold && funds.diamonds >= item.diamonds;
  // Replay distinct purchases against first victories. A forged balance or armor slot
  // never grants a free item. Skip unsupported or unfunded entries independently.
  function account(cat, p) {
    const unlocked=MA.relics.owned(cat,p,'armor');
    const wallet = earnings(cat,p), owned = [];
    for (const id of new Set(Array.isArray(p.purchases) ? p.purchases : [])) {
      const item = offers.find(o => o.id === id);
      if (!item || !affordable(wallet,item)) continue;
      owned.push(item);
      wallet.gold -= item.gold;
      wallet.diamonds -= item.diamonds;
    }
    owned.push(...unlocked);
    return {wallet,owned,armor:owned.find(o => o.id === p.armor)};
  }
  const wallet = (cat,p) => account(cat,p).wallet;
  // Discard invalid entries on import so they cannot consume later earnings.
  function restore(cat,p) {
    p=MA.relics.migrate(cat,p);
    if (!('purchases' in p || 'armor' in p)) return p;
    const {owned,armor} = account(cat,p);
    const clean = {...p,purchases:owned.filter(item=>offers.includes(item)).map(item=>item.id)};
    if (!armor && p.armor !== null) delete clean.armor;
    return clean;
  }
  function buy(cat,p,id) {
    const item = offers.find(o => o.id === id);
    const {wallet,owned} = account(cat,p);
    if (!item || owned.includes(item) || !affordable(wallet,item)) return p;
    return {...p,purchases:[...owned.filter(o=>offers.includes(o)).map(o => o.id),id]};
  }
  function equip(cat,p,id) {
    if (id !== null && !account(cat,p).owned.some(o => o.id === id)) return p;
    return {...p,armor:id};
  }
  function mastery(area,p) {
    const fields = area.fields.filter(key => p.bossWins?.includes(fieldId(key)));
    return MA.combat.weapon(area.key,fields);
  }
  function loadout(cat,p) {
    const {armor} = account(cat,p);
    const item = MA.loot.equipped(cat,p);
    const area = item?.region && MA.world.areasFor(cat).find(a => (item.kind==='weapon'||item.id.startsWith('continent.'))
      ? a.key === item.region.key : a.fields.includes(item.region.key));
    const base = area ? mastery(area,p) : {attack:20,critChance:0.05,critMultiplier:1.5,mastery:0};
    const reduction = (armor?.reduction || 0)/100;
    const penalty = 20;
    return {...base,area,attack:base.attack+(item?.attack || 0),armor:reduction,penalty,
      loss:MA.combat.damageTaken(penalty,reduction)};
  }

  // Boss attack measures understanding. Clearing chapters (monsters) in a field raises that
  // field's understanding; the overall level stands for general mathematical maturity; and the
  // understanding of a field's prerequisite fields (from the unlock rules) carries over at half
  // value. Weapons add their bonus on top. Continent and final bosses average their fields.
  // A field's understanding is full (+40) after 20 cleared chapters, or after every playable
  // chapter when the field has fewer, so small fields are not capped below large ones.
  // The growth bonus follows the earlier, slower level curve (MA.game.growthLevel), not the displayed
  // level: from 40 XP it is at least 2, and never more than 20.
  const UNDERSTANDING = Object.freeze({base:10, fieldCap:40, fullAt:20, levelCap:20, synergyCap:20, growthFloorXP:40, growthFloor:2});
  const playable = new WeakMap();
  function playableChapters(cat,key) {
    if (!playable.has(cat)) {
      const counts = new Map();
      for (const b of cat.books) if (b.primary) for (const s of b.stages)
        if (MA.challenge.ready(b.id,s.n)) counts.set(b.primary,(counts.get(b.primary) || 0) + 1);
      playable.set(cat,counts);
    }
    return playable.get(cat).get(key) || 0;
  }
  // Chapters to clear in a field for full understanding.
  const fullAt = (cat,key) => Math.min(UNDERSTANDING.fullAt, playableChapters(cat,key));
  function chapterCounts(cat,p) {
    const counts = new Map();
    for (const b of cat.books) {
      const got = p.cleared?.[b.id];
      if (!got || !b.primary) continue;
      const n = b.stages.filter(s => Object.hasOwn(got,s.n)).length;
      if (n) counts.set(b.primary,(counts.get(b.primary) || 0) + n);
    }
    return counts;
  }
  function prerequisites(cat,key) {
    const rule = (cat.raw?.unlocks || []).find(u => u.field === key);
    return [...new Set((rule?.requires || []).flat().map(a => a?.field).filter(f => f && f !== key))];
  }
  function understanding(cat,p,kind,key) {
    const U = UNDERSTANDING, counts = chapterCounts(cat,p);
    const bonus = k => { const goal = fullAt(cat,k); return goal ? Math.min(U.fieldCap, Math.round(U.fieldCap * (counts.get(k) || 0) / goal)) : 0 };
    // Fields without playable chapters cannot be studied yet, so they stay out of the average.
    const area = kind==='continent' ? MA.world.areasFor(cat).find(a => a.key === key).fields : cat.categories.map(c => c.key);
    const fields = kind==='field' ? [key] : area.filter(k => fullAt(cat,k));
    const field = fields.length ? Math.round(fields.reduce((n,k) => n + bonus(k), 0) / fields.length) : 0;
    const xp = cat.books.reduce((n,b) => { const got = p.cleared?.[b.id]; return got ? n + b.stages.reduce((a,s) => a + (Object.hasOwn(got,s.n) ? s.xp : 0), 0) : n }, 0);
    const total = xp + earnings(cat,p).bonusXP;
    const level = Math.min(U.levelCap, Math.max(MA.game.growthLevel(total), total >= U.growthFloorXP ? U.growthFloor : 0));
    const prereq = kind==='field' ? prerequisites(cat,key) : [];
    const synergy = Math.min(U.synergyCap, Math.floor(prereq.reduce((n,k) => n + bonus(k), 0) / 2));
    return {base:U.base, field, chapters:kind==='field' ? counts.get(key) || 0 : null, fullAt:kind==='field' ? fullAt(cat,key) : null, level, synergy, prerequisites:prereq,
      total:U.base + field + level + synergy};
  }
  function power(cat,p,kind,key) {
    const gear = loadout(cat,p), u = understanding(cat,p,kind,key);
    const weapon = gear.attack - 20;
    return {...gear, understanding:u, weapon, attack:Math.max(1,u.total + weapon)};
  }

  function claim(progress, state) {
    const wins = progress.bossWins || [];
    if (!MA.combat.victoryReward(state, wins)) return progress;
    return {...progress, bossWins: [...wins, state.bossId]};
  }

  function inspect(cat, progress, kind, key) {
    const area = MA.world.areasFor(cat).find(a => a.key === key);
    const scope = kind === 'field' ? [key] : kind === 'continent' ? area.fields : null;
    const books = cat.books.filter(b => b.scored && (!scope || scope.includes(b.primary)));
    const bossId = kind === 'final' ? kind : kind + '.' + key;
    const fields = [...new Set(books.map(b => b.primary))];
    const wins = progress.bossWins || [];
    const pendingFields = kind === 'continent' ? fields.filter(f => !wins.includes(fieldId(f))) : [];
    const incomplete = books.filter(b => b.stages.some(s => !(s.n in (progress.cleared[b.id] || {}))));
    // The final boss opens once every continent with books has fallen. Chapters still
    // waiting for questions do not block it.
    const continents = kind === 'final' ? MA.world.areasFor(cat).filter(a => books.some(b => a.fields.includes(b.primary))) : [];
    const pendingContinents = continents.filter(a => !wins.includes('continent.' + a.key));
    // From the bank manifest in the page, so the gate needs no question text.
    const {empty, count} = MA.bossQuestions.scope(books);
    const minimum = kind==='field' ? MA.combat.fieldMinimum : 5;
    const covered = books.length > 0 && count >= minimum;
    const ready = covered && (kind !== 'continent' || MA.combat.continentReady(fields.map(fieldId), wins))
      && (kind !== 'final' || (continents.length > 0 && !pendingContinents.length));
    return {kind, key, bossId, books, fields, pendingFields, pendingContinents, empty, count, minimum, incomplete, covered, ready,
      won: wins.includes(bossId)};
  }

  function encounter(cat, progress, kind, key, seconds, random = Math.random) {
    const info = inspect(cat, progress, kind, key);
    if (!info.ready) return null;
    const shuffle = list => MA.challenge.shuffled(list, random);
    // Least recently seen first; ties stay random. Field bosses then lead each book with its
    // hardest reviewed questions (sorting is stable, so recency still breaks ties).
    const seen = MA.challenge.recency?.() ?? (() => -1);
    const fresh = list => shuffle(list).sort((a, b) => seen(a) - seen(b));
    const rank = q => q.difficulty===3 ? 3 : MA.bossQuestions.eligibility(q.id).role==='synthesis' ? 2 : 1;
    const order = list => kind==='field' ? fresh(list).sort((a,b) => rank(b)-rank(a)) : fresh(list);
    const pools = shuffle(info.books.map(b => ({bookId:b.id, items:order(MA.bossQuestions.bookPool(b))})).filter(p => p.items.length));
    // A field boss opens with its hardest question: books led by a harder one deal first.
    if (kind==='field') pools.sort((a,b) => rank(b.items[0])-rank(a.items[0]));
    // Deal one question per book in turn so every book is represented early in the deck.
    const used = new Set(), deck = [], limit = kind==='field' ? 60 : 80;
    for (let round = 0; deck.length < limit && pools.some(p => p.items.length > round); round++) {
      for (const {bookId, items} of pools) {
        const q = items[round];
        if (!q || deck.length >= limit) continue;
        const canonical = MA.bossQuestions.eligibility(q.id).canonicalId;
        if (used.has(canonical)) continue;
        used.add(canonical);
        deck.push({...q, choices: shuffle(q.choices), bookId, seconds});
      }
    }
    if (!deck.length) return null;
    return {bossId: info.bossId, kind, requiredBooks: info.books.map(b => b.id), questions: deck,
      ...power(cat, progress, kind, key), bossHP: MA.combat.hpFor(info.bossId, kind)};
  }
  return {chapterGold, firstClearGold, validClears, chapterGoldFor, earnings, chapterPrize, inspect, encounter, wallet, claim, offers, account, restore, affordable, buy, equip, mastery, loadout, understanding, power, prerequisites, fullAt, UNDERSTANDING};
})();
