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
const compounds=[
  [
    "N ≤ G",
    "N\\le G"
  ],
  [
    "H ≤ G",
    "H\\le G"
  ],
  [
    "H≤G",
    "H\\le G"
  ],
  [
    "N ◁ G",
    "N\\triangleleft G"
  ],
  [
    "N◁G",
    "N\\triangleleft G"
  ],
  [
    "N◁K",
    "N\\triangleleft K"
  ],
  [
    "N,M◁G",
    "N,M\\triangleleft G"
  ],
  [
    "H◁G",
    "H\\triangleleft G"
  ],
  [
    "K◁G",
    "K\\triangleleft G"
  ],
  [
    "gNg⁻¹ = N",
    "gNg^{-1}=N"
  ],
  [
    "gHg⁻¹ = H",
    "gHg^{-1}=H"
  ],
  [
    "gHg⁻¹=H",
    "gHg^{-1}=H"
  ],
  [
    "gxg⁻¹=x",
    "gxg^{-1}=x"
  ],
  [
    "gx=xg",
    "gx=xg"
  ],
  [
    "f:G→K",
    "f:G\\to K"
  ],
  [
    "f:G→H",
    "f:G\\to H"
  ],
  [
    "g:H→K",
    "g:H\\to K"
  ],
  [
    "f:R→S",
    "f:R\\to S"
  ],
  [
    "f:M→N",
    "f:M\\to N"
  ],
  [
    "f:X→Y",
    "f:X\\to Y"
  ],
  [
    "G→Sym(X)",
    "G\\to\\operatorname{Sym}(X)"
  ],
  [
    "G/N→G/M",
    "G/N\\to G/M"
  ],
  [
    "H→HN/N",
    "H\\to HN/N"
  ],
  [
    "G/ker f ≅ im f",
    "G/\\ker f\\cong\\operatorname{im} f"
  ],
  [
    "G/ker f ≅ H",
    "G/\\ker f\\cong H"
  ],
  [
    "ker f ≅ im f",
    "\\ker f\\cong\\operatorname{im} f"
  ],
  [
    "ker f = {e_G}",
    "\\ker f=\\{e_G\\}"
  ],
  [
    "ker f = G",
    "\\ker f=G"
  ],
  [
    "im f = H",
    "\\operatorname{im} f=H"
  ],
  [
    "f⁻¹(ker g)",
    "f^{-1}(\\ker g)"
  ],
  [
    "ker(g∘f)",
    "\\ker(g\\circ f)"
  ],
  [
    "g ker f ↦ f(g)",
    "g\\ker f\\mapsto f(g)"
  ],
  [
    "f(gng⁻¹)=e_K",
    "f(gng^{-1})=e_K"
  ],
  [
    "f(gng⁻¹)=f(g)e_K f(g)⁻¹=e_K",
    "f(gng^{-1})=f(g)e_K f(g)^{-1}=e_K"
  ],
  [
    "f(ghg⁻¹)=f(g)f(h)f(g)⁻¹∈N",
    "f(ghg^{-1})=f(g)f(h)f(g)^{-1}\\in N"
  ],
  [
    "f(x)¹²=e_H",
    "f(x)^{12}=e_H"
  ],
  [
    "xy⁻¹ ∈ ker f",
    "xy^{-1}\\in\\ker f"
  ],
  [
    "f⁻¹(N)",
    "f^{-1}(N)"
  ],
  [
    "f⁻¹(P)",
    "f^{-1}(P)"
  ],
  [
    "N ∩ M",
    "N\\cap M"
  ],
  [
    "N ∖ M",
    "N\\setminus M"
  ],
  [
    "N ∪ M",
    "N\\cup M"
  ],
  [
    "H∩K",
    "H\\cap K"
  ],
  [
    "H∪K",
    "H\\cup K"
  ],
  [
    "H∖K",
    "H\\setminus K"
  ],
  [
    "H⊆K",
    "H\\subseteq K"
  ],
  [
    "K⊆H",
    "K\\subseteq H"
  ],
  [
    "N⊆M",
    "N\\subseteq M"
  ],
  [
    "H∩K={e}",
    "H\\cap K=\\{e\\}"
  ],
  [
    "[G,G]⊆N",
    "[G,G]\\subseteq N"
  ],
  [
    "N⊆Z(G)",
    "N\\subseteq Z(G)"
  ],
  [
    "H/(H∩N)≅HN/N",
    "H/(H\\cap N)\\cong HN/N"
  ],
  [
    "H/(H∩N)≅G/N",
    "H/(H\\cap N)\\cong G/N"
  ],
  [
    "(G/N)/(M/N)≅G/M",
    "(G/N)/(M/N)\\cong G/M"
  ],
  [
    "(G/N)/(M/N)≅M",
    "(G/N)/(M/N)\\cong M"
  ],
  [
    "G/M≅M/N",
    "G/M\\cong M/N"
  ],
  [
    "HN/N≅N/H",
    "HN/N\\cong N/H"
  ],
  [
    "(aH)(bH)=abH",
    "(aH)(bH)=abH"
  ],
  [
    "gᵏN=(gN)ᵏ",
    "g^kN=(gN)^k"
  ],
  [
    "C_G(x)",
    "C_G(x)"
  ],
  [
    "N_G(H)",
    "N_G(H)"
  ],
  [
    "N_G(G)",
    "N_G(G)"
  ],
  [
    "C₁₂→C₁₈",
    "C_{12}\\to C_{18}"
  ],
  [
    "C₃×C₅≅C₁₅",
    "C_3\\times C_5\\cong C_{15}"
  ],
  [
    "C₅×C₅",
    "C_5\\times C_5"
  ],
  [
    "C₂⊕C₆",
    "C_2\\oplus C_6"
  ],
  [
    "(ℤ/8ℤ)×",
    "(\\mathbb Z/8\\mathbb Z)^\\times"
  ],
  [
    "ℤ/18ℤ",
    "\\mathbb Z/18\\mathbb Z"
  ],
  [
    "ℤ/10ℤ",
    "\\mathbb Z/10\\mathbb Z"
  ],
  [
    "ℤ/8ℤ",
    "\\mathbb Z/8\\mathbb Z"
  ],
  [
    "ℤ/6ℤ",
    "\\mathbb Z/6\\mathbb Z"
  ],
  [
    "ℤ/4ℤ",
    "\\mathbb Z/4\\mathbb Z"
  ],
  [
    "ℤ/3ℤ",
    "\\mathbb Z/3\\mathbb Z"
  ],
  [
    "ℤ/2ℤ",
    "\\mathbb Z/2\\mathbb Z"
  ],
  [
    "ℤ→ℤ/8ℤ",
    "\\mathbb Z\\to\\mathbb Z/8\\mathbb Z"
  ],
  [
    "ℤ/12ℤ→ℤ/18ℤ",
    "\\mathbb Z/12\\mathbb Z\\to\\mathbb Z/18\\mathbb Z"
  ],
  [
    "n↦[n]",
    "n\\mapsto[n]"
  ],
  [
    "n↦[4n]",
    "n\\mapsto[4n]"
  ],
  [
    "n↦[8n]",
    "n\\mapsto[8n]"
  ],
  [
    "K≤H≤G",
    "K\\le H\\le G"
  ],
  [
    "[G:H]=3",
    "[G:H]=3"
  ],
  [
    "[H:K]=4",
    "[H:K]=4"
  ],
  [
    "[G:K]",
    "[G:K]"
  ],
  [
    "Stab(y)=g Stab(x)g⁻¹",
    "\\operatorname{Stab}(y)=g\\operatorname{Stab}(x)g^{-1}"
  ],
  [
    "[G:Stab(x)]",
    "[G:\\operatorname{Stab}(x)]"
  ],
  [
    "72=2³·3²",
    "72=2^3\\cdot3^2"
  ],
  [
    "n₇∣3",
    "n_7\\mid3"
  ],
  [
    "n₇≡1 mod 7",
    "n_7\\equiv1\\pmod 7"
  ],
  [
    "n₃≡1 mod 3",
    "n_3\\equiv1\\pmod3"
  ],
  [
    "n₅∣9",
    "n_5\\mid9"
  ],
  [
    "n₅≡1 mod 5",
    "n_5\\equiv1\\pmod5"
  ],
  [
    "n₇∣5",
    "n_7\\mid5"
  ],
  [
    "I+J=R",
    "I+J=R"
  ],
  [
    "I∩J=IJ",
    "I\\cap J=IJ"
  ],
  [
    "I∩J=R",
    "I\\cap J=R"
  ],
  [
    "I·J⊆I∩J",
    "I\\cdot J\\subseteq I\\cap J"
  ],
  [
    "I∩J⊆I·J",
    "I\\cap J\\subseteq I\\cdot J"
  ],
  [
    "I·J=I+J",
    "I\\cdot J=I+J"
  ],
  [
    "IJ=I+J",
    "IJ=I+J"
  ],
  [
    "(12)∩(18)",
    "(12)\\cap(18)"
  ],
  [
    "(4)∩(6)=(12)",
    "(4)\\cap(6)=(12)"
  ],
  [
    "ℤ[x]/(x)≅ℤ",
    "\\mathbb Z[x]/(x)\\cong\\mathbb Z"
  ],
  [
    "ℤ[x]/(2,x²)",
    "\\mathbb Z[x]/(2,x^2)"
  ],
  [
    "F₂[x]/(x²)",
    "\\mathbb F_2[x]/(x^2)"
  ],
  [
    "x²=0",
    "x^2=0"
  ],
  [
    "x⁴+6x+3",
    "x^4+6x+3"
  ],
  [
    "x⁴+x+1",
    "x^4+x+1"
  ],
  [
    "x²+x+1",
    "x^2+x+1"
  ],
  [
    "x³−x=x(x²−1)",
    "x^3-x=x(x^2-1)"
  ],
  [
    "x³−x",
    "x^3-x"
  ],
  [
    "x²−1",
    "x^2-1"
  ],
  [
    "(x²−2x+2)(x²+2x+2)=x⁴+4",
    "(x^2-2x+2)(x^2+2x+2)=x^4+4"
  ],
  [
    "x⁴+4",
    "x^4+4"
  ],
  [
    "F⊆K⊆L",
    "F\\subseteq K\\subseteq L"
  ],
  [
    "[L:K]=3",
    "[L:K]=3"
  ],
  [
    "[K:F]=4",
    "[K:F]=4"
  ],
  [
    "[L:F]=15",
    "[L:F]=15"
  ],
  [
    "[ℚ(√2,√3):ℚ]",
    "[\\mathbb Q(\\sqrt{2},\\sqrt{3}):\\mathbb Q]"
  ],
  [
    "ℚ(√2,√3)",
    "\\mathbb Q(\\sqrt{2},\\sqrt{3})"
  ],
  [
    "ℚ(√2)",
    "\\mathbb Q(\\sqrt{2})"
  ],
  [
    "√2+√3",
    "\\sqrt{2}+\\sqrt{3}"
  ],
  [
    "√3−√2",
    "\\sqrt{3}-\\sqrt{2}"
  ],
  [
    "5+2√6",
    "5+2\\sqrt{6}"
  ],
  [
    "x⁴−10x²+1",
    "x^4-10x^2+1"
  ],
  [
    "x²−5",
    "x^2-5"
  ],
  [
    "x⁴−5x²+6",
    "x^4-5x^2+6"
  ],
  [
    "K=Fₚ(t)",
    "K=\\mathbb F_p(t)"
  ],
  [
    "Xᵖ−t",
    "X^p-t"
  ],
  [
    "Fₚ[t]",
    "\\mathbb F_p[t]"
  ],
  [
    "q=pⁿ",
    "q=p^n"
  ],
  [
    "M/ker f ≅ im f",
    "M/\\ker f\\cong\\operatorname{im}f"
  ],
  [
    "M/ker f ≅ N",
    "M/\\ker f\\cong N"
  ],
  [
    "M=A⊕B",
    "M=A\\oplus B"
  ],
  [
    "M=A+B",
    "M=A+B"
  ],
  [
    "A∩B=0",
    "A\\cap B=0"
  ],
  [
    "M=A∪B",
    "M=A\\cup B"
  ],
  [
    "A∩B=M",
    "A\\cap B=M"
  ],
  [
    "Hom_ℤ(ℤ³,ℤ⁵)",
    "\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z^3,\\mathbb Z^5)"
  ],
  [
    "ℤ/4ℤ⊕ℤ/6ℤ",
    "\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/6\\mathbb Z"
  ],
  [
    "ℤ/2ℤ⊕ℤ/3ℤ",
    "\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/3\\mathbb Z"
  ],
  [
    "ℤ⊕ℤ/8ℤ⊕ℤ/3ℤ",
    "\\mathbb Z\\oplus\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/3\\mathbb Z"
  ],
  [
    "ℤ/2ℤ⊕ℤ",
    "\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z"
  ],
  [
    "ℤ²→ℤ²",
    "\\mathbb Z^2\\to\\mathbb Z^2"
  ],
  [
    "(x,y)↦(2x,0)",
    "(x,y)\\mapsto(2x,0)"
  ],
  [
    "ℤ²/⟨(4,6)⟩",
    "\\mathbb Z^2/\\langle(4,6)\\rangle"
  ],
  [
    "gcd(4,6)=2",
    "\\gcd(4,6)=2"
  ],
  [
    "gcd(12,18)=6",
    "\\gcd(12,18)=6"
  ],
  [
    "gcd(m,n)=1",
    "\\gcd(m,n)=1"
  ],
  [
    "gcd(12,35)=1",
    "\\gcd(12,35)=1"
  ],
  [
    "gcd(60,90,150)=30",
    "\\gcd(60,90,150)=30"
  ],
  [
    "φ(12)=4",
    "\\varphi(12)=4"
  ],
  [
    "uₓ=vᵧ, uᵧ=−vₓ",
    "u_x=v_y,\\ u_y=-v_x"
  ],
  [
    "uₓ=−vᵧ, uᵧ=vₓ",
    "u_x=-v_y,\\ u_y=v_x"
  ],
  [
    "uₓ=vₓ, uᵧ=vᵧ",
    "u_x=v_x,\\ u_y=v_y"
  ],
  [
    "f(z)=",
    "z|²|f(z)=|z|^2"
  ],
  [
    "∮ eᶻ/z dz",
    "\\oint \\frac{e^z}{z}\\,dz"
  ],
  [
    "∮ eᶻ/z⁴ dz",
    "\\oint \\frac{e^z}{z^4}\\,dz"
  ],
  [
    "∮ 1/(z−5) dz",
    "\\oint \\frac{1}{z-5}\\,dz"
  ],
  [
    "∮ (z²+3)/(z−1) dz",
    "\\oint \\frac{z^2+3}{z-1}\\,dz"
  ],
  [
    "∮ sin(z)/z⁴ dz",
    "\\oint \\frac{\\sin(z)}{z^4}\\,dz"
  ],
  [
    "∮ cos(z)/z³ dz",
    "\\oint \\frac{\\cos(z)}{z^3}\\,dz"
  ],
  [
    "∮ 1/(z(z−1)) dz",
    "\\oint \\frac{1}{z(z-1)}\\,dz"
  ],
  [
    "∮ z³/(z−2)² dz",
    "\\oint \\frac{z^3}{(z-2)^2}\\,dz"
  ],
  [
    "∮ 1/(z²−1) dz",
    "\\oint \\frac{1}{z^2-1}\\,dz"
  ],
  [
    "∮f′/f dz",
    "\\oint \\frac{f'}{f}\\,dz"
  ],
  [
    "2πi",
    "2\\pi i"
  ],
  [
    "Hⁿ(Y)→Hⁿ(X)",
    "H^n(Y)\\to H^n(X)"
  ],
  [
    "Hⁿ(X)→Hⁿ(Y)",
    "H^n(X)\\to H^n(Y)"
  ],
  [
    "Hₙ(Y)→Hₙ(X)",
    "H_n(Y)\\to H_n(X)"
  ],
  [
    "H²(ℝP²;ℤ)",
    "H^2(\\mathbb{R}P^2;\\mathbb Z)"
  ],
  [
    "H¹(ℝP²;ℤ)",
    "H^1(\\mathbb{R}P^2;\\mathbb Z)"
  ],
  [
    "H₂(D²,S¹;ℤ)",
    "H_2(D^2,S^1;\\mathbb Z)"
  ],
  [
    "S²∨S³",
    "S^2\\vee S^3"
  ],
  [
    "S²∨S²",
    "S^2\\vee S^2"
  ],
  [
    "S²→S²",
    "S^2\\to S^2"
  ],
  [
    "∂₃:ℤ→ℤ",
    "\\partial_3:\\mathbb Z\\to\\mathbb Z"
  ]
];
for(const [raw,expected] of compounds){const spans=tex.migratedParts(raw,true);assert.equal(spans.length,1,raw);assert.equal(spans[0].raw,raw);assert.equal(spans[0].tex,expected,raw);assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);}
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
