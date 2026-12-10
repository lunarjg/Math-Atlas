// Check every tutorial chapter against its shipped offline bank.
'use strict';
const assert = require('node:assert/strict');
global.MA = {};
require('../js/challenge.js');
const cat = require('../../catalog.json');
const catalogStages = new Map(cat.books.map(b => [b.id, new Set(b.stages.map(s => s.n))]));
const assign = MA.challenge.assign;
MA.challenge.assign = (book, first, topics) => {
  for (const [i, topic] of topics.trim().split(/\s+/).entries()) {
    if (topic !== '-') assert.ok(catalogStages.get(book)?.has(first + i), 'Unknown chapter ' + book + '/' + (first + i));
  }
  assign(book, first, topics);
};
for (const name of ['calculus', 'discrete', 'vanlint', 'equations', 'probability', 'proofs', 'group-theory', 'core-algebra', 'core-topology', 'core-advanced', 'core-analysis', 'core-geometry-number', 'core-manifolds', 'core-abstract', 'core-foundations']) require('../questions/' + name + '.js');
const tutorial = new Set(cat.categories.filter(field => field.tutorial).map(field => field.key));
let covered = 0, tutorialStages = 0, tutorialBooks = 0, playableBooks = 0;
const prompts = new Set();
for (const b of cat.books) {
  const required = b.categories.some(key => tutorial.has(key));
  if (required) tutorialBooks++;
  if (b.stages.some(s => MA.challenge.bank(b.id, s.n))) playableBooks++;
  for (const s of b.stages) {
    const bank = MA.challenge.bank(b.id, s.n);
    if (required) {
      tutorialStages++;
      assert.ok(bank, 'Missing tutorial chapter ' + b.id + '/' + s.n);
    }
    if (b.categories[0] === 'combinatorics') assert.ok(bank, 'Missing island chapter ' + b.id + '/' + s.n);
    if (!bank) continue;
    covered++;
    assert.ok(bank.length >= 3);
    bank.forEach(q => prompts.add(q.prompt));
    const round = MA.challenge.draw(b.id, s.n);
    assert.ok([2, 3].includes(round.length));
    assert.equal(new Set(round.map(q => q.prompt)).size, round.length);
    for (const q of round) {
      assert.ok(bank.some(source => source.prompt === q.prompt));
      if(q.written){assert.equal(q.choices.length,0);assert.ok(MA.challenge.grade(q,q.answer));assert.ok(!MA.challenge.grade(q,'not a number'));}
      else assert.equal(q.choices.filter(option => option === q.answer).length, 1);
    }
  }
}
assert.equal(MA.challenge.draw('unknown', -1).length, 0);
for (const key of MA.challenge.assignments()) {
  const [book,n]=key.split('/');
  assert.ok(catalogStages.get(book)?.has(Number(n)), 'Unknown chapter '+key);
}
assert.ok(covered >= 643 && prompts.size >= 1660);
const df=MA.challenge.bank('df',3), fr=MA.challenge.bank('fraleigh',14);
assert.equal(df.length,39);
assert.equal(fr.length,26);
assert.ok(fr.every(q=>df.some(d=>d.id===q.id)));
for(let seed=1;seed<=40;seed++){
  let state=seed;
  const rng=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const a=MA.challenge.draw('df',3,rng);
  assert.equal(a.length,3);
  assert.equal(new Set(a.map(q=>q.topic)).size,3);
  assert.equal(new Set(MA.challenge.draw('fraleigh',14,rng).map(q=>q.topic)).size,2);
}
const api=MA.challenge;
api.assignTopics('fixture',1,['group.normal','group.quotient'],{minDifficulty:2,maxDifficulty:3});
assert.ok(api.bank('fixture',1).every(q=>q.difficulty>=2 && q.difficulty<=3));
const rejects=f=>{let failed=false;try{f()}catch{failed=true}assert.ok(failed)};
rejects(()=>api.assignTopics('fixture',1,['group.normal']));
rejects(()=>api.assignTopics('fixture',2,['unknown']));
rejects(()=>api.assignTopics('fixture',2,['group.normal','group.normal']));

rejects(()=>api.assignTopics('fixture',2,['group.normal'],{minDifficulty:0}));
const literal='\\(\\lvert G\\rvert=4\\), |G|';
api.registerTopic('test.literal',[1,2,3].map(i=>({id:'test.literal.q'+i,language:'en',difficulty:i,prompt:literal+i,choices:['correct','wrong','other'],answerIndex:0,why:'test'})));
api.assignTopics('fixture',3,['test.literal']);
rejects(()=>api.assignTopics('fixture',5,['test.literal'],{minDifficulty:3}));
assert.equal(api.bank('fixture',3)[0].prompt,literal+'1');

// Shared question IDs avoid immediate repetition across chapters.
const seen=[];
for(let i=0;i<3;i++){
  const round=api.draw('fraleigh',5,()=>0.1,seen);
  assert.ok(round.every(q=>!seen.includes(q.id)) || seen.length+round.length>api.bank('fraleigh',5).length);
  seen.push(...round.map(q=>q.id));
}
const earlier=api.draw('munkres',3,()=>0.1);
const later=api.draw('armstrong',3,()=>0.1,earlier.map(q=>q.id));
assert.ok(later.every(q=>!earlier.some(r=>r.id===q.id)));
const int=api.bank('df',12).find(q=>q.id==='module.pid.smith');
const frac=api.bank('conway',4).find(q=>q.id==='cx.cauchy.derivative');
assert.ok(api.grade(int,' +012 '));assert.ok(!api.grade(int,'12.0'));assert.ok(!api.grade(int,'12/1'));
assert.ok(api.grade(frac,'2/12'));assert.ok(api.grade(frac,'-1/-6'));
assert.ok(!api.grade(frac,'0.1666667'));assert.ok(!api.grade(frac,'1/0'));assert.ok(!api.grade(frac,'1/6;alert(1)'));
assert.ok(!api.grade(frac,'1'.repeat(129)));assert.ok(!api.grade(frac,''));
const setQ=api.bank('hatcher',3).find(q=>q.id==='at.cohomology.sphere');
const vectorQ=api.bank('df',12).find(q=>q.id==='module.pid.smithvec');
assert.ok(api.grade(setQ,'{4,0}'));assert.ok(api.grade(setQ,'{0,4,4}'));assert.ok(!api.grade(setQ,'{0,3}'));assert.ok(!api.grade(setQ,'[0,4]'));
assert.ok(api.grade(vectorQ,'[1,30,30]'));assert.ok(api.grade(vectorQ,'(01, +30, 30)'));assert.ok(!api.grade(vectorQ,'(30,1,30)'));assert.ok(!api.grade(vectorQ,'(1,30)'));
assert.ok(!api.grade(vectorQ,'(1,30,30,0)'));assert.ok(!api.grade(vectorQ,'(1,30,30);alert(1)'));
const emptySet={written:{type:'integer-set'},answer:'{}'};assert.ok(api.grade(emptySet,'∅'));assert.ok(api.grade(emptySet,'{}'));assert.ok(!api.grade(emptySet,''));
api.registerTopic('test.duplicate',[1,2,3].map(i=>({id:'test.duplicate.q'+i,language:'en',difficulty:i,prompt:i===1?literal+'1':'other '+i,choices:['correct','wrong','other'],answerIndex:0,why:'test'})));
api.assignTopics('fixture',4,['test.duplicate']);
assert.ok(api.draw('fixture',4,()=>0.1,['test.literal.q1']).every(q=>q.id!=='test.duplicate.q1'));
const allQuestions=new Map();
for(const key of api.assignments()){
  const [b,n]=key.split('/');
  if(b==='fixture')continue;
  for(const q of api.bank(b,Number(n)))allQuestions.set(q.id,q);
}
for(const q of allQuestions.values()){
  assert.ok(api.grade(q,q.answer),'Correct answer rejected: '+q.id);
  assert.ok(!api.grade(q,'__invalid__'),'Invalid answer accepted: '+q.id);
  if(!q.written){
    assert.equal(q.choices.filter(x=>x===q.answer).length,1);
    for(const wrong of q.choices.filter(x=>x!==q.answer))assert.ok(!api.grade(q,wrong),'Distractor accepted: '+q.id);
  }
  assert.ok(q.why.trim().length>0);
}
console.log({ tutorialBooks, tutorialStages, playableBooks, covered, distinctPrompts: prompts.size });
