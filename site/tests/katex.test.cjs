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
const reviewedCompounds=[
  [
    "∫₀ˣ² eᵗ dt",
    "\\int_0^{x^2}e^t\\,dt"
  ],
  [
    "G(x)=∫₀ˣ² eᵗ dt",
    "G(x)=\\int_0^{x^2}e^t\\,dt"
  ],
  [
    "F(x)=∫₁ˣ cos(t²) dt",
    "F(x)=\\int_1^x\\cos(t^2)\\,dt"
  ],
  [
    "∫₀² 3x² dx",
    "\\int_0^2 3x^2\\,dx"
  ],
  [
    "∫₋₂² f(x) dx",
    "\\int_{-2}^2 f(x)\\,dx"
  ],
  [
    "∫₁⁴ f(x) dx",
    "\\int_1^4 f(x)\\,dx"
  ],
  [
    "∫₄¹ f(x) dx",
    "\\int_4^1 f(x)\\,dx"
  ],
  [
    "∫₁³ f(x) dx",
    "\\int_1^3 f(x)\\,dx"
  ],
  [
    "∫ₓ¹ f(t) dt",
    "\\int_x^1 f(t)\\,dt"
  ],
  [
    "−∫₁ˣ f(t) dt",
    "-\\int_1^x f(t)\\,dt"
  ],
  [
    "∫₀²3x dx",
    "\\int_0^2 3x\\,dx"
  ],
  [
    "∫₀³2x dx",
    "\\int_0^3 2x\\,dx"
  ],
  [
    "∫₀¹ 2x/(1+x²) dx",
    "\\int_0^1\\frac{2x}{1+x^2}\\,dx"
  ],
  [
    "∫₁²du/u",
    "\\int_1^2\\frac{du}{u}"
  ],
  [
    "∫x eˣ dx",
    "\\int xe^x\\,dx"
  ],
  [
    "∫₀^(π/2) sin²x dx",
    "\\int_0^{\\pi/2}\\sin^2x\\,dx"
  ],
  [
    "∫₁^∞ x⁻² dx",
    "\\int_1^\\infty x^{-2}\\,dx"
  ],
  [
    "∫₁ᴿ x⁻² dx",
    "\\int_1^R x^{-2}\\,dx"
  ],
  [
    "∫₀¹x² dx",
    "\\int_0^1 x^2\\,dx"
  ],
  [
    "∫C F·dr",
    "\\int_C F\\cdot dr"
  ],
  [
    "∫1 ds",
    "\\int 1\\,ds"
  ],
  [
    "∫1 dS",
    "\\int 1\\,dS"
  ],
  [
    "∮x dy",
    "\\oint x\\,dy"
  ],
  [
    "∮(−y dx+x dy)",
    "\\oint(-y\\,dx+x\\,dy)"
  ],
  [
    "∫₀^π sin x dx",
    "\\int_0^\\pi\\sin x\\,dx"
  ],
  [
    "∫₁ᵉ (1/x)dx",
    "\\int_1^e\\frac{1}{x}\\,dx"
  ],
  [
    "∫₋π^π cos(nx) dx",
    "\\int_{-\\pi}^\\pi\\cos(nx)\\,dx"
  ],
  [
    "∫₋π^π sin(nx)sin(mx) dx",
    "\\int_{-\\pi}^\\pi\\sin(nx)\\sin(mx)\\,dx"
  ],
  [
    "∫₀ᵗ f(t−u)g(u)du",
    "\\int_0^t f(t-u)g(u)\\,du"
  ],
  [
    "∫₀ᵗe^((t−s)A)b(s)ds",
    "\\int_0^t e^{(t-s)A}b(s)\\,ds"
  ],
  [
    "∫₀ᵗf(s,y(s))ds",
    "\\int_0^t f(s,y(s))\\,ds"
  ],
  [
    "∫₀ᵗ f(s,y(s)) ds",
    "\\int_0^t f(s,y(s))\\,ds"
  ],
  [
    "∫₀²π 1/f(θ) dθ",
    "\\int_0^{2\\pi}\\frac{1}{f(\\theta)}\\,d\\theta"
  ],
  [
    "∫₀ᵗd(s)ds",
    "\\int_0^t d(s)\\,ds"
  ],
  [
    "∫₀¹ (3x²+2x)dx",
    "\\int_0^1(3x^2+2x)\\,dx"
  ],
  [
    "∫_a^x f(t)dt",
    "\\int_a^x f(t)\\,dt"
  ],
  [
    "∫f(x)g(y)d(μ×ν)",
    "\\int f(x)g(y)\\,d(\\mu\\times\\nu)"
  ],
  [
    "∫ν(E_x)dμ(x)",
    "\\int \\nu(E_x)\\,d\\mu(x)"
  ],
  [
    "∫₀¹(y')² dx",
    "\\int_0^1(y')^2\\,dx"
  ],
  [
    "∫∇u·∇v=∫fv",
    "\\int\\nabla u\\cdot\\nabla v=\\int fv"
  ],
  [
    "∫|∇u|²=0",
    "\\int|\\nabla u|^2=0"
  ],
  [
    "∫|∇u|²/2−∫fu",
    "\\frac12\\int|\\nabla u|^2-\\int fu"
  ],
  [
    "∫Ω f=0",
    "\\int_\\Omega f=0"
  ],
  [
    "−∫₀∞φ'=φ(0)",
    "-\\int_0^\\infty\\varphi'(x)\\,dx=\\varphi(0)"
  ],
  [
    "cₙ=(1/2π)∫₀²π f(x)e⁻ⁱⁿˣ dx",
    "c_n=\\frac{1}{2\\pi}\\int_0^{2\\pi}f(x)e^{-inx}\\,dx"
  ],
  [
    "Ff(ξ)=∫f(x)e^(−2πixξ)dx",
    "\\mathcal{F}f(\\xi)=\\int f(x)e^{-2\\pi i x\\xi}\\,dx"
  ],
  [
    "∫f(x−y)g(y)dy",
    "\\int f(x-y)g(y)\\,dy"
  ],
  [
    "∫₀ᵗ3u(s)ds",
    "\\int_0^t3u(s)\\,ds"
  ],
  [
    "∫₀¹(1−t)^(n−1)dt",
    "\\int_0^1(1-t)^{n-1}\\,dt"
  ],
  [
    "∫_∂D (x dy−y dx)",
    "\\int_{\\partial D}(x\\,dy-y\\,dx)"
  ],
  [
    "∫₀² 3 dB_t",
    "\\int_0^2 3\\,dB_t"
  ],
  [
    "∫₀ᵗ B_s dB_s",
    "\\int_0^t B_s\\,dB_s"
  ],
  [
    "∫₀ᵀH dB",
    "\\int_0^T H\\,dB"
  ],
  [
    "∫_M K dA",
    "\\int_M K\\,dA"
  ],
  [
    "∫K dA=2πχ(M)",
    "\\int K\\,dA=2\\pi\\chi(M)"
  ],
  [
    "½∫_a^b |γ'|²dt",
    "\\frac12\\int_a^b|\\gamma'|^2\\,dt"
  ],
  [
    "∫₀ᵗ f(B_s)ds=∫_R f(a)L_t^a da",
    "\\int_0^t f(B_s)\\,ds=\\int_{\\mathbb R} f(a)L_t^a\\,da"
  ],
  [
    "|B_t|=∫₀ᵗ sign(B_s)dB_s+L_t^0",
    "|B_t|=\\int_0^t\\operatorname{sgn}(B_s)\\,dB_s+L_t^0"
  ],
  [
    "∫_R L_t^a da",
    "\\int_{\\mathbb R} L_t^a\\,da"
  ],
  [
    "∫_R L_5^a da",
    "\\int_{\\mathbb R} L_5^a\\,da"
  ],
  [
    "Σₙ₌₁^∞ 1/nᵖ",
    "\\sum_{n=1}^\\infty\\frac1{n^p}"
  ],
  [
    "Σₙ₌₁^∞ (−1)ⁿ⁻¹/n",
    "\\sum_{n=1}^\\infty\\frac{(-1)^{n-1}}n"
  ],
  [
    "Σₙ₌₁^∞ 1/[n(n+1)]",
    "\\sum_{n=1}^\\infty\\frac1{n(n+1)}"
  ],
  [
    "Σₙ₌₀^∞ (x/3)ⁿ",
    "\\sum_{n=0}^\\infty(x/3)^n"
  ],
  [
    "Σₙ₌₁^∞ xⁿ/n",
    "\\sum_{n=1}^\\infty\\frac{x^n}{n}"
  ],
  [
    "Σₙ₌₀^∞ xⁿ",
    "\\sum_{n=0}^\\infty x^n"
  ],
  [
    "Σₙ₌₁^∞ nxⁿ⁻¹",
    "\\sum_{n=1}^\\infty nx^{n-1}"
  ],
  [
    "Σₙ₌₀^∞ xⁿ/n!",
    "\\sum_{n=0}^\\infty\\frac{x^n}{n!}"
  ],
  [
    "Σₙ₌₀^∞ (z/2)ⁿ",
    "\\sum_{n=0}^\\infty(z/2)^n"
  ],
  [
    "Σₙ₌₀^∞ zⁿ/n!",
    "\\sum_{n=0}^\\infty\\frac{z^n}{n!}"
  ],
  [
    "∏ₖ₌₂ᴺ (1−1/k²)",
    "\\prod_{k=2}^N(1-1/k^2)"
  ],
  [
    "Σᵧ≤ₓg(y)",
    "\\sum_{y\\le x}g(y)"
  ],
  [
    "Σᵧ≤ₓ μ(y,x)f(y)",
    "\\sum_{y\\le x}\\mu(y,x)f(y)"
  ],
  [
    "Σ_{y≤x} f(y)",
    "\\sum_{y\\le x}f(y)"
  ],
  [
    "Σ_{y≤x} μ(y,x)g(y)",
    "\\sum_{y\\le x}\\mu(y,x)g(y)"
  ],
  [
    "Σ_{g∈G}χ(g)",
    "\\sum_{g\\in G}\\chi(g)"
  ],
  [
    "Σ_(n≥0)5ⁿ",
    "\\sum_{n\\ge0}5^n"
  ],
  [
    "∏_p(1−p⁻ˢ)⁻¹",
    "\\prod_p(1-p^{-s})^{-1}"
  ],
  [
    "∏_{j=1}^n [j]_q",
    "\\prod_{j=1}^n[j]_q"
  ],
  [
    "∏_{j=0}^{k−1}(1−q^(n−j))/(1−q^(k−j))",
    "\\prod_{j=0}^{k-1}\\frac{1-q^{n-j}}{1-q^{k-j}}"
  ],
  [
    "Σ_{n≥0}(dim_k A_n)t^n",
    "\\sum_{n\\ge0}(\\dim_k A_n)t^n"
  ],
  [
    "⊕_{n≥0} I^n t^n",
    "\\bigoplus_{n\\ge0}I^nt^n"
  ],
  [
    "⊕_(i+j=n) H_i(X;k)⊗H_j(Y;k)",
    "\\bigoplus_{i+j=n}H_i(X;k)\\otimes_k H_j(Y;k)"
  ],
  [
    "K₃,₃",
    "K_{3,3}"
  ],
  [
    "K₁,₄",
    "K_{1,4}"
  ],
  [
    "K₁,₅",
    "K_{1,5}"
  ],
  [
    "K₂,₃,₃",
    "K_{2,3,3}"
  ],
  [
    "K₃,₄",
    "K_{3,4}"
  ],
  [
    "K₁,₃",
    "K_{1,3}"
  ],
  [
    "F⊗_R−",
    "F\\otimes_R-"
  ],
  [
    "Extⁿ_R(P,M)",
    "\\operatorname{Ext}^n_R(P,M)"
  ],
  [
    "Torₙ_R(F,M)",
    "\\operatorname{Tor}_n^R(F,M)"
  ],
  [
    "Tor₁^ℤ",
    "\\operatorname{Tor}_1^{\\mathbb Z}"
  ],
  [
    "Tor₂^ℤ",
    "\\operatorname{Tor}_2^{\\mathbb Z}"
  ],
  [
    "(ℤ/12ℤ)⊗_ℤ(ℤ/18ℤ)",
    "(\\mathbb Z/12\\mathbb Z)\\otimes_{\\mathbb Z}(\\mathbb Z/18\\mathbb Z)"
  ],
  [
    "ℤ/8⊗_ℤℤ/12",
    "\\mathbb Z/8\\mathbb Z\\otimes_{\\mathbb Z}\\mathbb Z/12\\mathbb Z"
  ],
  [
    "ℤ/7⊗_ℤℚ",
    "\\mathbb Z/7\\mathbb Z\\otimes_{\\mathbb Z}\\mathbb Q"
  ],
  [
    "ℤ³⊗_ℤℤ⁴",
    "\\mathbb Z^3\\otimes_{\\mathbb Z}\\mathbb Z^4"
  ],
  [
    "R⊗_R M",
    "R\\otimes_R M"
  ],
  [
    "M⊗_R−",
    "M\\otimes_R-"
  ],
  [
    "S⊗_R M",
    "S\\otimes_R M"
  ],
  [
    "r⊗m↦rm",
    "r\\otimes m\\mapsto rm"
  ],
  [
    "Hom_R(M⊗N,P)",
    "\\operatorname{Hom}_R(M\\otimes_R N,P)"
  ],
  [
    "Hom_R(M,Hom_R(N,P))",
    "\\operatorname{Hom}_R(M,\\operatorname{Hom}_R(N,P))"
  ],
  [
    "0→A→B→C→0",
    "0\\to A\\to B\\to C\\to0"
  ],
  [
    "0→U→V→W→0",
    "0\\to U\\to V\\to W\\to0"
  ],
  [
    "0→A→B→P→0",
    "0\\to A\\to B\\to P\\to0"
  ],
  [
    "0→ℤ/2ℤ→ℤ/4ℤ→ℤ/2ℤ→0",
    "0\\to\\mathbb Z/2\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\to\\mathbb Z/2\\mathbb Z\\to0"
  ],
  [
    "0→ℤ→ℤ→ℤ/7→0",
    "0\\to\\mathbb Z\\to\\mathbb Z\\to\\mathbb Z/7\\mathbb Z\\to0"
  ],
  [
    "A→B→C",
    "A\\to B\\to C"
  ],
  [
    "C₃→C₂→C₁",
    "C_3\\to C_2\\to C_1"
  ],
  [
    "C₁→C₀",
    "C_1\\to C_0"
  ],
  [
    "Hₙ(C)→Hₙ₋₁(A)",
    "H_n(C)\\to H_{n-1}(A)"
  ],
  [
    "Hₙ(C)⊕Hₙ(D)",
    "H_n(C)\\oplus H_n(D)"
  ],
  [
    "Hₙ(C)⊗Hₙ(D)",
    "H_n(C)\\otimes H_n(D)"
  ],
  [
    "A⊕C",
    "A\\oplus C"
  ],
  [
    "A⊗C",
    "A\\otimes C"
  ],
  [
    "M=N⊕N'",
    "M=N\\oplus N'"
  ],
  [
    "F[x]/(x²)⊕F[x]/(x⁴)",
    "F[x]/(x^2)\\oplus F[x]/(x^4)"
  ],
  [
    "ℤ/2⊕ℤ/4⊕ℤ",
    "\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z"
  ],
  [
    "ℤ⊕ℤ/2ℤ",
    "\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z"
  ],
  [
    "ℤ/6⊕ℤ/35",
    "\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/35\\mathbb Z"
  ],
  [
    "Hom_G(Ind_H^G V,W)≅Hom_H(V,Res_H^G W)",
    "\\operatorname{Hom}_G(\\operatorname{Ind}_H^G V,W)\\cong\\operatorname{Hom}_H(V,\\operatorname{Res}_H^G W)"
  ],
  [
    "kG⊗_{kH}V",
    "kG\\otimes_{kH}V"
  ],
  [
    "kG⊗_k k≅kG",
    "kG\\otimes_k k\\cong kG"
  ],
  [
    "Spec(B⊗_A C)",
    "\\operatorname{Spec}(B\\otimes_A C)"
  ],
  [
    "Spec(A⊗_R B)",
    "\\operatorname{Spec}(A\\otimes_R B)"
  ],
  [
    "k[x]⊗_k k[y]",
    "k[x]\\otimes_k k[y]"
  ],
  [
    "Tρ_V(g)=ρ_W(g)T",
    "T\\rho_V(g)=\\rho_W(g)T"
  ],
  [
    "X⊗Y→Y⊗X",
    "X\\otimes Y\\to Y\\otimes X"
  ],
  [
    "v⊗w↦w⊗v",
    "v\\otimes w\\mapsto w\\otimes v"
  ],
  [
    "x⊗1+1⊗x",
    "x\\otimes1+1\\otimes x"
  ],
  [
    "(Δ⊗id)Δ=(id⊗Δ)Δ",
    "(\\Delta\\otimes\\operatorname{id})\\Delta=(\\operatorname{id}\\otimes\\Delta)\\Delta"
  ],
  [
    "H⊗H",
    "H\\otimes H"
  ],
  [
    "g⊗g",
    "g\\otimes g"
  ],
  [
    "X⊗X⊗X",
    "X\\otimes X\\otimes X"
  ],
  [
    "Der_A(B,M)≅Hom_B(Ω_{B/A},M)",
    "\\operatorname{Der}_A(B,M)\\cong\\operatorname{Hom}_B(\\Omega_{B/A},M)"
  ],
  [
    "C(y,z)⊗C(x,y)→C(x,z)",
    "C(y,z)\\otimes C(x,y)\\to C(x,z)"
  ],
  [
    "π₁(X)→H₁(X;ℤ)≅ℤ",
    "\\pi_1(X)\\to H_1(X;\\mathbb Z)\\cong\\mathbb Z"
  ],
  [
    "H^k(M;Z)→H_(n−k)(M;Z)",
    "H^k(M;\\mathbb Z)\\to H_{n-k}(M;\\mathbb Z)"
  ],
  [
    "H^k×H_n→H_(n−k)",
    "H^k\\times H_n\\to H_{n-k}"
  ],
  [
    "H^p×H^q→H^{p+q}",
    "H^p\\times H^q\\to H^{p+q}"
  ],
  [
    "E₃^{2,5}",
    "E_3^{2,5}"
  ],
  [
    "E₂^{p,q}",
    "E_2^{p,q}"
  ],
  [
    "T_{F(p)}S",
    "T_{F(p)}S"
  ],
  [
    "T_{F(p)}N",
    "T_{F(p)}N"
  ],
  [
    "H⁰(G,M)",
    "H^0(G,M)"
  ],
  [
    "f(gh)=f(g)+g·f(h)",
    "f(gh)=f(g)+g\\cdot f(h)"
  ],
  [
    "ω_X⊗L⁻¹",
    "\\omega_X\\otimes L^{-1}"
  ],
  [
    "w(E⊕F)=w(E)w(F)",
    "w(E\\oplus F)=w(E)w(F)"
  ],
  [
    "C_n(X)/C_n(A)",
    "C_n(X)/C_n(A)"
  ],
  [
    "H_n(X,A)→H_(n−1)(A)",
    "H_n(X,A)\\to H_{n-1}(A)"
  ],
  [
    "S¹→S³→S²",
    "S^1\\to S^3\\to S^2"
  ],
  [
    "S³→S²",
    "S^3\\to S^2"
  ],
  [
    "P⊕R²≅R⁵",
    "P\\oplus R^2\\cong R^5"
  ],
  [
    "[[2,1],[1,2]]",
    "\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}"
  ],
  [
    "[[a,b],[c,d]]",
    "\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}"
  ],
  [
    "[[t,1−t],[1−t,t]]",
    "\\begin{pmatrix}t&1-t\\\\1-t&t\\end{pmatrix}"
  ],
  [
    "ℕ₀→ℕ₀",
    "\\mathbb N_0\\to\\mathbb N_0"
  ],
  [
    "Ric≥12g",
    "\\operatorname{Ric}\\ge12g"
  ],
  [
    "0<E[X²]<∞",
    "0<\\mathbb E[X^2]<\\infty"
  ],
  [
    "P(A∩D)≤P(A)P(D)",
    "P(A\\cap D)\\le P(A)P(D)"
  ],
  [
    "E[X]²/E[X²]",
    "\\frac{(\\mathbb E[X])^2}{\\mathbb E[X^2]}"
  ],
  [
    "f(x)=√(4−x²)",
    "f(x)=\\sqrt{4-x^2}"
  ],
  [
    "1/√(1−x²)",
    "\\frac1{\\sqrt{1-x^2}}"
  ],
  [
    "√(1+(y′)²)dx",
    "\\sqrt{1+(y')^2}\\,dx"
  ],
  [
    "√(1+zₓ²+zᵧ²)",
    "\\sqrt{1+z_x^2+z_y^2}"
  ],
  [
    "f′(x)=1/(2√x)",
    "f'(x)=\\frac1{2\\sqrt x}"
  ],
  [
    "(√5−1)/2",
    "\\frac{\\sqrt5-1}{2}"
  ],
  [
    "(1−√(1−4z))/(2z)",
    "\\frac{1-\\sqrt{1-4z}}{2z}"
  ],
  [
    "T=(1−√(1−4z))/2",
    "T=\\frac{1-\\sqrt{1-4z}}2"
  ],
  [
    "√(2t/π)",
    "\\sqrt{2t/\\pi}"
  ],
  [
    "√det(g_ij)",
    "\\sqrt{\\det(g_{ij})}"
  ],
  [
    "s-lim_{t→∞} e^(itH)e^(−itH₀)P_ac(H₀)",
    "\\operatorname*{s-lim}_{t\\to\\infty}e^{itH}e^{-itH_0}P_{\\mathrm{ac}}(H_0)"
  ],
  [
    "e^(−isH)Ω=Ωe^(−isH₀)",
    "e^{-isH}\\Omega=\\Omega e^{-isH_0}"
  ],
  [
    "(1/2πi)∮Γ(zI−A)⁻¹ dz",
    "\\frac1{2\\pi i}\\oint_\\Gamma(zI-A)^{-1}\\,dz"
  ],
  [
    "(1/2πi)∮γ dz/(z−a)",
    "\\frac1{2\\pi i}\\oint_\\gamma\\frac{dz}{z-a}"
  ],
  [
    "(1/2πi)∮ f(z)/z² dz",
    "\\frac1{2\\pi i}\\oint\\frac{f(z)}{z^2}\\,dz"
  ]
];
for(const [raw,expected] of reviewedCompounds){const spans=tex.migratedParts(raw,true);assert.equal(spans.length,1,raw);assert.equal(spans[0].raw,raw);assert.equal(spans[0].tex,expected,raw);assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);}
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
