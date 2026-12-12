// Local ownership regression: a superseded page cannot flush or finish the current session.
'use strict';
const assert = require('node:assert/strict');
const map = new Map();
const storage = {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
global.window={localStorage:storage};
require('../js/study.js');
let now=100000;
const create=window.MA.study.create;
const first=create(storage,()=>now), second=create(storage,()=>now);
first.start('pugh',1,'solo',0);
now+=1000;
second.recover();
const before=storage.getItem(window.MA.study.SESSION_KEY);
first.flush();
first.finish();
assert.equal(storage.getItem(window.MA.study.SESSION_KEY),before);
now+=1000;
assert.equal(second.tick(),2000);
assert.equal(second.finish().ms,2000);
assert.equal(second.totals('pugh').book,2000);
console.log('PASS superseded page cannot overwrite current study session');

// Study XP: progress keeps minutes per day, capped at 12 hours; 1 XP per 6 minutes.
global.MA = window.MA;
require('../js/util.js');
require('../js/game.js');
const game = window.MA.game;
const p0 = game.normalize({ format: 'math-atlas-progress', version: 1, cleared: {} });
assert.deepEqual(p0.study, {});
const r1 = game.recordStudy(p0, { '2026-01-05': 13 * 3600000, '2026-01-06': 59 * 60000 + 30000, 'bad-key': 999999 });
const p1 = r1.progress;
assert.deepEqual(p1.study, { '2026-01-05': 720, '2026-01-06': 59 });
assert.deepEqual(r1.used, { '2026-01-05': 13 * 3600000, '2026-01-06': 59 * 60000 }, 'a full day consumes all its time; otherwise whole minutes');
assert.equal(game.studyXP(p1), 120 + 9);
const capped = game.recordStudy(p1, { '2026-01-05': 3600000 });
assert.equal(capped.progress, p1, 'a capped day earns nothing more');
assert.deepEqual(capped.used, { '2026-01-05': 3600000 }, 'time past the cap is consumed, not saved for later');
assert.equal(game.recordStudy(p1, { '2026-01-06': 59000 }), null, 'less than a minute waits for more');
// New time adds on top of what progress already holds (for example an imported backup).
const imported = game.normalize({ ...p1, study: { '2026-01-06': 600 } });
assert.equal(game.recordStudy(imported, { '2026-01-06': 12 * 60000 }).progress.study['2026-01-06'], 612);
assert.equal(game.normalize({ ...p1, study: { '2026-01-07': 5000, x: 3, '2026-01-08': -4 } }).study['2026-01-07'], 720, 'imported days are clamped');
assert.equal(game.validProgress({ ...p1, study: [] }), false);
// The log remembers what has been credited, so a reset or an import does not bring time back.
map.clear();
const log = create(storage, () => now);
log.start('pugh', 1, 'solo', 0);
for (let i = 0; i < 180; i++) { now += 10000; log.tick() } log.finish(); // 30 minutes in 10 s steps
const day = window.MA.study.dayKey(now);
assert.equal(log.uncredited()[day], 30 * 60000);
log.markCredited({ [day]: 25 * 60000 });
assert.equal(log.uncredited()[day], 5 * 60000, 'only the uncredited part is offered again');
log.creditAll();
assert.deepEqual(log.uncredited(), {}, 'after a reset or import, earlier time is not offered');
log.start('pugh', 1, 'solo', 0); for (let i = 0; i < 6; i++) { now += 10000; log.tick() } log.finish();
assert.equal(log.uncredited()[day], 60000, 'new time after a reset is offered');
assert.equal(log.totals('pugh').today, 31 * 60000, 'the log keeps its own totals');
console.log('PASS study time becomes level XP, at most 12 hours a day; reset and import keep credit consistent');

// Free study works in a personal or shared room. Optional book time starts only on selection.
map.clear();
const direct = create(storage, () => now);
direct.start(null, null, 'solo', 0, true);
assert.equal(direct.session.running, true);
now += 1000;
direct.pause();
now += 7000;
assert.equal(direct.tick(), 1000);
const resumed = create(storage, () => now);
assert.equal(resumed.recover().direct, true);
assert.equal(resumed.session.book, null);
assert.equal(resumed.session.running, false);
resumed.resume();
resumed.setMode('shared',3);
now += 2000;
assert.equal(resumed.tick(),3000);
resumed.setChapter('pugh', 1);
now += 1000;
resumed.setChapter(null, null);
assert.equal(resumed.session.running,true);
now += 4000;
assert.deepEqual(resumed.finish(),{book:null,chapter:null,start:now-15000,ms:8000,today:8000,bookTotal:0});
assert.equal(resumed.totals('pugh').book, 1000);
assert.equal(resumed.log().sessions.at(-1).book,null);
assert.equal(resumed.log().sessions.at(-1).ms,8000);
assert.equal(Object.hasOwn(resumed.log().books, 'null'), false);
console.log('PASS free study recovers pause state, logs all study time and credits only selected book time');

// Completion titles: every Dummit & Foote stage is required, and the title is epic.
require('../catalog.js');
const cat = game.prepare(window.CATALOG), df = cat.byId.get('df');
let titleProgress = game.empty();
assert.equal(game.summarize(cat, titleProgress).game.titles.includes('대수의 정복자'), false);
for (const s of df.stages.slice(0, -1)) titleProgress = game.clearStage(titleProgress, df, s.n);
assert.equal(game.summarize(cat, titleProgress).game.titles.includes('대수의 정복자'), false);
titleProgress = game.clearStage(titleProgress, df, df.stages.at(-1).n);
const completed = game.summarize(cat, titleProgress).game;
assert.equal(completed.titles.includes('대수의 정복자'), true);
assert.equal(completed.titleRarity('대수의 정복자'), 'epic');
console.log('PASS Dummit and Foote completion unlocks the epic title');

for (const [id, title, rarity] of [
  ['lang', '대수 백과사전', 'legendary'],
  ['munkres', '위상 공간의 설계자', 'rare'],
  ['hatcher', '공간의 해독자', 'epic'],
  ['milnor-mt', '임계점의 탐험가', 'epic'],
  ['rca', '해석학의 거장', 'rare'],
]) {
  let progress = game.empty();
  const book = cat.byId.get(id);
  assert.equal(game.summarize(cat, progress).game.titles.includes(title), false);
  for (const stage of book.stages) progress = game.clearStage(progress, book, stage.n);
  const rules = game.summarize(cat, progress).game;
  assert.ok(rules.titles.includes(title), title);
  assert.equal(rules.titleRarity(title), rarity, title);
}
console.log('PASS individually curated book title rarities');
