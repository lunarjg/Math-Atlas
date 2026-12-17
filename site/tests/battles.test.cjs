// Catalog-wide coverage, chapter state transitions and persisted boss claims.
'use strict';
const assert = require('node:assert/strict');
const {cat, audit} = require('../../tools/audit-battles.cjs');
const {challenge:C, combat, bosses:B, game} = MA;
const report = audit();
// Counts follow the shipped banks, so adding a bank needs no edit here. The floors only catch
// banks that stop loading.
assert.equal(report.ready+report.short,report.assigned);
assert.ok(report.ready>=2203,'chapters ready: '+report.ready);
assert.equal(new Set(report.shortPools.flatMap(p=>p.chapters)).size,report.short);
for (const pool of report.shortPools) {
  assert.equal(pool.questions.length,4);
  for (const chapter of pool.chapters) {
    const [id,n] = chapter.split('/');
    assert.deepEqual(C.draw(id,+n),[]);
    assert.equal(C.ready(id,+n),false);
    assert.deepEqual(C.bank(id,+n).map(q=>q.id),pool.questions);
  }
}

for(const [key,bossWins] of [['calculus',[]],['basic-analysis',['field.calculus']]]) {
  const map=game.summarize(cat,{...game.empty(),bossWins});
  const choices=[map.region(key).suggestions[0],map.game.challenges.find(c=>c.field===key).starter];
  for (const id of choices) {
    const b=map.books.get(id);
    assert.ok(map.canRead(id) && b.playable && b.playable===b.book.stages[0]);
    assert.equal(b.primary,key);
  }
  if(bossWins.length) {
    const book=map.books.get('spivak-com');
    assert.equal(book.next.n,1);
    assert.equal(book.playable.n,2);
  }
}
// Leave only Spivak unexplored. Chapter 1 stays pending while the first button targets 2.
const fallback=game.summarize(cat,{...game.empty(),bossWins:['field.calculus'],
  started:Object.fromEntries(cat.books.filter(b=>b.id!=='spivak-com').map(b=>[b.id,true]))});
assert.deepEqual(fallback.region('basic-analysis').suggestions,['spivak-com']);
assert.equal(fallback.game.challenges.find(c=>c.field==='basic-analysis').starter,'spivak-com');
assert.equal(fallback.books.get('spivak-com').playable.n,2);
const questions = C.draw('stewart',1);
assert.equal(questions.length,5);
assert.throws(()=>C.startChapter(questions.slice(1)));
assert.throws(()=>C.startChapter([...questions,questions[0]]));
assert.throws(()=>C.startChapter([...questions,{...questions[0],id:'alias'}]));
const start = C.startChapter(questions);
assert.equal(C.submitChapter(start,0,'  '),start);
assert.equal(C.submitChapter(start,0,null),start);
// Five distinct correct answers. Extra HP cannot re-deal a solved question.
assert.throws(()=>C.startChapter(questions,{monsterHP:6}));
assert.equal(start.monsterHP,5);
assert.equal(start.playerHP,4);
const miss = C.submitChapter(start,0,'incorrect');
assert.equal(miss.playerHP,3);
assert.equal(miss.monsterHP,5);
assert.equal(miss.queue.at(-1).id,questions[0].id);
const mc=C.bank('stewart',1).find(q=>!q.written);
const retry=C.submitChapter({...start,queue:[mc,questions[1]]},0,'wrong').queue.at(-1);
assert.notEqual(retry.choices.indexOf(mc.answer),mc.choices.indexOf(mc.answer));
assert.deepEqual([...retry.choices].sort(),[...mc.choices].sort());
assert.ok(C.grade(retry,mc.answer));
assert.equal(C.submitChapter(miss,0,'incorrect'),miss);
// Only the missed question returns, after the other four.
let battle = miss, hits = 0;
const asked = [];
while (battle.status === 'active') {
  const before = battle, q = before.queue[0];
  battle = C.submitChapter(before,before.turn,q.answer);
  asked.push(q.id);
  hits++;
  assert.equal(battle.monsterHP,before.monsterHP-1);
  assert.equal(C.submitChapter(battle,before.turn,q.answer),battle);
}
assert.equal(hits,5);
assert.equal(battle.turn,6);
assert.equal(battle.status,'victory');
assert.equal(battle.playerHP,3);
assert.equal(new Set(asked).size,5);
assert.deepEqual(asked.slice(0,5),[...questions.slice(1),questions[0]].map(q=>q.id));
const dead = C.submitChapter(C.submitChapter(C.submitChapter(miss,1,'x'),2,'x'),3,'x');
assert.equal(dead.status,'dead');
assert.equal(dead.playerHP,0);
assert.equal(C.submitChapter(dead,4,'x'),dead);
assert.deepEqual(C.startChapter(questions),start);
// Practice rounds ask five questions.
assert.equal(C.startChapter(questions,{monsterHP:C.roundSize}).monsterHP,5);
for (const [attack,hits] of [[13,4],[17,3],[25,2],[80,2]]) {
  let replay=C.startChapter(questions,{monsterHP:C.replayHits(attack)});
  while(replay.status==='active') replay=C.submitChapter(replay,replay.turn,replay.queue[0].answer);
  assert.equal(replay.turn,hits);
}
for (const key of C.assignments()) {
  const args=key.split('/');
  if (!C.ready(...args)) continue;
  const round=C.draw(...args);
  assert.equal(round.length,5,key);
  assert.equal(new Set(round.map(q=>q.id)).size,5,key);
  for(const group of Map.groupBy(round,C.family).values()) assert.ok(group.length<=2,key);
}
const history=[];
for(let i=0;i<12;i++) {
  const deck=C.draw('spivak-com',2,()=>0.25,history);
  const slopes=deck.filter(q=>q.topic.endsWith('.implicit-slope'));
  assert.ok(slopes.length<=2);
  if(i<2) assert.ok(slopes.every(q=>!history.includes(q.id)));
  history.push(...deck.map(q=>q.id));
}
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
  assert.equal(state.bossHP,combat.bossHP[kind]);
  assert.equal(cfg.attack,B.power(catalog,progress,kind,key).attack);
  while (state.status==='active' || state.status==='choosing') {
    state = state.status==='choosing' ? combat.choose(state,'guard',state.lastAt+1)
      : combat.resolve(state,state.questions[state.index].id,true,state.lastAt+1,()=>0.5);
  }
  assert.equal(state.status,'victory');
  assert.equal(state.correctCount,Math.ceil(combat.bossHP[kind]/cfg.attack));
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
// Books with no chapters cannot be played, so they are outside every boss scope.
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
// The final boss waits for every continent boss, not for every chapter.
const sampleFinal=B.inspect(sample,reading,'final');
assert.equal(sampleFinal.ready,false);
assert.deepEqual(sampleFinal.pendingContinents.map(a=>a.key),MA.world.areasFor(sample).filter(a=>a.fields.includes(one.primary)).map(a=>a.key));
reading={...reading,bossWins:sampleFinal.pendingContinents.map(a=>'continent.'+a.key)};
assert.equal(B.inspect(sample,reading,'final').ready,true);
assert.ok(B.inspect(sample,reading,'final').incomplete.length>0,'unplayed chapters do not block the final boss');
play({id:'final',books:1,covered:true},reading,sample);
console.log('PASS short pools, chapter HP, retries, duplicate inputs, all boss scopes, final gate, persisted first wins');

const loot=MA.loot;
const items=[...loot.catalog(cat).values()];
// One chapter plus the +3 Calculus tome crosses the first replay threshold.
const tome=loot.roll(cat,p,'chapter.calculus',()=>0);
const geared={...tome.progress,weapon:tome.item.id};
const replayCost=progress=>C.replayHits(B.power(cat,progress,'field','calculus').attack);
assert.equal(replayCost(p),4);
assert.equal(replayCost(geared),3);
assert.deepEqual(B.wallet(cat,geared),B.wallet(cat,p));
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
  // Base 10 + level 1, plus the weapon's bonus; no field understanding yet.
  assert.equal(B.encounter(cat,equipped,'field','combinatorics',60).attack,11+item.attack);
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
assert.deepEqual(B.wallet(cat,wealthy),{gold:10800,diamonds:42,bonusXP:5500});
const armorFreeChapter=C.startChapter(C.draw('stewart',1));
assert.equal(armorFreeChapter.playerHP,4);
assert.equal(C.submitChapter(armorFreeChapter,0,'x').playerHP,3);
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

// Understanding: chapters cleared in a field raise that field's attack (2 each, up to 40),
// the level adds up to 20, and prerequisite fields add half their understanding (up to 20).
const U=B.UNDERSTANDING;
const clearIn=(progress,field,count)=>{
  for (const b of cat.books.filter(x=>x.primary===field)) for (const s of b.stages) {
    if (count<=0) return progress;
    if (s.n in (progress.cleared[b.id]||{})) continue;
    progress=game.clearStage(progress,b,s.n); count--;
  }
  return progress;
};
const blank=B.understanding(cat,free,'field','calculus');
assert.deepEqual([blank.base,blank.field,blank.level,blank.synergy,blank.total],[10,0,1,0,11]);
const studied=clearIn(free,'calculus',5);
const five=B.understanding(cat,studied,'field','calculus');
assert.equal(five.chapters,5);
assert.equal(five.field,10);
assert.ok(five.level>blank.level);
const mastered=B.understanding(cat,clearIn(free,'calculus',40),'field','calculus');
assert.equal(mastered.field,U.fieldCap);
assert.ok(mastered.level<=U.levelCap);
assert.equal(B.fullAt(cat,'calculus'),U.fullAt);
// A small field reaches full understanding once all its playable chapters are cleared.
const small=cat.categories.map(c=>c.key).find(k=>B.fullAt(cat,k)>0 && B.fullAt(cat,k)<U.fullAt);
let smallDone=free;
for (const b of cat.books.filter(x=>x.primary===small)) for (const s of b.stages) if (C.ready(b.id,s.n)) smallDone=game.clearStage(smallDone,b,s.n);
assert.equal(B.understanding(cat,smallDone,'field',small).field,U.fieldCap);
// Fields without playable chapters stay out of a continent's average.
const applied=MA.world.areasFor(cat).find(a=>a.fields.some(k=>!B.fullAt(cat,k)));
const studiable=applied.fields.filter(k=>B.fullAt(cat,k));
assert.ok(studiable.length);
let appliedDone=free;
for (const k of studiable) appliedDone=clearIn(appliedDone,k,U.fullAt);
assert.equal(B.understanding(cat,appliedDone,'continent',applied.key).field,U.fieldCap);
// Algebraic topology builds on point-set topology and general algebra.
assert.deepEqual(B.prerequisites(cat,'alg-top').sort(),['general-algebra','point-set']);
const both=clearIn(clearIn(free,'point-set',6),'general-algebra',4);
const synergy=B.understanding(cat,both,'field','alg-top');
assert.equal(synergy.field,0);
assert.equal(synergy.synergy,Math.floor((12+8)/2));
assert.equal(B.understanding(cat,clearIn(clearIn(free,'point-set',40),'general-algebra',40),'field','alg-top').synergy,U.synergyCap);
// More understanding means fewer correct answers to defeat the same boss.
const need=progress=>Math.ceil(combat.bossHP.field/B.power(cat,progress,'field','calculus').attack);
assert.ok(need(free)>=25);
assert.ok(need(clearIn(free,'calculus',20))<=need(studied));
assert.ok(need(clearIn(free,'calculus',20))<=8);
// Continent and final bosses average their fields' understanding.
const island=MA.world.areasFor(cat).find(a=>a.key==='tutorial');
const oneField=B.understanding(cat,clearIn(free,island.fields[0],20),'continent','tutorial');
assert.equal(oneField.field,Math.round(40/island.fields.length));
assert.equal(oneField.synergy,0);
console.log('PASS understanding: field chapters, level, prerequisite synergy, caps, fewer answers');

// No seals and no answer floor: a fight ends by HP alone. When the deck runs out,
// questions missed in the last lap come back first.
const smallDeck={bossId:'field.proofs',kind:'field',requiredBooks:['stewart'],attack:10,bossHP:50,
  questions:['a','b','c'].map(id=>({id:'q-'+id,bookId:'stewart',seconds:60}))};
let lapState=combat.start(smallDeck,0);
lapState=combat.resolve(lapState,'q-a',false,1);
lapState=combat.resolve(lapState,'q-b',true,2,()=>0.5);
lapState=combat.resolve(lapState,'q-c',true,3,()=>0.5);
assert.equal(lapState.status,'active');
assert.equal(lapState.lap,2);
assert.equal(lapState.questions[lapState.index].id,'q-a');
while (lapState.status==='active') lapState=combat.resolve(lapState,lapState.questions[lapState.index].id,true,lapState.lastAt+1,()=>0.5);
assert.equal(lapState.status,'victory');
assert.equal(lapState.correctCount,5);
assert.equal(lapState.playerHP,80);
// A missed final question is not asked twice in a row.
let repeat=combat.start({...smallDeck,questions:smallDeck.questions.slice(0,2)},0);
repeat=combat.resolve(repeat,'q-a',true,1,()=>0.5);
repeat=combat.resolve(repeat,'q-b',false,2);
assert.notEqual(repeat.questions[repeat.index].id,'q-b');
let doomed=combat.start(smallDeck,0);
for (let i=0;i<5;i++) doomed=combat.resolve(doomed,doomed.questions[doomed.index].id,false,doomed.lastAt+1);
assert.equal(doomed.status,'dead');
console.log('PASS boss decks recycle, missed questions return first, HP alone decides the fight');
const clean=B.restore(cat,forged);
assert.deepEqual(clean.purchases,[]);
assert.equal(clean.armor,undefined);
assert.equal(B.restore(cat,free),free);
assert.deepEqual(B.restore(cat,{...worn,purchases:['infinity','induction','vector']}),worn);
assert.deepEqual(B.restore(cat,worn),worn);
assert.equal(B.wallet(cat,{...clean,bossWins:wealthy.bossWins}).gold,16500);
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
