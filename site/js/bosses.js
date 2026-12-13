// Encounter scope follows the map's primary placements. Books with no chapters cannot be
// played, so they need no seal and do not hold back the final boss.
'use strict';
MA.bosses = (() => {
  const fieldId = key => 'field.' + key;
  const names = cat => new Map([
    ...cat.categories.map(f => [fieldId(f.key), 'field']),
    ...MA.world.areasFor(cat).map(a => ['continent.' + a.key, 'continent']),
    ['final', 'final']
  ]);
  // Five correct answers clear a dungeon. Derive gold from the unique book/chapter
  // ledger, including existing clears. Replays and save reloads cannot mint gold.
  const chapterGold=50;
  function chapterPrize(xp,first=true) {
    const sign=first?'+':'';
    return sign+xp+' XP · '+sign+(first?chapterGold:0)+MA.lang.t(' 골드',' Gold');
  }
  function earnings(cat, progress) {
    const totals = {gold: 0, bonusXP: 0, diamonds: 0};
    for (const [id,clears] of Object.entries(progress.cleared || {})) {
      const book=cat.byId.get(id);
      if (!book) continue;
      for (const stage of book.stages) {
        if (Object.hasOwn(clears,stage.n) && MA.challenge.ready(id,stage.n)) totals.gold+=chapterGold;
      }
    }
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
    const {missing, empty} = MA.bossQuestions.allocate(books);
    const count = new Set(books.flatMap(b => MA.bossQuestions.bookPool(b).map(q => MA.bossQuestions.eligibility(q.id).canonicalId))).size;
    const minimum = kind==='field' ? MA.combat.fieldMinimum : 5;
    const covered = books.length > 0 && !missing.length && count >= minimum;
    const ready = covered && (kind !== 'continent' || MA.combat.continentReady(fields.map(fieldId), wins))
      && (kind !== 'final' || !incomplete.length);
    return {kind, key, bossId, books, fields, pendingFields, missing, empty, count, minimum, incomplete, covered, ready,
      won: wins.includes(bossId)};
  }

  function encounter(cat, progress, kind, key, seconds, random = Math.random) {
    const info = inspect(cat, progress, kind, key);
    if (!info.ready) return null;
    const shuffle = list => MA.challenge.shuffled(list, random);
    // Least recently seen first; ties stay random. Sorting is stable, so the
    // difficulty ordering below keeps this order within each difficulty rank.
    const seen = MA.challenge.recency?.() ?? (() => -1);
    const fresh = list => shuffle(list).sort((a, b) => seen(a.q ?? a) - seen(b.q ?? b));
    // Rank inside each book before matching. A difficult item may never evict
    // another book's only possible seal or bypass the reviewed candidate list.
    const rank=q=>q.difficulty===3 ? 3 : MA.bossQuestions.eligibility(q.id).role==='synthesis' ? 2 : 1;
    const order=list=>kind==='field' ? fresh(list).sort((a,b)=>rank(b)-rank(a)) : fresh(list);
    const {allocated, missing} = MA.bossQuestions.allocate(info.books, order);
    if (missing.length) return null;
    const used = new Set(), deck = [], extras = [];
    function add({bookId, q}) {
      const canonical = MA.bossQuestions.eligibility(q.id).canonicalId;
      if (used.has(canonical)) return;
      used.add(canonical);
      deck.push({...q, choices: shuffle(q.choices), bookId, seconds});
    }
    // Reserve a full matching before drawing any spare questions from shared pools.
    for (const {bookId, questionId} of shuffle(allocated)) {
      const pool = MA.bossQuestions.bookPool(cat.byId.get(bookId));
      add({bookId, q: pool.find(q => q.id === questionId)});
      for (const q of pool) if (q.id !== questionId) extras.push({bookId, q});
    }
    const spare = fresh(extras);
    if (kind==='field') {
      // Interleave six advanced problems in the first fifteen where possible.
      // Sparse legacy pools use their strongest available synthesis items.
      spare.sort((a,b)=>rank(b.q)-rank(a.q));
      const target=Math.min(6,info.minimum);
      for (const item of spare) {
        const strength=rank(item.q);
        if (strength<2 || deck.filter(q=>rank(q)>=strength).length>=target) break;
        add(item);
      }
      const core=deck.filter(q=>rank(q)>=2).sort((a,b)=>rank(b)-rank(a)).slice(0,target);
      const others=deck.filter(q=>!core.includes(q));
      for (const [i,q] of core.entries()) others.splice(2*i,0,q);
      deck.splice(0,deck.length,...others);
    }
    const backed = new Set();
    for (const item of spare) {
      if (backed.has(item.bookId)) continue;
      const before = deck.length;
      add(item);
      if (deck.length > before) backed.add(item.bookId);
    }
    for (const item of spare) {
      if (deck.length >= (kind==='field' ? info.minimum+6 : 8)) break;
      add(item);
    }
    return {bossId: info.bossId, kind, requiredBooks: info.books.map(b => b.id), questions: deck, bossHP: kind==='field' ? 20*info.minimum : 100,
      ...loadout(cat,progress)};
  }
  return {chapterGold, chapterPrize, inspect, encounter, wallet, claim, offers, account, restore, affordable, buy, equip, mastery, loadout};
})();
