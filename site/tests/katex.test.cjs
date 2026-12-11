'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const MA={};global.MA=MA;
new Function('MA',fs.readFileSync(path.join(root,'js/math-text.js'),'utf8'))(MA);
const katex=require('../vendor/katex/katex.min.js');
assert.equal(katex.version,'0.19.1');
const tex=MA.mathText;
const fixtures=[
 '\\(C_n\\cong\\mathbb Z/n\\mathbb Z\\)',
 '한국어 \\(\\operatorname{Gal}(\\mathbb F_{p^n}/\\mathbb F_p)\\) English',
 '\\[\\frac{1}{2}+\\int_0^1x\\,dx\\]',
 '\\(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\)',
 '\\(\\{x\\mid |x|\\le 1\\}\\)'
];
for(const s of fixtures){const parts=tex.texParts(s,true);assert.equal(parts.map(p=>p.raw??p.text).join(''),s);
 for(const p of parts.filter(p=>p.kind==='tex'))assert.match(katex.renderToString(p.tex,tex.options(p.display)),/katex-mathml/);}
assert.throws(()=>tex.texParts('\\(x',true));
assert.throws(()=>tex.texParts('\\)',true));
assert.throws(()=>katex.renderToString('\\frac{1}{',tex.options(false)));
for(const s of ['\\href{https://example.org}{x}','\\includegraphics{https://example.org/x.png}'])assert.doesNotMatch(katex.renderToString(s,{...tex.options(false),strict:'ignore',throwOnError:false}),/<(?:a|img)\b/);
require('../js/challenge.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const m of html.matchAll(/<script src="questions\/([\w-]+)\.js"><\/script>/g)){
 if(m[1]==='boss-classification'||m[1]==='question-kinds')continue;
 require('../questions/'+m[1]+'.js');
}
let count=0,legacy=0;const failures=[];
for(const q of MA.challenge.allQuestions()){
 let n=0;
 for(const [name,value] of [['prompt',q.prompt],['why',q.why],...q.choices.map((x,i)=>['choice '+i,x])]){
  try{for(const p of tex.texParts(value,true).filter(p=>p.kind==='tex')){katex.renderToString(p.tex,tex.options(p.display));count++;n++;}}
  catch(e){failures.push(q.id+' '+name+': '+e.message);}
 }
 if(!n)legacy++;
}
assert.deepEqual(failures,[]);
console.log({explicitFormulas:count,questionsWithoutExplicitTeX:legacy});
