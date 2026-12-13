// Check the authored bilingual records, their catalog scope, and the real draw path.
'use strict';
const assert=require('node:assert/strict');
const {cat}=require('../../tools/audit-battles.cjs');
require('../js/quiz-english.js');
const {challenge:C,coast,quizEnglish:english,bosses,game}=MA;
const fields=['basic-analysis','point-set','diff-geom','general-algebra','combinatorics'];
assert.deepEqual([...coast.fields.keys()],fields);
const added=C.allQuestions().filter(q=>/^(coast|north)\./.test(q.id));
for (const prompt of [q=>q.prompt,q=>english.get(q,'prompt',q.prompt,true)]) {
  assert.equal(new Set(added.map(prompt)).size,added.length);
}
for (const q of added) {
  assert(english.has(q),q.id);
  assert(C.grade(q,q.answer));
  assert(!C.grade(q,''));
  for (const choice of q.choices) assert.equal(C.grade(q,choice),choice===q.answer);
  if (q.choices.length===2) {
    assert.deepEqual(q.choices,['참','거짓']);
    assert.equal(english.get(q,'choice',q.answer,true),q.answer==='참'?'True':'False');
    assert(!MA.bossQuestions.isCandidate(q));
  }
}
for (const b of cat.books.filter(b=>!fields.includes(b.primary))) {
  for (const stage of b.stages)
    assert(!(C.bank(b.id,stage.n)||[]).some(q=>/^(coast|north)\./.test(q.id)),b.id);
}
for (const [key,{size,topics,anchors}] of coast.fields) {
  const qs=added.filter(q=>topics.includes(q.topic));
  assert.equal(qs.length,size);
  assert(size>=100 && topics.length>=20,key);
  for(const [topic,keys] of anchors) for(const k of keys) {
    const [id,n]=k.split('/'),book=cat.byId.get(id);
    assert.equal(book.primary,key,k);
    assert(book.stages.some(s=>s.n===+n),k);
    if(C.ready(id,n))assert(C.chapterTopics(id,n).includes(topic));
  }
  const count=test=>qs.filter(test).length;
  const stats={written:count(q=>q.written),choice:count(q=>q.choices.length>=3),binary:count(q=>q.choices.length===2)};
  assert(stats.written>=30 && stats.choice>=10 && stats.binary>=20,key);
  assert.equal(count(q=>q.answer==='참'),count(q=>q.answer==='거짓'));
  assert(count(q=>C.kindOf(q)==='definition')>=10);
  for (const level of [1,2,3]) assert(count(q=>q.difficulty===level)>=10);
  const seen=new Set();
  for (let i=0;i<10;i++) {
    const round=coast.draw(key);
    assert.equal(round.length,5);
    assert.equal(new Set(round.map(q=>q.topic)).size,5);
    assert(!round.some(q=>seen.has(q.id)));
    for(const q of round)seen.add(q.id);
    if(!i) {
      assert.deepEqual(new Set(round.map(q=>q.difficulty)),new Set([1,2,3]));
      assert(round.some(q=>q.written)&&round.some(q=>q.choices.length===2)&&round.some(q=>q.choices.length>=3));
    }
  }
  const candidates=cat.books.filter(b=>b.primary===key).flatMap(MA.bossQuestions.bookPool);
  assert.equal(new Set(candidates.filter(q=>q.topic.startsWith('coast.'+key+'.mastery')).map(q=>q.id)).size,6);
  const info=bosses.inspect(cat,game.empty(),'field',key);
  // cartan has no chapters, so it is outside the boss scope and does not block basic analysis.
  assert(!info.books.some(b=>b.id==='cartan'));
  {
    for (const seed of [0,.33,.99]) {
      const cfg=bosses.encounter(cat,game.empty(),'field',key,60,()=>seed);
      assert(cfg.questions.slice(0,15).filter(q=>q.difficulty===3).length>=6,key);
      // Every book that has reviewed boss questions is represented, directly or through a shared question.
      const dealt=new Set(cfg.questions.map(q=>MA.bossQuestions.eligibility(q.id).canonicalId));
      for (const b of info.books) {
        const pool=MA.bossQuestions.bookPool(b);
        if (pool.length) assert(pool.some(q=>dealt.has(MA.bossQuestions.eligibility(q.id).canonicalId)),b.id);
      }
    }
  }
  console.log('PASS',key,size,stats);
}
