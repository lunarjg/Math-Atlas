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
// Test the same registry implementation in isolation so this check still works
// when fewer than two real written questions remain untranslated.
const vm=require('node:vm');
const a={id:'fixture.stale',prompt:'Original prompt',why:'Original reason',choices:[]};
const b={id:'fixture.fresh',prompt:'Original prompt',why:'Original reason',choices:[]};
const fixture={challenge:{allQuestions:()=>[a,b]}};
const registryPath=path.join(__dirname,'../js/quiz-english.js');
vm.runInNewContext(fs.readFileSync(registryPath,'utf8'),{MA:fixture,console},{filename:registryPath});
const F=fixture.quizEnglish;
F.register({
  [a.id]:{source:[a.prompt+' (edited)',a.why],en:['Stale prompt','Stale reason']},
  [b.id]:{source:[b.prompt,b.why],en:['Fresh prompt','Fresh reason']}
});
assert.equal(F.has(a),false);
assert.equal(F.get(b,'prompt',b.prompt,true),'Fresh prompt');
assert.deepEqual(Array.from(F.problems(),x=>x.reason),['stale source text']);
console.log('PASS english files',listed.length-1,{total,english});
