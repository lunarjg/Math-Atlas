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
// Banks load in the order tools/bank-sources.cjs gives: the core banks it lists, then every chapter
// bank by name. A new bank is added by dropping its data file in, with no other file to edit; the
// page gets it from the bank build (tools/build-banks.cjs) and never lists question files itself.
const fs = require('node:fs'), path = require('node:path');
const sourcesList = require('../../tools/bank-sources.cjs');
const listed = sourcesList.questionFiles().map(f => path.basename(f, '.js'));
const shippedFiles = fs.readdirSync(path.join(__dirname, '..', 'questions')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
assert.deepEqual([...listed].sort(), [...shippedFiles].sort(), 'every question file loads exactly once');
assert.equal(new Set(listed).size, listed.length);
assert.equal(listed.at(-1), 'boss-classification', 'the boss manifest loads after every bank');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
assert.ok(!/<script src="(?:questions\/|js\/quiz-en-)/.test(html), 'the page loads question text through the bank build, not script tags');
assert.ok(html.indexOf('banks/manifest.js') > html.indexOf('js/challenge.js') && html.indexOf('js/banks.js') > html.indexOf('banks/manifest.js'),
  'the bank manifest and loader follow the question engine');
// Each chapter bank registers only its own topics and chapters, so their order changes nothing.
// The first five banks extend core chapters and stay as they are; no other bank may.
const extending = new Set(['diff-geom-chapters-01', 'diff-geom-chapters-02', 'general-algebra-chapters-01', 'general-algebra-chapters-02', 'point-set-chapters-01']);
for (const n of sourcesList.chapterBanks().filter(n => !extending.has(n)))
  assert.ok(!/\bsupplement\(/.test(fs.readFileSync(path.join(__dirname, '..', 'questions', n + '.js'), 'utf8')), n + ' may not extend another bank');
for (const name of listed.filter(n => n !== 'boss-classification')) require('../questions/' + name + '.js');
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
    // A monster asks up to ten questions; a chapter with fewer uses all of its distinct ones.
    if (bank.length >= 5) assert.ok(round.length >= 5 && round.length <= Math.min(10, bank.length), b.id + '/' + s.n);
    else assert.equal(round.length, 0);
    assert.equal(new Set(round.map(q => q.id)).size, round.length);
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
assert.equal(df.length,44);
assert.equal(fr.length,26);
assert.ok(fr.every(q=>df.some(d=>d.id===q.id)));
for(let seed=1;seed<=40;seed++){
  let state=seed;
  const rng=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const a=MA.challenge.draw('df',3,rng);
  assert.equal(a.length,10);
  assert.equal(new Set(a.map(q=>q.topic)).size,4);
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
// Full-width digits and signs from mobile IMEs grade like ASCII input.
assert.ok(api.grade(int,'１２'));assert.ok(api.grade(frac,'２／１２'));assert.ok(api.grade(frac,'－１/－６'));
const setQ=api.bank('hatcher',3).find(q=>q.id==='at.cohomology.sphere');
const vectorQ=api.bank('df',12).find(q=>q.id==='module.pid.smithvec');
assert.ok(api.grade(setQ,'{4,0}'));assert.ok(api.grade(setQ,'{0,4,4}'));assert.ok(!api.grade(setQ,'{0,3}'));assert.ok(!api.grade(setQ,'[0,4]'));
assert.ok(api.grade(vectorQ,'[1,30,30]'));assert.ok(api.grade(vectorQ,'(01, +30, 30)'));assert.ok(!api.grade(vectorQ,'(30,1,30)'));assert.ok(!api.grade(vectorQ,'(1,30)'));
assert.ok(!api.grade(vectorQ,'(1,30,30,0)'));assert.ok(!api.grade(vectorQ,'(1,30,30);alert(1)'));
assert.ok(api.grade(vectorQ,'（1，30，30）'));
const emptySet={written:{type:'integer-set'},answer:'{}'};assert.ok(api.grade(emptySet,'∅'));assert.ok(api.grade(emptySet,'{}'));assert.ok(!api.grade(emptySet,''));
// Twelve questions for a ten-question monster: a recently seen duplicate is the one left out.
api.registerTopic('test.duplicate',[1,2,3,4,5,6,7,8,9,10,11,12].map(i=>({id:'test.duplicate.q'+i,language:'en',difficulty:1,prompt:i===1?literal+'1':'other '+i,choices:['correct','wrong','other'],answerIndex:0,why:'test'})));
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

// Kinds: authored kinds are kept; a round mixes kinds and includes a definition when it can.
const kindCount = { authored: 0, inferred: 0 }, byKind = {};
for (const q of allQuestions.values()) {
  const k = api.kindOf(q);
  assert.ok(api.KINDS.includes(k), 'Unknown kind for ' + q.id);
  kindCount[api.kindSource(q)]++; byKind[k] = (byKind[k] || 0) + 1;
}
assert.ok(kindCount.authored >= 900, 'authored kinds are loaded');
assert.equal(api.kindOf({ id: 'depth.energy.q01', topic: 'depth.energy', prompt: 'x' }), 'definition');
let withDefinition = 0, roundsWithDefinitionAvailable = 0, mixed = 0, rounds = 0;
for (const key of api.assignments()) {
  const [b, n] = key.split('/');
  if (b === 'fixture') continue;
  const pool = api.bank(b, Number(n)), kindsInPool = new Set(pool.map(api.kindOf));
  let state = 7;
  const rng = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
  const round = api.draw(b, Number(n), rng);
  rounds++;
  const kinds = new Set(round.map(api.kindOf));
  if (kindsInPool.has('definition') && round.length > api.chapterTopics(b, Number(n)).length) {
    roundsWithDefinitionAvailable++;
    if (kinds.has('definition')) withDefinition++;
  }
  if (round.length <= api.chapterTopics(b, Number(n)).length || kinds.size >= Math.min(2, kindsInPool.size)) mixed++;
  for (const q of round) {
    const source = pool.find(x => x.id === q.id);
    assert.ok(source, 'Round question outside its chapter bank: ' + q.id);
    assert.deepEqual([...q.choices].sort(), [...source.choices].sort(), 'Shuffling keeps the choices: ' + q.id);
  }
}
assert.equal(withDefinition, roundsWithDefinitionAvailable, 'every round with a free slot includes a definition when the chapter has one');
assert.equal(mixed, rounds, 'every round mixes kinds when the chapter has more than one');
console.log({ kinds: kindCount, byKind, roundsWithDefinitionAvailable, rounds });

// Every shipped question ID must be explicitly classified. Future questions require an
// author-time manifest decision, even if the decision is chapter-only pending review.
require('../questions/boss-classification.js');
const boss=MA.bossQuestions;
const shipped=api.allQuestions().filter(q=>!q.topic.startsWith('test.'));
assert.equal(boss.classifiedIds().length,shipped.length);
const classified=new Set(boss.classifiedIds());
const exact=new Map(), idRoles={chapter:0,shared:0,synthesis:0};
for(const q of shipped){
  assert.ok(classified.has(q.id),'Missing classification: '+q.id);
  const e=boss.eligibility(q.id);
  assert.ok(['chapter','shared','synthesis'].includes(e.role));
  assert.ok(e.eligibleFor.includes('chapter'));
  assert.equal(e.eligibleFor.includes('fieldBoss'),e.role!=='chapter');
  assert.equal(e.eligibleFor.includes('continentBoss'),e.role!=='chapter');
  idRoles[e.role]++;
  if(exact.has(q.prompt)){
    const prior=exact.get(q.prompt);
    assert.equal(prior.canonicalId,e.canonicalId,'Exact-prompt alias: '+q.id);
    assert.equal(prior.role,e.role,'Alias role: '+q.id);
  }else exact.set(q.prompt,e);
  assert.ok(api.grade(q,q.answer));
}
assert.equal(new Set([...exact.values()].map(e=>e.canonicalId)).size,exact.size);
assert.equal(boss.eligibility('unregistered.question').role,'unclassified');
assert.ok(!boss.eligibility('unregistered.question').eligibleFor.includes('fieldBoss'));
assert.equal(boss.eligibility('constructor').canonicalId,'constructor');
const distinctRoles={chapter:0,shared:0,synthesis:0};
for(const e of exact.values())distinctRoles[e.role]++;
// docs/BOSS_QUESTION_COVERAGE.json is a snapshot that tools/question-counts.cjs refreshes after
// banks merge, so a question-bank PR need not edit it. Only its shape is checked here.
const report=require('../../docs/BOSS_QUESTION_COVERAGE.json');
assert.ok(report.summary.registeredIds>0&&report.summary.registeredIds<=shipped.length);
assert.deepEqual(Object.keys(report.summary.rolesById),Object.keys(idRoles));
assert.deepEqual(Object.keys(report.summary.distinctRole),Object.keys(distinctRoles));
// Recompute against the actual world area membership, including tutorial's fallback fields.
global.window=global;
require('../js/util.js');
require('../js/world.js');
require('../js/game.js');
const prepared=MA.game.prepare(cat);
const actualAreas=MA.world.areasFor(prepared);
const coverage=boss.coverage(prepared,actualAreas);
assert.equal(coverage.byBook.length,prepared.books.length);
assert.deepEqual(coverage.areas.map(a=>a.key),actualAreas.map(a=>a.key));
for(const row of coverage.byBook)assert.ok(row.coveredChapters<=row.totalChapters&&row.synthesis<=row.candidates,row.id);
const byBook=new Map(cat.books.map(b=>[b.id,b]));
for(const b of cat.books){
  const pool=boss.bookPool(b),allowed=new Set(b.stages.flatMap(s=>(api.bank(b.id,s.n)||[]).map(q=>q.id)));
  assert.equal(new Set(pool.map(q=>boss.eligibility(q.id).canonicalId)).size,pool.length);
  assert.ok(pool.every(q=>allowed.has(q.id)&&boss.isCandidate(q)));
}
for(const area of actualAreas){
  const books=prepared.books.filter(b=>area.fields.includes(b.primary));
  const a=boss.allocate(books),selected=new Set(a.allocated.map(x=>x.canonicalId));
  assert.equal(selected.size,a.allocated.length);
  assert.equal(a.allocated.length+a.missing.length,books.length);
  assert.equal(a.allocated.length,coverage.areas.find(x=>x.key===area.key).matchedBooks);
  for(const item of a.allocated)assert.ok(boss.bookPool(byBook.get(item.bookId)).some(q=>q.id===item.questionId));
  assert.ok(a.empty.every(id=>a.missing.includes(id)));
}
// Oversubscribed topic: no question may clear more than one book.
const baseTopic='group.normal';
const fixtureBooks=Array.from({length:30},(_,i)=>({id:'boss-fixture-'+i,stages:[{n:1}]}));
for(const b of fixtureBooks)api.assignTopics(b.id,1,[baseTopic]);
const poolSize=boss.bookPool(fixtureBooks[0]).length;
assert.ok(poolSize>0);
const allocation=boss.allocate(fixtureBooks);
assert.equal(allocation.allocated.length,poolSize);
assert.equal(allocation.missing.length,fixtureBooks.length-poolSize);
assert.equal(new Set(allocation.allocated.map(a=>a.canonicalId)).size,poolSize);
console.log({bossClassification:distinctRoles,booksWithCandidates:report.summary.booksWithCandidates});
