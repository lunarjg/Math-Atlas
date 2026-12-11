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

const migrations=[
 ['Gal(F₈₁/F₃)','\\operatorname{Gal}(\\mathbb F_{81}/\\mathbb F_3)'],
 ['C₂×C₂','C_2\\times C_2'],['Lᴴ','L^{H}'],
 ['ℤ/12ℤ','\\mathbb Z/12\\mathbb Z'],['n/gcd(n,k)','\\frac{n}{\\gcd(n,k)}'],
 ['Ext¹_ℤ','\\operatorname{Ext}^1_{\\mathbb Z}'],['x^16','x^{16}'],['C_G','C_{G}'],
 ['F₂₅','F_{25}'],['xₙ²','x_{n}^{2}'],['ℝP²','\\mathbb{R}P^{2}']
];
for(const [raw,expected] of migrations){
 const spans=tex.migratedParts(raw,true);
 assert.equal(spans.map(p=>p.raw??p.text).join(''),raw);
 assert.equal(spans.length,1,raw);assert.equal(spans[0].tex,expected,raw);
 assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);
}

assert.equal(tex.writtenTex({written:{type:'rational'},answer:'-1/6'}),'-\\frac{1}{6}');
assert.equal(tex.writtenTex({written:{type:'integer-set'},answer:'{0,2}'}),'\\{0,2\\}');
assert.equal(tex.writtenTex({written:{type:'integer-vector'},answer:'(1,2,1)'}),'(1,2,1)');
assert.equal(tex.writtenTex({written:{type:'rational'},answer:'1/0'}),null);
assert.ok(tex.cyclicNotation({topic:'group.cyclic',prompt:'C₁₂',choices:[],why:''}));
assert.ok(!tex.cyclicNotation({topic:'group.action',prompt:'C_G(x)',choices:[],why:''}));
assert.ok(!tex.cyclicNotation({topic:'at.homology',prompt:'Cₙ',choices:[],why:''}));
require('../js/challenge.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const m of html.matchAll(/<script src="questions\/([\w-]+)\.js"><\/script>/g)){
 if(m[1]==='boss-classification'||m[1]==='question-kinds')continue;
 require('../questions/'+m[1]+'.js');
}
let count=0,converted=0,legacy=0;const failures=[];
for(const q of MA.challenge.allQuestions()){
 let n=0;
 for(const [name,value] of [['prompt',q.prompt],['why',q.why],['answer',q.answer],...q.choices.map((x,i)=>['choice '+i,x])]){
  try{const spans=tex.migratedParts(value,true);assert.equal(spans.map(p=>p.raw??p.text).join(''),value);for(const p of spans.filter(p=>p.kind==='tex')){katex.renderToString(p.tex,tex.options(p.display));if(p.converted)converted++;else count++;n++;}}
  catch(e){failures.push(q.id+' '+name+': '+e.message);}
 }
 const written=tex.writtenTex(q);if(written!==null){try{katex.renderToString(written,tex.options(false));}catch(e){failures.push(q.id+' written answer: '+e.message);}}
 if(!n)legacy++;
}
assert.deepEqual(failures,[]);
console.log({explicitFormulas:count,migratedFormulaSpans:converted,questionsWithoutConvertedOrExplicitTeX:legacy});
