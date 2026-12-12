// Catalog-wide coverage, chapter state transitions and persisted boss claims.
'use strict';
const assert = require('node:assert/strict');
const {cat, audit} = require('../../tools/audit-battles.cjs');
const {challenge:C, combat, bosses:B, game} = MA;
const report = audit();
assert.deepEqual([report.assigned,report.ready,report.short,report.shortPools.length],[2054,1952,102,25]);
assert.equal(new Set(report.shortPools.flatMap(p=>p.chapters)).size,102);
for (const pool of report.shortPools) {
  assert.equal(pool.questions.length,4);
  for (const chapter of pool.chapters) {
    const [id,n] = chapter.split('/');
    assert.deepEqual(C.draw(id,+n),[]);
    assert.equal(C.ready(id,+n),false);
    assert.deepEqual(C.bank(id,+n).map(q=>q.id),pool.questions);
  }
}

const questions = C.draw('stewart',1);
assert.equal(questions.length,5);
assert.throws(()=>C.startChapter(questions.slice(1)));
assert.throws(()=>C.startChapter([...questions,questions[0]]));
assert.throws(()=>C.startChapter([...questions,{...questions[0],id:'alias'}]));
const start = C.startChapter(questions);
assert.equal(C.submitChapter(start,0,'  '),start);
assert.equal(C.submitChapter(start,0,null),start);
const miss = C.submitChapter(start,0,'incorrect');
assert.equal(miss.playerHP,2);
assert.equal(miss.monsterHP,5);
assert.equal(miss.queue.at(-1),questions[0]);
assert.equal(C.submitChapter(miss,0,'incorrect'),miss);
let battle = miss;
for (const q of [...questions.slice(1),questions[0]]) {
  const before = battle;
  battle = C.submitChapter(before,before.turn,q.answer);
  assert.equal(battle.monsterHP,before.monsterHP-1);
  assert.equal(C.submitChapter(battle,before.turn,q.answer),battle);
  assert.ok(!battle.queue.includes(q));
}
assert.equal(battle.status,'victory');
assert.equal(battle.playerHP,2);
const dead = C.submitChapter(C.submitChapter(miss,1,'x'),2,'x');
assert.equal(dead.status,'dead');
assert.equal(dead.playerHP,0);
assert.equal(C.submitChapter(dead,3,'x'),dead);
assert.deepEqual(C.startChapter(questions),start);
const old = game.empty();
delete old.bossWins;
assert.ok(game.validProgress(old));
const book = cat.byId.get('stewart');
const p = game.clearStage(game.normalize(old),book,1);
assert.deepEqual(game.clearStage(p,book,1),p);
assert.equal(game.summarize(cat,p).level.total,15);

function play(scope,progress,catalog=cat) {
  const [kind,key] = scope.id.split('.');
  const cfg = B.encounter(catalog,progress,kind,key,120);
  assert.equal(!!cfg,scope.covered,scope.id);
  if (!cfg) return;
  const ids = new Set();
  for (const q of cfg.questions) {
    assert.ok(MA.bossQuestions.bookPool(catalog.byId.get(q.bookId)).some(item=>item.id===q.id));
    assert.ok(MA.bossQuestions.isCandidate(q));
    ids.add(MA.bossQuestions.eligibility(q.id).canonicalId);
  }
  assert.equal(ids.size,cfg.questions.length);
  assert.equal(new Set(cfg.questions.map(q=>q.prompt)).size,cfg.questions.length);
  let state = combat.start(cfg,0);
  assert.equal(state.deadline,120000);
  for (const q of cfg.questions) state = combat.resolve(state,q.id,true,state.lastAt+1);
  assert.equal(state.status,'victory');
  assert.equal(state.sealedBooks.length,scope.books);
  const won = B.claim(progress,state);
  assert.equal(B.claim(won,state),won);
  assert.deepEqual(won.cleared,progress.cleared);
  return won;
}
for (const field of report.fields) play(field,p);
for (const area of report.continents) {
  const key = area.id.split('.')[1];
  const wins = area.requiredFields.map(f=>'field.'+f);
  assert.equal(B.encounter(cat,{...p,bossWins:wins.slice(1)},'continent',key,60),null);
  play(area,{...p,bossWins:wins});
}
const saved = play({id:'field.combinatorics',books:8,covered:true},p);
const restored = game.load({getItem:()=>JSON.stringify({...saved,bossWins:[...saved.bossWins,...saved.bossWins,'field.unknown']})});
const map = game.summarize(cat,restored);
assert.equal(map.level.total,115);
assert.equal(map.bookXP,15);
assert.equal(map.wallet.gold,300);
assert.equal(map.wallet.diamonds,1);

const final = B.inspect(cat,p,'final');
assert.equal(final.books.length,435);
assert.equal(final.missing.length,52);
for (const id of ['silver','weil','cartan']) {
  assert.ok(final.incomplete.some(b=>b.id===id));
  assert.ok(final.empty.includes(id));
}
assert.equal(B.encounter(cat,p,'final',null,60),null);
// Isolated, fully banked scope to exercise a future final without weakening production locks.
const sample = game.prepare({...cat.raw,books:cat.raw.books.filter(b=>b.id==='diestel-graph')});
const one = sample.books[0];
let reading = game.empty();
for (const stage of one.stages) {
  assert.equal(B.inspect(sample,reading,'final').ready,false);
  reading = game.clearStage(reading,one,stage.n);
}
assert.equal(B.inspect(sample,reading,'final').ready,true);
play({id:'final',books:1,covered:true},reading,sample);
console.log('PASS short pools, chapter HP, retries, duplicate inputs, all boss scopes, final gate, persisted first wins');

const loot=MA.loot;
const items=[...loot.catalog(cat).values()];
for (const a of items) for (const b of items) {
  if (a.level>=b.level || a.id.split('.')[0]!==b.id.split('.')[0]) continue;
  assert.ok(a.chance>b.chance && a.attack<b.attack);
}
for (const item of items) {
  const original=game.empty();
  assert.equal(loot.roll(cat,original,item.id,()=>item.chance/100).progress,original);
  const drop=loot.roll(cat,original,item.id,()=>0);
  assert.equal(drop.item,item);
  assert.deepEqual(drop.progress.weapons,[item.id]);
  assert.equal(loot.roll(cat,drop.progress,item.id,()=>0).progress,drop.progress);
  assert.equal(loot.equipped(cat,{...original,weapon:item.id}),undefined);
  const equipped=game.normalize({...drop.progress,weapon:item.id});
  assert.equal(loot.equipped(cat,equipped),item);
  assert.equal(B.encounter(cat,equipped,'field','combinatorics',60).attack,20+item.attack);
}
console.log('PASS loot thresholds, level scaling, weapon ownership, duplicate drops and boss attack');
