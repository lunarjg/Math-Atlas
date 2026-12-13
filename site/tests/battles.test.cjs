// Catalog-wide coverage, chapter state transitions and persisted boss claims.
'use strict';
const assert = require('node:assert/strict');
const {cat, audit} = require('../../tools/audit-battles.cjs');
const {challenge:C, combat, bosses:B, game} = MA;
const report = audit();
assert.deepEqual([report.assigned,report.ready,report.short,report.shortPools.length],[2245,2143,102,25]);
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
assert.equal(miss.queue.at(-1).id,questions[0].id);
const mc=C.bank('stewart',1).find(q=>!q.written);
const retry=C.submitChapter({...start,queue:[mc]},0,'wrong').queue[0];
assert.notEqual(retry.choices.indexOf(mc.answer),mc.choices.indexOf(mc.answer));
assert.deepEqual([...retry.choices].sort(),[...mc.choices].sort());
assert.ok(C.grade(retry,mc.answer));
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
assert.equal(map.wallet.gold,350);
assert.equal(B.wallet(cat,p).gold,50);
assert.equal(B.wallet(cat,game.clearStage(p,book,1)).gold,50);
assert.equal(B.wallet(cat,game.clearStage(p,book,1,false)).gold,0);
assert.equal(B.wallet(cat,{...p,cleared:{missing:{1:999},stewart:{999:200}}}).gold,0);
assert.equal(map.wallet.diamonds,1);

const final = B.inspect(cat,p,'final');
assert.equal(final.books.length,432);
assert.equal(final.missing.length,20);
// Books with no chapters cannot be played, so they need no seal and never block a boss.
for (const id of ['silver','weil','cartan']) {
  assert.equal(cat.byId.get(id).stages.length,0);
  assert.ok(!final.books.some(b=>b.id===id));
}
for (const field of ['basic-analysis','complex','elem-nt'])
  assert.ok(report.fields.find(f=>f.id==='field.'+field).covered);
assert.ok(report.continents.find(a=>a.id==='continent.numbers').covered);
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

// Spending is reconstructed from unique first wins, never from an imported balance.
const free=game.empty(), first={...free,bossWins:['field.combinatorics','field.combinatorics']};
assert.equal(B.buy(cat,free,'induction'),free);
assert.equal(B.buy(cat,first,'unknown'),first);
assert.equal(B.buy(cat,first,'infinity'),first);
assert.equal(B.equip(cat,first,'induction'),first);
const bought=B.buy(cat,first,'induction');
assert.equal(B.buy(cat,bought,'induction'),bought);
assert.deepEqual(B.wallet(cat,bought),{gold:0,bonusXP:100,diamonds:1});
const worn=B.equip(cat,bought,'induction');
assert.equal(B.loadout(cat,worn).loss,18);
assert.equal(B.loadout(cat,B.equip(cat,worn,null)).loss,20);
const forged={...free,purchases:['infinity'],armor:'infinity',gold:5000,diamonds:20};
assert.equal(B.loadout(cat,forged).armor,0);
assert.equal(B.wallet(cat,forged).gold,0);
const backup=game.load({getItem:()=>JSON.stringify({...worn,purchases:['induction','bad','induction']})});
assert.equal(B.account(cat,backup).owned.length,1);
assert.equal(B.wallet(cat,backup).gold,0);
assert.equal(game.summarize(cat,backup).level.total,100);
assert.equal(B.loadout(cat,backup).loss,18);
assert.equal(B.loadout(cat,game.empty()).loss,20);
const afterIsland={...worn,bossWins:[...worn.bossWins,'continent.combinatorics']};
assert.deepEqual(B.wallet(cat,afterIsland),{gold:2500,bonusXP:1100,diamonds:11});
let wealthy={...free,bossWins:report.fields.filter(f=>f.covered).map(f=>f.id)};
for (const item of B.offers) {
  wealthy=B.equip(cat,B.buy(cat,wealthy,item.id),item.id);
  const cfg=B.encounter(cat,wealthy,'field','combinatorics',60);
  const state=combat.start(cfg,0);
  const expected=20-item.reduction/5;
  assert.equal(state.armor,item.reduction/100);
  assert.equal(combat.resolve(state,cfg.questions[0].id,false,1).last.loss,expected);
  assert.equal(combat.tick(state,60000).last.loss,expected);
}
assert.deepEqual(B.wallet(cat,wealthy),{gold:6600,diamonds:28,bonusXP:4100});
const armorFreeChapter=C.startChapter(C.draw('stewart',1));
assert.equal(armorFreeChapter.playerHP,3);
assert.equal(C.submitChapter(armorFreeChapter,0,'x').playerHP,2);
for (const area of MA.world.areasFor(cat)) {
  const victories=area.fields.map(k=>'field.'+k);
  const allWins=[...victories,...victories,'continent.'+area.key,'field.unknown','final'];
  const expected=combat.weapon(area.key,area.fields);
  for (const id of ['chapter.'+area.fields[0],'field.'+area.fields[0],'continent.'+area.key]) {
    const p={...free,bossWins:allWins,weapons:[id],weapon:id};
    const stats=B.loadout(cat,p);
    assert.equal(stats.mastery,area.fields.length);
    assert.equal(stats.attack,expected.attack+loot.catalog(cat).get(id).attack);
    assert.equal(stats.critChance,expected.critChance);
    assert.equal(stats.critMultiplier,expected.critMultiplier);
  }
}
const combo='chapter.combinatorics';
assert.equal(B.loadout(cat,{...first,weapon:combo}).mastery,0);
assert.equal(B.loadout(cat,{...first,weapons:['chapter.calculus'],weapon:'chapter.calculus'}).mastery,0);
assert.equal(B.encounter(cat,{...first,weapons:[combo],weapon:combo},'field','combinatorics',60).critChance,0.08);
console.log('PASS shop spending, save replay, armor cap, timeout and regional mastery for all weapon types');
const clean=B.restore(cat,forged);
assert.deepEqual(clean.purchases,[]);
assert.equal(clean.armor,undefined);
assert.equal(B.restore(cat,free),free);
assert.deepEqual(B.restore(cat,{...worn,purchases:['infinity','induction','vector']}),worn);
assert.deepEqual(B.restore(cat,worn),worn);
assert.equal(B.wallet(cat,{...clean,bossWins:wealthy.bossWins}).gold,12300);
const before=game.summarize(cat,free), after=game.summarize(cat,first);
assert.ok(before.unexploredLand('combinatorics'));
assert.ok(after.unexploredLand('combinatorics'));
assert.equal(before.game.state('combinatorics'),after.game.state('combinatorics'));
assert.equal(before.bookXP,after.bookXP);
console.log('PASS malformed import cannot spend future rewards, legacy conquest retains rewards without study credit');
require('./algebra-topology.test.cjs');

// A skipped guide, legacy titles and XP never substitute for a route victory.
const itinerary=[
  ['combinatorics','stanley-ec1',['discrete'],[]],
  ['diff-geom','pressley',['intro-linear'],[]],
  ['basic-analysis','pugh',['calculus'],['complex','measure']],
  ['point-set','munkres',['proofs'],['alg-top']],
  ['general-algebra','df',['discrete','intro-linear'],['commutative']]
];
for (const [intro,id,bosses,advanced] of itinerary) {
  const b=cat.byId.get(id);
  assert.equal(b.primary,intro);
  let progress={...game.empty(),tutorial:'skipped'};
  const summarize=()=>game.summarize(cat,progress);
  const reload=()=>{progress=game.load({getItem:()=>JSON.stringify(progress)})};
  for (const field of bosses) {
    assert.ok(!summarize().canRead(id));
    const info=report.fields.find(f=>f.id==='field.'+field);
    assert.ok(info.covered && info.candidates>=15);
    progress=play(info,progress);
    reload();
  }
  assert.ok(summarize().canRead(id));
  const stages=b.stages.filter(s=>C.ready(id,s.n)).slice(0,3);
  assert.equal(stages.length,3);
  for (const stage of stages) {
    assert.ok(advanced.every(k=>summarize().unexploredLand(k)));
    progress=game.clearStage(progress,b,stage.n);
    progress=game.clearStage(progress,b,stage.n);
    reload();
  }
  assert.ok(advanced.every(k=>!summarize().unexploredLand(k)));
  progress={...progress,bossWins:[]};
  assert.ok(!summarize().canRead(id) && advanced.every(k=>summarize().unexploredLand(k)));
  assert.equal(summarize().books.get(id).done,3);
}
const linearOnly=game.summarize(cat,{...free,bossWins:['field.intro-linear']});
assert.ok(linearOnly.canRead('leon') && !linearOnly.canRead('df') && !linearOnly.canRead('hoffman'));
const tutorial=report.continents.find(a=>a.id==='continent.tutorial');
assert.equal(tutorial.requiredFields.length,6);
assert.equal(tutorial.covered,true);
assert.ok(tutorial.requiredFields.every(k=>report.fields.find(f=>f.id==='field.'+k).covered));
console.log('PASS tutorial boss decks, independent prerequisites, distinct clears, replay and save restoration');

// A field boss prefers questions the player has not seen yet among equally ranked choices,
// without changing the deck size, the seal matching or the advanced-question target.
{
  const fixed=()=>0.5;
  const first=B.encounter(cat,game.empty(),'field','alg-top',60,fixed);
  assert.deepEqual(B.encounter(cat,game.empty(),'field','alg-top',60,fixed).questions.map(q=>q.id),first.questions.map(q=>q.id));
  const unseen=first.questions[0];
  C.markSeen(first.questions.map(q=>q.id));
  assert.ok(C.recency()(unseen)>=0);
  const second=B.encounter(cat,game.empty(),'field','alg-top',60,fixed);
  assert.equal(second.questions.length,first.questions.length);
  assert.equal(new Set(second.questions.map(q=>q.bookId)).size,new Set(first.questions.map(q=>q.bookId)).size);
  assert.ok(second.questions.slice(0,15).filter(q=>q.difficulty===3).length>=Math.min(6,first.questions.slice(0,15).filter(q=>q.difficulty===3).length));
  const repeated=second.questions.filter(q=>first.questions.some(p=>p.id===q.id)).length;
  assert.ok(repeated<first.questions.length/2,'boss deck repeated '+repeated+' questions');
  console.log('PASS boss decks rotate through unseen candidates',repeated+'/'+first.questions.length);
}
