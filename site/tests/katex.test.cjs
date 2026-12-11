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
    "f(z)=|z|²",
    "f(z)=|z|^2"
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
const residualCompounds=[
  [
    "f(x)=x^(-1/3)",
    "f(x)=x^{-1/3}"
  ],
  [
    "∫₀¹x⁻²/³dx",
    "\\int_0^1 x^{-2/3}\\,dx"
  ],
  [
    "∫₀¹ x^(-2/3) dx=3<∞",
    "\\int_0^1 x^{-2/3}\\,dx=3<\\infty"
  ],
  [
    "∫|fg|≤‖f‖ₚ‖g‖_q",
    "\\int|fg|\\le\\|f\\|_p\\|g\\|_q"
  ],
  [
    "∫|fg|≥‖f‖ₚ‖g‖_q",
    "\\int|fg|\\ge\\|f\\|_p\\|g\\|_q"
  ],
  [
    "‖fg‖ₚ=‖f‖ₚ+‖g‖_q",
    "\\|fg\\|_p=\\|f\\|_p+\\|g\\|_q"
  ],
  [
    "L^q⊆Lᵖ",
    "L^q\\subseteq L^p"
  ],
  [
    "Lᵖ⊆L^q",
    "L^p\\subseteq L^q"
  ],
  [
    "‖f‖ₚ≤μ(X)^(1/p−1/q)‖f‖_q",
    "\\|f\\|_p\\le\\mu(X)^{1/p-1/q}\\|f\\|_q"
  ],
  [
    "fₙ(x)=fₙ(c)+∫_c^x fₙ′(t)dt",
    "f_n(x)=f_n(c)+\\int_c^x f_n'(t)\\,dt"
  ],
  [
    "∫₀¹12x dx=6",
    "\\int_0^1 12x\\,dx=6"
  ],
  [
    "∫liminf fₙ≤liminf∫fₙ",
    "\\int\\liminf_n f_n\\le\\liminf_n\\int f_n"
  ],
  [
    "∫fₙ→∫f",
    "\\int f_n\\to\\int f"
  ],
  [
    "∫|fₙ−f|→0",
    "\\int|f_n-f|\\to0"
  ],
  [
    "∫(4·1_A+2·1_B)",
    "\\int(4\\cdot1_A+2\\cdot1_B)"
  ],
  [
    "∫|f|<∞",
    "\\int|f|<\\infty"
  ],
  [
    "‖f+g‖ₚ≤‖f‖ₚ+‖g‖ₚ",
    "\\|f+g\\|_p\\le\\|f\\|_p+\\|g\\|_p"
  ],
  [
    "‖f+g‖ₚ≥‖f‖ₚ+‖g‖ₚ",
    "\\|f+g\\|_p\\ge\\|f\\|_p+\\|g\\|_p"
  ],
  [
    "‖f+g‖ₚ=0",
    "\\|f+g\\|_p=0"
  ],
  [
    "μ(|fₙ−f|>ε)≤ε⁻ᵖ‖fₙ−f‖ₚᵖ",
    "\\mu(|f_n-f|>\\varepsilon)\\le\\varepsilon^{-p}\\|f_n-f\\|_p^p"
  ],
  [
    "|f⁽ⁿ⁾(a)|≤n!M/Rⁿ",
    "|f^{(n)}(a)|\\le\\frac{n!M}{R^n}"
  ],
  [
    "Σₙ≥1 1/(n(n+1))",
    "\\sum_{n\\ge1}\\frac1{n(n+1)}"
  ],
  [
    "Σₙ≥1 (−1)ⁿ⁻¹/n",
    "\\sum_{n\\ge1}\\frac{(-1)^{n-1}}n"
  ],
  [
    "Σₙ≥0 (−1/3)ⁿ",
    "\\sum_{n\\ge0}(-1/3)^n"
  ],
  [
    "Σₙ≥1 1/nᵖ",
    "\\sum_{n\\ge1}\\frac1{n^p}"
  ],
  [
    "Σₙ≥1 (1/n−1/(n+2))",
    "\\sum_{n\\ge1}\\left(\\frac1n-\\frac1{n+2}\\right)"
  ],
  [
    "Σ_(n≥2) 1/(n log n)",
    "\\sum_{n\\ge2}\\frac1{n\\log n}"
  ],
  [
    "Σ_(n≥1) 2^(-n)",
    "\\sum_{n\\ge1}2^{-n}"
  ],
  [
    "Σ_(n≥1) n!/n^n",
    "\\sum_{n\\ge1}\\frac{n!}{n^n}"
  ],
  [
    "Σₙ≥0 xⁿ",
    "\\sum_{n\\ge0}x^n"
  ],
  [
    "Σ₂ᵏa_(2ᵏ)",
    "\\sum_k 2^ka_{2^k}"
  ],
  [
    "−Σₙ≥₁ z⁻ⁿ",
    "-\\sum_{n\\ge1}z^{-n}"
  ],
  [
    "Σₙ≥₀ zⁿ",
    "\\sum_{n\\ge0}z^n"
  ],
  [
    "Σₙ≥₁ z⁻ⁿ",
    "\\sum_{n\\ge1}z^{-n}"
  ],
  [
    "H*(ℝP⁴;F₂)≅F₂[x]/(x⁵)",
    "H^*(\\mathbb RP^4;\\mathbb F_2)\\cong\\mathbb F_2[x]/(x^5)"
  ],
  [
    "H*(ℂP³;ℤ)≅ℤ[x]/(x⁴)",
    "H^*(\\mathbb CP^3;\\mathbb Z)\\cong\\mathbb Z[x]/(x^4)"
  ],
  [
    "f*(a∪b)=f*(a)∪f*(b)",
    "f^*(a\\cup b)=f^*(a)\\cup f^*(b)"
  ],
  [
    "Hᵏ(M;ℤ)≅H_(n−k)(M;ℤ)",
    "H^k(M;\\mathbb Z)\\cong H_{n-k}(M;\\mathbb Z)"
  ],
  [
    "Hᵏ(M;ℤ)→H_(n−k)(M;ℤ)",
    "H^k(M;\\mathbb Z)\\to H_{n-k}(M;\\mathbb Z)"
  ],
  [
    "TℝP³⊕ε¹≅4γ",
    "T\\mathbb RP^3\\oplus\\varepsilon^1\\cong4\\gamma"
  ],
  [
    "dfₚ(TₚM)+T_f(p)S=T_f(p)N",
    "df_p(T_pM)+T_{f(p)}S=T_{f(p)}N"
  ],
  [
    "F(p)∈S",
    "F(p)\\in S"
  ],
  [
    "dF_p(T_pM)+T_{F(p)}S=T_{F(p)}N",
    "dF_p(T_pM)+T_{F(p)}S=T_{F(p)}N"
  ],
  [
    "∫_M dα=∫_∂M α",
    "\\int_M d\\alpha=\\int_{\\partial M}\\alpha"
  ],
  [
    "∫_M K dA=2πχ(M)",
    "\\int_M K\\,dA=2\\pi\\chi(M)"
  ],
  [
    "c₁(L⊗M)=c₁(L)+c₁(M)",
    "c_1(L\\otimes M)=c_1(L)+c_1(M)"
  ],
  [
    "c(E⊕F)=c(E)c(F)",
    "c(E\\oplus F)=c(E)c(F)"
  ],
  [
    "e(E⊕F)=e(E)∪e(F)",
    "e(E\\oplus F)=e(E)\\cup e(F)"
  ],
  [
    "Ind_H^G(Ind_K^H U)≅Ind_K^G U",
    "\\operatorname{Ind}_H^G(\\operatorname{Ind}_K^H U)\\cong\\operatorname{Ind}_K^G U"
  ],
  [
    "ℂ[G]⊗_ℂℂ≅ℂ[G]",
    "\\mathbb C[G]\\otimes_{\\mathbb C}\\mathbb C\\cong\\mathbb C[G]"
  ],
  [
    "H₁(Σ₂(K);ℤ)≅ℤ/9⊕ℤ/3",
    "H_1(\\Sigma_2(K);\\mathbb Z)\\cong\\mathbb Z/9\\mathbb Z\\oplus\\mathbb Z/3\\mathbb Z"
  ],
  [
    "dim_F3 H₁(Σ₂(K);F₃)",
    "\\dim_{\\mathbb F_3}H_1(\\Sigma_2(K);\\mathbb F_3)"
  ],
  [
    "Hom_D(FX,Y)≅Hom_C(X,GY)",
    "\\operatorname{Hom}_D(FX,Y)\\cong\\operatorname{Hom}_C(X,GY)"
  ],
  [
    "C^op→Set",
    "C^{\\mathrm{op}}\\to\\mathrm{Set}"
  ],
  [
    "C→Set^(C^op)",
    "C\\to\\mathrm{Set}^{C^{\\mathrm{op}}}"
  ],
  [
    "Spec B→Spec A",
    "\\operatorname{Spec}B\\to\\operatorname{Spec}A"
  ],
  [
    "S⁻¹R→T",
    "S^{-1}R\\to T"
  ],
  [
    "R→S⁻¹R",
    "R\\to S^{-1}R"
  ],
  [
    "ℤ₇/7ℤ₇",
    "\\mathbb Z_7/7\\mathbb Z_7"
  ],
  [
    "v_p(x+y)≥min(v_p(x),v_p(y))",
    "v_p(x+y)\\ge\\min(v_p(x),v_p(y))"
  ],
  [
    "‖f*g‖₂≤‖f‖₁‖g‖₂",
    "\\|f*g\\|_2\\le\\|f\\|_1\\|g\\|_2"
  ],
  [
    "E[(∫H dB)²]=E∫H²dt",
    "\\mathbb E[(\\int H\\,dB)^2]=\\mathbb E\\int H^2\\,dt"
  ],
  [
    "(B_t²−t)/2",
    "\\frac{B_t^2-t}{2}"
  ],
  [
    "‖μ−ν‖_TV≤P(X≠Y)",
    "\\|\\mu-\\nu\\|_{\\mathrm{TV}}\\le P(X\\ne Y)"
  ],
  [
    "0→Z --×m→ Z→Z/m→0",
    "0\\to\\mathbb Z\\xrightarrow{\\times m}\\mathbb Z\\to\\mathbb Z/m\\mathbb Z\\to0"
  ],
  [
    "0→Z --×2→Z→Z/2→0",
    "0\\to\\mathbb Z\\xrightarrow{\\times2}\\mathbb Z\\to\\mathbb Z/2\\mathbb Z\\to0"
  ],
  [
    "0→Z --×7→Z→Z/7→0",
    "0\\to\\mathbb Z\\xrightarrow{\\times7}\\mathbb Z\\to\\mathbb Z/7\\mathbb Z\\to0"
  ],
  [
    "0→Z --×4→ Z→0",
    "0\\to\\mathbb Z\\xrightarrow{\\times4}\\mathbb Z\\to0"
  ],
  [
    "H^n(X;Z/m)→H^{n+1}(X;Z)",
    "H^n(X;\\mathbb Z/m\\mathbb Z)\\to H^{n+1}(X;\\mathbb Z)"
  ],
  [
    "E[Mₖ₊₁ ∣ Fₖ]=Mₖ",
    "\\mathbb E[M_{k+1}\\mid F_k]=M_k"
  ],
  [
    "P(Aᵢ)≤xᵢ∏ⱼ∼ᵢ(1−xⱼ), 0≤xᵢ<1",
    "P(A_i)\\le x_i\\prod_{j\\sim i}(1-x_j),\\ 0\\le x_i<1"
  ],
  [
    "aₙ=aₙ₋₁+aₙ₋₂",
    "a_n=a_{n-1}+a_{n-2}"
  ],
  [
    "aₙ=5aₙ₋₁−6aₙ₋₂",
    "a_n=5a_{n-1}-6a_{n-2}"
  ],
  [
    "(Mⁿ)ᵢⱼ",
    "(M^n)_{ij}"
  ],
  [
    "2^ℵ₀=ℵ₁",
    "2^{\\aleph_0}=\\aleph_1"
  ],
  [
    "2^ℵ₀",
    "2^{\\aleph_0}"
  ],
  [
    "A≤_T B",
    "A\\le_T B"
  ],
  [
    "B≤_T C",
    "B\\le_T C"
  ],
  [
    "A≤_T C",
    "A\\le_T C"
  ]
];
for(const [raw,expected] of residualCompounds){const spans=tex.migratedParts(raw,true);assert.equal(spans.length,1,raw);assert.equal(spans[0].raw,raw);assert.equal(spans[0].tex,expected,raw);assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);}
const reviewedResiduals=[
  [
    "g ∈ G",
    "g\\in G"
  ],
  [
    "g ∈ N",
    "g\\in N"
  ],
  [
    "n∈ker f",
    "n\\in\\ker f"
  ],
  [
    "k∈K",
    "k\\in K"
  ],
  [
    "{g ∈ G : f(g)=e_H}",
    "\\{g\\in G:f(g)=e_H\\}"
  ],
  [
    "x∈G",
    "x\\in G"
  ],
  [
    "f(x)∈ker g",
    "f(x)\\in\\ker g"
  ],
  [
    "f:ℤ→ℤ/10ℤ",
    "f:\\mathbb Z\\to\\mathbb Z/10\\mathbb Z"
  ],
  [
    "f:ℤ→ℤ/12ℤ",
    "f:\\mathbb Z\\to\\mathbb Z/12\\mathbb Z"
  ],
  [
    "a,b∈H",
    "a,b\\in H"
  ],
  [
    "ab⁻¹∈H",
    "ab^{-1}\\in H"
  ],
  [
    "ab∈G",
    "ab\\in G"
  ],
  [
    "a∈H",
    "a\\in H"
  ],
  [
    "a⁻¹∈G",
    "a^{-1}\\in G"
  ],
  [
    "h∈H∖K",
    "h\\in H\\setminus K"
  ],
  [
    "k∈K∖H",
    "k\\in K\\setminus H"
  ],
  [
    "H,K≤G",
    "H,K\\le G"
  ],
  [
    "n≥0",
    "n\\ge0"
  ],
  [
    "n≥1",
    "n\\ge1"
  ],
  [
    "n≥2",
    "n\\ge2"
  ],
  [
    "x∈X",
    "x\\in X"
  ],
  [
    "R→S",
    "R\\to S"
  ],
  [
    "ab∈P",
    "ab\\in P"
  ],
  [
    "a∈P",
    "a\\in P"
  ],
  [
    "b∈P",
    "b\\in P"
  ],
  [
    "1∈I",
    "1\\in I"
  ],
  [
    "a∈I,b∈J",
    "a\\in I,b\\in J"
  ],
  [
    "x∈I∩J",
    "x\\in I\\cap J"
  ],
  [
    "x=xa+xb∈IJ",
    "x=xa+xb\\in IJ"
  ],
  [
    "f∈ℤ[x]",
    "f\\in\\mathbb Z[x]"
  ],
  [
    "√3",
    "\\sqrt{3}"
  ],
  [
    "√2",
    "\\sqrt{2}"
  ],
  [
    "√5",
    "\\sqrt{5}"
  ],
  [
    "a,b∈R,b≠0",
    "a,b\\in R,b\\ne0"
  ],
  [
    "M ≅ ker f",
    "M\\cong\\ker f"
  ],
  [
    "A→B",
    "A\\to B"
  ],
  [
    "B→C",
    "B\\to C"
  ],
  [
    "0→ℤ→ℤ⊕ℤ→ℤ→0",
    "0\\to\\mathbb Z\\to\\mathbb Z\\oplus\\mathbb Z\\to\\mathbb Z\\to0"
  ],
  [
    "0→0→ℤ→ℤ→0",
    "0\\to0\\to\\mathbb Z\\to\\mathbb Z\\to0"
  ],
  [
    "f:C→D",
    "f:C\\to D"
  ],
  [
    "Hₙ(A)→Hₙ₊₁(C)",
    "H_n(A)\\to H_{n+1}(C)"
  ],
  [
    "Hₙ(B)→Hₙ₋₁(B)",
    "H_n(B)\\to H_{n-1}(B)"
  ],
  [
    "dim ker ∂₂=9−4=5",
    "\\dim\\ker\\partial_2=9-4=5"
  ],
  [
    "M→N",
    "M\\to N"
  ],
  [
    "P→N",
    "P\\to N"
  ],
  [
    "P→M",
    "P\\to M"
  ],
  [
    "A→I",
    "A\\to I"
  ],
  [
    "B→I",
    "B\\to I"
  ],
  [
    "L₀F",
    "L_0F"
  ],
  [
    "f,g:(X,x₀)→(Y,y₀)",
    "f,g:(X,x_0)\\to(Y,y_0)"
  ],
  [
    "Sⁿ→X",
    "S^n\\to X"
  ],
  [
    "π_n(Sⁿ)≅Z",
    "\\pi_n(S^n)\\cong\\mathbb Z"
  ],
  [
    "p⁻¹(U)≅U×Fⁿ",
    "p^{-1}(U)\\cong U\\times F^n"
  ],
  [
    "Λ⁴E",
    "\\Lambda^4E"
  ],
  [
    "f:G→M",
    "f:G\\to M"
  ],
  [
    "G→M",
    "G\\to M"
  ],
  [
    "p:E→B",
    "p:E\\to B"
  ],
  [
    "S¹→S¹",
    "S^1\\to S^1"
  ],
  [
    "z↦z⁵",
    "z\\mapsto z^5"
  ],
  [
    "R→S¹",
    "\\mathbb R\\to S^1"
  ],
  [
    "t↦e^(2πit)",
    "t\\mapsto e^{2\\pi it}"
  ],
  [
    "t↦t+n, n∈Z",
    "t\\mapsto t+n,\\ n\\in\\mathbb Z"
  ],
  [
    "E→B",
    "E\\to B"
  ],
  [
    "i∈L,p∈R",
    "i\\in L,p\\in R"
  ],
  [
    "x≤y",
    "x\\le y"
  ],
  [
    "x≥y",
    "x\\ge y"
  ],
  [
    "f,g:X→Y",
    "f,g:X\\to Y"
  ],
  [
    "{x∈X:f(x)=g(x)}",
    "\\{x\\in X:f(x)=g(x)\\}"
  ],
  [
    "f:X→Z,g:Y→Z",
    "f:X\\to Z,g:Y\\to Z"
  ],
  [
    "X←A→Y",
    "X\\leftarrow A\\to Y"
  ],
  [
    "F:C→D",
    "F:C\\to D"
  ],
  [
    "G:D→C",
    "G:D\\to C"
  ],
  [
    "Set→Grp",
    "\\mathrm{Set}\\to\\mathrm{Grp}"
  ],
  [
    "C→Set",
    "C\\to\\mathrm{Set}"
  ],
  [
    "H≅Hom(A,−)",
    "H\\cong\\operatorname{Hom}(A,-)"
  ],
  [
    "H≅Hom(−,A)",
    "H\\cong\\operatorname{Hom}(-,A)"
  ],
  [
    "A≅B",
    "A\\cong B"
  ],
  [
    "A→X",
    "A\\to X"
  ],
  [
    "s∈S",
    "s\\in S"
  ],
  [
    "r∈S",
    "r\\in S"
  ],
  [
    "0∈S",
    "0\\in S"
  ],
  [
    "b∈B",
    "b\\in B"
  ],
  [
    "√I",
    "\\sqrt I"
  ],
  [
    "√(IJ)",
    "\\sqrt{IJ}"
  ],
  [
    "√(IJ)=√I∩√J",
    "\\sqrt{IJ}=\\sqrt I\\cap\\sqrt J"
  ],
  [
    "√(IJ)=√I+√J",
    "\\sqrt{IJ}=\\sqrt I+\\sqrt J"
  ],
  [
    "√(IJ)=I∪J",
    "\\sqrt{IJ}=I\\cup J"
  ],
  [
    "I(V(I))=√I",
    "I(V(I))=\\sqrt I"
  ],
  [
    "{p:f∈p}",
    "\\{p:f\\in p\\}"
  ],
  [
    "f:A→B",
    "f:A\\to B"
  ],
  [
    "Spec A→Spec B",
    "\\operatorname{Spec}A\\to\\operatorname{Spec}B"
  ],
  [
    "Spec(R/I)→Spec R",
    "\\operatorname{Spec}(R/I)\\to\\operatorname{Spec}R"
  ],
  [
    "Spec(A⊗_B C)",
    "\\operatorname{Spec}(A\\otimes_B C)"
  ],
  [
    "R→R/I",
    "R\\to R/I"
  ],
  [
    "V⊗V",
    "V\\otimes V"
  ],
  [
    "Sym²V⊕Λ²V",
    "\\operatorname{Sym}^2V\\oplus\\Lambda^2V"
  ],
  [
    "(3+√2)(3−√2)=7",
    "(3+\\sqrt2)(3-\\sqrt2)=7"
  ],
  [
    "∣a+b∣≤∣a∣+∣b∣",
    "|a+b|\\le|a|+|b|"
  ],
  [
    "∣a+b∣≥∣a∣+∣b∣",
    "|a+b|\\ge|a|+|b|"
  ],
  [
    "∣x+y∣ₚ≤max(∣x∣ₚ,∣y∣ₚ)",
    "|x+y|_p\\le\\max(|x|_p,|y|_p)"
  ],
  [
    "∣x+y∣ₚ≥∣x∣ₚ+∣y∣ₚ",
    "|x+y|_p\\ge|x|_p+|y|_p"
  ],
  [
    "d(x,z)≤d(x,y)+d(y,z)",
    "d(x,z)\\le d(x,y)+d(y,z)"
  ],
  [
    "d(x,y)≤0",
    "d(x,y)\\le0"
  ],
  [
    "2√10",
    "2\\sqrt{10}"
  ],
  [
    "2√3",
    "2\\sqrt3"
  ],
  [
    "√(9+16)",
    "\\sqrt{9+16}"
  ],
  [
    "√(k/m)",
    "\\sqrt{k/m}"
  ],
  [
    "√(m/k)",
    "\\sqrt{m/k}"
  ],
  [
    "√n",
    "\\sqrt n"
  ],
  [
    "√x",
    "\\sqrt x"
  ],
  [
    "√3/2",
    "\\sqrt3/2"
  ],
  [
    "0≤x≤1",
    "0\\le x\\le1"
  ],
  [
    "0≤y≤x≤1",
    "0\\le y\\le x\\le1"
  ],
  [
    "0≤x≤1, x≤y≤1",
    "0\\le x\\le1,\\ x\\le y\\le1"
  ],
  [
    "0≤y≤1, 0≤x≤y",
    "0\\le y\\le1,\\ 0\\le x\\le y"
  ],
  [
    "0≤y≤1, y≤x≤1",
    "0\\le y\\le1,\\ y\\le x\\le1"
  ],
  [
    "0≤y≤x, 0≤x≤1",
    "0\\le y\\le x,\\ 0\\le x\\le1"
  ],
  [
    "0≤x<1",
    "0\\le x<1"
  ],
  [
    "(x,y)→(0,0)",
    "(x,y)\\to(0,0)"
  ],
  [
    "p≥1",
    "p\\ge1"
  ],
  [
    "k≥1",
    "k\\ge1"
  ],
  [
    "x∈S",
    "x\\in S"
  ],
  [
    "x≤m",
    "x\\le m"
  ],
  [
    "s−ε<x≤s",
    "s-\\varepsilon<x\\le s"
  ],
  [
    "f(x)∈S",
    "f(x)\\in S"
  ],
  [
    "a∈A",
    "a\\in A"
  ],
  [
    "x∈A",
    "x\\in A"
  ]
];
for(const [raw,expected] of reviewedResiduals){const spans=tex.migratedParts(raw,true);assert.equal(spans.length,1,raw);assert.equal(spans[0].raw,raw);assert.equal(spans[0].tex,expected,raw);assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);}
const exponentFixtures=[["eˣ²","e^{x^2}"],["e²ˣ","e^{2x}"],["(e²ˣy)′","(e^{2x}y)'"],["exp(∫2dx)","\\exp\\left(\\int2\\,dx\\right)"]];
for(const [raw,expected] of exponentFixtures){const spans=tex.migratedParts(raw,true);assert.equal(spans.length,1,raw);assert.equal(spans[0].tex,expected,raw);assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);}
require('../js/challenge.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const m of html.matchAll(/<script src="questions\/([\w-]+)\.js"><\/script>/g)){
 if(m[1]==='boss-classification'||m[1]==='question-kinds')continue;
 require('../questions/'+m[1]+'.js');
}
let count=0,converted=0,legacy=0;const failures=[];
// Collect residual notation separately from syntax errors: prose-only questions are valid.
const residuals=new Map();let fieldsChecked=0;const residualQuestions=new Set();
const residualPattern=/[\u2070-\u209f\u2100-\u214f\u2190-\u21ff\u2200-\u22ff\u0370-\u03ff×÷±−′]|[A-Za-z0-9][_^][A-Za-z0-9{(]|[A-Za-z0-9)]\s*[=<>]\s*[A-Za-z0-9(]/u;

for(const q of MA.challenge.allQuestions()){
 let n=0;
 for(const [name,value] of [['prompt',q.prompt],['why',q.why],['answer',q.answer],...q.choices.map((x,i)=>['choice '+i,x])]){
  try{fieldsChecked++;const spans=tex.migratedParts(value,true);assert.equal(spans.map(p=>p.raw??p.text).join(''),value);for(const p of spans){if(p.kind==='text'&&residualPattern.test(p.text)){residualQuestions.add(q.id);const key=q.id+' '+name;if(!residuals.has(key))residuals.set(key,[]);residuals.get(key).push(p.text);}}for(const p of spans.filter(p=>p.kind==='tex')){katex.renderToString(p.tex,tex.options(p.display));if(p.converted)converted++;else count++;n++;}}
  catch(e){failures.push(q.id+' '+name+': '+e.message);}
 }
 const written=tex.writtenTex(q);if(written!==null){try{katex.renderToString(written,tex.options(false));}catch(e){failures.push(q.id+' written answer: '+e.message);}}
 if(!n)legacy++;
}
// Optional machine-readable review queue; never treat an unreviewed heuristic as a mathematical proof.
if(process.env.ATLAS_MATH_AUDIT_PATH)fs.writeFileSync(process.env.ATLAS_MATH_AUDIT_PATH,JSON.stringify({fieldsChecked,residualQuestions:residualQuestions.size,residualFields:residuals.size,failures,entries:[...residuals].map(([field,segments])=>({field,segments}))},null,2)+'\n');
console.log({fieldsChecked,residualQuestions:residualQuestions.size,residualFields:residuals.size});
assert.deepEqual(failures,[]);
console.log({explicitFormulas:count,migratedFormulaSpans:converted,questionsWithoutConvertedOrExplicitTeX:legacy});

// Embedded arithmetic and malformed absolute-value migration regression.
for(const [source,raw,expected] of [
  [
    "여집합은 n−k개이다.",
    "n−k",
    "n-k"
  ],
  [
    "순서 있게 뽑은 8×7가지",
    "8×7",
    "8\\times 7"
  ],
  [
    "전체확률은 0.2×1/3 + 0.5×2/3 = 0.4이다.",
    "0.2×1/3 + 0.5×2/3 = 0.4",
    "0.2\\times 1/3 + 0.5\\times 2/3 = 0.4"
  ],
  [
    "왼쪽 기울기는 −1이다.",
    "−1",
    "-1"
  ],
  [
    "Δ와 편미분",
    "Δ",
    "\\Delta"
  ],
  [
    "f(z)=|z|²는 어디에서 복소미분 가능한가?",
    "f(z)=|z|²",
    "f(z)=|z|^2"
  ]
]) {
 const spans=tex.migratedParts(source,true);
 assert.equal(spans.map(p=>p.raw??p.text).join(''),source);
 assert.ok(spans.some(p=>p.raw===raw&&p.tex===expected),source);
 assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);
}
for(const source of ['2026-12-11','version 2.1','1/0','5×7cm']) assert.ok(tex.migratedParts(source,true).every(p=>p.kind==='text'),source);

// Preserve complete formulas and verify raw-answer grading independently of typography.
for(const [raw,expected] of [
  [
    "1/(1−x²)",
    "\\frac1{1-x^2}"
  ],
  [
    "Mₖ₊₁≥Mₖ",
    "M_{k+1}\\ge M_k"
  ],
  [
    "⟨T',φ⟩=−⟨T,φ'⟩",
    "\\langle T',\\phi\\rangle=-\\langle T,\\phi'\\rangle"
  ],
  [
    "ξᵀA(x)ξ≥λ|ξ|²",
    "\\xi^TA(x)\\xi\\ge\\lambda|\\xi|^2"
  ],
  [
    "e^(−πξ²)",
    "e^{-\\pi\\xi^2}"
  ],
  [
    "(2e^(−t),3e^(2t))",
    "(2e^{-t},3e^{2t})"
  ],
  [
    "Wᵘ(p)∩Wˢ(q)",
    "W^u(p)\\cap W^s(q)"
  ]
]) {
 const spans=tex.migratedParts(raw,true);
 assert.equal(spans.length,1,raw);
 assert.equal(spans[0].raw,raw);
 assert.equal(spans[0].tex,expected,raw);
 assert.match(katex.renderToString(expected,tex.options(false)),/katex-mathml/);
}
let gradingChecked=0,wrongChoicesChecked=0;
for(const q of MA.challenge.allQuestions()){
 assert.equal(MA.challenge.grade(q,q.answer),true,q.id+' correct answer');
 gradingChecked++;
 for(const choice of q.choices)if(choice!==q.answer){assert.equal(MA.challenge.grade(q,choice),false,q.id+' incorrect choice');wrongChoicesChecked++;}
}
console.log({gradingChecked,wrongChoicesChecked});

// New priority-bank content is reviewed separately; fail if a future edit
// leaves any of its currently supported mathematical notation unconverted.
const priority=MA.challenge.allQuestions().filter(q=>q.id.startsWith('ga.priority.'));
assert.equal(priority.length,102);
assert.equal(priority.filter(q=>q.written).length,29);
for(const q of priority) {
 for(const s of [q.prompt,q.why,q.answer,...q.choices]){
  const spans=tex.migratedParts(s,true);
  assert.equal(spans.map(p=>p.raw??p.text).join(''),s,q.id);
  assert.ok(!spans.some(p=>p.kind==='text'&&residualPattern.test(p.text)),q.id+': '+s);
 }
}
console.log({generalAlgebraQuestions:priority.length,generalAlgebraResidualFields:0});

// English is presentation only: check complete translations against the original
// bank, including shuffled choice display, raw-answer grading, and explicit TeX.
require('../js/quiz-english.js');
require('../js/quiz-en-general-algebra.js');
require('../js/quiz-en-group-theory.js');
require('../js/quiz-en-core-algebra.js');
const translatedAlgebra=MA.challenge.allQuestions().filter(q=>q.id.startsWith('ga.priority.')||/^(?:group\.(?:normal|quotient|homomorphism|subgroup|cyclic|action|sylow)|ring\.(?:ideal|factor)|field\.(?:extension|galois))\./.test(q.id));
assert.equal(translatedAlgebra.length,245);
require('../js/quiz-en-core-topology.js');
const translatedTopology=MA.challenge.allQuestions().filter(q=>/^(?:top\.(?:continuity|compact|connected)|at\.(?:pi1|vankampen|covering|homology))\./.test(q.id));
assert.equal(translatedTopology.length,94);
require('../js/quiz-en-core-manifolds.js');
const translatedManifolds=MA.challenge.allQuestions().filter(q=>/^(?:dg\.(?:curves|curvature|metric|gaussbonnet)|dt\.(?:morse|transverse)|at\.duality)\./.test(q.id));
assert.equal(translatedManifolds.length,71);
require('../js/quiz-en-core-analysis.js');
const translatedAnalysis=MA.challenge.allQuestions().filter(q=>/^(?:la\.(?:basis|maps|det|eigen|inner)|ra\.(?:sequence|continuity|uniform)|measure\.(?:basic|integration|lp)|fa\.banach)\./.test(q.id));
assert.equal(translatedAnalysis.length,192);
require('../js/quiz-en-number-theory.js');
const translatedNumberTheory=MA.challenge.allQuestions().filter(q=>/^nt\.(?:divisibility|congruence|fermat|functions|quadratic)\./.test(q.id));
assert.equal(translatedNumberTheory.length,50);
require('../js/quiz-en-geometry-representation.js');
const translatedGeometryRep=MA.challenge.allQuestions().filter(q=>/^(?:dt\.(?:smooth|forms|derham|bundle|sw|euler|chern)|rep\.(?:basic|character|induction))\./.test(q.id));
assert.equal(translatedGeometryRep.length,100);
require('../js/quiz-en-core-advanced.js');
const translatedAdvanced=MA.challenge.allQuestions().filter(q=>/^(?:module\.(?:basic|pid)|ha\.(?:exact|derived)|cx\.(?:holomorphic|cauchy|singularity|mapping)|at\.(?:cohomology|cellular))\./.test(q.id));
assert.equal(translatedAdvanced.length,157);
require('../js/quiz-en-core-applied.js');
const translatedApplied=MA.challenge.allQuestions().filter(q=>/^ap\.[^.]+\.q0[1-4]$/.test(q.id));
assert.equal(translatedApplied.length,100);
require('../js/quiz-en-core-abstract.js');
const translatedAbstract=MA.challenge.allQuestions().filter(q=>/^(?:cat\.(?:basic|limits|adjoint|yoneda)|ca\.(?:localization|noetherian|integral|dimension|primary|dvr)|ag\.(?:affine|spec|scheme|projective|tangent))\./.test(q.id)||/^lie\.basic\.(?:jacobi|comm|gl)$/.test(q.id));
assert.equal(translatedAbstract.length,143);
let englishFields=0,englishSpans=0;
for(const q of [...translatedAlgebra,...translatedTopology,...translatedManifolds,...translatedAnalysis,...translatedNumberTheory,...translatedGeometryRep,...translatedAdvanced,...translatedApplied,...translatedAbstract]){
 assert.ok(MA.quizEnglish.has(q),q.id);
 const fields=[['prompt',q.prompt],['why',q.why],...q.choices.slice().reverse().map(s=>['choice',s])];
 for(const [field,raw] of fields){
  const value=MA.quizEnglish.get(q,field,raw,true);
  assert.ok(value.trim()&&!/[\uac00-\ud7a3]/u.test(value),q.id);
  assert.equal(MA.quizEnglish.get(q,field,raw,false),raw);
  const parts=tex.migratedParts(value,true);
  assert.equal(parts.map(p=>p.raw??p.text).join(''),value,q.id);
  for(const p of parts.filter(p=>p.kind==='tex')){
   assert.match(katex.renderToString(p.tex,tex.options(p.display)),/katex-mathml/);
   englishSpans++;
  }
  englishFields++;
 }
 assert.equal(MA.challenge.grade(q,q.answer),true);
 for(const choice of q.choices.filter(s=>s!==q.answer))assert.equal(MA.challenge.grade(q,choice),false);
}
const untranslated=MA.challenge.allQuestions().find(q=>!MA.quizEnglish.has(q));
assert.ok(untranslated);
assert.equal(MA.quizEnglish.get(untranslated,'prompt',untranslated.prompt,true),untranslated.prompt);
MA.settings={prefs:{language:'ko',quizLanguage:'en'}};
assert.equal(MA.quizEnglish.mode(),true);
MA.settings.prefs.quizLanguage='ko';
assert.equal(MA.quizEnglish.mode(),false);
MA.settings.prefs.quizLanguage='auto';MA.settings.prefs.language='en';
assert.equal(MA.quizEnglish.mode(),true);
console.log({englishCoverage:MA.quizEnglish.counts(),englishFields,englishSpans});
