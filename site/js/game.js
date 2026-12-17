// Game rules: the catalog, saved progress, XP and levels, field unlocks, quests and suggestions.
// Pure functions over plain data; the page keeps progress in localStorage.
'use strict';
MA.game = (() => {
  const { sum, cmp } = MA.util;
  const t = (ko, en) => MA.lang ? MA.lang.t(ko, en) : ko;
  const fieldName = region => MA.lang ? MA.lang.field(region) : region.ko;
  const ROAD_KINDS = ['prereq', 'next', 'bridge'];
  const STORE_KEY = 'math-atlas-progress-v1';
  const QUEST_KINDS = ['quest', 'tutorial', 'rank', 'field'];
  const ACHIEVED = {
    quest: ['도전 과제 달성: ', 'Quest complete: '], tutorial: ['튜토리얼 완료: ', 'Tutorial complete: '],
    rank: ['등급 달성: ', 'Rank earned: '], field: ['칭호 획득: ', 'Title earned: '],
  };

  // Complete-book titles use catalog XP (volume and difficulty), not time spent in the library.
  const BOOK_TITLES = {
    df: ['대수의 정복자', 'Conqueror of Algebra', 'epic'],
    lang: ['대수 백과사전', 'Algebraic Encyclopedia', 'legendary'],
    pma: ['해석학의 개척자', 'Analysis Pioneer'],
    rca: ['해석학의 거장', 'Master of Analysis', 'rare'],
    munkres: ['위상 공간의 설계자', 'Architect of Topology', 'rare'],
    hatcher: ['공간의 해독자', 'Decipherer of Spaces', 'epic'],
    'munk-at': ['호몰로지의 수호자', 'Guardian of Homology'],
    folland: ['측도의 지배자', 'Master of Measure'],
    'stein-c': ['복소평면의 항해자', 'Navigator of the Complex Plane'],
    'stein-h': ['조화의 지휘자', 'Conductor of Harmonics'],
    ms: ['특성류의 수집가', 'Collector of Characteristic Classes'],
    'milnor-mt': ['임계점의 탐험가', 'Explorer of Critical Points', 'epic'],
    'gilbarg-trudinger': ['타원 방정식의 군주', 'Sovereign of Elliptic Equations'],
    'rudin-fa': ['무한차원의 탐험가', 'Explorer of Infinite Dimensions'],
    'lang-ant': ['수체의 수호자', 'Guardian of Number Fields'],
    'spivak-calc': ['미적분의 정복자', 'Conqueror of Calculus'],
  };
  function bookRarity(xp) { return xp >= 1000 ? 'legendary' : xp >= 650 ? 'epic' : xp >= 350 ? 'rare' : 'common' }
  // ---- catalog ----
  // Geography can change without changing the identities of books or their saved stages.
  const foundationBooks = new Set(['leon','anton','elementary','strang-laa']);
  const paths = [
    {intro:'basic-analysis', bosses:['calculus'], next:['complex','measure']},
    {intro:'point-set', bosses:['proofs'], next:['alg-top']},
    {intro:'combinatorics', bosses:['discrete'], next:[]},
    {intro:'diff-geom', bosses:['intro-linear'], next:[]},
    {intro:'general-algebra', bosses:['intro-linear','discrete'], next:['commutative']}
  ];
  const previews = [
    ['graph-theory','그래프이론','Graph Theory'],
    ['algebraic-comb','대수조합','Algebraic Combinatorics'],
    ['probabilistic-comb','확률조합','Probabilistic Combinatorics'],
    ['extremal-comb','극단조합','Extremal Combinatorics']
  ].map(([key,ko,en])=>({key,ko,en,preview:true}));
  function prepare(raw) {
    const frontier=raw.categories.some(c=>c.key==='calculus'&&c.tutorial);
    const categories=raw.categories.slice();
    if (frontier) categories.push({key:'intro-linear',tutorial:true,ko:'교양 선형대수',en:'Introductory Linear Algebra',era:'c19'});
    const books = raw.books.map(b => {
      const stages = (b.stages || []).slice().sort((x, y) => x.n - y.n);
      if (frontier && foundationBooks.has(b.id)) b={...b,categories:['intro-linear',...b.categories.slice(1)]};
      return { ...b, stages, totalXP: sum(stages.map(s => s.xp)), scored: stages.length > 0, primary: (b.categories || [])[0] || null };
    });
    const byId = new Map(books.map(b => [b.id, b]));
    const districts=frontier ? [...categories,...previews] : categories;
    const catByKey = new Map(districts.map(k => [k.key, k]));
    const eras = new Map((raw.eras || []).map(e => [e.key, e]));
    const seen = new Set();
    const roads = (raw.roads || []).filter(r => r && byId.has(r.from) && byId.has(r.to) && r.from !== r.to && ROAD_KINDS.includes(r.kind)
      && !seen.has(r.from + '>' + r.to + '>' + r.kind) && seen.add(r.from + '>' + r.to + '>' + r.kind));
    const eraOf = key => { const k = catByKey.get(key); return k && k.era ? eras.get(k.era) || null : null };
    return { raw, districts, frontier, version: raw.version, books, byId, categories, catByKey, eras, eraOf, roads, unlocks: raw.unlocks || [], quests: raw.quests || [] };
  }

  // ---- progress ----
  const empty = () => ({ format: 'math-atlas-progress', version: 1, cleared: {}, started: {}, announced: null, title: null, warned: [], tutorial: null, last: null, study: {}, bossWins: [], relics: [] });
  function validProgress(p) {
    if (!p || typeof p !== 'object' || p.format !== 'math-atlas-progress' || p.version !== 1) return false;
    if (!p.cleared || typeof p.cleared !== 'object' || Array.isArray(p.cleared)) return false;
    for (const [id, stages] of Object.entries(p.cleared)) {
      if (typeof id !== 'string' || !stages || typeof stages !== 'object' || Array.isArray(stages)) return false;
      for (const [n, xp] of Object.entries(stages)) if (!/^\d+$/.test(n) || !Number.isInteger(xp) || xp < 0 || xp > 100000) return false;
    }
    if (p.started && (typeof p.started !== 'object' || Array.isArray(p.started))) return false;
    if (p.announced != null && (!Array.isArray(p.announced) || !p.announced.every(x => typeof x === 'string'))) return false;
    if (p.title != null && typeof p.title !== 'string') return false;
    if (p.tutorial != null && p.tutorial !== 'skipped') return false;
    if (p.last != null && typeof p.last !== 'string') return false;
    if (p.profile != null && (typeof p.profile !== 'object' || Array.isArray(p.profile))) return false;
    if (p.friends != null && !Array.isArray(p.friends)) return false;
    if (p.showFriends != null && (typeof p.showFriends !== 'object' || Array.isArray(p.showFriends))) return false;
    if (p.study != null && (typeof p.study !== 'object' || Array.isArray(p.study))) return false;
    if (p.seen != null && (!Array.isArray(p.seen) || !p.seen.every(x => typeof x === 'string'))) return false;
    if (p.studyTime != null && (typeof p.studyTime !== 'object' || Array.isArray(p.studyTime))) return false;
    return true;
  }
  function normalize(p) {
    const validBoss = x => typeof x === 'string' && /^(final|(field|continent)\.[a-z0-9._-]{1,80})$/.test(x);
    return { ...empty(), ...p, started: p.started || {},
      relics: p.relics===undefined ? undefined : Array.isArray(p.relics) ?
        [...new Set(p.relics.filter(id=>typeof id==='string' && /^(armor|weapon)\.[a-z0-9-]+\.[0-3]$/.test(id)))] : [],
      bossWins: Array.isArray(p.bossWins) ? [...new Set(p.bossWins.filter(validBoss))] : [],
      warned: Array.isArray(p.warned) ? p.warned.filter(x => typeof x === 'string') : [],
      tutorial: p.tutorial === 'skipped' ? 'skipped' : null, study: cleanStudy(p.study) };
  }

  // ---- dormant study-XP helpers for preview backup compatibility; not invoked by the release app ----
  // Library time earns STUDY_XP_PER_HOUR (1 XP for every 6 minutes), so a day gives at most 120 XP.
  // It counts toward the level and total XP only; field XP, unlocks and quests still come from chapters.
  const STUDY_DAY_MINUTES = 12 * 60, STUDY_MINUTES_PER_XP = 6, STUDY_XP_PER_HOUR = 60 / STUDY_MINUTES_PER_XP;
  const STUDY_DAY_XP = STUDY_DAY_MINUTES / STUDY_MINUTES_PER_XP, DAY = /^\d{4}-\d\d-\d\d$/;
  function cleanStudy(raw) {
    const out = {};
    if (raw && typeof raw === 'object' && !Array.isArray(raw))
      for (const [k, v] of Object.entries(raw)) if (DAY.test(k) && Number.isFinite(v) && v > 0) out[k] = Math.min(STUDY_DAY_MINUTES, Math.floor(v));
    return out;
  }
  const studyDayXP = minutes => Math.floor(Math.min(STUDY_DAY_MINUTES, Math.max(0, minutes || 0)) / STUDY_MINUTES_PER_XP);
  const studyXP = p => sum(Object.values(p.study || {}).map(studyDayXP));
  // Adds new study time ({ 'YYYY-MM-DD': ms not yet credited }) to progress in whole minutes, at
  // most 12 hours a day. Returns { progress, used } where `used` is the time to mark as credited:
  // the whole minutes added, or all of it once the day is full (time past the cap earns nothing
  // and is not kept for later). Returns null when there is nothing to add or consume.
  function recordStudy(p, deltas) {
    let next = p, any = false;
    const used = {};
    for (const [k, ms] of Object.entries(deltas || {})) {
      if (!DAY.test(k) || !Number.isFinite(ms) || ms <= 0) continue;
      const cur = (next.study || {})[k] || 0;
      if (cur >= STUDY_DAY_MINUTES) { used[k] = ms; any = true; continue }
      const add = Math.floor(ms / 60000);
      if (!add) continue;
      const minutes = Math.min(STUDY_DAY_MINUTES, cur + add);
      if (next === p) next = { ...p, study: { ...(p.study || {}) } };
      next.study[k] = minutes;
      used[k] = minutes === STUDY_DAY_MINUTES ? ms : add * 60000;
      any = true;
    }
    return any ? { progress: next, used } : null;
  }
  function load(storage = window.localStorage) {
    try { const p = JSON.parse(storage.getItem(STORE_KEY)); return validProgress(p) ? normalize(p) : empty() } catch { return empty() }
  }
  function save(p, storage = window.localStorage) { storage.setItem(STORE_KEY, JSON.stringify(p)) }
  // Clearing a stage locks its XP at the catalog value of that moment; clearing twice earns once.
  function clearStage(p, book, n, on = true) {
    const next = structuredClone(p), stages = next.cleared[book.id] || {};
    const stage = book.stages.find(s => s.n === n);
    if (!stage) return next;
    if (on) { if (!(n in stages)) stages[n] = stage.xp } else delete stages[n];
    if (Object.keys(stages).length) next.cleared[book.id] = stages; else delete next.cleared[book.id];
    next.started[book.id] = true; next.last = book.id;
    return next;
  }
  function start(p, book) { const next = structuredClone(p); next.started[book.id] = true; next.last = book.id; return next }

  // Total XP at which each level begins. The first levels come quickly: Lv.2 at 18 XP (the first
  // chapter of the suggested route), Lv.3 at 40 and Lv.5 at 100 (that route's first field boss).
  // From Lv.5, with n = level - 5, a level begins at 100 + 50n + 10n(n - 1) XP.
  const EARLY = [0, 0, 18, 40, 65];
  const threshold = level => {
    if (level <= 4) return EARLY[Math.max(1, level)];
    const n = level - 5;
    return 100 + 50 * n + 10 * n * (n - 1);
  };
  // The level for a total, and the bar from this level's threshold to the next.
  function level(total) {
    let n = 1;
    if (total >= 100) {
      // 100 + 40n + 10n^2 <= total; the root is a first guess, corrected with the threshold itself.
      n = 5 + Math.max(0, Math.floor((Math.sqrt(1600 + 40 * (total - 100)) - 40) / 20));
      while (threshold(n + 1) <= total) n++;
      while (n > 5 && threshold(n) > total) n--;
    } else while (n < 4 && threshold(n + 1) <= total) n++;
    return { level: n, within: total - threshold(n), needed: threshold(n + 1) - threshold(n), total };
  }
  // The curve before the faster early levels (Lv.2 at 100 XP, Lv.3 at 250). Boss attack still
  // grows along it, so the faster displayed levels do not make bosses easier on their own.
  const growthThreshold = level => { const n = level - 1; return 100 * n + 25 * n * (n - 1) };
  function growthLevel(total) {
    let n = Math.floor((Math.sqrt(5625 + 100 * total) - 75) / 50) + 1;
    while (growthThreshold(n + 1) <= total) n++;
    while (n > 1 && growthThreshold(n) > total) n--;
    return n;
  }

  // ---- summary: books, fields, roads and suggestions ----
  function summarize(cat, p) {
    const books = new Map();
    let xp = 0;
    for (const b of cat.books) {
      const got = p.cleared[b.id] || {};
      // A cleared chapter is worth its catalog XP; the number kept in the save is only a record.
      const won = b.stages.filter(s => s.n in got), done = won.length, earned = sum(won.map(s => s.xp));
      const status = b.scored && done === b.stages.length ? 'cleared' : done > 0 || p.started[b.id] ? 'in-progress' : 'unexplored';
      const next = status === 'cleared' ? null : b.stages.find(s => !(s.n in got)) || null;
      books.set(b.id, { id: b.id, title: b.title, author: b.author || '', edition: b.edition || '', categories: b.categories || [], primary: b.primary,
        chapters: b.stages.length, totalXP: b.totalXP, scored: b.scored, inCatalog: true, status, done, earnedXP: earned, next, book: b });
      xp += earned;
    }
    const roads = cat.roads.map(r => ({ ...r, ahead: books.get(r.from).status === 'cleared' && books.get(r.to).status === 'unexplored' && books.get(r.to).scored }));
    const kindRank = { prereq: 0, next: 1, bridge: 2 };
    const regions = cat.districts.map(k => {
      const r = { key: k.key, ko: k.ko, en: k.en, era: cat.eraOf(k.key), origin: k.origin || '', members: [], settled: [], inProgress: 0, cleared: 0, unexplored: 0, scored: 0, xp: 0, progress: 0, suggestions: [], suggestedByRoad: false };
      let chapters = 0, finished = 0;
      for (const b of books.values()) {
        if (!b.categories.includes(k.key)) continue;
        r.members.push(b.id);
        if (b.primary === k.key) { r.settled.push(b.id); r.xp += b.earnedXP }
        r[b.status === 'cleared' ? 'cleared' : b.status === 'in-progress' ? 'inProgress' : 'unexplored']++;
        if (b.scored) { r.scored++; chapters += b.chapters; finished += b.done }
      }
      r.progress = chapters ? finished / chapters : 0;
      const open = r.members.filter(id => books.get(id).status === 'unexplored' && books.get(id).scored);
      const by = new Map();
      for (const road of roads) if (road.ahead && open.includes(road.to)) by.set(road.to, Math.min(by.has(road.to) ? by.get(road.to) : 9, kindRank[road.kind]));
      if (by.size) { r.suggestedByRoad = true; r.suggestions = [...by.keys()].sort((a, b) => cmp([by.get(a), books.get(a).totalXP, a], [by.get(b), books.get(b).totalXP, b])).slice(0, 3) }
      else {
        const blocked = id => roads.some(x => x.kind === 'prereq' && x.to === id && books.get(x.from).status !== 'cleared') ? 1 : 0;
        r.suggestions = open.slice().sort((a, b) => cmp([blocked(a), books.get(a).totalXP, a], [blocked(b), books.get(b).totalXP, b])).slice(0, 3);
      }
      return r;
    });
    // Study-time XP is deferred. Retain preview backup metadata, but never award it in this release.
    const wallet = MA.bosses ? MA.bosses.wallet(cat, p) : {bonusXP: 0, gold: 0, diamonds: 0};
    const map = { books, roads, regions, wallet, conquered: new Set(p.bossWins), region: key => regions.find(r => r.key === key), xp, bookXP: xp, studyXP: 0, level: level(xp + wallet.bonusXP) };
    map.game = progression(map, cat, MA.friends ? MA.friends.social(p, map) : []);
    map.unexploredLand = key => map.game.state(key) === 'locked';
    map.canRead = id => books.has(id) && !map.unexploredLand(books.get(id).primary);
    for (const r of regions) r.suggestions=r.suggestions.filter(map.canRead);
    map.chartKey = regions.filter(r=>!map.unexploredLand(r.key)).map(r=>r.key).join('|');
    return map;
  }

  // ---- route gates and title quests ----
  function atomOf(a) {
    if (!a || typeof a !== 'object' || Array.isArray(a)) return { kind: 'unknown' };
    const keys = Object.keys(a).sort().join(','), int = v => Number.isInteger(v) && v >= 0, text = v => typeof v === 'string';
    if (keys === 'field,xp' && text(a.field) && int(a.xp)) return { kind: 'field', field: a.field, n: a.xp };
    if (keys === 'book' && text(a.book)) return { kind: 'book', book: a.book };
    if (keys === 'regions' && int(a.regions)) return { kind: 'regions', n: a.regions };
    if (keys === 'any' && int(a.any)) return { kind: 'any', n: a.any };
    if (keys === 'xp' && int(a.xp)) return { kind: 'total', n: a.xp };
    return { kind: 'unknown' };
  }
  function groupsOf(req) {
    if (req === undefined) return [];
    if (!Array.isArray(req) || !req.every(Array.isArray)) return [[{ kind: 'unknown' }]];
    return req.map(g => g.map(atomOf));
  }
  function progression(map, cat, extra = []) {
    const names = new Map(cat.districts.map(k => [k.key, fieldName(k)]));
    const xp = new Map(map.regions.map(r => [r.key, r.xp])), visited = map.regions.filter(r => r.xp > 0).length;
    const best = Math.max(0, ...map.regions.map(r => r.xp)), total = sum(map.regions.map(r => r.xp));
    const atom = (a, have, need, met, label) => ({ atom: a, have, need, met, label, remaining: met ? 0 : need <= 0 ? 1 : Math.max(0, Math.min(1, 1 - have / need)), text: label + ' (' + Math.min(have, need) + '/' + need + ')' });
    const evaluate = a => {
      if (a.kind === 'field') { if (!names.has(a.field)) return atom(a, 0, Math.max(1, a.n), false, t('알 수 없는 분야 ', 'Unknown field: ') + a.n + ' XP'); const have = xp.get(a.field) || 0; return atom(a, have, a.n, have >= a.n, names.get(a.field) + ' ' + a.n + ' XP') }
      if (a.kind === 'book') { const b = map.books.get(a.book); if (!b) return atom(a, 0, 1, false, t('알 수 없는 책 완주', 'Finish unknown book')); const need = Math.max(1, b.chapters); return atom(a, b.status === 'cleared' ? need : Math.min(b.done, need), need, b.status === 'cleared', t('『' + b.title + '』 완주', 'Finish ' + b.title)) }
      if (a.kind === 'regions') return atom(a, visited, a.n, visited >= a.n, t(a.n + '개 분야에서 XP', 'Earn XP in ' + a.n + ' fields'));
      if (a.kind === 'any') return atom(a, best, a.n, best >= a.n, t('한 분야에서 ' + a.n + ' XP', a.n + ' XP in one field'));
      if (a.kind === 'total') return atom(a, total, a.n, total >= a.n, t('총 ' + a.n + ' XP', a.n + ' total XP'));
      return atom(a, 0, 1, false, t('알 수 없는 조건', 'Unknown requirement'));
    };
    const requirement = req => {
      const groups = groupsOf(req).map(g => g.map(evaluate));
      return { groups, met: groups.every(g => g.some(x => x.met)), remaining: groups.length ? sum(groups.map(g => g.length ? Math.min(...g.map(x => x.remaining)) : 1)) / groups.length : 0,
        text: groups.filter(g => !g.some(x => x.met)).map(g => g.map(x => x.text).join(t(' 또는 ', ' or '))).join(' · ') };
    };
    const rules = new Map();
    for (const u of cat.unlocks) { const f = u && typeof u.field === 'string' ? u.field : ''; if (names.has(f) && !rules.has(f)) rules.set(f, u) }
    const fields = new Map();
    const routes = cat.frontier ? paths.map(path=>{
      const won=path.bosses.filter(k=>map.conquered.has('field.'+k));
      const clears=map.region(path.intro).settled.reduce((n,id)=>n+map.books.get(id).done,0);
      return {...path,won,clears,open:won.length===path.bosses.length};
    }) : [];
    for (const r of map.regions) {
      const rule = rules.get(r.key), req = requirement(rule ? rule.requires : []);
      if (!cat.frontier) {
        fields.set(r.key,{key:r.key,state:!req.groups.length?'open':req.met?'unlocked':'locked',requirement:req});
        continue;
      }
      const route=routes.find(a=>a.intro===r.key||a.next.includes(r.key));
      const intro=route?.intro===r.key;
      const tutorial=cat.catByKey.get(r.key).tutorial;
      const soon=!route && !tutorial;
      const groups=[];
      if (route) {
        for (const key of route.bosses) {
          const done=route.won.includes(key);
          groups.push([atom({kind:'boss',field:key},Number(done),1,done,
            names.get(key)+t(' 보스 처치',' boss defeated'))]);
        }
        if (!intro) groups.push([atom({kind:'chapters',field:route.intro},route.clears,3,route.clears>=3,
          names.get(route.intro)+t(' 서로 다른 3장',' · 3 distinct chapters'))]);
      }
      const met=!soon && groups.every(([x])=>x.met);
      const text=soon?t('준비 중','Coming soon'):groups.flat().filter(x=>!x.met).map(x=>x.text).join(' · ');
      fields.set(r.key,{key:r.key,soon,route,state:tutorial?'open':met?'unlocked':'locked',
        requirement:{groups,met,text},why:''});
    }
    const quests = [], seen = new Set();
    for (const q of cat.quests) {
      const id = q && typeof q.id === 'string' ? q.id : ''; if (!id || seen.has(id)) continue; seen.add(id);
      const r = requirement(q.requires);
      const kind = QUEST_KINDS.includes(q.kind) ? q.kind : 'quest';
      quests.push({ id, kind, name: typeof q.name === 'string' ? q.name : id, title: typeof q.title === 'string' ? q.title : '', why: typeof q.why === 'string' ? q.why : '', requirement: r, done: r.met,
        step: Number.isInteger(q.step) ? q.step : null, field: typeof q.field === 'string' ? q.field : null, level: Number.isInteger(q.level) ? q.level : null });
    }
    for (const [id, labels] of Object.entries(BOOK_TITLES)) {
      const b = cat.byId.get(id); if (!b?.scored) continue;
      const r = requirement([[{ book: id }]]);
      quests.push({ id: 'book-title:' + id, kind: 'quest', name: t('『' + b.title + '』 완주', 'Finish ' + b.title),
        title: labels[0], enTitle: labels[1], rarity: labels[2] ?? bookRarity(b.totalXP), why: '', requirement: r, done: r.met, step: null, field: null, level: null });
    }
    quests.push(...extra);
    const titleLabels = new Map();
    for (const q of quests) {
      const en = MA.questText?.quest(q, cat.catByKey.get(q.field)?.en);
      q.displayTitle = t(q.title, q.enTitle ?? en?.[1] ?? q.title);
      q.name = t(q.name, en?.[0] ?? q.name);
      q.why = t(q.why, en?.[2] ?? q.why);
      if (q.title) titleLabels.set(q.title, q.displayTitle);
    }
    const titleLabel = value => titleLabels.get(value) ?? value;
    const titleRarity = value => {
      const q = quests.find(q => q.title && q.title === value);
      return q?.rarity || (q?.kind === 'field' ? 'epic' : q?.kind === 'rank' && q.level >= 3 ? 'rare' : 'common');
    };
    const knownTitle = value => titleLabels.has(value);
    const state = k => fields.get(k)?.state || 'open';
    const order = map.regions.map(r => r.key), challenges = [];
    // Prefer a reachable prerequisite. Never suggest travelling through fog.
    for (const route of routes) {
      const k = route.open ? (route.next.length && route.clears<3 ? route.intro : null) : route.bosses.find(b=>!route.won.includes(b));
      if (k) challenges.push({field:k,reason:state(k),starter:starter(k,map)});
    }
    const lockedKeys = cat.frontier ? [] : order.filter(k => state(k) === 'locked');
    if (lockedKeys.length) {
      const closest = lockedKeys.reduce((a, b) => cmp([fields.get(b).requirement.remaining, b], [fields.get(a).requirement.remaining, a]) < 0 ? b : a);
      challenges.push({ field: closest, reason: 'closest', starter: starter(closest, map) });
    }
    for (const reason of ['unlocked', 'open']) for (const key of order) {
      if (state(key) !== reason || challenges.some(c=>c.field===key)) continue;
      const r = map.region(key);
      if (r.cleared === 0 && r.inProgress === 0) challenges.push({ field: key, reason, starter: starter(key, map) });
    }
    const titles = [...new Set(quests.filter(q => q.done && q.title).map(q => q.title))];
    const achieved = [...map.regions.filter(r => state(r.key) === 'unlocked').map(r => ({ id: 'field:' + r.key, kind: 'field', key: r.key, text: t('새 지역 개방: ', 'Region unlocked: ') + fieldName(r) + '!' })),
      ...quests.filter(q => q.done).map(q => ({ id: 'quest:' + q.id, kind: 'quest', key: q.id, text: t(...ACHIEVED[q.kind]) + q.name + (q.displayTitle && q.displayTitle !== q.name ? t(" — 칭호 '", " — title '") + q.displayTitle + "'" : q.title ? t(' — 칭호 획득', ' — title earned') : '') }))];
    // Tutorial: steps in order; the first unfinished one is active.
    const steps = quests.filter(q => q.kind === 'tutorial').sort((a, b) => cmp([a.step ?? 99, a.id], [b.step ?? 99, b.id]));
    const tutorial = { steps, active: steps.find(q => !q.done) || null, done: steps.length > 0 && steps.every(q => q.done) };
    const ranks = key => quests.filter(q => q.kind === 'rank' && q.field === key).sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
    const special = key => quests.find(q => q.kind === 'field' && q.field === key) || null;
    return { fields, routes, quests, challenges, state, titles, titleLabel, titleRarity, knownTitle, achieved, tutorial, ranks, special };
  }
  function starter(key, map) {
    const r = map.region(key); if (!r) return null;
    const members = new Set(r.settled), open = r.settled.filter(id => map.books.get(id).status === 'unexplored' && map.books.get(id).scored);
    const blocked = id => map.roads.some(x => x.kind === 'prereq' && x.to === id && !members.has(x.from) && map.books.get(x.from)?.status !== 'cleared');
    const light = ids => ids.length ? ids.reduce((a, b) => cmp([map.books.get(b).totalXP, b], [map.books.get(a).totalXP, a]) < 0 ? b : a) : null;
    const playable = open.filter(id=>map.books.get(id).book.stages.some(s=>MA.challenge?.ready(id,s.n)));
    return light(playable.filter(id => !blocked(id))) ?? light(playable) ?? light(open.filter(id => !blocked(id))) ?? light(open);
  }
  // New unlocks and quests since the last look. With no record yet (first visit or older data),
  // everything current counts as seen and nothing is announced.
  function announce(p, map) {
    const ids = map.game.achieved.map(x => x.id);
    if (!Array.isArray(p.announced)) return { progress: { ...p, announced: ids }, fresh: [] };
    const fresh = map.game.achieved.filter(x => !p.announced.includes(x.id));
    if (!fresh.length) return { progress: p, fresh };
    return { progress: { ...p, announced: [...p.announced, ...fresh.map(x => x.id)] }, fresh };
  }

  // ---- search ----
  const fold = s => String(s || '').toLowerCase().normalize('NFC');
  function search(cat, query, limit = 30) {
    const q = fold(query).trim(); if (!q) return [];
    const out = [];
    for (const k of cat.districts) if (fold(k.ko).includes(q) || fold(k.en).includes(q) || fold(k.key).includes(q)) out.push({ kind: 'field', key: k.key, rank: 0 });
    for (const b of cat.books) {
      if (fold(b.title).includes(q) || fold(b.author).includes(q)) out.push({ kind: 'book', id: b.id, rank: 1 });
      else { const s = b.stages.find(s => fold(s.title).includes(q)); if (s) out.push({ kind: 'book', id: b.id, stage: s.n, rank: 2 }) }
    }
    return out.sort((a, b) => a.rank - b.rank).slice(0, limit);
  }
  return { paths, prepare, empty, validProgress, normalize, load, save, clearStage, start, level, threshold, growthLevel, summarize, recordStudy, studyXP, studyDayXP, STUDY_DAY_MINUTES, STUDY_DAY_XP, STUDY_XP_PER_HOUR, STUDY_MINUTES_PER_XP, atomOf, groupsOf, announce, search, STORE_KEY };
})();
