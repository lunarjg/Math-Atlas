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
const p1 = game.recordStudy(p0, { '2026-01-05': 13 * 3600000, '2026-01-06': 59 * 60000, 'bad-key': 999999 });
assert.deepEqual(p1.study, { '2026-01-05': 720, '2026-01-06': 59 });
assert.equal(game.studyXP(p1), 120 + 9);
assert.equal(game.recordStudy(p1, { '2026-01-05': 20 * 3600000 }), null, 'a capped day earns nothing more');
assert.equal(game.recordStudy(p1, { '2026-01-06': 30 * 60000 }), null, 'a day never shrinks');
assert.equal(game.normalize({ ...p1, study: { '2026-01-07': 5000, x: 3, '2026-01-08': -4 } }).study['2026-01-07'], 720, 'imported days are clamped');
assert.equal(game.validProgress({ ...p1, study: [] }), false);
console.log('PASS study time becomes level XP, at most 12 hours a day');
