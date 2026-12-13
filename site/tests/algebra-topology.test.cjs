// Audit the shipped catalog, including chapters without content. No fixtures or network.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {cat} = require('../../tools/audit-battles.cjs');
const html = fs.readFileSync(require.resolve('../index.html'),'utf8');
for (const [,file] of html.matchAll(/src="(js\/quiz-en[\w-]+\.js)"/g)) require('../'+file);
const {challenge:C, game, quizEnglish:en} = MA;
const fields = new Set([...MA.world.areasFor(cat).find(a=>a.key==='algebra').fields,
  'intro-linear','point-set','alg-top','geom-top','diff-top']);
const questions=new Set();
let ready=0, pending=0, xp=0, progress=game.empty();
for (const book of cat.books.filter(b=>fields.has(b.primary))) {
  for (const stage of book.stages) {
    const args=[book.id,stage.n], pool=C.bank(...args);
    if (!pool?.length) {
      assert.equal(C.ready(...args),false);
      pending++;
      continue;
    }
    assert.ok(C.ready(...args),args.join('/'));
    ready++;
    for (const q of pool) questions.add(q);
    const deck=C.draw(...args,()=>0.73);
    // A deck holds up to ten distinct questions; a monster always takes ten correct answers.
    assert.ok(deck.length>=5 && deck.length<=10,args.join('/'));
    assert.equal(new Set(deck.map(q=>q.id)).size,deck.length);
    assert.equal(new Set(deck.map(q=>q.prompt)).size,deck.length);
    assert.equal(new Set(deck.map(q=>en.get(q,'prompt',q.prompt,true))).size,deck.length,args.join('/'));
    let battle=C.startChapter(deck);
    while (battle.status==='active') battle=C.submitChapter(battle,battle.turn,battle.queue[0].answer);
    assert.equal(battle.turn,10);
    assert.equal(battle.status,'victory');
    progress=game.clearStage(progress,book,stage.n);
    progress=game.clearStage(progress,book,stage.n);
    xp+=stage.xp;
  }
}
for (const q of questions) {
  assert.ok(en.has(q),q.id);
  const choices=q.choices.map(c=>en.get(q,'choice',c,true));
  assert.equal(new Set(choices).size,choices.length,q.id);
  for (const s of [en.get(q,'prompt',q.prompt,true),en.get(q,'why',q.why,true),...choices])
    assert.ok(s.trim() && !/[가-힣]/u.test(s),q.id);
  assert.ok(C.grade(q,q.answer),q.id);
  for (const c of q.choices) assert.equal(C.grade(q,c),c===q.answer,q.id);
}
const after=game.summarize(cat,game.load({getItem:()=>JSON.stringify(progress)}));
assert.equal(after.bookXP,xp);
assert.equal(after.wallet.gold,50*ready);
// Counts follow the shipped banks; the floors only catch banks that stop loading.
const stages=cat.books.filter(b=>fields.has(b.primary)).reduce((n,b)=>n+b.stages.length,0);
assert.deepEqual([fields.size,ready+pending],[14,stages]);
assert.ok(ready>=587&&questions.size>=2572,JSON.stringify({ready,questions:questions.size}));
assert.deepEqual([fields.size,ready,pending,questions.size],[14,589,577,2590]);
console.log('PASS algebra and topology', {ready,pending,bilingual:questions.size,xp,gold:after.wallet.gold});
