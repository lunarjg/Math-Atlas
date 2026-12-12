// Every English translation file must be loaded by the page and match the current
// Korean source exactly. A mismatch is skipped at runtime, so CI has to catch it here.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
require('../../tools/audit-battles.cjs');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const listed=[...html.matchAll(/<script src="js\/(quiz-en[\w-]*\.js)"><\/script>/g)].map(m=>m[1]);
const onDisk=fs.readdirSync(path.join(__dirname,'../js')).filter(f=>/^quiz-en.*\.js$/.test(f)&&f!=='quiz-english.js');
assert.equal(listed[0],'quiz-english.js','quiz-english.js must load before translation files');
for (const file of onDisk) assert.ok(listed.includes(file),'site/js/'+file+' is not listed in index.html');
for (const file of listed) require('../js/'+file);
const E=MA.quizEnglish;
assert.deepEqual(E.problems(),[],'stale or invalid English rows:\n'+E.problems().slice(0,20).map(x=>x.id+' '+x.reason).join('\n'));
const {total,english}=E.counts();
// A stale row is skipped without hiding the rows after it.
const [a,b]=MA.challenge.allQuestions().filter(q=>!E.has(q)&&q.choices.length===0);
E.register({
  [a.id]:{source:[a.prompt+' (edited)',a.why],en:['Stale prompt','Stale reason']},
  [b.id]:{source:[b.prompt,b.why],en:['Fresh prompt','Fresh reason']}
});
assert.equal(E.has(a),false);
assert.equal(E.get(b,'prompt',b.prompt,true),'Fresh prompt');
assert.deepEqual(E.problems().map(x=>x.reason),['stale source text']);
console.log('PASS english files',listed.length-1,{total,english});
