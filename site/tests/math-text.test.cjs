'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const MA={};
new Function('MA',fs.readFileSync(path.join(__dirname,'../js/math-text.js'),'utf8'))(MA);
const scripts=s=>MA.mathText.parts(s).flatMap(p=>p.children||[]).filter(c=>c.kind!=='base');
const cases=[
 ['Gal(F₈₁/F₃)',[{kind:'sub',text:'81'},{kind:'sub',text:'3'}]],
 ['C₂×C₂, S₃',[{kind:'sub',text:'2'},{kind:'sub',text:'2'},{kind:'sub',text:'3'}]],
 ['Lᴴ, x³, x⁻¹',[{kind:'sup',text:'H'},{kind:'sup',text:'3'},{kind:'sup',text:'-1'}]],
 ['H_{12}, x^{n+1}, L_g, F_p',[{kind:'sub',text:'12'},{kind:'sup',text:'n+1'},{kind:'sub',text:'g'},{kind:'sub',text:'p'}]],
 ['xₙ²',[{kind:'sub',text:'n'},{kind:'sup',text:'2'}]],
 ['ℤₚ, A₃, ℚ(ζ₇)',[{kind:'sub',text:'p'},{kind:'sub',text:'3'},{kind:'sub',text:'7'}]],
 ['한국어 문장, ordinary prose, 1/6',[]],
 ['x < y, <img src=x>',[]]
];
for(const [s,expected] of cases){
 assert.deepEqual(scripts(s),expected,s);
 assert.equal(MA.mathText.parts(s).map(p=>p.raw??p.text).join(''),s);
}
console.log('PASS math script conversion, raw source preservation, literal text');
