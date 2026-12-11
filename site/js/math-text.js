// Offline math typography for the existing plain-text question banks.
// Presentation only: the original prompt/answer strings remain untouched.
'use strict';
MA.mathText = (() => {
  const table=(from,to)=>Object.fromEntries([...from].map((c,i)=>[c,[...to][i]]));
  const sub=table('₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ','0123456789+-=()aehijklmnoprstuvx');
  const sup={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-","⁼":"=","⁽":"(","⁾":")","ⁱ":"i","ⁿ":"n","ᴬ":"A","ᴮ":"B","ᴰ":"D","ᴱ":"E","ᴳ":"G","ᴴ":"H","ᴵ":"I","ᴶ":"J","ᴷ":"K","ᴸ":"L","ᴹ":"M","ᴺ":"N","ᴼ":"O","ᴾ":"P","ᴿ":"R","ᵀ":"T","ᵁ":"U","ⱽ":"V","ᵂ":"W","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g","ʰ":"h","ʲ":"j","ᵏ":"k","ˡ":"l","ᵐ":"m","ᵒ":"o","ᵖ":"p","ʳ":"r","ˢ":"s","ᵗ":"t","ᵘ":"u","ᵛ":"v","ʷ":"w","ˣ":"x","ʸ":"y","ᶻ":"z"};
  // The Unicode forms above are not all present in pixel fonts. Render the base
  // and scripts together, including multiple consecutive indices/powers.
  const scripts='['+Object.keys(sub).join('')+Object.keys(sup).join('')+']';
  const base='[A-Za-z0-9\\u0370-\\u03ff\\u2100-\\u214f]+|[)\\]]';
  const suffix='(?:'+scripts+'+|[_^](?:\\{[A-Za-z0-9+\\-(), =\\u0370-\\u03ff]+\\}|[A-Za-z0-9\\u0370-\\u03ff]))';
  const run=new RegExp('(?:'+base+')(?:'+suffix+')+|'+scripts+'+|\\b(?:Gal|Aut|Hom|End|Ext|Tor|Sym|GL|SL|SO|Sp|PSL|PGL)\\b|[\\u2100-\\u214f\\u2200-\\u22ff\\u27c0-\\u27ef\\u2980-\\u29ff\\u2190-\\u21ff\\u0370-\\u03ff×÷±−◁▷△∞∅]', 'gu');
  const scriptPattern=new RegExp(scripts+'+|[_^](?:\\{[A-Za-z0-9+\\-(), =\\u0370-\\u03ff]+\\}|[A-Za-z0-9\\u0370-\\u03ff])','gu');
  function parts(text) {
    text=String(text??'');
    const out=[];
    let end=0;
    for(const m of text.matchAll(run)){
      if(m.index>end)out.push({kind:'text',text:text.slice(end,m.index)});
      const value=m[0], children=[];let pos=0;
      for(const s of value.matchAll(scriptPattern)){
        if(s.index>pos)children.push({kind:'base',text:value.slice(pos,s.index)});
        const v=s[0];
        if(v[0]==='_'||v[0]==='^')children.push({kind:v[0]==='_'?'sub':'sup',text:v.slice(1).replace(/^\{|\}$/g,'')});
        else for(const ch of v){
          const kind=Object.hasOwn(sub,ch)?'sub':'sup', plain=(kind==='sub'?sub:sup)[ch];
          const prev=children.at(-1);
          if(prev?.kind===kind)prev.text+=plain;
          else children.push({kind,text:plain});
        }
        pos=s.index+v.length;
      }
      if(pos<value.length)children.push({kind:'base',text:value.slice(pos)});
      out.push({kind:'math',raw:value,children});
      end=m.index+value.length;
    }
    if(end<text.length)out.push({kind:'text',text:text.slice(end)});
    return out;
  }
  function renderLegacy(text) {
    const root=document.createElement('span');
    root.className='math-text';
    for(const p of parts(text)){
      if(p.kind==='text'){root.append(document.createTextNode(p.text));continue}
      const m=document.createElement('span');
      m.className='math-run';
      for(const c of p.children){
        if(c.kind==='base')m.append(document.createTextNode(c.text));
        else{const el=document.createElement(c.kind);el.textContent=c.text;m.append(el)}
      }
      root.append(m);
    }
    return root;
  }
  // Explicit TeX is independent of legacy Unicode. Unclosed delimiters fail CI.
  function texParts(text, strict=false) {
    text=String(text??'');
    const out=[];let pos=0;
    const token=/\\[()[\]]/g;
    let m;
    while((m=token.exec(text))){
      if(m[0]!=='\\('&&m[0]!=='\\['){
        if(strict)throw Error('Unmatched closing math delimiter at '+m.index);
        continue;
      }
      const display=m[0]==='\\[';
      const close=display?'\\]':'\\)';
      const start=m.index,end=text.indexOf(close,start+2);
      if(end<0){if(strict)throw Error('Unclosed math delimiter at '+start);break;}
      const tex=text.slice(start+2,end);
      if(strict&&(/\\[()[\]]/.test(tex)||!tex.trim()))throw Error('Nested or empty math delimiter at '+start);
      if(start>pos)out.push({kind:'text',text:text.slice(pos,start)});
      out.push({kind:'tex',tex,display,raw:text.slice(start,end+2)});
      pos=end+2;token.lastIndex=pos;
    }
    if(pos<text.length)out.push({kind:'text',text:text.slice(pos)});
    return out;
  }
  // Display-only conversion of known expressions and unambiguous atomic scripts.
  // Do not infer arbitrary formula boundaries from prose.
  const authored = new Map(Object.entries({
    'Gal(F₈₁/F₃)': '\\operatorname{Gal}(\\mathbb F_{81}/\\mathbb F_3)',
    'Gal(ℚ(√2,√3)/ℚ)': '\\operatorname{Gal}(\\mathbb Q(\\sqrt{2},\\sqrt{3})/\\mathbb Q)',
    'Gal(L/K)◁Gal(L/F)': '\\operatorname{Gal}(L/K)\\triangleleft\\operatorname{Gal}(L/F)',
    'Gal(L/K)': '\\operatorname{Gal}(L/K)',
    'Gal(K/F)': '\\operatorname{Gal}(K/F)',
    'Gal(L/F)≅S₃': '\\operatorname{Gal}(L/F)\\cong S_3',
    'Gal(L/F)': '\\operatorname{Gal}(L/F)',
    'H≤Gal(L/F)': 'H\\le\\operatorname{Gal}(L/F)',
    '[L:Lᴴ]=|H|': '[L:L^H]=|H|',
    '[Lᴴ:F]=|H|': '[L^H:F]=|H|',
    '[L:Lᴴ]=[L:F]': '[L:L^H]=[L:F]',
    'ℚ(ζ₇)/ℚ': '\\mathbb Q(\\zeta_7)/\\mathbb Q',
    '(ℤ/7ℤ)×': '(\\mathbb Z/7\\mathbb Z)^\\times',
    '81=3⁴': '81=3^4',
    'x↦x³': 'x\\mapsto x^3',
    'x↦x⁴': 'x\\mapsto x^4',
    'x³−2': 'x^3-2',
    '∛2': '\\sqrt[3]{2}',
    'C₂×C₂': 'C_2\\times C_2',
    'C₄×C₆': 'C_4\\times C_6',
    'C₄×C₄': 'C_4\\times C_4',
    'Cₘ×Cₙ': 'C_m\\times C_n',
    'n/gcd(n,k)': '\\frac{n}{\\gcd(n,k)}',
    '|H||K|/|H∩K|': '\\frac{|H||K|}{|H\\cap K|}',
    'ℤ/12ℤ': '\\mathbb Z/12\\mathbb Z',
    'Ext¹_ℤ': '\\operatorname{Ext}^1_{\\mathbb Z}'
  }));
  // Reviewed compound strings from shipped algebra, analysis and topology banks.
  for(const [raw,tex] of [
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
]) {
    if(authored.has(raw)&&authored.get(raw)!==tex)throw Error('Conflicting formula: '+raw);
    authored.set(raw,tex);
  }
  // Third pass: limits, integral bounds, matrices, tensors and complete indices.
  for(const [raw,tex] of [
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
]) {
    if(authored.has(raw)&&authored.get(raw)!==tex)throw Error('Conflicting formula: '+raw);
    authored.set(raw,tex);
  }
  // Reviewed residual expressions, including corrected fractional powers.
  for(const [raw,tex] of [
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
]) {
    if(authored.has(raw)&&authored.get(raw)!==tex)throw Error('Conflicting formula: '+raw);
    authored.set(raw,tex);
  }
  // Third-pass exact compound migration; no question text or grading edits.
  for(const [raw,tex] of [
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
]) {
    if(authored.has(raw)&&authored.get(raw)!==tex)throw Error('Conflicting formula: '+raw);
    authored.set(raw,tex);
  }
  // Clarify the intended nested exponent in the integrating-factor distractor.
  for(const [raw,tex] of [
  [
    "eˣ²",
    "e^{x^2}"
  ],
  [
    "(e²ˣy)′",
    "(e^{2x}y)'"
  ],
  [
    "exp(∫2dx)",
    "\\exp\\left(\\int2\\,dx\\right)"
  ]
]) authored.set(raw,tex);
  // Fourth-pass reviewed residual expressions from core algebra.
  for(const [raw,tex] of [
  [
    "HK=G",
    "HK=G"
  ],
  [
    "|G|=60",
    "|G|=60"
  ],
  [
    "|H|=12",
    "|H|=12"
  ],
  [
    "H=G",
    "H=G"
  ],
  [
    "m=n",
    "m=n"
  ],
  [
    "30/5=6",
    "30/5=6"
  ],
  [
    "|G|=48",
    "|G|=48"
  ],
  [
    "|X|=8",
    "|X|=8"
  ],
  [
    "48/8=6",
    "48/8=6"
  ],
  [
    "|X|≡|Xᴳ| (mod p)",
    "|X|\\equiv |X^G|\\pmod p"
  ],
  [
    "|X|≡|G| (mod p)",
    "|X|\\equiv |G|\\pmod p"
  ],
  [
    "|Xᴳ|≡0 (mod p)",
    "|X^G|\\equiv0\\pmod p"
  ],
  [
    "y=g·x",
    "y=g\\cdot x"
  ],
  [
    "(27+3+3)/3=11",
    "(27+3+3)/3=11"
  ],
  [
    "|G|=72",
    "|G|=72"
  ],
  [
    "p∤(q−1)",
    "p\\nmid(q-1)"
  ],
  [
    "I=R",
    "I=R"
  ],
  [
    "I={0}",
    "I=\\{0\\}"
  ],
  [
    "1=a+b",
    "1=a+b"
  ],
  [
    "x≠0",
    "x\\ne0"
  ],
  [
    "(a,b)=(d)",
    "(a,b)=(d)"
  ],
  [
    "d=ra+sb",
    "d=ra+sb"
  ],
  [
    "d=ab",
    "d=ab"
  ],
  [
    "x=0",
    "x=0"
  ],
  [
    "x−1",
    "x-1"
  ],
  [
    "(p)=R",
    "(p)=R"
  ],
  [
    "L=F",
    "L=F"
  ],
  [
    "q=p",
    "q=p"
  ]
]) {
    if(authored.has(raw)&&authored.get(raw)!==tex)throw Error('Conflicting formula: '+raw);
    authored.set(raw,tex);
  }
  // Fifth-pass reviewed expressions from six additional banks.
  for(const [raw,tex] of [
  [
    "3×3",
    "3\\times3"
  ],
  [
    "4×4",
    "4\\times4"
  ],
  [
    "z=0",
    "z=0"
  ],
  [
    "χ=2−2g",
    "\\chi=2-2g"
  ],
  [
    "A⊆X",
    "A\\subseteq X"
  ],
  [
    "p_*",
    "p_*"
  ],
  [
    "f(c)=0",
    "f(c)=0"
  ],
  [
    "|c|=1",
    "|c|=1"
  ],
  [
    "|z|=2",
    "|z|=2"
  ],
  [
    "e^(1/z)",
    "e^{1/z}"
  ],
  [
    "x≡y",
    "x\\equiv y"
  ],
  [
    "Ind_H^G",
    "\\operatorname{Ind}_H^G"
  ],
  [
    "U∩V",
    "U\\cap V"
  ],
  [
    "W≤V",
    "W\\le V"
  ],
  [
    "T:V→W",
    "T:V\\to W"
  ],
  [
    "u−v",
    "u-v"
  ],
  [
    "x∈(0,1)",
    "x\\in(0,1)"
  ],
  [
    "x=1",
    "x=1"
  ],
  [
    "x=2",
    "x=2"
  ],
  [
    "f=0",
    "f=0"
  ],
  [
    "f=u+iv",
    "f=u+iv"
  ],
  [
    "|z|=1",
    "|z|=1"
  ],
  [
    "z=1",
    "z=1"
  ],
  [
    "∣z∣=2",
    "|z|=2"
  ],
  [
    "7−2=5",
    "7-2=5"
  ],
  [
    "f(0)=0",
    "f(0)=0"
  ],
  [
    "f(z)=cz",
    "f(z)=cz"
  ],
  [
    "p−q",
    "p-q"
  ],
  [
    "x≡2",
    "x\\equiv2"
  ],
  [
    "x≡3",
    "x\\equiv3"
  ],
  [
    "x≡1",
    "x\\equiv1"
  ],
  [
    "gcd(a,n)=1",
    "\\gcd(a,n)=1"
  ],
  [
    "p−1",
    "p-1"
  ],
  [
    "a^(p−1)≡1",
    "a^{p-1}\\equiv1"
  ],
  [
    "a∪b",
    "a\\cup b"
  ],
  [
    "L=O(−1)",
    "L=O(-1)"
  ],
  [
    "S⊆G",
    "S\\subseteq G"
  ],
  [
    "N∪M",
    "N\\cup M"
  ],
  [
    "K=H",
    "K=H"
  ],
  [
    "H∩N",
    "H\\cap N"
  ],
  [
    "N={e}",
    "N=\\{e\\}"
  ],
  [
    "h=f(g)",
    "h=f(g)"
  ],
  [
    "f(x)=f(y)",
    "f(x)=f(y)"
  ],
  [
    "12/gcd(12,8)=3",
    "12/\\gcd(12,8)=3"
  ],
  [
    "q:X→Y",
    "q:X\\to Y"
  ],
  [
    "g:Y→Z",
    "g:Y\\to Z"
  ],
  [
    "A∩U",
    "A\\cap U"
  ],
  [
    "id:ℝ_discrete→ℝ_standard",
    "\\operatorname{id}:\\mathbb R_{\\mathrm{discrete}}\\to\\mathbb R_{\\mathrm{standard}}"
  ],
  [
    "(x,y)↦(f(x),y)",
    "(x,y)\\mapsto(f(x),y)"
  ],
  [
    "X×Y",
    "X\\times Y"
  ],
  [
    "d(x,y)=1",
    "d(x,y)=1"
  ],
  [
    "(x≠y)",
    "(x\\ne y)"
  ],
  [
    "[a,b][c,d]=1",
    "[a,b][c,d]=1"
  ],
  [
    "r:X→A",
    "r:X\\to A"
  ],
  [
    "r_*",
    "r_*"
  ],
  [
    "i_*=id",
    "i_*=\\operatorname{id}"
  ],
  [
    "X=U∪V",
    "X=U\\cup V"
  ],
  [
    "n≥3",
    "n\\ge3"
  ],
  [
    "ab=ba",
    "ab=ba"
  ],
  [
    "9−5=4",
    "9-5=4"
  ],
  [
    "a=b=1",
    "a=b=1"
  ],
  [
    "γ:[0,1]→B",
    "\\gamma:[0,1]\\to B"
  ],
  [
    "n↦6n",
    "n\\mapsto6n"
  ],
  [
    "n↦n/6",
    "n\\mapsto n/6"
  ],
  [
    "n↦0",
    "n\\mapsto0"
  ],
  [
    "p:(E,e)→(B,b)",
    "p:(E,e)\\to(B,b)"
  ],
  [
    "dim(U+W)=7",
    "\\dim(U+W)=7"
  ],
  [
    "dim(U∩W)",
    "\\dim(U\\cap W)"
  ],
  [
    "5+4−7=2",
    "5+4-7=2"
  ],
  [
    "U+W=V",
    "U+W=V"
  ],
  [
    "dim(U∩W)=0",
    "\\dim(U\\cap W)=0"
  ],
  [
    "V=U⊕W",
    "V=U\\oplus W"
  ],
  [
    "U=W",
    "U=W"
  ],
  [
    "x+y=1",
    "x+y=1"
  ],
  [
    "a+b=6,a−b=2",
    "a+b=6,a-b=2"
  ],
  [
    "U⊆W",
    "U\\subseteq W"
  ],
  [
    "W⊆U",
    "W\\subseteq U"
  ],
  [
    "U∩W=0",
    "U\\cap W=0"
  ],
  [
    "7−4=3",
    "7-4=3"
  ],
  [
    "T(x,y)=(2x+y,x−y)",
    "T(x,y)=(2x+y,x-y)"
  ],
  [
    "2·3+2=8",
    "2\\cdot3+2=8"
  ],
  [
    "3−2=1",
    "3-2=1"
  ],
  [
    "P:V→V",
    "P:V\\to V"
  ],
  [
    "v=(v−Pv)+Pv",
    "v=(v-Pv)+Pv"
  ],
  [
    "P=I",
    "P=I"
  ],
  [
    "T(x,y,z)=(x+y,y+z)",
    "T(x,y,z)=(x+y,y+z)"
  ],
  [
    "x=−y,z=−y",
    "x=-y,z=-y"
  ],
  [
    "T:V→V",
    "T:V\\to V"
  ],
  [
    "T(Tv)=0",
    "T(Tv)=0"
  ],
  [
    "T=0",
    "T=0"
  ],
  [
    "T(x,y)=(x+y,2y)",
    "T(x,y)=(x+y,2y)"
  ],
  [
    "3·5−7·2=1",
    "3\\cdot5-7\\cdot2=1"
  ],
  [
    "3−2·(−2)=7",
    "3-2\\cdot(-2)=7"
  ],
  [
    "u=(1,2,3),v=(2,0,1)",
    "u=(1,2,3),v=(2,0,1)"
  ],
  [
    "det(I+uv^T)",
    "\\det(I+uv^T)"
  ],
  [
    "1+v^Tu=6",
    "1+v^Tu=6"
  ],
  [
    "Av=0",
    "Av=0"
  ],
  [
    "A=diag(2,2,−1)",
    "A=\\operatorname{diag}(2,2,-1)"
  ],
  [
    "(x−2)(x+1)",
    "(x-2)(x+1)"
  ],
  [
    "1·3+2·0−1·3=0",
    "1\\cdot3+2\\cdot0-1\\cdot3=0"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Sixth-pass exact expressions reviewed in calculus, discrete mathematics, probability and proof banks.
  for(const [raw,tex] of [
  [
    "n−1",
    "n-1"
  ],
  [
    "y=x",
    "y=x"
  ],
  [
    "n→∞",
    "n\\to \\infty"
  ],
  [
    "2×2",
    "2\\times 2"
  ],
  [
    "y=0",
    "y=0"
  ],
  [
    "y=1",
    "y=1"
  ],
  [
    "y(0)=1",
    "y(0)=1"
  ],
  [
    "a=b",
    "a=b"
  ],
  [
    "x→0",
    "x\\to 0"
  ],
  [
    "x=y",
    "x=y"
  ],
  [
    "A⊆B",
    "A\\subseteq B"
  ],
  [
    "t=1",
    "t=1"
  ],
  [
    "t=0",
    "t=0"
  ],
  [
    "x+y=0",
    "x+y=0"
  ],
  [
    "[−1,1]",
    "[-1,1]"
  ],
  [
    "a≤b",
    "a\\le b"
  ],
  [
    "y(0)=0",
    "y(0)=0"
  ],
  [
    "[−2,2]",
    "[-2,2]"
  ],
  [
    "x→3",
    "x\\to 3"
  ],
  [
    "x≠3",
    "x\\ne 3"
  ],
  [
    "(x−3)(x+3)",
    "(x-3)(x+3)"
  ],
  [
    "(f(3+h)−f(3))/h",
    "(f(3+h)-f(3))/h"
  ],
  [
    "h→0",
    "h\\to 0"
  ],
  [
    "f(x)=∣x∣",
    "f(x)=|x|"
  ],
  [
    "−2x",
    "-2x"
  ],
  [
    "(0≤x≤2)",
    "(0\\le x\\le 2)"
  ],
  [
    "−1<x<1",
    "-1<x<1"
  ],
  [
    "y′=−y",
    "y'=-y"
  ],
  [
    "y′(0)=0",
    "y'(0)=0"
  ],
  [
    "a≠0",
    "a\\ne 0"
  ],
  [
    "P(B)=0.4",
    "P(B)=0.4"
  ],
  [
    "n−2",
    "n-2"
  ],
  [
    "b≤a",
    "b\\le a"
  ],
  [
    "A×B",
    "A\\times B"
  ],
  [
    "(−1)",
    "(-1)"
  ],
  [
    "n×n",
    "n\\times n"
  ],
  [
    "n=0",
    "n=0"
  ],
  [
    "x′=y",
    "x'=y"
  ],
  [
    "y=f(x)",
    "y=f(x)"
  ],
  [
    "f(x)=3x",
    "f(x)=3x"
  ],
  [
    "f(0)=−2",
    "f(0)=-2"
  ],
  [
    "f(2)=1",
    "f(2)=1"
  ],
  [
    "v(t)=3t",
    "v(t)=3t"
  ],
  [
    "s(0)=2",
    "s(0)=2"
  ],
  [
    "F(x)=2x",
    "F(x)=2x"
  ],
  [
    "p=1",
    "p=1"
  ],
  [
    "−3<x<3",
    "-3<x<3"
  ],
  [
    "x=6",
    "x=6"
  ],
  [
    "−1/6",
    "-1/6"
  ],
  [
    "u=(1,2,−1)",
    "u=(1,2,-1)"
  ],
  [
    "v=(2,0,2)",
    "v=(2,0,2)"
  ],
  [
    "2+0−2=0",
    "2+0-2=0"
  ],
  [
    "x=r",
    "x=r"
  ],
  [
    "y=r",
    "y=r"
  ],
  [
    "f=xy",
    "f=xy"
  ],
  [
    "f=(y,x)",
    "f=(y,x)"
  ],
  [
    "z=x+y",
    "z=x+y"
  ],
  [
    "F=(x,y,z)",
    "F=(x,y,z)"
  ],
  [
    "A=2",
    "A=2"
  ],
  [
    "y′=2y",
    "y'=2y"
  ],
  [
    "y(0)=3",
    "y(0)=3"
  ],
  [
    "y′=y(1−y)",
    "y'=y(1-y)"
  ],
  [
    "y′+2y=x",
    "y'+2y=x"
  ],
  [
    "X′=AX",
    "X'=AX"
  ],
  [
    "Av=λv",
    "Av=\\lambda v"
  ],
  [
    "t→∞",
    "t\\to \\infty"
  ],
  [
    "n=1",
    "n=1"
  ],
  [
    "n=2",
    "n=2"
  ],
  [
    "n=3",
    "n=3"
  ],
  [
    "b=0",
    "b=0"
  ],
  [
    "a=1",
    "a=1"
  ],
  [
    "P(A∩B)",
    "P(A\\cap B)"
  ],
  [
    "P(A∪B)",
    "P(A\\cup B)"
  ],
  [
    "A∩B",
    "A\\cap B"
  ],
  [
    "k−1",
    "k-1"
  ],
  [
    "n=4",
    "n=4"
  ],
  [
    "n(n−1)/2",
    "n(n-1)/2"
  ],
  [
    "A=B",
    "A=B"
  ],
  [
    "b=ak",
    "b=ak"
  ],
  [
    "np−mp",
    "np-mp"
  ],
  [
    "P(X=1)",
    "P(X=1)"
  ],
  [
    "1/(1−z)",
    "1/(1-z)"
  ],
  [
    "u=1",
    "u=1"
  ],
  [
    "1/(1−3z)",
    "1/(1-3z)"
  ],
  [
    "E[X]=3",
    "E[X]=3"
  ],
  [
    "2exp(−2)",
    "2exp(-2)"
  ],
  [
    "e^(2t)",
    "e^{2t}"
  ],
  [
    "x′=Ax",
    "x'=Ax"
  ],
  [
    "θ′=1",
    "\\theta '=1"
  ],
  [
    "y′=f(t,y)",
    "y'=f(t,y)"
  ],
  [
    "n=2k+1",
    "n=2k+1"
  ],
  [
    "n=dk",
    "n=dk"
  ],
  [
    "n=2k",
    "n=2k"
  ],
  [
    "n≥x",
    "n\\ge x"
  ],
  [
    "f(x)=2x+3",
    "f(x)=2x+3"
  ],
  [
    "f(1)=5",
    "f(1)=5"
  ],
  [
    "0<∣x−a∣<δ",
    "0<|x-a|<\\delta"
  ],
  [
    "∣f(x)−f(a)∣<ε",
    "|f(x)-f(a)|<\\varepsilon"
  ],
  [
    "x≠1",
    "x\\ne 1"
  ],
  [
    "s′(t)=3t",
    "s'(t)=3t"
  ],
  [
    "−1/(1+x)",
    "-1/(1+x)"
  ],
  [
    "f(x)=2x",
    "f(x)=2x"
  ],
  [
    "ρ(x)=3x",
    "\\rho (x)=3x"
  ],
  [
    "y=3x",
    "y=3x"
  ],
  [
    "1/(x+1)−1/x",
    "1/(x+1)-1/x"
  ],
  [
    "1/(1−1/3)",
    "1/(1-1/3)"
  ],
  [
    "x=−1",
    "x=-1"
  ],
  [
    "1/(1−x)",
    "1/(1-x)"
  ],
  [
    "x=5",
    "x=5"
  ],
  [
    "x=−2",
    "x=-2"
  ],
  [
    "−1/3",
    "-1/3"
  ],
  [
    "u=(2,3)",
    "u=(2,3)"
  ],
  [
    "x+2y−z=3",
    "x+2y-z=3"
  ],
  [
    "(1,2,−1)",
    "(1,2,-1)"
  ],
  [
    "(1,−2,1)",
    "(1,-2,1)"
  ],
  [
    "(2,1,−1)",
    "(2,1,-1)"
  ],
  [
    "(r,θ)=(2,π/3)",
    "(r,\\theta )=(2,\\pi /3)"
  ],
  [
    "r=2cosθ",
    "r=2cos\\theta"
  ],
  [
    "r=2",
    "r=2"
  ],
  [
    "z=2x−1",
    "z=2x-1"
  ],
  [
    "z=2x+1",
    "z=2x+1"
  ],
  [
    "x=t",
    "x=t"
  ],
  [
    "f=x",
    "f=x"
  ],
  [
    "F(x,y)=(x+y,x−y)",
    "F(x,y)=(x+y,x-y)"
  ],
  [
    "(1,1),(1,−1)",
    "(1,1),(1,-1)"
  ],
  [
    "F(x,y)=(xy,x+y,x−y)",
    "F(x,y)=(xy,x+y,x-y)"
  ],
  [
    "3×2",
    "3\\times 2"
  ],
  [
    "2×3",
    "2\\times 3"
  ],
  [
    "F=(1,2,3)",
    "F=(1,2,3)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Seventh-pass exact expressions from abstract, foundations, applied and expansion banks.
  for(const [raw,tex] of [
  [
    "u=v",
    "u=v"
  ],
  [
    "X→Y",
    "X\\to Y"
  ],
  [
    "θ=1/2",
    "\\theta=1/2"
  ],
  [
    "Id_D",
    "\\operatorname{Id}_D"
  ],
  [
    "Id_C",
    "\\operatorname{Id}_C"
  ],
  [
    "u=0",
    "u=0"
  ],
  [
    "v=0",
    "v=0"
  ],
  [
    "I=p",
    "I=p"
  ],
  [
    "J=pq",
    "J=pq"
  ],
  [
    "u=2",
    "u=2"
  ],
  [
    "x,y≥0",
    "x,y\\ge0"
  ],
  [
    "A=[[0,1],[0,0]]",
    "A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}"
  ],
  [
    "A=0",
    "A=0"
  ],
  [
    "h=1",
    "h=1"
  ],
  [
    "u_xx",
    "u_{xx}"
  ],
  [
    "u_tt",
    "u_{tt}"
  ],
  [
    "−Δu=f",
    "-\\Delta u=f"
  ],
  [
    "Z×Z",
    "Z\\times Z"
  ],
  [
    "ε_FX",
    "\\varepsilon_{FX}"
  ],
  [
    "P=Q",
    "P=Q"
  ],
  [
    "B=0",
    "B=0"
  ],
  [
    "k^(n+1)",
    "k^{n+1}"
  ],
  [
    "df_p",
    "df_p"
  ],
  [
    "R=0",
    "R=0"
  ],
  [
    "[x,y]=z",
    "[x,y]=z"
  ],
  [
    "[x,z]=[y,z]=0",
    "[x,z]=[y,z]=0"
  ],
  [
    "d≡1",
    "d\\equiv1"
  ],
  [
    "f=1",
    "f=1"
  ],
  [
    "f(x)=0",
    "f(x)=0"
  ],
  [
    "1−x",
    "1-x"
  ],
  [
    "x=3",
    "x=3"
  ],
  [
    "TV=0",
    "TV=0"
  ],
  [
    "u≤v",
    "u\\le v"
  ],
  [
    "u(x,0)=f(x)",
    "u(x,0)=f(x)"
  ],
  [
    "u_tt=u_xx",
    "u_{tt}=u_{xx}"
  ],
  [
    "f(x−t)",
    "f(x-t)"
  ],
  [
    "W^{1,2}",
    "W^{1,2}"
  ],
  [
    "e^(−2πiaξ)Ff(ξ)",
    "e^{-2\\pi ia\\xi}Ff(\\xi)"
  ],
  [
    "Ff(ξ−a)",
    "Ff(\\xi-a)"
  ],
  [
    "f=1_[0,1]",
    "f=1_{[0,1]}"
  ],
  [
    "p≠0",
    "p\\ne0"
  ],
  [
    "e^(tA)",
    "e^{tA}"
  ],
  [
    "0,−1,−2",
    "0,-1,-2"
  ],
  [
    "d=2",
    "d=2"
  ],
  [
    "det=1",
    "\\det=1"
  ],
  [
    "dω=0",
    "d\\omega=0"
  ],
  [
    "ω=0",
    "\\omega=0"
  ],
  [
    "A⊂B",
    "A\\subset B"
  ],
  [
    "f(z,w)=z",
    "f(z,w)=z"
  ],
  [
    "∫_Q",
    "\\int_Q"
  ],
  [
    "∫w=1",
    "\\int w=1"
  ],
  [
    "dα=0",
    "d\\alpha=0"
  ],
  [
    "×D^(n−k)",
    "\\times D^{n-k}"
  ],
  [
    "×∂D^(n−k)",
    "\\times\\partial D^{n-k}"
  ],
  [
    "{0}×D^(n−k)",
    "\\{0\\}\\times D^{n-k}"
  ],
  [
    "id_X",
    "\\operatorname{id}_X"
  ],
  [
    "id_A",
    "\\operatorname{id}_A"
  ],
  [
    "f=h",
    "f=h"
  ],
  [
    "g=g",
    "g=g"
  ],
  [
    "f=f",
    "f=f"
  ],
  [
    "f=id_X",
    "f=\\operatorname{id}_X"
  ],
  [
    "g=id_Y",
    "g=\\operatorname{id}_Y"
  ],
  [
    "g:Y→X",
    "g:Y\\to X"
  ],
  [
    "u=m",
    "u=m"
  ],
  [
    "m=v",
    "m=v"
  ],
  [
    "e=v",
    "e=v"
  ],
  [
    "u=e",
    "u=e"
  ],
  [
    "C^op",
    "C^{\\mathrm{op}}"
  ],
  [
    "Y→X",
    "Y\\to X"
  ],
  [
    "x→y",
    "x\\to y"
  ],
  [
    "F(f)=G(f)",
    "F(f)=G(f)"
  ],
  [
    "f(X)∪g(X)",
    "f(X)\\cup g(X)"
  ],
  [
    "{(x,y):f(x)=g(y)}",
    "\\{(x,y):f(x)=g(y)\\}"
  ],
  [
    "X∪Y",
    "X\\cup Y"
  ],
  [
    "X∩Y",
    "X\\cap Y"
  ],
  [
    "Nat(Hom(−,A),P)",
    "\\operatorname{Nat}(\\operatorname{Hom}(-,A),P)"
  ],
  [
    "Nat(Hom(−,A),Hom(−,B))",
    "\\operatorname{Nat}(\\operatorname{Hom}(-,A),\\operatorname{Hom}(-,B))"
  ],
  [
    "Hom(A,−)",
    "\\operatorname{Hom}(A,-)"
  ],
  [
    "Hom(B,−)",
    "\\operatorname{Hom}(B,-)"
  ],
  [
    "S=R",
    "S=R"
  ],
  [
    "pR_p",
    "pR_p"
  ],
  [
    "r/1=0",
    "r/1=0"
  ],
  [
    "sr=0",
    "sr=0"
  ],
  [
    "1=0",
    "1=0"
  ],
  [
    "R→T",
    "R\\to T"
  ],
  [
    "x_(n+1)",
    "x_{n+1}"
  ],
  [
    "C=A",
    "C=A"
  ],
  [
    "5x−1",
    "5x-1"
  ],
  [
    "P⊆Q",
    "P\\subseteq Q"
  ],
  [
    "ab∈Q,a∉Q",
    "ab\\in Q,a\\notin Q"
  ],
  [
    "R/(√0)",
    "R/(\\sqrt{0})"
  ],
  [
    "v(π)=1",
    "v(\\pi)=1"
  ],
  [
    "v(a)=0",
    "v(a)=0"
  ],
  [
    "ℤ_(5)",
    "\\mathbb Z_{(5)}"
  ],
  [
    "V(I)∩V(J)",
    "V(I)\\cap V(J)"
  ],
  [
    "V(I∩J)",
    "V(I\\cap J)"
  ],
  [
    "I(V(I))=I",
    "I(V(I))=I"
  ],
  [
    "I(V(I))=k[x]",
    "I(V(I))=k[x]"
  ],
  [
    "(x−a,y−b)",
    "(x-a,y-b)"
  ],
  [
    "V(I)={p:I⊆p}",
    "V(I)=\\{p:I\\subseteq p\\}"
  ],
  [
    "{p:f∉p}",
    "\\{p:f\\notin p\\}"
  ],
  [
    "{p:p=(f)}",
    "\\{p:p=(f)\\}"
  ],
  [
    "D(f)∩D(g)",
    "D(f)\\cap D(g)"
  ],
  [
    "V(p)={p}",
    "V(p)=\\{p\\}"
  ],
  [
    "p=(0)",
    "p=(0)"
  ],
  [
    "Spec(k×k×k)",
    "\\operatorname{Spec}(k\\times k\\times k)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Eighth-pass exact expressions from the remaining expansion banks.
  for(const [raw,tex] of [
  [
    "x→∞",
    "x\\to\\infty"
  ],
  [
    "dF_p",
    "dF_p"
  ],
  [
    "K→F",
    "K\\to F"
  ],
  [
    "f/g→0",
    "f/g\\to0"
  ],
  [
    "R^(n+1)",
    "R^{n+1}"
  ],
  [
    "z↦−1/z",
    "z\\mapsto-1/z"
  ],
  [
    "[n]_q",
    "[n]_q"
  ],
  [
    "p=0",
    "p=0"
  ],
  [
    "X=0",
    "X=0"
  ],
  [
    "Ω_{B/A}",
    "\\Omega_{B/A}"
  ],
  [
    "dx=0",
    "dx=0"
  ],
  [
    "exp_p(v)",
    "\\exp_p(v)"
  ],
  [
    "(r,1−r)",
    "(r,1-r)"
  ],
  [
    "(−r,r−1)",
    "(-r,r-1)"
  ],
  [
    "E_(r+1)",
    "E_{r+1}"
  ],
  [
    "q=0",
    "q=0"
  ],
  [
    "Lan_K",
    "\\operatorname{Lan}_K"
  ],
  [
    "s≤t",
    "s\\le t"
  ],
  [
    "2B_t",
    "2B_t"
  ],
  [
    "dB_t",
    "dB_t"
  ],
  [
    "(g−1)",
    "(g-1)"
  ],
  [
    "f/g→1",
    "f/g\\to1"
  ],
  [
    "gcd(a,b)=1",
    "\\gcd(a,b)=1"
  ],
  [
    "z↦−z",
    "z\\mapsto-z"
  ],
  [
    "f(p)=0",
    "f(p)=0"
  ],
  [
    "K=0",
    "K=0"
  ],
  [
    "d_(n+1)",
    "d_{n+1}"
  ],
  [
    "dim_C",
    "\\dim_C"
  ],
  [
    "L⊗M",
    "L\\otimes M"
  ],
  [
    "r=0",
    "r=0"
  ],
  [
    "X→S",
    "X\\to S"
  ],
  [
    "max_x",
    "\\max_x"
  ],
  [
    "RP^∞",
    "RP^{\\infty}"
  ],
  [
    "∫_a^b",
    "\\int_a^b"
  ],
  [
    "df=0",
    "df=0"
  ],
  [
    "m=0",
    "m=0"
  ],
  [
    "Sq^i",
    "\\operatorname{Sq}^i"
  ],
  [
    "1/(2−z)",
    "1/(2-z)"
  ],
  [
    "M=A/(x)",
    "M=A/(x)"
  ],
  [
    "Ω_{B/k}",
    "\\Omega_{B/k}"
  ],
  [
    "0→M",
    "0\\to M"
  ],
  [
    "m×n",
    "m\\times n"
  ],
  [
    "{−1,−1}",
    "\\{-1,-1\\}"
  ],
  [
    "f=p",
    "f=p"
  ],
  [
    "−θt",
    "-\\theta t"
  ],
  [
    "Z=1",
    "Z=1"
  ],
  [
    "X×X",
    "X\\times X"
  ],
  [
    "−t+1",
    "-t+1"
  ],
  [
    "f=df",
    "f=df"
  ],
  [
    "4·4+9=25",
    "4\\cdot4+9=25"
  ],
  [
    "g=diag(4,9)",
    "g=\\operatorname{diag}(4,9)"
  ],
  [
    "g=6",
    "g=6"
  ],
  [
    "T(X,Y)=[X,Y]",
    "T(X,Y)=[X,Y]"
  ],
  [
    "V=0",
    "V=0"
  ],
  [
    "Γ^k_ij",
    "\\Gamma^k_{ij}"
  ],
  [
    "Γ^k_ij=Γ^k_ji",
    "\\Gamma^k_{ij}=\\Gamma^k_{ji}"
  ],
  [
    "Γ^k_ij=−Γ^k_ji",
    "\\Gamma^k_{ij}=-\\Gamma^k_{ji}"
  ],
  [
    "p=(1,2)",
    "p=(1,2)"
  ],
  [
    "v=(3,−1)",
    "v=(3,-1)"
  ],
  [
    "p+v=(4,1)",
    "p+v=(4,1)"
  ],
  [
    "t∈[0,2]",
    "t\\in[0,2]"
  ],
  [
    "F(x,y)=(x,y,xy)",
    "F(x,y)=(x,y,xy)"
  ],
  [
    "S⊂N",
    "S\\subset N"
  ],
  [
    "A,B⊂M",
    "A,B\\subset M"
  ],
  [
    "T_pA+T_pB=T_pM",
    "T_pA+T_pB=T_pM"
  ],
  [
    "m−k",
    "m-k"
  ],
  [
    "3+4−5=2",
    "3+4-5=2"
  ],
  [
    "F(x,y,z)=(x,y)",
    "F(x,y,z)=(x,y)"
  ],
  [
    "α=dβ",
    "\\alpha=d\\beta"
  ],
  [
    "α=0",
    "\\alpha=0"
  ],
  [
    "d(F*α)=F*(dα)",
    "d(F^*\\alpha)=F^*(d\\alpha)"
  ],
  [
    "d(F*α)=−F*(dα)",
    "d(F^*\\alpha)=-F^*(d\\alpha)"
  ],
  [
    "F(u,v)=(2u,3v)",
    "F(u,v)=(2u,3v)"
  ],
  [
    "dα=2dx",
    "d\\alpha=2dx"
  ],
  [
    "H^0_dR",
    "H^0_{\\mathrm{dR}}"
  ],
  [
    "∫α≠0",
    "\\int\\alpha\\ne0"
  ],
  [
    "div(f)=Σord_p(f)p",
    "\\operatorname{div}(f)=\\sum\\operatorname{ord}_p(f)p"
  ],
  [
    "D=3p−2q+4r",
    "D=3p-2q+4r"
  ],
  [
    "3−2+4",
    "3-2+4"
  ],
  [
    "K=2g−2",
    "K=2g-2"
  ],
  [
    "(p≠q)",
    "(p\\ne q)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Whole-expression migration: calculus, including compound integrals and series.
  for(const [raw,tex] of [
  [
    "x²≤4",
    "x^2\\le4"
  ],
  [
    "g(x)=x²",
    "g(x)=x^2"
  ],
  [
    "(g∘f)(1)",
    "(g\\circ f)(1)"
  ],
  [
    "y=f(x−3)+2",
    "y=f(x-3)+2"
  ],
  [
    "(x²−9)/(x−3)",
    "\\frac{x^2-9}{x-3}"
  ],
  [
    "(2x²+1)/(5x²−x)",
    "\\frac{2x^2+1}{5x^2-x}"
  ],
  [
    "x²sin(1/x)",
    "x^2\\sin(1/x)"
  ],
  [
    "−x²",
    "-x^2"
  ],
  [
    "ε/3",
    "\\frac{\\varepsilon}{3}"
  ],
  [
    "3ε",
    "3\\varepsilon"
  ],
  [
    "ε+3",
    "\\varepsilon+3"
  ],
  [
    "(ε>0)",
    "(\\varepsilon>0)"
  ],
  [
    "f(x)=(x²−1)/(x−1)",
    "f(x)=\\frac{x^2-1}{x-1}"
  ],
  [
    "(6h+h²)/h=6+h",
    "\\frac{6h+h^2}{h}=6+h"
  ],
  [
    "f(x)=√x",
    "f(x)=\\sqrt{x}"
  ],
  [
    "f′(4)",
    "f'(4)"
  ],
  [
    "y=x³",
    "y=x^3"
  ],
  [
    "s(t)=t³−2t",
    "s(t)=t^3-2t"
  ],
  [
    "s′(t)=3t²−2",
    "s'(t)=3t^2-2"
  ],
  [
    "f(x)=x²eˣ",
    "f(x)=x^2e^x"
  ],
  [
    "f′(1)",
    "f'(1)"
  ],
  [
    "f′(x)=(2x+x²)eˣ",
    "f'(x)=(2x+x^2)e^x"
  ],
  [
    "ln(1+x²)",
    "\\ln(1+x^2)"
  ],
  [
    "2x/(1+x²)",
    "\\frac{2x}{1+x^2}"
  ],
  [
    "1/(1+x²)",
    "\\frac1{1+x^2}"
  ],
  [
    "f(x)=sin(x²)",
    "f(x)=\\sin(x^2)"
  ],
  [
    "2x cos(x²)",
    "2x\\cos(x^2)"
  ],
  [
    "2x sin(x²)",
    "2x\\sin(x^2)"
  ],
  [
    "x²+y²=25",
    "x^2+y^2=25"
  ],
  [
    "dy/dx",
    "\\frac{dy}{dx}"
  ],
  [
    "2x+2yy′=0",
    "2x+2yy'=0"
  ],
  [
    "y′=−x/y",
    "y'=-\\frac{x}{y}"
  ],
  [
    "−3/4",
    "-\\frac34"
  ],
  [
    "−4/3",
    "-\\frac43"
  ],
  [
    "x≠−1",
    "x\\ne-1"
  ],
  [
    "x/(1+x)",
    "\\frac{x}{1+x}"
  ],
  [
    "1/(1+x)²",
    "\\frac1{(1+x)^2}"
  ],
  [
    "−1/(1+x)²",
    "-\\frac1{(1+x)^2}"
  ],
  [
    "(1+x)−x=1",
    "(1+x)-x=1"
  ],
  [
    "25−(x−5)²",
    "25-(x-5)^2"
  ],
  [
    "f(x)=x³−3x",
    "f(x)=x^3-3x"
  ],
  [
    "f′(1)=0",
    "f'(1)=0"
  ],
  [
    "f″(1)=6>0",
    "f''(1)=6>0"
  ],
  [
    "(9−1)/2=4",
    "\\frac{9-1}{2}=4"
  ],
  [
    "f′(c)=2c",
    "f'(c)=2c"
  ],
  [
    "f′(x)<0",
    "f'(x)<0"
  ],
  [
    "A=πr²",
    "A=\\pi r^2"
  ],
  [
    "2πr·dr/dt",
    "2\\pi r\\cdot\\frac{dr}{dt}"
  ],
  [
    "(1+⋯+n)/n²=(n+1)/(2n)",
    "\\frac{1+\\cdots+n}{n^2}=\\frac{n+1}{2n}"
  ],
  [
    "∫₁⁴ f(x) dx=7",
    "\\int_1^4 f(x)\\,dx=7"
  ],
  [
    "2xe^(x²)",
    "2xe^{x^2}"
  ],
  [
    "e^(x²)",
    "e^{x^2}"
  ],
  [
    "v(t)=3t²",
    "v(t)=3t^2"
  ],
  [
    "eˣ(x−1)",
    "e^x(x-1)"
  ],
  [
    "x²eˣ/2",
    "\\frac{x^2e^x}{2}"
  ],
  [
    "eˣ(x+1)",
    "e^x(x+1)"
  ],
  [
    "1/[x(x+1)]",
    "\\frac1{x(x+1)}"
  ],
  [
    "1/x−1/(x+1)",
    "\\frac1x-\\frac1{x+1}"
  ],
  [
    "1/x+1/(x+1)",
    "\\frac1x+\\frac1{x+1}"
  ],
  [
    "sin²x=(1−cos 2x)/2",
    "\\sin^2x=\\frac{1-\\cos 2x}{2}"
  ],
  [
    "∫₁ᴿ x⁻² dx=1−1/R",
    "\\int_1^R x^{-2}\\,dx=1-\\frac1R"
  ],
  [
    "1/(1−x)=Σₙ₌₀^∞ xⁿ",
    "\\frac1{1-x}=\\sum_{n=0}^{\\infty}x^n"
  ],
  [
    "∣x∣/(n+1)→0",
    "\\frac{|x|}{n+1}\\to0"
  ],
  [
    "f(a)+f′(a)(x−a)",
    "f(a)+f'(a)(x-a)"
  ],
  [
    "6·1³/3!=1",
    "\\frac{6\\cdot1^3}{3!}=1"
  ],
  [
    "f″(0)/2!",
    "\\frac{f''(0)}{2!}"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Whole-expression migration: vector and multivariable calculus.
  for(const [raw,tex] of [
  [
    "x−x²",
    "x-x^2"
  ],
  [
    "πx²",
    "\\pi x^2"
  ],
  [
    "1+1/3+1/9+⋯",
    "1+\\frac13+\\frac19+\\cdots"
  ],
  [
    "Σaₙ",
    "\\sum a_n"
  ],
  [
    "1/n−1/(n+1)",
    "\\frac1n-\\frac1{n+1}"
  ],
  [
    "1−1/(N+1)",
    "1-\\frac1{N+1}"
  ],
  [
    "1/(1−x)²",
    "\\frac1{(1-x)^2}"
  ],
  [
    "−1/(1−x)²",
    "-\\frac1{(1-x)^2}"
  ],
  [
    "1+x+x²/2",
    "1+x+\\frac{x^2}2"
  ],
  [
    "1+x+x²",
    "1+x+x^2"
  ],
  [
    "x+x²/2",
    "x+\\frac{x^2}2"
  ],
  [
    "f(a)+f′(a)x",
    "f(a)+f'(a)x"
  ],
  [
    "f′(a)+f(a)(x−a)",
    "f'(a)+f(a)(x-a)"
  ],
  [
    "(3/5,0,4/5)",
    "(\\frac35,0,\\frac45)"
  ],
  [
    "(3/25,0,4/25)",
    "(\\frac3{25},0,\\frac4{25})"
  ],
  [
    "60°",
    "60^\\circ"
  ],
  [
    "u·v",
    "u\\cdot v"
  ],
  [
    "(x−1)²+y²+(z+1)²=4",
    "(x-1)^2+y^2+(z+1)^2=4"
  ],
  [
    "(x+1)²+y²+(z−1)²=4",
    "(x+1)^2+y^2+(z-1)^2=4"
  ],
  [
    "(x−1)²+y²+(z+1)²=2",
    "(x-1)^2+y^2+(z+1)^2=2"
  ],
  [
    "(r,θ,z)=(2,π/2,3)",
    "(r,\\theta,z)=(2,\\frac\\pi2,3)"
  ],
  [
    "x=r cosθ",
    "x=r\\cos\\theta"
  ],
  [
    "y=r sinθ",
    "y=r\\sin\\theta"
  ],
  [
    "e₁,e₂,e₃",
    "e_1,e_2,e_3"
  ],
  [
    "e₂×e₁",
    "e_2\\times e_1"
  ],
  [
    "−e₃",
    "-e_3"
  ],
  [
    "1·2·4",
    "1\\cdot2\\cdot4"
  ],
  [
    "(1,√3)",
    "(1,\\sqrt3)"
  ],
  [
    "(√3,1)",
    "(\\sqrt3,1)"
  ],
  [
    "(2,√3)",
    "(2,\\sqrt3)"
  ],
  [
    "r²=2r cosθ",
    "r^2=2r\\cos\\theta"
  ],
  [
    "(x−1)²+y²=1",
    "(x-1)^2+y^2=1"
  ],
  [
    "0≤θ≤π/2",
    "0\\le\\theta\\le\\frac\\pi2"
  ],
  [
    "(1/2)∫ r²dθ",
    "\\frac12\\int r^2\\,d\\theta"
  ],
  [
    "(dy/dt)/(dx/dt)=3t²/(2t)",
    "\\frac{dy/dt}{dx/dt}=\\frac{3t^2}{2t}"
  ],
  [
    "x=cos t",
    "x=\\cos t"
  ],
  [
    "y=sin t",
    "y=\\sin t"
  ],
  [
    "(−sin t,cos t)",
    "(-\\sin t,\\cos t)"
  ],
  [
    "r(t)=(t,t²,0)",
    "r(t)=(t,t^2,0)"
  ],
  [
    "r′(t)=(1,2t,0)",
    "r'(t)=(1,2t,0)"
  ],
  [
    "r(t)=(3cos t,3sin t,4t)",
    "r(t)=(3\\cos t,3\\sin t,4t)"
  ],
  [
    "9sin²t+9cos²t+16=25",
    "9\\sin^2t+9\\cos^2t+16=25"
  ],
  [
    "R>0",
    "R>0"
  ],
  [
    "r(t)=(cos t,sin t)",
    "r(t)=(\\cos t,\\sin t)"
  ],
  [
    "−r(t)",
    "-r(t)"
  ],
  [
    "r′(t)",
    "r'(t)"
  ],
  [
    "f(x,y)=x²y+sin y",
    "f(x,y)=x^2y+\\sin y"
  ],
  [
    "x²+cos y",
    "x^2+\\cos y"
  ],
  [
    "2x+cos y",
    "2x+\\cos y"
  ],
  [
    "f=x²+y²",
    "f=x^2+y^2"
  ],
  [
    "∇f=(y,x)",
    "\\nabla f=(y,x)"
  ],
  [
    "z=x²+y²",
    "z=x^2+y^2"
  ],
  [
    "1+2(x−1)+0(y−0)",
    "1+2(x-1)+0(y-0)"
  ],
  [
    "z=x²+y",
    "z=x^2+y"
  ],
  [
    "x=t²",
    "x=t^2"
  ],
  [
    "y=t³",
    "y=t^3"
  ],
  [
    "dz/dt",
    "\\frac{dz}{dt}"
  ],
  [
    "t²+t³",
    "t^2+t^3"
  ],
  [
    "2t+3t²",
    "2t+3t^2"
  ],
  [
    "f=x²+2y²",
    "f=x^2+2y^2"
  ],
  [
    "f=x²−y²",
    "f=x^2-y^2"
  ],
  [
    "x²+y²=1",
    "x^2+y^2=1"
  ],
  [
    "x=y=1/√2",
    "x=y=\\frac1{\\sqrt2}"
  ],
  [
    "f=x²y",
    "f=x^2y"
  ],
  [
    "∂²f/(∂y∂x)",
    "\\frac{\\partial^2f}{\\partial y\\partial x}"
  ],
  [
    "F(x,y)=(x²,y²)",
    "F(x,y)=(x^2,y^2)"
  ],
  [
    "F∘G",
    "F\\circ G"
  ],
  [
    "DF(G(x))·DG(x)",
    "DF(G(x))\\cdot DG(x)"
  ],
  [
    "DG(x)·DF(x)",
    "DG(x)\\cdot DF(x)"
  ],
  [
    "DF(x)+DG(x)",
    "DF(x)+DG(x)"
  ],
  [
    "F:ℝ²→ℝ²",
    "F:\\mathbb R^2\\to\\mathbb R^2"
  ],
  [
    "[0,2]×[0,3]",
    "[0,2]\\times[0,3]"
  ],
  [
    "r dr dθ",
    "r\\,dr\\,d\\theta"
  ],
  [
    "dr dθ",
    "dr\\,d\\theta"
  ],
  [
    "r² dr dθ",
    "r^2\\,dr\\,d\\theta"
  ],
  [
    "dx dy",
    "dx\\,dy"
  ],
  [
    "6 du dv",
    "6\\,du\\,dv"
  ],
  [
    "5 du dv",
    "5\\,du\\,dv"
  ],
  [
    "du dv/6",
    "\\frac{du\\,dv}{6}"
  ],
  [
    "ρ²sinφ dρ dφ dθ",
    "\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta"
  ],
  [
    "ρ sinφ dρ dφ dθ",
    "\\rho\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta"
  ],
  [
    "ρ²cosφ dρ dφ dθ",
    "\\rho^2\\cos\\phi\\,d\\rho\\,d\\phi\\,d\\theta"
  ],
  [
    "ρ²sinφ",
    "\\rho^2\\sin\\phi"
  ],
  [
    "x²/4+y²/9≤1",
    "\\frac{x^2}4+\\frac{y^2}9\\le1"
  ],
  [
    "F=∇(x²+y)",
    "F=\\nabla(x^2+y)"
  ],
  [
    "F=(2,3)",
    "F=(2,3)"
  ],
  [
    "√3 dx dy",
    "\\sqrt3\\,dx\\,dy"
  ],
  [
    "2 dx dy",
    "2\\,dx\\,dy"
  ],
  [
    "rᵤ×rᵥ",
    "r_u\\times r_v"
  ],
  [
    "rᵤ·rᵥ",
    "r_u\\cdot r_v"
  ],
  [
    "rᵤ+rᵥ",
    "r_u+r_v"
  ],
  [
    "F·n",
    "F\\cdot n"
  ],
  [
    "4πr²",
    "4\\pi r^2"
  ],
  [
    "∂x/∂x=1",
    "\\frac{\\partial x}{\\partial x}=1"
  ],
  [
    "(x²,xy)",
    "(x^2,xy)"
  ],
  [
    "1−(−1)=2",
    "1-(-1)=2"
  ],
  [
    "[0,1]³",
    "[0,1]^3"
  ],
  [
    "F=(x²,0,0)",
    "F=(x^2,0,0)"
  ],
  [
    "∭2x dV=1",
    "\\iiint 2x\\,dV=1"
  ],
  [
    "F=(−y,x,0)",
    "F=(-y,x,0)"
  ],
  [
    "∇×F",
    "\\nabla\\times F"
  ],
  [
    "∂x/∂x−∂(−y)/∂y=2",
    "\\frac{\\partial x}{\\partial x}-\\frac{\\partial(-y)}{\\partial y}=2"
  ],
  [
    "F=(0,x,0)",
    "F=(0,x,0)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Whole differential equations and derivative expressions, reviewed against the ODE bank.
  for(const [raw,tex] of [
  [
    "(y″)³+y′=t",
    "(y'')^3+y'=t"
  ],
  [
    "y″",
    "y''"
  ],
  [
    "y′+t²y=sin t",
    "y'+t^2y=\\sin t"
  ],
  [
    "y′+y²=t",
    "y'+y^2=t"
  ],
  [
    "yy′=1",
    "yy'=1"
  ],
  [
    "y′=t−y",
    "y'=t-y"
  ],
  [
    "y′=ty",
    "y'=ty"
  ],
  [
    "y′+3y=t",
    "y'+3y=t"
  ],
  [
    "μ′=3μ",
    "\\mu'=3\\mu"
  ],
  [
    "(μy)′",
    "(\\mu y)'"
  ],
  [
    "y′=1+y²",
    "y'=1+y^2"
  ],
  [
    "y′+y=y²",
    "y'+y=y^2"
  ],
  [
    "u′=−y′/y²",
    "u'=-\\frac{y'}{y^2}"
  ],
  [
    "u′−u=−1",
    "u'-u=-1"
  ],
  [
    "S′=−S/50",
    "S'=-\\frac S{50}"
  ],
  [
    "S′=−2S",
    "S'=-2S"
  ],
  [
    "S′=−S/100",
    "S'=-\\frac S{100}"
  ],
  [
    "P′=0.1P(1−P/400)",
    "P'=0.1P(1-\\frac P{400})"
  ],
  [
    "mv′=mg−kv",
    "mv'=mg-kv"
  ],
  [
    "y″−4y′+4y=0",
    "y''-4y'+4y=0"
  ],
  [
    "y″+9y=0",
    "y''+9y=0"
  ],
  [
    "y′(0)=6",
    "y'(0)=6"
  ],
  [
    "y″+y=cos t",
    "y''+y=\\cos t"
  ],
  [
    "y₁=e^t",
    "y_1=e^t"
  ],
  [
    "y₂=e^(−t)",
    "y_2=e^{-t}"
  ],
  [
    "W=y₁y₂′−y₁′y₂",
    "W=y_1y_2'-y_1'y_2"
  ],
  [
    "y″+2y′+5y=0",
    "y''+2y'+5y=0"
  ],
  [
    "y‴−y′=0",
    "y'''-y'=0"
  ],
  [
    "y″+y=0",
    "y''+y=0"
  ],
  [
    "y=Σaₙxⁿ",
    "y=\\sum a_nx^n"
  ],
  [
    "(n+2)(n+1)aₙ₊₂",
    "(n+2)(n+1)a_{n+2}"
  ],
  [
    "y″=xy",
    "y''=xy"
  ],
  [
    "y‴(0)=y(0)+0·y′(0)=1",
    "y'''(0)=y(0)+0\\cdot y'(0)=1"
  ],
  [
    "x²y″+xy′−4y=0",
    "x^2y''+xy'-4y=0"
  ],
  [
    "y=xʳ",
    "y=x^r"
  ],
  [
    "y″+p(x)y′+q(x)y=0",
    "y''+p(x)y'+q(x)y=0"
  ],
  [
    "xʳΣaₙxⁿ",
    "x^r\\sum a_nx^n"
  ],
  [
    "Σaₙsin(nx)",
    "\\sum a_n\\sin(nx)"
  ],
  [
    "Y(s)=L{y}(s)",
    "Y(s)=L\\{y\\}(s)"
  ],
  [
    "L{y′}",
    "L\\{y'\\}"
  ],
  [
    "y″+4y=0",
    "y''+4y=0"
  ],
  [
    "y′(0)=1",
    "y'(0)=1"
  ],
  [
    "x₂′=3x₂",
    "x_2'=3x_2"
  ],
  [
    "∫₀ᵗAb(t)ds",
    "\\int_0^t Ab(t)\\,ds"
  ],
  [
    "y′=t+y",
    "y'=t+y"
  ],
  [
    "y′=−4y",
    "y'=-4y"
  ],
  [
    "y′=−ay",
    "y'=-ay"
  ],
  [
    "x′=x(1−x)",
    "x'=x(1-x)"
  ],
  [
    "x′=−x³",
    "x'=-x^3"
  ],
  [
    "y′=−sin x",
    "y'=-\\sin x"
  ],
  [
    "V′",
    "V'"
  ],
  [
    "T″+(ck)²T=0",
    "T''+(ck)^2T=0"
  ],
  [
    "−y″=λy",
    "-y''=\\lambda y"
  ],
  [
    "y(0)=y(π)=0",
    "y(0)=y(\\pi)=0"
  ],
  [
    "y″=0",
    "y''=0"
  ],
  [
    "y′=0",
    "y'=0"
  ],
  [
    "y′(a)",
    "y'(a)"
  ],
  [
    "x′=−y",
    "x'=-y"
  ],
  [
    "y′=x",
    "y'=x"
  ],
  [
    "x′=2x+y",
    "x'=2x+y"
  ],
  [
    "y′=−x+3y",
    "y'=-x+3y"
  ],
  [
    "y′=−4x",
    "y'=-4x"
  ],
  [
    "x″+4x=0",
    "x''+4x=0"
  ],
  [
    "x″−4x=0",
    "x''-4x=0"
  ],
  [
    "x′+4x=0",
    "x'+4x=0"
  ],
  [
    "y′=x−y",
    "y'=x-y"
  ],
  [
    "y′=−x",
    "y'=-x"
  ],
  [
    "x′=x",
    "x'=x"
  ],
  [
    "(xy)′=xy−xy=0",
    "(xy)'=xy-xy=0"
  ],
  [
    "x′=x²−y",
    "x'=x^2-y"
  ],
  [
    "y′=x+y",
    "y'=x+y"
  ],
  [
    "z′=F(z)",
    "z'=F(z)"
  ],
  [
    "x′=f(x,y)",
    "x'=f(x,y)"
  ],
  [
    "y′=g(x,y)",
    "y'=g(x,y)"
  ],
  [
    "x′=x(1−y)",
    "x'=x(1-y)"
  ],
  [
    "y′=y(x−1)",
    "y'=y(x-1)"
  ],
  [
    "y′=y²",
    "y'=y^2"
  ],
  [
    "V=x²+y²",
    "V=x^2+y^2"
  ],
  [
    "x′=−x",
    "x'=-x"
  ],
  [
    "y′=−2y",
    "y'=-2y"
  ],
  [
    "2xx′+2yy′",
    "2xx'+2yy'"
  ],
  [
    "V′≤0",
    "V'\\le0"
  ],
  [
    "V′=0",
    "V'=0"
  ],
  [
    "P′=0.4",
    "P'=0.4"
  ],
  [
    "r′=r(1−r²)",
    "r'=r(1-r^2)"
  ],
  [
    "x′=x(a−by)",
    "x'=x(a-by)"
  ],
  [
    "y′=y(−c+dx)",
    "y'=y(-c+dx)"
  ],
  [
    "x′=ax",
    "x'=ax"
  ],
  [
    "I′=(βS−γ)I",
    "I'=(\\beta S-\\gamma)I"
  ],
  [
    "x′=x(1−x−αy)",
    "x'=x(1-x-\\alpha y)"
  ],
  [
    "P′=rP(1−P/K)",
    "P'=rP(1-P/K)"
  ],
  [
    "i=q′",
    "i=q'"
  ],
  [
    "i=q″",
    "i=q''"
  ],
  [
    "q=i′",
    "q=i'"
  ],
  [
    "Lq″+Rq′+q/C=0",
    "Lq''+Rq'+q/C=0"
  ],
  [
    "Rq″+Lq′+Cq=0",
    "Rq''+Lq'+Cq=0"
  ],
  [
    "Lq′+Rq+q/C=0",
    "Lq'+Rq+q/C=0"
  ],
  [
    "1/√(LC)",
    "\\frac1{\\sqrt{LC}}"
  ],
  [
    "√(LC)",
    "\\sqrt{LC}"
  ],
  [
    "q″+q/(LC)=0",
    "q''+\\frac q{LC}=0"
  ],
  [
    "E=Li²/2+q²/(2C)",
    "E=\\frac{Li^2}2+\\frac{q^2}{2C}"
  ],
  [
    "Li′+Ri=0",
    "Li'+Ri=0"
  ],
  [
    "i(0)e^(−Rt/L)",
    "i(0)e^{-Rt/L}"
  ],
  [
    "mx″+cx′+kx=0",
    "mx''+cx'+kx=0"
  ],
  [
    "θ″+(g/ℓ)sin θ=0",
    "\\theta''+(g/\\ell)\\sin\\theta=0"
  ],
  [
    "2π√(ℓ/g)",
    "2\\pi\\sqrt{\\ell/g}"
  ],
  [
    "2π√(g/ℓ)",
    "2\\pi\\sqrt{g/\\ell}"
  ],
  [
    "−U′(x)",
    "-U'(x)"
  ],
  [
    "m(x′)²/2+U(x)",
    "\\frac{m(x')^2}2+U(x)"
  ],
  [
    "m(x′)²+2U′(x)",
    "m(x')^2+2U'(x)"
  ],
  [
    "mx′+U(x)",
    "mx'+U(x)"
  ],
  [
    "x′(mx″+U′)=0",
    "x'(mx''+U')=0"
  ],
  [
    "x″+4x=cos(ωt)",
    "x''+4x=\\cos(\\omega t)"
  ],
  [
    "√4",
    "\\sqrt4"
  ],
  [
    "x′=σ(y−x)",
    "x'=\\sigma(y-x)"
  ],
  [
    "y′=ρx−y−xz",
    "y'=\\rho x-y-xz"
  ],
  [
    "z′=xy−βz",
    "z'=xy-\\beta z"
  ],
  [
    "f′(p)=−0.6",
    "f'(p)=-0.6"
  ],
  [
    "f′(p)f′(q)",
    "f'(p)f'(q)"
  ],
  [
    "f′(p)+f′(q)",
    "f'(p)+f'(q)"
  ],
  [
    "f′(p)/f′(q)",
    "\\frac{f'(p)}{f'(q)}"
  ],
  [
    "y′=√(max(y,0))",
    "y'=\\sqrt{\\max(y,0)}"
  ],
  [
    "y(t)=∫₀ᵗy(s)ds",
    "y(t)=\\int_0^t y(s)\\,ds"
  ],
  [
    "x′=x−x³",
    "x'=x-x^3"
  ],
  [
    "x′=−(x−2)",
    "x'=-(x-2)"
  ],
  [
    "x′=x²",
    "x'=x^2"
  ],
  [
    "x′=μ−x²",
    "x'=\\mu-x^2"
  ],
  [
    "x=±√μ",
    "x=\\pm\\sqrt\\mu"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Remaining ODE and dynamical-system expressions.
  for(const [raw,tex] of [
  [
    "y′",
    "y'"
  ],
  [
    "x′",
    "x'"
  ],
  [
    "E′",
    "E'"
  ],
  [
    "x′=μx−x²",
    "x'=\\mu x-x^2"
  ],
  [
    "x′=μx−x³",
    "x'=\\mu x-x^3"
  ],
  [
    "±√μ",
    "\\pm\\sqrt\\mu"
  ],
  [
    "x′=μ+x²",
    "x'=\\mu+x^2"
  ],
  [
    "∂f/∂x=0",
    "\\frac{\\partial f}{\\partial x}=0"
  ],
  [
    "∂f/∂μ=1",
    "\\frac{\\partial f}{\\partial\\mu}=1"
  ],
  [
    "θ′=2",
    "\\theta'=2"
  ],
  [
    "θ′=−sin θ",
    "\\theta'=-\\sin\\theta"
  ],
  [
    "θ′=f(θ)",
    "\\theta'=f(\\theta)"
  ],
  [
    "∫₀²π f(θ) dθ",
    "\\int_0^{2\\pi}f(\\theta)\\,d\\theta"
  ],
  [
    "φ′=Δω−K sin φ",
    "\\phi'=\\Delta\\omega-K\\sin\\phi"
  ],
  [
    "r′=μr−r³",
    "r'=\\mu r-r^3"
  ],
  [
    "√μ",
    "\\sqrt\\mu"
  ],
  [
    "r′=μr+r³",
    "r'=\\mu r+r^3"
  ],
  [
    "r′=r(μ−r²)",
    "r'=r(\\mu-r^2)"
  ],
  [
    "θ′=3",
    "\\theta'=3"
  ],
  [
    "2π√μ",
    "2\\pi\\sqrt\\mu"
  ],
  [
    "z=(1/N)Σe^(iθⱼ)",
    "z=\\frac1N\\sum e^{i\\theta_j}"
  ],
  [
    "θᵢ′=ωᵢ+(K/N)Σsin(θⱼ−θᵢ)",
    "\\theta_i'=\\omega_i+\\frac KN\\sum\\sin(\\theta_j-\\theta_i)"
  ],
  [
    "θ₁′=ω₁+(K/2)sin(θ₂−θ₁)",
    "\\theta_1'=\\omega_1+\\frac K2\\sin(\\theta_2-\\theta_1)"
  ],
  [
    "θ₂′=ω₂+(K/2)sin(θ₁−θ₂)",
    "\\theta_2'=\\omega_2+\\frac K2\\sin(\\theta_1-\\theta_2)"
  ],
  [
    "φ=θ₂−θ₁",
    "\\phi=\\theta_2-\\theta_1"
  ],
  [
    "φ′",
    "\\phi'"
  ],
  [
    "z=re^(iψ)",
    "z=re^{i\\psi}"
  ],
  [
    "(1/N)Σsin(θⱼ−θᵢ)",
    "\\frac1N\\sum\\sin(\\theta_j-\\theta_i)"
  ],
  [
    "y″=F(y,y′)",
    "y''=F(y,y')"
  ],
  [
    "y′≠0",
    "y'\\ne0"
  ],
  [
    "v(y)=y′",
    "v(y)=y'"
  ],
  [
    "y″=F(t,y′)",
    "y''=F(t,y')"
  ],
  [
    "v=y′",
    "v=y'"
  ],
  [
    "v′=F(t,v)",
    "v'=F(t,v)"
  ],
  [
    "y″=−y³",
    "y''=-y^3"
  ],
  [
    "(y′)²/2+y⁴/4",
    "\\frac{(y')^2}2+\\frac{y^4}4"
  ],
  [
    "(y′)²/2−y⁴/4",
    "\\frac{(y')^2}2-\\frac{y^4}4"
  ],
  [
    "y′+y⁴",
    "y'+y^4"
  ],
  [
    "y′(y″+y³)=0",
    "y'(y''+y^3)=0"
  ],
  [
    "x′+y′=0",
    "x'+y'=0"
  ],
  [
    "x′−y′=0",
    "x'-y'=0"
  ],
  [
    "q″+q+q³=0",
    "q''+q+q^3=0"
  ],
  [
    "p=q′",
    "p=q'"
  ],
  [
    "p′",
    "p'"
  ],
  [
    "y′=y",
    "y'=y"
  ],
  [
    "y=xy′+(y′)²",
    "y=xy'+(y')^2"
  ],
  [
    "y′=c",
    "y'=c"
  ],
  [
    "∂f/∂y",
    "\\frac{\\partial f}{\\partial y}"
  ],
  [
    "y″+p(t)y′+q(t)y=0",
    "y''+p(t)y'+q(t)y=0"
  ],
  [
    "W′=−pW",
    "W'=-pW"
  ],
  [
    "W′=qW",
    "W'=qW"
  ],
  [
    "W″=pW",
    "W''=pW"
  ],
  [
    "(y,y′,…,y⁽ⁿ⁻¹⁾)",
    "(y,y',\\ldots,y^{(n-1)})"
  ],
  [
    "x′=A(t)x+b(t)",
    "x'=A(t)x+b(t)"
  ],
  [
    "x′=A(t)x",
    "x'=A(t)x"
  ],
  [
    "(det Φ)′=(tr A)det Φ",
    "(\\det\\Phi)'=(\\operatorname{tr} A)\\det\\Phi"
  ],
  [
    "d(t)≤L∫₀ᵗd(s)ds",
    "d(t)\\le L\\int_0^t d(s)\\,ds"
  ],
  [
    "x′=F(x)",
    "x'=F(x)"
  ],
  [
    "z′",
    "z'"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Remaining calculus derivative, radical and series notation.
  for(const [raw,tex] of [
  [
    "f′(c)",
    "f'(c)"
  ],
  [
    "F′(x)",
    "F'(x)"
  ],
  [
    "G′(x)",
    "G'(x)"
  ],
  [
    "F′=f",
    "F'=f"
  ],
  [
    "y″−3y′+2y=0",
    "y''-3y'+2y=0"
  ],
  [
    "y″−2y′+y=0",
    "y''-2y'+y=0"
  ],
  [
    "m x″+k x=0",
    "mx''+kx=0"
  ],
  [
    "x″+ω²x=0",
    "x''+\\omega^2 x=0"
  ],
  [
    "u′=v",
    "u'=v"
  ],
  [
    "v′=−u",
    "v'=-u"
  ],
  [
    "u′=−v",
    "u'=-v"
  ],
  [
    "v′=u",
    "v'=u"
  ],
  [
    "u′=u",
    "u'=u"
  ],
  [
    "v′=v",
    "v'=v"
  ],
  [
    "x₁=x₀−f(x₀)/f′(x₀)=1+1/2",
    "x_1=x_0-\\frac{f(x_0)}{f'(x_0)}=1+\\frac12"
  ],
  [
    "f′(2)=3",
    "f'(2)=3"
  ],
  [
    "(f⁻¹)′(7)",
    "(f^{-1})'(7)"
  ],
  [
    "cos(arcsin x)=√(1−x²)",
    "\\cos(\\arcsin x)=\\sqrt{1-x^2}"
  ],
  [
    "∣gₙ(x)∣≤2⁻ⁿ",
    "|g_n(x)|\\le 2^{-n}"
  ],
  [
    "Σgₙ",
    "\\sum g_n"
  ],
  [
    "Σ2⁻ⁿ",
    "\\sum 2^{-n}"
  ],
  [
    "√(3²+4²)",
    "\\sqrt{3^2+4^2}"
  ],
  [
    "Σaₙzⁿ",
    "\\sum a_nz^n"
  ],
  [
    "eᶻ=Σ zⁿ/n!",
    "e^z=\\sum\\frac{z^n}{n!}"
  ],
  [
    "Σaₖeᵏ=0",
    "\\sum a_ke^k=0"
  ],
  [
    "Σlog bₖ",
    "\\sum\\log b_k"
  ],
  [
    "log(Σbₖ)",
    "\\log(\\sum b_k)"
  ],
  [
    "∣f′∣≤3",
    "|f'|\\le 3"
  ],
  [
    "∣f(2)−f(0)∣",
    "|f(2)-f(0)|"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed probability and analysis expressions (integrals, gradients and series).
  for(const [raw,tex] of [
  [
    "M′(0)",
    "M'(0)"
  ],
  [
    "√y",
    "\\sqrt y"
  ],
  [
    "−√y",
    "-\\sqrt y"
  ],
  [
    "√100",
    "\\sqrt{100}"
  ],
  [
    "G′(1−)",
    "G'(1^-)"
  ],
  [
    "T(F)=∫x dF(x)",
    "T(F)=\\int x\\,dF(x)"
  ],
  [
    "aᵀΣa",
    "a^T\\Sigma a"
  ],
  [
    "∫K=1",
    "\\int K=1"
  ],
  [
    "f̂(x)=ΣK((x−Xᵢ)/h)/(nh)",
    "\\hat f(x)=\\frac{\\sum K((x-X_i)/h)}{nh}"
  ],
  [
    "∫φⱼ(x)f(x)dx",
    "\\int\\phi_j(x)f(x)\\,dx"
  ],
  [
    "√n(Tₙ−θ)",
    "\\sqrt n(T_n-\\theta)"
  ],
  [
    "g′(θ)=3",
    "g'(\\theta)=3"
  ],
  [
    "√n(g(Tₙ)−g(θ))",
    "\\sqrt n(g(T_n)-g(\\theta))"
  ],
  [
    "√(4+9+36)=7",
    "\\sqrt{4+9+36}=7"
  ],
  [
    "Σ|aₙ|",
    "\\sum|a_n|"
  ],
  [
    "Σbₙ",
    "\\sum b_n"
  ],
  [
    "Σaₙ=Σbₙ",
    "\\sum a_n=\\sum b_n"
  ],
  [
    "Σa_(2ᵏ)",
    "\\sum a_{2^k}"
  ],
  [
    "Σa_n",
    "\\sum a_n"
  ],
  [
    "|√x−√y|≤√|x−y|",
    "|\\sqrt x-\\sqrt y|\\le\\sqrt{|x-y|}"
  ],
  [
    "|√x−0|/x=1/√x",
    "\\frac{|\\sqrt x-0|}{x}=\\frac1{\\sqrt x}"
  ],
  [
    "f′(a)=f′(b)",
    "f'(a)=f'(b)"
  ],
  [
    "f′=0",
    "f'=0"
  ],
  [
    "f″(c)>0",
    "f''(c)>0"
  ],
  [
    "f′(0)=0",
    "f'(0)=0"
  ],
  [
    "|f′|≤4",
    "|f'|\\le4"
  ],
  [
    "f″≥0",
    "f''\\ge0"
  ],
  [
    "f′",
    "f'"
  ],
  [
    "ΣMₙ<∞",
    "\\sum M_n<\\infty"
  ],
  [
    "Σfₙ",
    "\\sum f_n"
  ],
  [
    "fₙ′(0)=1",
    "f_n'(0)=1"
  ],
  [
    "μ(A)=Σμ(Aₙ)",
    "\\mu(A)=\\sum\\mu(A_n)"
  ],
  [
    "μ(∩Aₙ)=Σμ(Aₙ)",
    "\\mu(\\cap A_n)=\\sum\\mu(A_n)"
  ],
  [
    "∫liminf fₙ≥liminf∫fₙ",
    "\\int\\liminf f_n\\ge\\liminf\\int f_n"
  ],
  [
    "∫f⁺=∫f⁻=∞",
    "\\int f^+=\\int f^-=\\infty"
  ],
  [
    "√9",
    "\\sqrt9"
  ],
  [
    "f(x)=√(12x)",
    "f(x)=\\sqrt{12x}"
  ],
  [
    "Δ(uv)=2∇u·∇v",
    "\\Delta(uv)=2\\nabla u\\cdot\\nabla v"
  ],
  [
    "∇u·∇v=0",
    "\\nabla u\\cdot\\nabla v=0"
  ],
  [
    "∫u² dx",
    "\\int u^2\\,dx"
  ],
  [
    "−2∫u_x² dx",
    "-2\\int u_x^2\\,dx"
  ],
  [
    "2∫u_x² dx",
    "2\\int u_x^2\\,dx"
  ],
  [
    "E=∫(u_t²+c²u_x²)/2",
    "E=\\int\\frac{u_t^2+c^2u_x^2}{2}"
  ],
  [
    "∇u=0",
    "\\nabla u=0"
  ],
  [
    "∫uv=∫∇f·∇v",
    "\\int uv=\\int\\nabla f\\cdot\\nabla v"
  ],
  [
    "∫∇u·∇v=−∫fv",
    "\\int\\nabla u\\cdot\\nabla v=-\\int fv"
  ],
  [
    "∫|∇u|²+∫fu",
    "\\int|\\nabla u|^2+\\int fu"
  ],
  [
    "∫u",
    "\\int u"
  ],
  [
    "∂νu=0",
    "\\partial_\\nu u=0"
  ],
  [
    "∫Ω f=1",
    "\\int_\\Omega f=1"
  ],
  [
    "cₙ=∫f(x)eⁱⁿˣdx",
    "c_n=\\int f(x)e^{inx}\\,dx"
  ],
  [
    "∫f",
    "\\int f"
  ],
  [
    "∫f'",
    "\\int f'"
  ],
  [
    "∫f(y)g(y)dy",
    "\\int f(y)g(y)\\,dy"
  ],
  [
    "Σn²|xₙ|²<∞",
    "\\sum n^2|x_n|^2<\\infty"
  ],
  [
    "∮Γ A dz",
    "\\oint_\\Gamma A\\,dz"
  ],
  [
    "(1/2πi)∮Γ zA dz",
    "\\frac1{2\\pi i}\\oint_\\Gamma zA\\,dz"
  ],
  [
    "y'=√|y|",
    "y'=\\sqrt{|y|}"
  ],
  [
    "∫y(s)ds",
    "\\int y(s)\\,ds"
  ],
  [
    "det Φ(t)=det Φ(0) exp(∫tr A)",
    "\\det\\Phi(t)=\\det\\Phi(0)\\exp(\\int\\operatorname{tr} A)"
  ],
  [
    "∇V·f=2x(−x)",
    "\\nabla V\\cdot f=2x(-x)"
  ],
  [
    "Γ(1/2)=√π",
    "\\Gamma(1/2)=\\sqrt\\pi"
  ],
  [
    "∫f dμ",
    "\\int f\\,d\\mu"
  ],
  [
    "J=∂K",
    "J=\\partial K"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed discrete mathematics, topology and geometry formula patterns.
  for(const [raw,tex] of [
  [
    "Σ(k=0,…,n)(k+1)",
    "\\sum_{k=0}^n(k+1)"
  ],
  [
    "ΣP(Aᵢ)<1",
    "\\sum P(A_i)<1"
  ],
  [
    "ΣP(Aᵢ)>1",
    "\\sum P(A_i)>1"
  ],
  [
    "P(Aᵢ)≥Σⱼxⱼ",
    "P(A_i)\\ge\\sum_j x_j"
  ],
  [
    "2Σcᵢ²",
    "2\\sum c_i^2"
  ],
  [
    "2(Σcᵢ)²",
    "2(\\sum c_i)^2"
  ],
  [
    "Σ1/cᵢ",
    "\\sum\\frac1{c_i}"
  ],
  [
    "exp(−t²/(2Σcᵢ²))",
    "\\exp\\left(-\\frac{t^2}{2\\sum c_i^2}\\right)"
  ],
  [
    "Σ(xᵤ−xᵥ)²",
    "\\sum(x_u-x_v)^2"
  ],
  [
    "χ′",
    "\\chi'"
  ],
  [
    "P″(1)",
    "P''(1)"
  ],
  [
    "P′(1)",
    "P'(1)"
  ],
  [
    "P″(0)",
    "P''(0)"
  ],
  [
    "ΣzⁿMⁿ",
    "\\sum z^n M^n"
  ],
  [
    "1/√(πn)",
    "\\frac1{\\sqrt{\\pi n}}"
  ],
  [
    "√(πn)",
    "\\sqrt{\\pi n}"
  ],
  [
    "F(z)=A−B√(1−z/ρ)+…",
    "F(z)=A-B\\sqrt{1-z/\\rho}+\\cdots"
  ],
  [
    "(1+√(1−4z))/(2z)",
    "\\frac{1+\\sqrt{1-4z}}{2z}"
  ],
  [
    "4ⁿ/(√π n^(3/2))",
    "\\frac{4^n}{\\sqrt\\pi\\,n^{3/2}}"
  ],
  [
    "4ⁿ/(√π n^(1/2))",
    "\\frac{4^n}{\\sqrt\\pi\\,n^{1/2}}"
  ],
  [
    "4ⁿ/√(πn)",
    "\\frac{4^n}{\\sqrt{\\pi n}}"
  ],
  [
    "1=ρΦ′(τ)",
    "1=\\rho\\Phi'(\\tau)"
  ],
  [
    "rF′(r)/F(r)=n",
    "\\frac{rF'(r)}{F(r)}=n"
  ],
  [
    "F′(r)=0",
    "F'(r)=0"
  ],
  [
    "a(r)=rF′(r)/F(r)=n",
    "a(r)=\\frac{rF'(r)}{F(r)}=n"
  ],
  [
    "F′=F",
    "F'=F"
  ],
  [
    "nh′(0)",
    "nh'(0)"
  ],
  [
    "nh″(0)",
    "nh''(0)"
  ],
  [
    "Σπ q^stat(π)",
    "\\sum_{\\pi}q^{\\operatorname{stat}(\\pi)}"
  ],
  [
    "f(n)=Σ(d가 n의 약수)g(d)",
    "f(n)=\\sum_{d\\mid n}g(d)"
  ],
  [
    "g(n)=Σ(d가 n의 약수)μ(d)f(n/d)",
    "g(n)=\\sum_{d\\mid n}\\mu(d)f(n/d)"
  ],
  [
    "Σᵧ≥ₓ f(y)",
    "\\sum_{y\\ge x}f(y)"
  ],
  [
    "f(x)=Σ_{y≤x} g(y)",
    "f(x)=\\sum_{y\\le x}g(y)"
  ],
  [
    "f(a)=f(a′)",
    "f(a)=f(a')"
  ],
  [
    "a=a′",
    "a=a'"
  ],
  [
    "√119",
    "\\sqrt{119}"
  ],
  [
    "f(e)=e′",
    "f(e)=e'"
  ],
  [
    "√2a",
    "\\sqrt2\\,a"
  ],
  [
    "√(a²+b²)",
    "\\sqrt{a^2+b^2}"
  ],
  [
    "(Cₙ,∂ₙ)",
    "(C_n,\\partial_n)"
  ],
  [
    "∂ₙ∂ₙ₊₁=0",
    "\\partial_n\\partial_{n+1}=0"
  ],
  [
    "ker ∂ₙ / im ∂ₙ₊₁",
    "\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}"
  ],
  [
    "im ∂ₙ / ker ∂ₙ₊₁",
    "\\operatorname{im}\\partial_n/\\ker\\partial_{n+1}"
  ],
  [
    "∂₂",
    "\\partial_2"
  ],
  [
    "∂₁=0",
    "\\partial_1=0"
  ],
  [
    "im ∂₂=6ℤ",
    "\\operatorname{im}\\partial_2=6\\mathbb Z"
  ],
  [
    "∂ₙ=0",
    "\\partial_n=0"
  ],
  [
    "∂f=f∂",
    "\\partial f=f\\partial"
  ],
  [
    "∂h+h∂",
    "\\partial h+h\\partial"
  ],
  [
    "Σ zⁿ/3ⁿ",
    "\\sum\\frac{z^n}{3^n}"
  ],
  [
    "∂₄",
    "\\partial_4"
  ],
  [
    "∂₅",
    "\\partial_5"
  ],
  [
    "Σ_(d∣18) φ(d)",
    "\\sum_{d\\mid18}\\phi(d)"
  ],
  [
    "F(n)=Σ_(d∣n)f(d)",
    "F(n)=\\sum_{d\\mid n}f(d)"
  ],
  [
    "f(n)=Σ_(d∣n)μ(d)F(n/d)",
    "f(n)=\\sum_{d\\mid n}\\mu(d)F(n/d)"
  ],
  [
    "f(n)=Σ_(d∣n)F(d)",
    "f(n)=\\sum_{d\\mid n}F(d)"
  ],
  [
    "∫_M dα=0",
    "\\int_M d\\alpha=0"
  ],
  [
    "∫_M α=∫_∂M dα",
    "\\int_M\\alpha=\\int_{\\partial M}d\\alpha"
  ],
  [
    "f:B′→B",
    "f:B'\\to B"
  ],
  [
    "γ″=0",
    "\\gamma''=0"
  ],
  [
    "γ′",
    "\\gamma'"
  ],
  [
    "κ=|det(γ′,γ″)|/‖γ′‖³",
    "\\kappa=\\frac{|\\det(\\gamma',\\gamma'')|}{\\|\\gamma'\\|^3}"
  ],
  [
    "‖γ′×γ″‖=√2",
    "\\|\\gamma'\\times\\gamma''\\|=\\sqrt2"
  ],
  [
    "‖γ′‖³=2√2",
    "\\|\\gamma'\\|^3=2\\sqrt2"
  ],
  [
    "T′",
    "T'"
  ],
  [
    "‖T′‖",
    "\\|T'\\|"
  ],
  [
    "N=T′/κ",
    "N=T'/\\kappa"
  ],
  [
    "∫√g(γ′,γ′)dt",
    "\\int\\sqrt{g(\\gamma',\\gamma')}\\,dt"
  ],
  [
    "∫g(γ′,γ′)dt",
    "\\int g(\\gamma',\\gamma')\\,dt"
  ],
  [
    "∫g(γ,γ)dt",
    "\\int g(\\gamma,\\gamma)\\,dt"
  ],
  [
    "∇_γ′γ′=0",
    "\\nabla_{\\gamma'}\\gamma'=0"
  ],
  [
    "γ′=0",
    "\\gamma'=0"
  ],
  [
    "d/dt g(γ′,γ′)=2g(∇_γ′γ′,γ′)=0",
    "\\frac d{dt}g(\\gamma',\\gamma')=2g(\\nabla_{\\gamma'}\\gamma',\\gamma')=0"
  ],
  [
    "f′(0)=f″(0)=0",
    "f'(0)=f''(0)=0"
  ],
  [
    "Hₙ(M,∂M;ℤ)",
    "H_n(M,\\partial M;\\mathbb Z)"
  ],
  [
    "H₀(∂M;ℤ)",
    "H_0(\\partial M;\\mathbb Z)"
  ],
  [
    "∂₁",
    "\\partial_1"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed analysis, algebra and differential geometry formulas.
  for(const [raw,tex] of [
  [
    "√J",
    "\\sqrt J"
  ],
  [
    "Σ e_i f_i=[L:K]",
    "\\sum e_i f_i=[L:K]"
  ],
  [
    "Σ e_i+f_i=[L:K]",
    "\\sum e_i+f_i=[L:K]"
  ],
  [
    "∫f dμ=2",
    "\\int f\\,d\\mu=2"
  ],
  [
    "∫g dν=3",
    "\\int g\\,d\\nu=3"
  ],
  [
    "Σ∣⟨x,e_n⟩∣²≤∥x∥²",
    "\\sum|\\langle x,e_n\\rangle|^2\\le\\|x\\|^2"
  ],
  [
    "Σ∣⟨x,e_n⟩∣²=0",
    "\\sum|\\langle x,e_n\\rangle|^2=0"
  ],
  [
    "Σ∣⟨x,e_n⟩∣²≥∥x∥²",
    "\\sum|\\langle x,e_n\\rangle|^2\\ge\\|x\\|^2"
  ],
  [
    "Σ∣⟨x,e_n⟩∣²=∥x∥²",
    "\\sum|\\langle x,e_n\\rangle|^2=\\|x\\|^2"
  ],
  [
    "Σ⟨x,e_n⟩=∥x∥",
    "\\sum\\langle x,e_n\\rangle=\\|x\\|"
  ],
  [
    "√(25+144)=13",
    "\\sqrt{25+144}=13"
  ],
  [
    "d/dx(∂L/∂y')−∂L/∂y=0",
    "\\frac d{dx}\\left(\\frac{\\partial L}{\\partial y'}\\right)-\\frac{\\partial L}{\\partial y}=0"
  ],
  [
    "q'∂L/∂q'−L",
    "q'\\frac{\\partial L}{\\partial q'}-L"
  ],
  [
    "Σ(x−1)y=5",
    "\\sum(x-1)y=5"
  ],
  [
    "Σ(x−1)²=2",
    "\\sum(x-1)^2=2"
  ],
  [
    "p'=−∂H/∂q=−4q",
    "p'=-\\frac{\\partial H}{\\partial q}=-4q"
  ],
  [
    "∫ dx∧dy=1",
    "\\int dx\\wedge dy=1"
  ],
  [
    "Σ_{d|n} μ(d)",
    "\\sum_{d\\mid n}\\mu(d)"
  ],
  [
    "Σ_{d|20} φ(d)",
    "\\sum_{d\\mid20}\\phi(d)"
  ],
  [
    "Σ_{d|n}φ(d)=n",
    "\\sum_{d\\mid n}\\phi(d)=n"
  ],
  [
    "Σχ χ(a)",
    "\\sum_\\chi\\chi(a)"
  ],
  [
    "Σn^(−Re s)",
    "\\sum n^{-\\operatorname{Re}s}"
  ],
  [
    "Σ_{ab=n}1",
    "\\sum_{ab=n}1"
  ],
  [
    "∂f/∂z=2zw",
    "\\frac{\\partial f}{\\partial z}=2zw"
  ],
  [
    "∂f/∂z",
    "\\frac{\\partial f}{\\partial z}"
  ],
  [
    "sup_{y>0}∫_R |f(x+iy)|^p dx<∞",
    "\\sup_{y>0}\\int_R |f(x+iy)|^p\\,dx<\\infty"
  ],
  [
    "sup_{0<r<1}(1/2π)∫|f(re^{iθ})|²dθ<∞",
    "\\sup_{0<r<1}\\frac1{2\\pi}\\int|f(re^{i\\theta})|^2\\,d\\theta<\\infty"
  ],
  [
    "∫_R |f|",
    "\\int_R |f|"
  ],
  [
    "∫a=0",
    "\\int a=0"
  ],
  [
    "∫a=1",
    "\\int a=1"
  ],
  [
    "(∫|f|^p w)^(1/p)",
    "\\left(\\int|f|^p w\\right)^{1/p}"
  ],
  [
    "∫|f|w^p",
    "\\int|f|w^p"
  ],
  [
    "∫|w|",
    "\\int|w|"
  ],
  [
    "∂_tη(u)+∂_x q(u)≤0",
    "\\partial_t\\eta(u)+\\partial_x q(u)\\le0"
  ],
  [
    "∂²ρ/∂z_j∂bar z_k",
    "\\frac{\\partial^2\\rho}{\\partial z_j\\partial\\bar z_k}"
  ],
  [
    "Σ ρ_{z_j}v_j=0",
    "\\sum\\rho_{z_j}v_j=0"
  ],
  [
    "Σv_j=1",
    "\\sum v_j=1"
  ],
  [
    "∂D^k×D^(n−k)",
    "\\partial D^k\\times D^{n-k}"
  ],
  [
    "D^k×∂D^(n−k)",
    "D^k\\times\\partial D^{n-k}"
  ],
  [
    "∂D^k×∂D^(n−k)",
    "\\partial D^k\\times\\partial D^{n-k}"
  ],
  [
    "∂D",
    "\\partial D"
  ],
  [
    "f=Σa_j q^j",
    "f=\\sum a_j q^j"
  ],
  [
    "b_m=Σ_{d|gcd(m,n)} d^(k−1)a_(mn/d²)",
    "b_m=\\sum_{d\\mid\\gcd(m,n)}d^{k-1}a_{mn/d^2}"
  ],
  [
    "∇f",
    "\\nabla f"
  ],
  [
    "g(∇f,X)=df(X)",
    "g(\\nabla f,X)=df(X)"
  ],
  [
    "g(∇f,X)=f",
    "g(\\nabla f,X)=f"
  ],
  [
    "∇f=df",
    "\\nabla f=df"
  ],
  [
    "√det g=6",
    "\\sqrt{\\det g}=6"
  ],
  [
    "∇_(fX)Y=f∇_X Y",
    "\\nabla_{fX}Y=f\\nabla_X Y"
  ],
  [
    "∇_(fX)Y=X(f)Y",
    "\\nabla_{fX}Y=X(f)Y"
  ],
  [
    "∇_(fX)Y=0",
    "\\nabla_{fX}Y=0"
  ],
  [
    "∇_X(fY)=X(f)Y+f∇_X Y",
    "\\nabla_X(fY)=X(f)Y+f\\nabla_X Y"
  ],
  [
    "∇_X(fY)=f∇_X Y",
    "\\nabla_X(fY)=f\\nabla_X Y"
  ],
  [
    "∇_X(fY)=Y(f)X",
    "\\nabla_X(fY)=Y(f)X"
  ],
  [
    "T(X,Y)=∇_X Y−∇_Y X−[X,Y]",
    "T(X,Y)=\\nabla_X Y-\\nabla_Y X-[X,Y]"
  ],
  [
    "T(X,Y)=∇_X Y+∇_Y X",
    "T(X,Y)=\\nabla_X Y+\\nabla_Y X"
  ],
  [
    "∇_(∂x)(x²∂y)",
    "\\nabla_{\\partial_x}(x^2\\partial_y)"
  ],
  [
    "∂y",
    "\\partial_y"
  ],
  [
    "∇_{γ'}V=0",
    "\\nabla_{\\gamma'}V=0"
  ],
  [
    "d g(V,V)/dt=2g(∇V,V)=0",
    "\\frac{d g(V,V)}{dt}=2g(\\nabla V,V)=0"
  ],
  [
    "R(X,Y)Z=∇_X∇_Y Z−∇_Y∇_X Z−∇_[X,Y]Z",
    "R(X,Y)Z=\\nabla_X\\nabla_Y Z-\\nabla_Y\\nabla_X Z-\\nabla_{[X,Y]}Z"
  ],
  [
    "∇_{γ'}γ'=0",
    "\\nabla_{\\gamma'}\\gamma'=0"
  ],
  [
    "∇_{γ'}γ'=γ'",
    "\\nabla_{\\gamma'}\\gamma'=\\gamma'"
  ],
  [
    "∫H dB",
    "\\int H\\,dB"
  ],
  [
    "E∫H²dt<∞",
    "E\\int H^2\\,dt<\\infty"
  ],
  [
    "E∫H dB=E∫H dt",
    "E\\int H\\,dB=E\\int H\\,dt"
  ],
  [
    "P=∫ρ(g)dg",
    "P=\\int\\rho(g)\\,dg"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed advanced chapter-depth and core concept formulas.
  for(const [raw,tex] of [
  [
    "∮γ (z−a)dz",
    "\\oint_\\gamma(z-a)\\,dz"
  ],
  [
    "∫γ f(z)dz",
    "\\int_\\gamma f(z)\\,dz"
  ],
  [
    "∮ dz/z",
    "\\oint\\frac{dz}{z}"
  ],
  [
    "∮ z² dz",
    "\\oint z^2\\,dz"
  ],
  [
    "∮ dz/(z−2)",
    "\\oint\\frac{dz}{z-2}"
  ],
  [
    "Σ_{j=1}^n [j]_q",
    "\\sum_{j=1}^n[j]_q"
  ],
  [
    "f(p)−Σ_{i≤λ}x_i²+Σ_{i>λ}x_i²",
    "f(p)-\\sum_{i\\le\\lambda}x_i^2+\\sum_{i>\\lambda}x_i^2"
  ],
  [
    "∫_M dA",
    "\\int_M dA"
  ],
  [
    "∫K dA=area(M)",
    "\\int K\\,dA=\\operatorname{area}(M)"
  ],
  [
    "∫K dA=0",
    "\\int K\\,dA=0"
  ],
  [
    "∫K>0",
    "\\int K>0"
  ],
  [
    "ΣX",
    "\\Sigma X"
  ],
  [
    "X×∂I",
    "X\\times\\partial I"
  ],
  [
    "K⁰(ΣX)",
    "K^0(\\Sigma X)"
  ],
  [
    "∫_A Y=∫_A X",
    "\\int_A Y=\\int_A X"
  ],
  [
    "ΣVar/n²=9/9",
    "\\sum\\operatorname{Var}/n^2=9/9"
  ],
  [
    "R(X,Y)=[∇_X,∇_Y]−∇_[X,Y]",
    "R(X,Y)=[\\nabla_X,\\nabla_Y]-\\nabla_{[X,Y]}"
  ],
  [
    "Σa^n",
    "\\sum a^n"
  ],
  [
    "∮ dz/(z²−1)",
    "\\oint\\frac{dz}{z^2-1}"
  ],
  [
    "∫(⟨D_tV,D_tW⟩−⟨R(V,γ')γ',W⟩)dt",
    "\\int(\\langle D_tV,D_tW\\rangle-\\langle R(V,\\gamma')\\gamma',W\\rangle)\\,dt"
  ],
  [
    "∫⟨V,W⟩dt",
    "\\int\\langle V,W\\rangle\\,dt"
  ],
  [
    "∫⟨D_tV,W⟩dt",
    "\\int\\langle D_tV,W\\rangle\\,dt"
  ],
  [
    "∂_sγ_s(t)|_{s=0}",
    "\\partial_s\\gamma_s(t)|_{s=0}"
  ],
  [
    "∂_tγ_0(t)",
    "\\partial_t\\gamma_0(t)"
  ],
  [
    "½∫₀²5dt=5",
    "\\frac12\\int_0^2 5\\,dt=5"
  ],
  [
    "∫|V'|²dt",
    "\\int|V'|^2\\,dt"
  ],
  [
    "−∫|V|²dt",
    "-\\int|V|^2\\,dt"
  ],
  [
    "∇X=0",
    "\\nabla X=0"
  ],
  [
    "g(∇_YX,Z)+g(Y,∇_ZX)=0",
    "g(\\nabla_YX,Z)+g(Y,\\nabla_ZX)=0"
  ],
  [
    "∇_YX=Y",
    "\\nabla_YX=Y"
  ],
  [
    "∇_YX=0",
    "\\nabla_YX=0"
  ],
  [
    "X=−y∂x+x∂y",
    "X=-y\\partial_x+x\\partial_y"
  ],
  [
    "X=x∂x+y∂y",
    "X=x\\partial_x+y\\partial_y"
  ],
  [
    "g(∇_{γ'}X,γ')=0",
    "g(\\nabla_{\\gamma'}X,\\gamma')=0"
  ],
  [
    "π/√k",
    "\\frac\\pi{\\sqrt k}"
  ],
  [
    "trace_g ∇df",
    "\\operatorname{trace}_g\\nabla df"
  ],
  [
    "∂W≅M⊔N",
    "\\partial W\\cong M\\sqcup N"
  ],
  [
    "∂W",
    "\\partial W"
  ],
  [
    "Σ_{i+j=k}Sq^i(a)∪Sq^j(b)",
    "\\sum_{i+j=k}Sq^i(a)\\cup Sq^j(b)"
  ],
  [
    "∮dz/z=2πi",
    "\\oint\\frac{dz}{z}=2\\pi i"
  ],
  [
    "H^{p,q}_{∂̄}",
    "H^{p,q}_{\\bar\\partial}"
  ],
  [
    "∂̄f=0",
    "\\bar\\partial f=0"
  ],
  [
    "d=∂+∂̄",
    "d=\\partial+\\bar\\partial"
  ],
  [
    "d=∂−∂̄",
    "d=\\partial-\\bar\\partial"
  ],
  [
    "d=∂∂̄",
    "d=\\partial\\bar\\partial"
  ],
  [
    "∂̄(bar z²)",
    "\\bar\\partial(\\bar z^2)"
  ],
  [
    "∂̄(z³)",
    "\\bar\\partial(z^3)"
  ],
  [
    "∂̄u=dbar z",
    "\\bar\\partial u=d\\bar z"
  ],
  [
    "∂̄bar z=dbar z",
    "\\bar\\partial\\bar z=d\\bar z"
  ],
  [
    "∂̄",
    "\\bar\\partial"
  ],
  [
    "∮1/z=2πi",
    "\\oint 1/z=2\\pi i"
  ],
  [
    "Σ_{n=0}^N z^n/2^{n+1}",
    "\\sum_{n=0}^N\\frac{z^n}{2^{n+1}}"
  ],
  [
    "Σ a_n/n!",
    "\\sum\\frac{a_n}{n!}"
  ],
  [
    "Q(A)=∫_A Z dP",
    "Q(A)=\\int_A Z\\,dP"
  ],
  [
    "∫₀ᵗ f(B_s)ds=f(a)L_t^a",
    "\\int_0^t f(B_s)\\,ds=f(a)L_t^a"
  ],
  [
    "f_n′",
    "f_n'"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed group, topology, manifold and category-theory notation.
  for(const [raw,tex] of [
  [
    "ab⁻¹",
    "ab^{-1}"
  ],
  [
    "nℤ",
    "n\\mathbb Z"
  ],
  [
    "ℤ∖nℤ",
    "\\mathbb Z\\setminus n\\mathbb Z"
  ],
  [
    "±1",
    "\\pm1"
  ],
  [
    "n∣kr",
    "n\\mid kr"
  ],
  [
    "12ℤ",
    "12\\mathbb Z"
  ],
  [
    "420ℤ",
    "420\\mathbb Z"
  ],
  [
    "I∩J",
    "I\\cap J"
  ],
  [
    "p∣ab",
    "p\\mid ab"
  ],
  [
    "p∣a",
    "p\\mid a"
  ],
  [
    "p∣b",
    "p\\mid b"
  ],
  [
    "[F(α):F]",
    "[F(\\alpha):F]"
  ],
  [
    "1,α,…,αⁿ⁻¹",
    "1,\\alpha,\\ldots,\\alpha^{n-1}"
  ],
  [
    "α⁻¹=√3−√2",
    "\\alpha^{-1}=\\sqrt3-\\sqrt2"
  ],
  [
    "gN = N",
    "gN=N"
  ],
  [
    "G∖H",
    "G\\setminus H"
  ],
  [
    "eN = N",
    "eN=N"
  ],
  [
    "6ℤ",
    "6\\mathbb Z"
  ],
  [
    "18∣6n",
    "18\\mid6n"
  ],
  [
    "2ℤ",
    "2\\mathbb Z"
  ],
  [
    "8ℤ",
    "8\\mathbb Z"
  ],
  [
    "ker f∩ker g",
    "\\ker f\\cap\\ker g"
  ],
  [
    "10∣4n",
    "10\\mid4n"
  ],
  [
    "5∣n",
    "5\\mid n"
  ],
  [
    "5ℤ",
    "5\\mathbb Z"
  ],
  [
    "10ℤ",
    "10\\mathbb Z"
  ],
  [
    "4ℤ",
    "4\\mathbb Z"
  ],
  [
    "g↦(x↦gxg⁻¹)",
    "g\\mapsto(x\\mapsto gxg^{-1})"
  ],
  [
    "∅",
    "\\varnothing"
  ],
  [
    "f:X→Y×Z",
    "f:X\\to Y\\times Z"
  ],
  [
    "g∘q",
    "g\\circ q"
  ],
  [
    "f(cl A)⊆cl f(A)",
    "f(\\operatorname{cl} A)\\subseteq\\operatorname{cl} f(A)"
  ],
  [
    "cl f(A)⊆f(cl A)",
    "\\operatorname{cl} f(A)\\subseteq f(\\operatorname{cl} A)"
  ],
  [
    "ℝ∖{0}",
    "\\mathbb R\\setminus\\{0\\}"
  ],
  [
    "ℝ²∖{0}",
    "\\mathbb R^2\\setminus\\{0\\}"
  ],
  [
    "ℝ→S¹",
    "\\mathbb R\\to S^1"
  ],
  [
    "S¹∨S¹",
    "S^1\\vee S^1"
  ],
  [
    "π₁(A,a)→π₁(X,a)",
    "\\pi_1(A,a)\\to\\pi_1(X,a)"
  ],
  [
    "r∘i=id_A",
    "r\\circ i=\\operatorname{id}_A"
  ],
  [
    "r_*∘i_*=id",
    "r_*\\circ i_*=\\operatorname{id}"
  ],
  [
    "S¹×[0,1]",
    "S^1\\times[0,1]"
  ],
  [
    "S¹×{0}",
    "S^1\\times\\{0\\}"
  ],
  [
    "S¹∨S²",
    "S^1\\vee S^2"
  ],
  [
    "F₂×ℤ",
    "F_2\\times\\mathbb Z"
  ],
  [
    "π₁(U)×π₁(V)",
    "\\pi_1(U)\\times\\pi_1(V)"
  ],
  [
    "aba⁻¹b⁻¹",
    "aba^{-1}b^{-1}"
  ],
  [
    "aba⁻¹b=1",
    "aba^{-1}b=1"
  ],
  [
    "⟨a,b | aba⁻¹=b⁻¹⟩",
    "\\langle a,b\\mid aba^{-1}=b^{-1}\\rangle"
  ],
  [
    "γ(0)",
    "\\gamma(0)"
  ],
  [
    "ℂ→ℂ, z↦z²",
    "\\mathbb C\\to\\mathbb C,\\ z\\mapsto z^2"
  ],
  [
    "S¹→S¹, z↦z²",
    "S^1\\to S^1,\\ z\\mapsto z^2"
  ],
  [
    "ℝ→S¹, t↦e^(2πit)",
    "\\mathbb R\\to S^1,\\ t\\mapsto e^{2\\pi it}"
  ],
  [
    "[γ]∈p_*π₁(E,e)",
    "[\\gamma]\\in p_*\\pi_1(E,e)"
  ],
  [
    "[γ]",
    "[\\gamma]"
  ],
  [
    "7ℤ",
    "7\\mathbb Z"
  ],
  [
    "C₂→C₁",
    "C_2\\to C_1"
  ],
  [
    "Hₙ≅Cₙ",
    "H_n\\cong C_n"
  ],
  [
    "Hₙ≅Cₙ₊₁",
    "H_n\\cong C_{n+1}"
  ],
  [
    "S²×S³",
    "S^2\\times S^3"
  ],
  [
    "H₂(S²)⊗H₃(S³)≅ℤ",
    "H_2(S^2)\\otimes H_3(S^3)\\cong\\mathbb Z"
  ],
  [
    "‖dγ/ds‖=1",
    "\\|d\\gamma/ds\\|=1"
  ],
  [
    "γ(t)=(3t,4t)",
    "\\gamma(t)=(3t,4t)"
  ],
  [
    "γ(t)=(cos t,sin t,t)",
    "\\gamma(t)=(\\cos t,\\sin t,t)"
  ],
  [
    "κN",
    "\\kappa N"
  ],
  [
    "τB",
    "\\tau B"
  ],
  [
    "κT",
    "\\kappa T"
  ],
  [
    "k₁k₂",
    "k_1k_2"
  ],
  [
    "k₁−k₂",
    "k_1-k_2"
  ],
  [
    "k₂=−k₁",
    "k_2=-k_1"
  ],
  [
    "K=−k₁²",
    "K=-k_1^2"
  ],
  [
    "diag(−1,4)",
    "\\operatorname{diag}(-1,4)"
  ],
  [
    "∫_M K dA=χ(M)",
    "\\int_M K\\,dA=\\chi(M)"
  ],
  [
    "χ(S²)=2",
    "\\chi(S^2)=2"
  ],
  [
    "χ(T²)=0",
    "\\chi(T^2)=0"
  ],
  [
    "α,β,γ",
    "\\alpha,\\beta,\\gamma"
  ],
  [
    "αβγ",
    "\\alpha\\beta\\gamma"
  ],
  [
    "dfₚ=0",
    "df_p=0"
  ],
  [
    "diag(−2,−1,3,4)",
    "\\operatorname{diag}(-2,-1,3,4)"
  ],
  [
    "f(p)−x₁²−…−xλ²+x_(λ+1)²+…+xₙ²",
    "f(p)-x_1^2-\\cdots-x_\\lambda^2+x_{\\lambda+1}^2+\\cdots+x_n^2"
  ],
  [
    "f(θ,φ)=cos θ+2cos φ",
    "f(\\theta,\\phi)=\\cos\\theta+2\\cos\\phi"
  ],
  [
    "sin θ=sin φ=0",
    "\\sin\\theta=\\sin\\phi=0"
  ],
  [
    "diag(2,−2)",
    "\\operatorname{diag}(2,-2)"
  ],
  [
    "m_k≥b_k",
    "m_k\\ge b_k"
  ],
  [
    "m_k≤b_k",
    "m_k\\le b_k"
  ],
  [
    "M⁷→N⁵",
    "M^7\\to N^5"
  ],
  [
    "f⁻¹(S)",
    "f^{-1}(S)"
  ],
  [
    "dim A+dim B−dim ambient=2+2−3",
    "\\dim A+\\dim B-\\dim\\text{ ambient}=2+2-3"
  ],
  [
    "f(M)∩S",
    "f(M)\\cap S"
  ],
  [
    "dim M=1",
    "\\dim M=1"
  ],
  [
    "Hᵏ(M;ℤ)≅Hₖ(M;ℤ)",
    "H^k(M;\\mathbb Z)\\cong H_k(M;\\mathbb Z)"
  ],
  [
    "Hᵏ(M;ℤ)=0",
    "H^k(M;\\mathbb Z)=0"
  ],
  [
    "H⁰(M;ℤ)≅ℤ",
    "H^0(M;\\mathbb Z)\\cong\\mathbb Z"
  ],
  [
    "a↦[M]∩a",
    "a\\mapsto[M]\\cap a"
  ],
  [
    "H_(n+1)(M;ℤ)",
    "H_{n+1}(M;\\mathbb Z)"
  ],
  [
    "H²(M;ℚ)×H²(M;ℚ)",
    "H^2(M;\\mathbb Q)\\times H^2(M;\\mathbb Q)"
  ],
  [
    "H⁰×H¹",
    "H^0\\times H^1"
  ],
  [
    "H⁴×H⁴",
    "H^4\\times H^4"
  ],
  [
    "b₁=2,b₂=5",
    "b_1=2,b_2=5"
  ],
  [
    "H_(n−k)",
    "H_{n-k}"
  ],
  [
    "(h∘g)∘f=h∘(g∘f)",
    "(h\\circ g)\\circ f=h\\circ(g\\circ f)"
  ],
  [
    "h∘g=g∘h",
    "h\\circ g=g\\circ h"
  ],
  [
    "f∘f=f",
    "f\\circ f=f"
  ],
  [
    "g∘f=id_X",
    "g\\circ f=\\operatorname{id}_X"
  ],
  [
    "f∘g=id_Y",
    "f\\circ g=\\operatorname{id}_Y"
  ],
  [
    "m∘u=m∘v",
    "m\\circ u=m\\circ v"
  ],
  [
    "u∘m=v∘m",
    "u\\circ m=v\\circ m"
  ],
  [
    "u∘e=v∘e",
    "u\\circ e=v\\circ e"
  ],
  [
    "e∘u=e∘v",
    "e\\circ u=e\\circ v"
  ],
  [
    "F(g∘f)=F(g)∘F(f)",
    "F(g\\circ f)=F(g)\\circ F(f)"
  ],
  [
    "η:F⇒G",
    "\\eta:F\\Rightarrow G"
  ],
  [
    "G(f)∘η_X=η_Y∘F(f)",
    "G(f)\\circ\\eta_X=\\eta_Y\\circ F(f)"
  ],
  [
    "X⊔Y",
    "X\\sqcup Y"
  ],
  [
    "Hom_D(Y,FX)≅Hom_C(X,GY)",
    "\\operatorname{Hom}_D(Y,FX)\\cong\\operatorname{Hom}_C(X,GY)"
  ],
  [
    "F⊣G",
    "F\\dashv G"
  ],
  [
    "Id_C⇒GF",
    "\\operatorname{Id}_C\\Rightarrow GF"
  ],
  [
    "FG⇒Id_D",
    "FG\\Rightarrow\\operatorname{Id}_D"
  ],
  [
    "G⇒F",
    "G\\Rightarrow F"
  ],
  [
    "Id_D⇒FG",
    "\\operatorname{Id}_D\\Rightarrow FG"
  ],
  [
    "ε_FX∘F(η_X)=id_FX",
    "\\varepsilon_{FX}\\circ F(\\eta_X)=\\operatorname{id}_{FX}"
  ],
  [
    "ε_FX∘F(η_X)=0",
    "\\varepsilon_{FX}\\circ F(\\eta_X)=0"
  ],
  [
    "η:Hom(−,A)⇒P",
    "\\eta:\\operatorname{Hom}(-,A)\\Rightarrow P"
  ],
  [
    "S⁻¹R",
    "S^{-1}R"
  ],
  [
    "S=R∖{0}",
    "S=R\\setminus\\{0\\}"
  ],
  [
    "±2^k",
    "\\pm2^k"
  ],
  [
    "S⁻¹(−)",
    "S^{-1}(-)"
  ],
  [
    "(x₁)⊊(x₁,x₂)⊊…",
    "(x_1)\\subsetneq(x_1,x_2)\\subsetneq\\cdots"
  ],
  [
    "(x)⊋(x²)⊋…",
    "(x)\\supsetneq(x^2)\\supsetneq\\cdots"
  ],
  [
    "P⊊Q",
    "P\\subsetneq Q"
  ],
  [
    "(0)⊊(p)",
    "(0)\\subsetneq(p)"
  ],
  [
    "(0)⊊(x)⊊(x,y)",
    "(0)\\subsetneq(x)\\subsetneq(x,y)"
  ],
  [
    "(0)⊊(x)⊊(x,y)⊊(x,y,z)",
    "(0)\\subsetneq(x)\\subsetneq(x,y)\\subsetneq(x,y,z)"
  ],
  [
    "dim A=dim B",
    "\\dim A=\\dim B"
  ],
  [
    "dim B=dim A+1",
    "\\dim B=\\dim A+1"
  ],
  [
    "a^n∈I",
    "a^n\\in I"
  ],
  [
    "b^n∈Q",
    "b^n\\in Q"
  ],
  [
    "v(π⁷)",
    "v(\\pi^7)"
  ],
  [
    "V(I)⊆k^n",
    "V(I)\\subseteq k^n"
  ],
  [
    "V(y−x²)",
    "V(y-x^2)"
  ],
  [
    "V(0)=Spec R",
    "V(0)=\\operatorname{Spec}R"
  ],
  [
    "p↦f⁻¹(p)",
    "p\\mapsto f^{-1}(p)"
  ],
  [
    "(Spec R,O_Spec R)",
    "(\\operatorname{Spec}R,O_{\\operatorname{Spec}R})"
  ],
  [
    "X=Spec R",
    "X=\\operatorname{Spec}R"
  ],
  [
    "Spec(k[ε]/(ε²))",
    "\\operatorname{Spec}(k[\\varepsilon]/(\\varepsilon^2))"
  ],
  [
    "Spec(B×C)",
    "\\operatorname{Spec}(B\\times C)"
  ],
  [
    "ℙ²(k)",
    "\\mathbb P^2(k)"
  ],
  [
    "𝔸ⁿ",
    "\\mathbb A^n"
  ],
  [
    "(2³−1)/(2−1)=7",
    "\\frac{2^3-1}{2-1}=7"
  ],
  [
    "(5²−1)/(5−1)=6",
    "\\frac{5^2-1}{5-1}=6"
  ],
  [
    "y²−x³=0",
    "y^2-x^3=0"
  ],
  [
    "y−x²=0",
    "y-x^2=0"
  ],
  [
    "dim_k m/m²=dim R",
    "\\dim_k m/m^2=\\dim R"
  ],
  [
    "𝔸⁴_k",
    "\\mathbb A_k^4"
  ],
  [
    "[A,B]=AB−BA",
    "[A,B]=AB-BA"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed discrete mathematics and calculus relation, logic and algebra expressions.
  for(const [raw,tex] of [
  [
    "P(k)⇒P(k+1)",
    "P(k)\\Rightarrow P(k+1)"
  ],
  [
    "P(k+1)⇒P(k)",
    "P(k+1)\\Rightarrow P(k)"
  ],
  [
    "1+3+⋯+(2k−1)=k²",
    "1+3+\\cdots+(2k-1)=k^2"
  ],
  [
    "k²+2k+1=(k+1)²",
    "k^2+2k+1=(k+1)^2"
  ],
  [
    "k²+2k−1=(k+1)²",
    "k^2+2k-1=(k+1)^2"
  ],
  [
    "k²+k+1=(k+1)²",
    "k^2+k+1=(k+1)^2"
  ],
  [
    "a₀=1, aₙ₊₁=2aₙ",
    "a_0=1,\\ a_{n+1}=2a_n"
  ],
  [
    "aₙ=2ⁿ",
    "a_n=2^n"
  ],
  [
    "2aₖ",
    "2a_k"
  ],
  [
    "2·2ᵏ",
    "2\\cdot 2^k"
  ],
  [
    "P(k)⇒P(k+2)",
    "P(k)\\Rightarrow P(k+2)"
  ],
  [
    "n=ab",
    "n=ab"
  ],
  [
    "1<a,b<n",
    "1<a,b<n"
  ],
  [
    "(2+x)⁴",
    "(2+x)^4"
  ],
  [
    "C(n,k)=C(n,n−k)",
    "C(n,k)=C(n,n-k)"
  ],
  [
    "(1+x)³(1+x)⁴",
    "(1+x)^3(1+x)^4"
  ],
  [
    "(1+x)⁷",
    "(1+x)^7"
  ],
  [
    "C(7,3)=35",
    "C(7,3)=35"
  ],
  [
    "4!−4·3!+6·2!−4·1!+1=9",
    "4!-4\\cdot3!+6\\cdot2!-4\\cdot1!+1=9"
  ],
  [
    "1/(1−2x)",
    "\\frac1{1-2x}"
  ],
  [
    "3a₅",
    "3a_5"
  ],
  [
    "1/((1−x)(1−x³))",
    "\\frac1{(1-x)(1-x^3)}"
  ],
  [
    "1/(1−x−x³)",
    "\\frac1{1-x-x^3}"
  ],
  [
    "a₀b₃+a₁b₂+a₂b₁+a₃b₀",
    "a_0b_3+a_1b_2+a_2b_1+a_3b_0"
  ],
  [
    "a₃b₃",
    "a_3b_3"
  ],
  [
    "a₀b₀+a₁b₁+a₂b₂+a₃b₃",
    "a_0b_0+a_1b_1+a_2b_2+a_3b_3"
  ],
  [
    "R(3,3)=6",
    "R(3,3)=6"
  ],
  [
    "(3−1)(3−1)+1=5",
    "(3-1)(3-1)+1=5"
  ],
  [
    "⌊(d−1)/2⌋",
    "\\lfloor(d-1)/2\\rfloor"
  ],
  [
    "Θ(n²)",
    "\\Theta(n^2)"
  ],
  [
    "Θ(n³)",
    "\\Theta(n^3)"
  ],
  [
    "T(n)=2T(n−1)+1",
    "T(n)=2T(n-1)+1"
  ],
  [
    "T(n)=T(n−1)+n",
    "T(n)=T(n-1)+n"
  ],
  [
    "T(n)=2T(n−1)",
    "T(n)=2T(n-1)"
  ],
  [
    "a₀=2, aₙ₊₁=3aₙ",
    "a_0=2,\\ a_{n+1}=3a_n"
  ],
  [
    "r²−5r+6=(r−2)(r−3)",
    "r^2-5r+6=(r-2)(r-3)"
  ],
  [
    "(3⁵−1)/(3−1)",
    "\\frac{3^5-1}{3-1}"
  ],
  [
    "⌊−2.3⌋",
    "\\lfloor-2.3\\rfloor"
  ],
  [
    "⌈x⌉=−⌊−x⌋",
    "\\lceil x\\rceil=-\\lfloor-x\\rfloor"
  ],
  [
    "⌊x⌋=−⌊−x⌋",
    "\\lfloor x\\rfloor=-\\lfloor-x\\rfloor"
  ],
  [
    "(2⁴−2)/2",
    "\\frac{2^4-2}2"
  ],
  [
    "Hₙ−Hₙ₋₁",
    "H_n-H_{n-1}"
  ],
  [
    "H₀=0",
    "H_0=0"
  ],
  [
    "C(6,2)=15",
    "C(6,2)=15"
  ],
  [
    "n log₂n",
    "n\\log_2n"
  ],
  [
    "n ln n",
    "n\\ln n"
  ],
  [
    "Hₙ=1+1/2+⋯+1/n",
    "H_n=1+\\frac12+\\cdots+\\frac1n"
  ],
  [
    "Θ(log n)",
    "\\Theta(\\log n)"
  ],
  [
    "Θ(1)",
    "\\Theta(1)"
  ],
  [
    "f:{1,2}→{a,b}",
    "f:\\{1,2\\}\\to\\{a,b\\}"
  ],
  [
    "P⇒Q",
    "P\\Rightarrow Q"
  ],
  [
    "Q⇒P",
    "Q\\Rightarrow P"
  ],
  [
    "¬(P∨Q)",
    "\\neg(P\\vee Q)"
  ],
  [
    "¬P∧¬Q",
    "\\neg P\\wedge\\neg Q"
  ],
  [
    "¬P∨¬Q",
    "\\neg P\\vee\\neg Q"
  ],
  [
    "P∧¬Q",
    "P\\wedge\\neg Q"
  ],
  [
    "P⇔Q",
    "P\\Leftrightarrow Q"
  ],
  [
    "∀x∈ℝ ∃y∈ℝ, x+y=0",
    "\\forall x\\in\\mathbb R\\ \\exists y\\in\\mathbb R,\\ x+y=0"
  ],
  [
    "∃y∈ℝ ∀x∈ℝ, x+y=0",
    "\\exists y\\in\\mathbb R\\ \\forall x\\in\\mathbb R,\\ x+y=0"
  ],
  [
    "∃x ∀y, P(x,y)",
    "\\exists x\\ \\forall y,\\ P(x,y)"
  ],
  [
    "∀x ∃y, ¬P(x,y)",
    "\\forall x\\ \\exists y,\\ \\neg P(x,y)"
  ],
  [
    "∃x ∀y, ¬P(x,y)",
    "\\exists x\\ \\forall y,\\ \\neg P(x,y)"
  ],
  [
    "∀y ∃x, P(x,y)",
    "\\forall y\\ \\exists x,\\ P(x,y)"
  ],
  [
    "A={1,2,3}, B={2,4}",
    "A=\\{1,2,3\\},\\ B=\\{2,4\\}"
  ],
  [
    "A∖B",
    "A\\setminus B"
  ],
  [
    "A∩(B∪C)",
    "A\\cap(B\\cup C)"
  ],
  [
    "(A∩B)∪(A∩C)",
    "(A\\cap B)\\cup(A\\cap C)"
  ],
  [
    "(A∪B)∩C",
    "(A\\cup B)\\cap C"
  ],
  [
    "(A∩B)∩(A∩C)",
    "(A\\cap B)\\cap(A\\cap C)"
  ],
  [
    "(g∘f)(3)",
    "(g\\circ f)(3)"
  ],
  [
    "6−(−2)=8",
    "6-(-2)=8"
  ],
  [
    "aRb ⇔ a<b",
    "aRb\\Leftrightarrow a<b"
  ],
  [
    "aRb ⇔ a+b",
    "aRb\\Leftrightarrow a+b"
  ],
  [
    "F₀=0, F₁=1",
    "F_0=0,\\ F_1=1"
  ],
  [
    "F₇−F₆",
    "F_7-F_6"
  ],
  [
    "F₁+⋯+Fₙ",
    "F_1+\\cdots+F_n"
  ],
  [
    "Fₙ₊₂−1",
    "F_{n+2}-1"
  ],
  [
    "2Fₙ",
    "2F_n"
  ],
  [
    "Fₖ=Fₖ₊₂−Fₖ₊₁",
    "F_k=F_{k+2}-F_{k+1}"
  ],
  [
    "(n−2)π",
    "(n-2)\\pi"
  ],
  [
    "φ(n)=(p−1)(q−1)=4·10",
    "\\phi(n)=(p-1)(q-1)=4\\cdot10"
  ],
  [
    "ed≡1 (mod 40)",
    "ed\\equiv1\\pmod{40}"
  ],
  [
    "gcd(a,m)=1",
    "\\gcd(a,m)=1"
  ],
  [
    "ax+my=1",
    "ax+my=1"
  ],
  [
    "x∧(x∨y)",
    "x\\wedge(x\\vee y)"
  ],
  [
    "x∨y",
    "x\\vee y"
  ],
  [
    "¬(x∧y)",
    "\\neg(x\\wedge y)"
  ],
  [
    "¬x∨¬y",
    "\\neg x\\vee\\neg y"
  ],
  [
    "¬x∧¬y",
    "\\neg x\\wedge\\neg y"
  ],
  [
    "aₙ=2aₙ₋₁",
    "a_n=2a_{n-1}"
  ],
  [
    "dr/dt=3",
    "\\frac{dr}{dt}=3"
  ],
  [
    "12π cm²/s",
    "12\\pi\\,\\mathrm{cm}^2/\\mathrm{s}"
  ],
  [
    "6π cm²/s",
    "6\\pi\\,\\mathrm{cm}^2/\\mathrm{s}"
  ],
  [
    "4π cm²/s",
    "4\\pi\\,\\mathrm{cm}^2/\\mathrm{s}"
  ],
  [
    "f(1)−f(x)",
    "f(1)-f(x)"
  ],
  [
    "x≠0,−1",
    "x\\ne0,-1"
  ],
  [
    "aₙ→2",
    "a_n\\to2"
  ],
  [
    "−cos x",
    "-\\cos x"
  ],
  [
    "u=(2,0,0)",
    "u=(2,0,0)"
  ],
  [
    "v=(0,3,0)",
    "v=(0,3,0)"
  ],
  [
    "2π",
    "2\\pi"
  ],
  [
    "6π",
    "6\\pi"
  ],
  [
    "5π",
    "5\\pi"
  ],
  [
    "16π",
    "16\\pi"
  ],
  [
    "8π",
    "8\\pi"
  ],
  [
    "4π",
    "4\\pi"
  ],
  [
    "F=(y,x)",
    "F=(y,x)"
  ],
  [
    "a(u+v)+b(u−v)=0",
    "a(u+v)+b(u-v)=0"
  ],
  [
    "T(x,y)=(x+y,y)",
    "T(x,y)=(x+y,y)"
  ],
  [
    "T:ℝ⁵→ℝ³",
    "T:\\mathbb R^5\\to\\mathbb R^3"
  ],
  [
    "ℝ²→ℝ²",
    "\\mathbb R^2\\to\\mathbb R^2"
  ],
  [
    "2³·2=16",
    "2^3\\cdot2=16"
  ],
  [
    "det A=−3",
    "\\det A=-3"
  ],
  [
    "det B=2",
    "\\det B=2"
  ],
  [
    "Av=(0,5)=5v",
    "Av=(0,5)=5v"
  ],
  [
    "Av=3v",
    "Av=3v"
  ],
  [
    "A²v",
    "A^2v"
  ],
  [
    "det(A−λI)=0",
    "\\det(A-\\lambda I)=0"
  ],
  [
    "A−λI=I",
    "A-\\lambda I=I"
  ],
  [
    "(A−λI)",
    "(A-\\lambda I)"
  ],
  [
    "λ〈u,v〉=μ〈u,v〉",
    "\\lambda\\langle u,v\\rangle=\\mu\\langle u,v\\rangle"
  ],
  [
    "QᵀQ=I",
    "Q^TQ=I"
  ],
  [
    "xᵀAx",
    "x^TAx"
  ],
  [
    "y₁=y₀+h(−y₀)=2−0.2",
    "y_1=y_0+h(-y_0)=2-0.2"
  ],
  [
    "−1, −2",
    "-1,-2"
  ],
  [
    "r²−3r+2=(r−1)(r−2)",
    "r^2-3r+2=(r-1)(r-2)"
  ],
  [
    "y″=−4y",
    "y''=-4y"
  ],
  [
    "e^(λt)v",
    "e^{\\lambda t}v"
  ],
  [
    "eᵗλv",
    "e^t\\lambda v"
  ],
  [
    "v+tλ",
    "v+t\\lambda"
  ],
  [
    "λe^(λt)v",
    "\\lambda e^{\\lambda t}v"
  ],
  [
    "2x(−y)+2yx=0",
    "2x(-y)+2yx=0"
  ],
  [
    "diag(−1,−3)",
    "\\operatorname{diag}(-1,-3)"
  ],
  [
    "y″=−y",
    "y''=-y"
  ],
  [
    "f(x)=x²−2",
    "f(x)=x^2-2"
  ],
  [
    "x₀=1",
    "x_0=1"
  ],
  [
    "−1/cos²x",
    "-\\frac1{\\cos^2 x}"
  ],
  [
    "(1−cos x)/x²",
    "\\frac{1-\\cos x}{x^2}"
  ],
  [
    "1−cos x=2sin²(x/2)",
    "1-\\cos x=2\\sin^2(x/2)"
  ],
  [
    "sin u/u→1",
    "\\frac{\\sin u}{u}\\to1"
  ],
  [
    "2ˣ=e^(x ln 2)",
    "2^x=e^{x\\ln2}"
  ],
  [
    "ln e−ln 1",
    "\\ln e-\\ln1"
  ],
  [
    "ln(ab)=ln a+ln b",
    "\\ln(ab)=\\ln a+\\ln b"
  ],
  [
    "ab<0",
    "ab<0"
  ],
  [
    "y=e^(−2x)",
    "y=e^{-2x}"
  ],
  [
    "y′=−2e^(−2x)",
    "y'=-2e^{-2x}"
  ],
  [
    "±√x",
    "\\pm\\sqrt x"
  ],
  [
    "−1/(1+x²)",
    "-\\frac1{1+x^2}"
  ],
  [
    "−1/√(1−x²)",
    "-\\frac1{\\sqrt{1-x^2}}"
  ],
  [
    "aₙ=(−1)ⁿ",
    "a_n=(-1)^n"
  ],
  [
    "aₙ→a",
    "a_n\\to a"
  ],
  [
    "aₙ=1/n",
    "a_n=\\frac1n"
  ],
  [
    "aₙ<ε",
    "a_n<\\varepsilon"
  ],
  [
    "fₙ(x)=x/n",
    "f_n(x)=\\frac xn"
  ],
  [
    "x−x²=1/4−(x−1/2)²",
    "x-x^2=\\frac14-(x-\\frac12)^2"
  ],
  [
    "a²+b²≥2ab",
    "a^2+b^2\\ge2ab"
  ],
  [
    "a²+b²−2ab=(a−b)²",
    "a^2+b^2-2ab=(a-b)^2"
  ],
  [
    "a²+b²−2ab=(a+b)²",
    "a^2+b^2-2ab=(a+b)^2"
  ],
  [
    "a²+b²=(a−b)²",
    "a^2+b^2=(a-b)^2"
  ],
  [
    "∣x∣<2",
    "|x|<2"
  ],
  [
    "∣a+b∣=∣a∣+∣b∣",
    "|a+b|=|a|+|b|"
  ],
  [
    "S={1−1/n : n≥1}",
    "S=\\{1-1/n:n\\ge1\\}"
  ],
  [
    "S=(0,1)",
    "S=(0,1)"
  ],
  [
    "sup S−c",
    "\\sup S-c"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed probability, differential equations and analysis formulas.
  for(const [raw,tex] of [
  [
    "P(X=a)",
    "P(X=a)"
  ],
  [
    "P(a < X ≤ b)",
    "P(a<X\\le b)"
  ],
  [
    "f(x)=cx",
    "f(x)=cx"
  ],
  [
    "P(3 < X < 5)",
    "P(3<X<5)"
  ],
  [
    "P(X>1)",
    "P(X>1)"
  ],
  [
    "exp(−2)",
    "\\exp(-2)"
  ],
  [
    "exp(−1/2)",
    "\\exp(-1/2)"
  ],
  [
    "exp(−λt)",
    "\\exp(-\\lambda t)"
  ],
  [
    "M(t)=E[exp(tX)]",
    "M(t)=E[\\exp(tX)]"
  ],
  [
    "Var(X)=2",
    "\\operatorname{Var}(X)=2"
  ],
  [
    "P(X=1,Y=0)=0.2",
    "P(X=1,Y=0)=0.2"
  ],
  [
    "P(X=1,Y=1)=0.3",
    "P(X=1,Y=1)=0.3"
  ],
  [
    "P(X>0)=0.6",
    "P(X>0)=0.6"
  ],
  [
    "P(Y>0)=0.5",
    "P(Y>0)=0.5"
  ],
  [
    "(0,1)²",
    "(0,1)^2"
  ],
  [
    "f(x,y)=4xy",
    "f(x,y)=4xy"
  ],
  [
    "P(X=1,Y=2)=0.18",
    "P(X=1,Y=2)=0.18"
  ],
  [
    "P(X=1)=0.6",
    "P(X=1)=0.6"
  ],
  [
    "Y=X²",
    "Y=X^2"
  ],
  [
    "P(Y ≤ 1/4)",
    "P(Y\\le\\frac14)"
  ],
  [
    "P(X ≥ 12)",
    "P(X\\ge12)"
  ],
  [
    "E[X²] ≥ 4",
    "E[X^2]\\ge4"
  ],
  [
    "E[X²] ≤ 4",
    "E[X^2]\\le4"
  ],
  [
    "np(1−p)=100",
    "np(1-p)=100"
  ],
  [
    "(S−200)/30",
    "\\frac{S-200}{30}"
  ],
  [
    "(S−2)/3",
    "\\frac{S-2}{3}"
  ],
  [
    "(S−200)/900",
    "\\frac{S-200}{900}"
  ],
  [
    "P(X ≤ 18)",
    "P(X\\le18)"
  ],
  [
    "E[(Xₙ−X)²]",
    "E[(X_n-X)^2]"
  ],
  [
    "0.2π_A=0.3(1−π_A)",
    "0.2\\pi_A=0.3(1-\\pi_A)"
  ],
  [
    "1−exp(−2)",
    "1-\\exp(-2)"
  ],
  [
    "1−0.8⁵",
    "1-0.8^5"
  ],
  [
    "(13−10)/2",
    "\\frac{13-10}{2}"
  ],
  [
    "Eθ[T]=θ",
    "E_\\theta[T]=\\theta"
  ],
  [
    "7 log p + 3 log(1−p)",
    "7\\log p+3\\log(1-p)"
  ],
  [
    "2θ",
    "2\\theta"
  ],
  [
    "y−ŷ",
    "y-\\hat y"
  ],
  [
    "−log(U)/λ",
    "-\\frac{\\log U}{\\lambda}"
  ],
  [
    "λU",
    "\\lambda U"
  ],
  [
    "U²/λ",
    "\\frac{U^2}{\\lambda}"
  ],
  [
    "exp(−λx)",
    "\\exp(-\\lambda x)"
  ],
  [
    "P(X=j)P(Y=k−j)",
    "P(X=j)P(Y=k-j)"
  ],
  [
    "P(X=k)P(Y=k)",
    "P(X=k)P(Y=k)"
  ],
  [
    "Var(X)=Var(Y)=1",
    "\\operatorname{Var}(X)=\\operatorname{Var}(Y)=1"
  ],
  [
    "Cov(X,Y)=0.5",
    "\\operatorname{Cov}(X,Y)=0.5"
  ],
  [
    "G(s)=0.2+0.5s+0.3s²",
    "G(s)=0.2+0.5s+0.3s^2"
  ],
  [
    "P(X=2)",
    "P(X=2)"
  ],
  [
    "kP(X=k)",
    "kP(X=k)"
  ],
  [
    "1−p+ps",
    "1-p+ps"
  ],
  [
    "p+(1−p)s²",
    "p+(1-p)s^2"
  ],
  [
    "nFₙ(x)",
    "nF_n(x)"
  ],
  [
    "0.5(1−0.5)/100=0.0025",
    "\\frac{0.5(1-0.5)}{100}=0.0025"
  ],
  [
    "(3/4)⁴",
    "(3/4)^4"
  ],
  [
    "ℓ(θ)",
    "\\ell(\\theta)"
  ],
  [
    "3e^(2t)",
    "3e^{2t}"
  ],
  [
    "2e^(3t)",
    "2e^{3t}"
  ],
  [
    "e^(3t)",
    "e^{3t}"
  ],
  [
    "e^(t²/2)",
    "e^{t^2/2}"
  ],
  [
    "(−π/2,π/2)",
    "(-\\pi/2,\\pi/2)"
  ],
  [
    "(−π,π)",
    "(-\\pi,\\pi)"
  ],
  [
    "(2xy+1)dx+x²dy=0",
    "(2xy+1)\\,dx+x^2\\,dy=0"
  ],
  [
    "e^(2t), te^(2t)",
    "e^{2t},te^{2t}"
  ],
  [
    "e^(2t), e^(−2t)",
    "e^{2t},e^{-2t}"
  ],
  [
    "2e^t",
    "2e^t"
  ],
  [
    "−1±2i",
    "-1\\pm2i"
  ],
  [
    "e^(−t)",
    "e^{-t}"
  ],
  [
    "(D−1)³y=0",
    "(D-1)^3y=0"
  ],
  [
    "Ae^t+Be^(2t)+Ce^(3t)",
    "Ae^t+Be^{2t}+Ce^{3t}"
  ],
  [
    "1, e^t, e^(−t)",
    "1,e^t,e^{-t}"
  ],
  [
    "e^t, te^t, t²e^t",
    "e^t,te^t,t^2e^t"
  ],
  [
    "r(r−1)(r+1)=0",
    "r(r-1)(r+1)=0"
  ],
  [
    "±i",
    "\\pm i"
  ],
  [
    "Ly₁=f, Ly₂=f",
    "Ly_1=f,\\ Ly_2=f"
  ],
  [
    "y₁−y₂",
    "y_1-y_2"
  ],
  [
    "L(y₁−y₂)=0",
    "L(y_1-y_2)=0"
  ],
  [
    "L(y₁−y₂)=2f",
    "L(y_1-y_2)=2f"
  ],
  [
    "L(y₁−y₂)=f²",
    "L(y_1-y_2)=f^2"
  ],
  [
    "aₙ₊₂=−aₙ/((n+2)(n+1))",
    "a_{n+2}=-\\frac{a_n}{(n+2)(n+1)}"
  ],
  [
    "aₙ₊₂=−aₙ",
    "a_{n+2}=-a_n"
  ],
  [
    "r²−4=0",
    "r^2-4=0"
  ],
  [
    "r²+r−4=0",
    "r^2+r-4=0"
  ],
  [
    "r(r−1)−4=0",
    "r(r-1)-4=0"
  ],
  [
    "r(r−1)+r−4",
    "r(r-1)+r-4"
  ],
  [
    "p(0)=q(0)=0",
    "p(0)=q(0)=0"
  ],
  [
    "e^(rx)",
    "e^{rx}"
  ],
  [
    "sY(s)−y(0)",
    "sY(s)-y(0)"
  ],
  [
    "L⁻¹{1/(s+2)}",
    "L^{-1}\\{1/(s+2)\\}"
  ],
  [
    "e^(−2t)",
    "e^{-2t}"
  ],
  [
    "e^(at)",
    "e^{at}"
  ],
  [
    "1/(s−a)",
    "\\frac1{s-a}"
  ],
  [
    "(s²+4)Y=1",
    "(s^2+4)Y=1"
  ],
  [
    "u(t−a)f(t−a)",
    "u(t-a)f(t-a)"
  ],
  [
    "e^(−as)F(s)",
    "e^{-as}F(s)"
  ],
  [
    "e^(as)F(s)",
    "e^{as}F(s)"
  ],
  [
    "F(s−a)",
    "F(s-a)"
  ],
  [
    "e^t λv",
    "e^t\\lambda v"
  ],
  [
    "v+λt",
    "v+\\lambda t"
  ],
  [
    "A=diag(−2,3)",
    "A=\\operatorname{diag}(-2,3)"
  ],
  [
    "x(0)=(1,2)",
    "x(0)=(1,2)"
  ],
  [
    "2e^(−2t)",
    "2e^{-2t}"
  ],
  [
    "e^(tA)b(t)",
    "e^{tA}b(t)"
  ],
  [
    "e^((t−s)A)",
    "e^{(t-s)A}"
  ],
  [
    "1−ah",
    "1-ah"
  ],
  [
    "1/(1−ah)",
    "\\frac1{1-ah}"
  ],
  [
    "−1, −1",
    "-1,-1"
  ],
  [
    "1, −1",
    "1,-1"
  ],
  [
    "0, −1",
    "0,-1"
  ],
  [
    "−sin x",
    "-\\sin x"
  ],
  [
    "sin(nπx/L), n≥1",
    "\\sin(n\\pi x/L),\\ n\\ge1"
  ],
  [
    "cos(nπx/L), n≥0",
    "\\cos(n\\pi x/L),\\ n\\ge0"
  ],
  [
    "uₜ=κuₓₓ",
    "u_t=\\kappa u_{xx}"
  ],
  [
    "e^(−κk²t)",
    "e^{-\\kappa k^2t}"
  ],
  [
    "e^(κkt)",
    "e^{\\kappa kt}"
  ],
  [
    "cos(κkt)",
    "\\cos(\\kappa kt)"
  ],
  [
    "−k²",
    "-k^2"
  ],
  [
    "uₜₜ=c²uₓₓ",
    "u_{tt}=c^2u_{xx}"
  ],
  [
    "det A<0",
    "\\det A<0"
  ],
  [
    "tr A=−3",
    "\\operatorname{tr}A=-3"
  ],
  [
    "det A=2",
    "\\det A=2"
  ],
  [
    "λ²+3λ+2",
    "\\lambda^2+3\\lambda+2"
  ],
  [
    "tr A=2",
    "\\operatorname{tr}A=2"
  ],
  [
    "det A=5",
    "\\det A=5"
  ],
  [
    "dim U=5",
    "\\dim U=5"
  ],
  [
    "dim W=4",
    "\\dim W=4"
  ],
  [
    "dim V=8",
    "\\dim V=8"
  ],
  [
    "dim W=3",
    "\\dim W=3"
  ],
  [
    "dim U+dim W=dim V",
    "\\dim U+\\dim W=\\dim V"
  ],
  [
    "ℝ⁴→ℝ",
    "\\mathbb R^4\\to\\mathbb R"
  ],
  [
    "dim U=dim W",
    "\\dim U=\\dim W"
  ],
  [
    "dim V=dim ker T+dim im T",
    "\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T"
  ],
  [
    "dim W=dim ker T",
    "\\dim W=\\dim\\ker T"
  ],
  [
    "dim V=dim W",
    "\\dim V=\\dim W"
  ],
  [
    "T:ℝ³→ℝ⁵",
    "T:\\mathbb R^3\\to\\mathbb R^5"
  ],
  [
    "T:ℝ⁷→ℝ⁴",
    "T:\\mathbb R^7\\to\\mathbb R^4"
  ],
  [
    "rank(ST)≤min(rank S,rank T)",
    "\\operatorname{rank}(ST)\\le\\min(\\operatorname{rank}S,\\operatorname{rank}T)"
  ],
  [
    "rank(ST)=rank S+rank T",
    "\\operatorname{rank}(ST)=\\operatorname{rank}S+\\operatorname{rank}T"
  ],
  [
    "rank(ST)≥max(rank S,rank T)",
    "\\operatorname{rank}(ST)\\ge\\max(\\operatorname{rank}S,\\operatorname{rank}T)"
  ],
  [
    "V=ker P⊕im P",
    "V=\\ker P\\oplus\\operatorname{im}P"
  ],
  [
    "ker P=im P",
    "\\ker P=\\operatorname{im}P"
  ],
  [
    "U⁰⊆V*",
    "U^0\\subseteq V^*"
  ],
  [
    "dim V−dim U",
    "\\dim V-\\dim U"
  ],
  [
    "T:ℝ³→ℝ²",
    "T:\\mathbb R^3\\to\\mathbb R^2"
  ],
  [
    "im T⊆ker T",
    "\\operatorname{im}T\\subseteq\\ker T"
  ],
  [
    "ker T⊆im T",
    "\\ker T\\subseteq\\operatorname{im}T"
  ],
  [
    "2,−3,5",
    "2,-3,5"
  ],
  [
    "det A=4",
    "\\det A=4"
  ],
  [
    "2³·4=32",
    "2^3\\cdot4=32"
  ],
  [
    "det(A⁻¹)",
    "\\det(A^{-1})"
  ],
  [
    "det(AB)=det A det B",
    "\\det(AB)=\\det A\\det B"
  ],
  [
    "det(A+B)=det A+det B",
    "\\det(A+B)=\\det A+\\det B"
  ],
  [
    "det(AB)=det A+det B",
    "\\det(AB)=\\det A+\\det B"
  ],
  [
    "B=P⁻¹AP",
    "B=P^{-1}AP"
  ],
  [
    "det B=det A",
    "\\det B=\\det A"
  ],
  [
    "det P=1",
    "\\det P=1"
  ],
  [
    "det A=−2",
    "\\det A=-2"
  ],
  [
    "det(adj A)=det(A)^(n−1)",
    "\\det(\\operatorname{adj}A)=\\det(A)^{n-1}"
  ],
  [
    "2,−1,4",
    "2,-1,4"
  ],
  [
    "T³v=(−2)³v",
    "T^3v=(-2)^3v"
  ],
  [
    "p_A(A)=0",
    "p_A(A)=0"
  ],
  [
    "p_A(A)=I",
    "p_A(A)=I"
  ],
  [
    "p_A(A)=A",
    "p_A(A)=A"
  ],
  [
    "λ²−λ−6",
    "\\lambda^2-\\lambda-6"
  ],
  [
    "J₃(0)⊕J₂(0)",
    "J_3(0)\\oplus J_2(0)"
  ],
  [
    "λ²=λ",
    "\\lambda^2=\\lambda"
  ],
  [
    "|⟨u,v⟩|≤‖u‖‖v‖",
    "|\\langle u,v\\rangle|\\le\\|u\\|\\|v\\|"
  ],
  [
    "|⟨u,v⟩|≥‖u‖‖v‖",
    "|\\langle u,v\\rangle|\\ge\\|u\\|\\|v\\|"
  ],
  [
    "⟨(3,1),(1,1)⟩/‖(1,1)‖²=4/2=2",
    "\\frac{\\langle(3,1),(1,1)\\rangle}{\\|(1,1)\\|^2}=\\frac42=2"
  ],
  [
    "dim V=7",
    "\\dim V=7"
  ],
  [
    "dim U=4",
    "\\dim U=4"
  ],
  [
    "dim U⊥",
    "\\dim U^\\perp"
  ],
  [
    "V=U⊕U⊥",
    "V=U\\oplus U^\\perp"
  ],
  [
    "‖u−v‖²=‖u‖²−‖v‖²",
    "\\|u-v\\|^2=\\|u\\|^2-\\|v\\|^2"
  ],
  [
    "(U⊥)⊥",
    "(U^\\perp)^\\perp"
  ],
  [
    "(λ−μ)⟨v,w⟩=0",
    "(\\lambda-\\mu)\\langle v,w\\rangle=0"
  ],
  [
    "U*U=UU*=I",
    "U^*U=UU^*=I"
  ],
  [
    "{1−1/n : n≥1}",
    "\\{1-1/n:n\\ge1\\}"
  ],
  [
    "2−aₙ=2⁻⁽ⁿ⁻¹⁾",
    "2-a_n=2^{-(n-1)}"
  ],
  [
    "−1/n≤aₙ≤2/n",
    "-1/n\\le a_n\\le2/n"
  ],
  [
    "nε<1",
    "n\\varepsilon<1"
  ],
  [
    "aₙ→0",
    "a_n\\to0"
  ],
  [
    "aₙ₊₁/aₙ→1",
    "a_{n+1}/a_n\\to1"
  ],
  [
    "1/(1+1/3)=3/4",
    "\\frac1{1+1/3}=\\frac34"
  ],
  [
    "0≤aₙ≤bₙ",
    "0\\le a_n\\le b_n"
  ],
  [
    "limsup |aₙ|^(1/n)<1",
    "\\limsup |a_n|^{1/n}<1"
  ],
  [
    "2ᵏ⁺¹−1",
    "2^{k+1}-1"
  ],
  [
    "1+1/2−1/(N+1)−1/(N+2)",
    "1+\\frac12-\\frac1{N+1}-\\frac1{N+2}"
  ],
  [
    "(n/(n+1))^n→e⁻¹",
    "\\left(\\frac n{n+1}\\right)^n\\to e^{-1}"
  ],
  [
    "+∞,−∞",
    "+\\infty,-\\infty"
  ],
  [
    "a_n→0",
    "a_n\\to0"
  ],
  [
    "a_(N+1)",
    "a_{N+1}"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed PDE, algebraic structures and number theory expressions.
  for(const [raw,tex] of [
  [
    "Δ(x²−y²)",
    "\\Delta(x^2-y^2)"
  ],
  [
    "Δ(x²+y²+z²)",
    "\\Delta(x^2+y^2+z^2)"
  ],
  [
    "cos(3θ)",
    "\\cos(3\\theta)"
  ],
  [
    "r³cos(3θ)",
    "r^3\\cos(3\\theta)"
  ],
  [
    "r cos(3θ)",
    "r\\cos(3\\theta)"
  ],
  [
    "r⁻³cos(3θ)",
    "r^{-3}\\cos(3\\theta)"
  ],
  [
    "Δu=0",
    "\\Delta u=0"
  ],
  [
    "Δu=1",
    "\\Delta u=1"
  ],
  [
    "Δu=r⁻²",
    "\\Delta u=r^{-2}"
  ],
  [
    "u_t=u_xx",
    "u_t=u_{xx}"
  ],
  [
    "u(x,0)=sin(2x)",
    "u(x,0)=\\sin(2x)"
  ],
  [
    "e⁻⁴ᵗsin(2x)",
    "e^{-4t}\\sin(2x)"
  ],
  [
    "e⁴ᵗsin(2x)",
    "e^{4t}\\sin(2x)"
  ],
  [
    "sin(2x−t)",
    "\\sin(2x-t)"
  ],
  [
    "ce⁻ᵗ",
    "ce^{-t}"
  ],
  [
    "[0,π]",
    "[0,\\pi]"
  ],
  [
    "sin x+sin 3x",
    "\\sin x+\\sin 3x"
  ],
  [
    "e⁻ᵗsin x",
    "e^{-t}\\sin x"
  ],
  [
    "e⁻⁹ᵗsin 3x",
    "e^{-9t}\\sin3x"
  ],
  [
    "G_(s+t)",
    "G_{s+t}"
  ],
  [
    "G_(st)",
    "G_{st}"
  ],
  [
    "G_(s−t)",
    "G_{s-t}"
  ],
  [
    "x±ct",
    "x\\pm ct"
  ],
  [
    "u_t(x,0)=0",
    "u_t(x,0)=0"
  ],
  [
    "(f(x−ct)+f(x+ct))/2",
    "\\frac{f(x-ct)+f(x+ct)}2"
  ],
  [
    "f(x−ct)",
    "f(x-ct)"
  ],
  [
    "f(x+ct)−f(x−ct)",
    "f(x+ct)-f(x-ct)"
  ],
  [
    "u_tt=9u_xx",
    "u_{tt}=9u_{xx}"
  ],
  [
    "u(x,0)=0,u_t(x,0)=2",
    "u(x,0)=0,\\ u_t(x,0)=2"
  ],
  [
    "f(x−ct),g(x+ct)",
    "f(x-ct),g(x+ct)"
  ],
  [
    "u(x,0)=sin x",
    "u(x,0)=\\sin x"
  ],
  [
    "(nπ/L)²",
    "(n\\pi/L)^2"
  ],
  [
    "nπc/L",
    "n\\pi c/L"
  ],
  [
    "n²πc/L",
    "n^2\\pi c/L"
  ],
  [
    "L/(nπc)",
    "\\frac L{n\\pi c}"
  ],
  [
    "du/dt=0",
    "\\frac{du}{dt}=0"
  ],
  [
    "u_t+2u_x=0",
    "u_t+2u_x=0"
  ],
  [
    "u(x,0)=x²",
    "u(x,0)=x^2"
  ],
  [
    "(5−2)²",
    "(5-2)^2"
  ],
  [
    "u_t−3u_x=0",
    "u_t-3u_x=0"
  ],
  [
    "u(x,0)=eˣ",
    "u(x,0)=e^x"
  ],
  [
    "e^(x+3t)",
    "e^{x+3t}"
  ],
  [
    "e^(x−3t)",
    "e^{x-3t}"
  ],
  [
    "e^(3x+t)",
    "e^{3x+t}"
  ],
  [
    "u_t+uu_x=0",
    "u_t+uu_x=0"
  ],
  [
    "du/dt=u_t+uu_x",
    "\\frac{du}{dt}=u_t+uu_x"
  ],
  [
    "u₀(ξ)=−ξ",
    "u_0(\\xi)=-\\xi"
  ],
  [
    "x(t)=ξ(1−t)",
    "x(t)=\\xi(1-t)"
  ],
  [
    "sin(x−y)",
    "\\sin(x-y)"
  ],
  [
    "du/dt=u",
    "\\frac{du}{dt}=u"
  ],
  [
    "W^{1,p}(Ω)",
    "W^{1,p}(\\Omega)"
  ],
  [
    "2δ₀",
    "2\\delta_0"
  ],
  [
    "H¹(Ω)",
    "H^1(\\Omega)"
  ],
  [
    "W^{1,2}(Ω)",
    "W^{1,2}(\\Omega)"
  ],
  [
    "W^{2,1}(Ω)",
    "W^{2,1}(\\Omega)"
  ],
  [
    "W^{0,∞}(Ω)",
    "W^{0,\\infty}(\\Omega)"
  ],
  [
    "W^{1,2}→Lᵖ",
    "W^{1,2}\\to L^p"
  ],
  [
    "2n/(n−2)=6",
    "\\frac{2n}{n-2}=6"
  ],
  [
    "2·5/(5−2)=10/3",
    "\\frac{2\\cdot5}{5-2}=\\frac{10}3"
  ],
  [
    "Ω⊂R³",
    "\\Omega\\subset R^3"
  ],
  [
    "H¹→L²",
    "H^1\\to L^2"
  ],
  [
    "W₀^{1,p}(Ω)",
    "W_0^{1,p}(\\Omega)"
  ],
  [
    "C_c^∞",
    "C_c^\\infty"
  ],
  [
    "u∈H₀¹",
    "u\\in H_0^1"
  ],
  [
    "|u(x)−u(y)|≤‖u'‖₂|x−y|^(1/2)",
    "|u(x)-u(y)|\\le\\|u'\\|_2|x-y|^{1/2}"
  ],
  [
    "|u(x)−u(y)|≤‖u'‖₂|x−y|²",
    "|u(x)-u(y)|\\le\\|u'\\|_2|x-y|^2"
  ],
  [
    "−u''=2",
    "-u''=2"
  ],
  [
    "u(0)=u(1)=0",
    "u(0)=u(1)=0"
  ],
  [
    "{g:g·x=x}",
    "\\{g:g\\cdot x=x\\}"
  ],
  [
    "{g:g·x≠x}",
    "\\{g:g\\cdot x\\ne x\\}"
  ],
  [
    "gx=x",
    "gx=x"
  ],
  [
    "C₅×C₇",
    "C_5\\times C_7"
  ],
  [
    "aa⁻¹b",
    "aa^{-1}b"
  ],
  [
    "1+4(3−1)",
    "1+4(3-1)"
  ],
  [
    "[a,b]≠e",
    "[a,b]\\ne e"
  ],
  [
    "M₂(C)×M₃(C)",
    "M_2(C)\\times M_3(C)"
  ],
  [
    "C⊕C",
    "C\\oplus C"
  ],
  [
    "JM=M",
    "JM=M"
  ],
  [
    "Gal(L/K)≅S₃",
    "\\operatorname{Gal}(L/K)\\cong S_3"
  ],
  [
    "[E:K]=2",
    "[E:K]=2"
  ],
  [
    "φ(5)=4",
    "\\phi(5)=4"
  ],
  [
    "xᵖ−a",
    "x^p-a"
  ],
  [
    "px^(p−1)≠0",
    "px^{p-1}\\ne0"
  ],
  [
    "F_{p^n}/F_p",
    "F_{p^n}/F_p"
  ],
  [
    "x↦xᵖ",
    "x\\mapsto x^p"
  ],
  [
    "F_{2^6}",
    "F_{2^6}"
  ],
  [
    "C₂×C₄",
    "C_2\\times C_4"
  ],
  [
    "C₃×C₃",
    "C_3\\times C_3"
  ],
  [
    "x^(q−1)=1",
    "x^{q-1}=1"
  ],
  [
    "F_{p^m},F_{p^n}",
    "F_{p^m},F_{p^n}"
  ],
  [
    "F_{p^gcd(m,n)}",
    "F_{p^{\\gcd(m,n)}}"
  ],
  [
    "F_{p^(m+n)}",
    "F_{p^{m+n}}"
  ],
  [
    "t det A=1",
    "t\\det A=1"
  ],
  [
    "g⊗1+1⊗g",
    "g\\otimes1+1\\otimes g"
  ],
  [
    "x⊗x",
    "x\\otimes x"
  ],
  [
    "1⊗1",
    "1\\otimes1"
  ],
  [
    "Δ(gh)=Δ(g)Δ(h)",
    "\\Delta(gh)=\\Delta(g)\\Delta(h)"
  ],
  [
    "S(ab)=S(b)S(a)",
    "S(ab)=S(b)S(a)"
  ],
  [
    "S(ab)=S(a)S(b)",
    "S(ab)=S(a)S(b)"
  ],
  [
    "S(ab)=0",
    "S(ab)=0"
  ],
  [
    "c_{X,Y}",
    "c_{X,Y}"
  ],
  [
    "X⊗Y→X⊗Y",
    "X\\otimes Y\\to X\\otimes Y"
  ],
  [
    "c_{Y,X}c_{X,Y}",
    "c_{Y,X}c_{X,Y}"
  ],
  [
    "−id",
    "-\\operatorname{id}"
  ],
  [
    "v⊗w↦v⊗w",
    "v\\otimes w\\mapsto v\\otimes w"
  ],
  [
    "v⊗w↦0",
    "v\\otimes w\\mapsto0"
  ],
  [
    "|i−j|≥2",
    "|i-j|\\ge2"
  ],
  [
    "σ_iσ_j=σ_jσ_i",
    "\\sigma_i\\sigma_j=\\sigma_j\\sigma_i"
  ],
  [
    "σ_iσ_j=1",
    "\\sigma_i\\sigma_j=1"
  ],
  [
    "X⊗1",
    "X\\otimes1"
  ],
  [
    "f(mn)=f(m)f(n)",
    "f(mn)=f(m)f(n)"
  ],
  [
    "f(m+n)=f(m)+f(n)",
    "f(m+n)=f(m)+f(n)"
  ],
  [
    "μ(30)",
    "\\mu(30)"
  ],
  [
    "μ(18)",
    "\\mu(18)"
  ],
  [
    "τ(72)",
    "\\tau(72)"
  ],
  [
    "72=2³3²",
    "72=2^3 3^2"
  ],
  [
    "φ(36)",
    "\\phi(36)"
  ],
  [
    "36(1−1/2)(1−1/3)",
    "36(1-1/2)(1-1/3)"
  ],
  [
    "Λ(27)",
    "\\Lambda(27)"
  ],
  [
    "id(n)=n",
    "\\operatorname{id}(n)=n"
  ],
  [
    "id*μ",
    "\\operatorname{id}*\\mu"
  ],
  [
    "φ=id*μ",
    "\\phi=\\operatorname{id}*\\mu"
  ],
  [
    "φ(5)",
    "\\phi(5)"
  ],
  [
    "χ(3)",
    "\\chi(3)"
  ],
  [
    "χ(2)",
    "\\chi(2)"
  ],
  [
    "gcd(2,6)>1",
    "\\gcd(2,6)>1"
  ],
  [
    "a∈(Z/q)×",
    "a\\in(Z/q)^\\times"
  ],
  [
    "gcd(a,b)=d",
    "\\gcd(a,b)=d"
  ],
  [
    "d=ax+by",
    "d=ax+by"
  ],
  [
    "gcd(14,21)=7",
    "\\gcd(14,21)=7"
  ],
  [
    "gcd(a,b)lcm(a,b)=ab",
    "\\gcd(a,b)\\operatorname{lcm}(a,b)=ab"
  ],
  [
    "5·7=35≡1 mod 17",
    "5\\cdot7=35\\equiv1\\pmod{17}"
  ],
  [
    "2x≡1 mod 3",
    "2x\\equiv1\\pmod3"
  ],
  [
    "x≡2 mod 3",
    "x\\equiv2\\pmod3"
  ],
  [
    "ax≡b (mod n)",
    "ax\\equiv b\\pmod n"
  ],
  [
    "ax+ny=b",
    "ax+ny=b"
  ],
  [
    "gcd(a,n)∣b",
    "\\gcd(a,n)\\mid b"
  ],
  [
    "n∣a",
    "n\\mid a"
  ],
  [
    "5∣2(x−y)",
    "5\\mid2(x-y)"
  ],
  [
    "5∣x−y",
    "5\\mid x-y"
  ],
  [
    "x²≡1 (mod 8)",
    "x^2\\equiv1\\pmod8"
  ],
  [
    "x≡8 mod 15",
    "x\\equiv8\\pmod{15}"
  ],
  [
    "6x≡5 mod 9",
    "6x\\equiv5\\pmod9"
  ],
  [
    "gcd(6,9)=3",
    "\\gcd(6,9)=3"
  ],
  [
    "2³≡−1,2⁶≡1",
    "2^3\\equiv-1,\\ 2^6\\equiv1"
  ],
  [
    "x²≡1 mod 15",
    "x^2\\equiv1\\pmod{15}"
  ],
  [
    "p∤a",
    "p\\nmid a"
  ],
  [
    "a^p≡1 (mod p)",
    "a^p\\equiv1\\pmod p"
  ],
  [
    "a^(p−1)≡0 (mod p)",
    "a^{p-1}\\equiv0\\pmod p"
  ],
  [
    "2³≡1",
    "2^3\\equiv1"
  ],
  [
    "100≡1 mod 3",
    "100\\equiv1\\pmod3"
  ],
  [
    "10!≡−1 mod 11",
    "10!\\equiv-1\\pmod{11}"
  ],
  [
    "2^(n−1)≡1 (mod n)",
    "2^{n-1}\\equiv1\\pmod n"
  ],
  [
    "2¹⁰−1=3·341",
    "2^{10}-1=3\\cdot341"
  ],
  [
    "a^p≡a (mod p)",
    "a^p\\equiv a\\pmod p"
  ],
  [
    "a^p≡0 (mod p)",
    "a^p\\equiv0\\pmod p"
  ],
  [
    "a·a^(p−2)≡1",
    "a\\cdot a^{p-2}\\equiv1"
  ],
  [
    "a^(p−2)",
    "a^{p-2}"
  ],
  [
    "a^(p−1)",
    "a^{p-1}"
  ],
  [
    "x²=1",
    "x^2=1"
  ],
  [
    "(x−1)(x+1)=0",
    "(x-1)(x+1)=0"
  ],
  [
    "φ(72)",
    "\\phi(72)"
  ],
  [
    "72(1−1/2)(1−1/3)=24",
    "72(1-1/2)(1-1/3)=24"
  ],
  [
    "μ(12)",
    "\\mu(12)"
  ],
  [
    "360=2³·3²·5",
    "360=2^3\\cdot3^2\\cdot5"
  ],
  [
    "(3+1)(2+1)(1+1)=24",
    "(3+1)(2+1)(1+1)=24"
  ],
  [
    "(1+2+4)(1+7)=56",
    "(1+2+4)(1+7)=56"
  ],
  [
    "a^φ(n)≡1 (mod n)",
    "a^{\\phi(n)}\\equiv1\\pmod n"
  ],
  [
    "a^n≡1 (mod n)",
    "a^n\\equiv1\\pmod n"
  ],
  [
    "a^φ(n)≡0 (mod n)",
    "a^{\\phi(n)}\\equiv0\\pmod n"
  ],
  [
    "φ(125)",
    "\\phi(125)"
  ],
  [
    "(μ*1)(n)",
    "(\\mu*1)(n)"
  ],
  [
    "σ(3⁴)",
    "\\sigma(3^4)"
  ],
  [
    "μ*1=ε",
    "\\mu*1=\\varepsilon"
  ],
  [
    "f(n)=μ(n)F(n)",
    "f(n)=\\mu(n)F(n)"
  ],
  [
    "(−1/7)",
    "(-1/7)"
  ],
  [
    "(−1/p)=(−1)^((p−1)/2)",
    "(-1/p)=(-1)^{(p-1)/2}"
  ],
  [
    "17≡1 mod 8",
    "17\\equiv1\\pmod8"
  ],
  [
    "Fₚ×",
    "F_p^\\times"
  ],
  [
    "a^((p−1)/2)≡(a/p) (mod p)",
    "a^{(p-1)/2}\\equiv(a/p)\\pmod p"
  ],
  [
    "a^p≡(a/p) (mod p)",
    "a^p\\equiv(a/p)\\pmod p"
  ],
  [
    "a^(p−1)≡(a/p) (mod p)",
    "a^{p-1}\\equiv(a/p)\\pmod p"
  ],
  [
    "5²≡3 mod 11",
    "5^2\\equiv3\\pmod{11}"
  ],
  [
    "dim TₚM",
    "\\dim T_pM"
  ],
  [
    "f:Mᵐ→Nⁿ",
    "f:M^m\\to N^n"
  ],
  [
    "rank df=m",
    "\\operatorname{rank}df=m"
  ],
  [
    "rank df=n",
    "\\operatorname{rank}df=n"
  ],
  [
    "d(g∘f)ₚ=dg_f(p)∘dfₚ",
    "d(g\\circ f)_p=dg_{f(p)}\\circ df_p"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed foundations, applied mathematics, definitions, proof and combinatorial formulas.
  for(const [raw,tex] of [
  [
    "f:[a,b]→ℝ",
    "f:[a,b]\\to\\mathbb R"
  ],
  [
    "sup=1, inf=0",
    "\\sup=1,\\ \\inf=0"
  ],
  [
    "f(1/2)=7",
    "f(1/2)=7"
  ],
  [
    "d₁((1,2),(4,−2))",
    "d_1((1,2),(4,-2))"
  ],
  [
    "f:X→[0,1]",
    "f:X\\to[0,1]"
  ],
  [
    "f(A)⊆{0}",
    "f(A)\\subseteq\\{0\\}"
  ],
  [
    "f(B)⊆{1}",
    "f(B)\\subseteq\\{1\\}"
  ],
  [
    "{f>a}",
    "\\{f>a\\}"
  ],
  [
    "{1_A>1/2}=A",
    "\\{1_A>1/2\\}=A"
  ],
  [
    "{sup f_n>a}=∪{f_n>a}",
    "\\{\\sup f_n>a\\}=\\bigcup\\{f_n>a\\}"
  ],
  [
    "f_n→f",
    "f_n\\to f"
  ],
  [
    "μ({∣f_n−f∣>ε})→0",
    "\\mu(\\{|f_n-f|>\\varepsilon\\})\\to0"
  ],
  [
    "L∞",
    "L^\\infty"
  ],
  [
    "f_n=n·1_(0,1/n)",
    "f_n=n\\cdot1_{(0,1/n)}"
  ],
  [
    "μ(A)ν(B)",
    "\\mu(A)\\nu(B)"
  ],
  [
    "0·∞=0",
    "0\\cdot\\infty=0"
  ],
  [
    "[0,3]×[0,4]",
    "[0,3]\\times[0,4]"
  ],
  [
    "f∈L¹",
    "f\\in L^1"
  ],
  [
    "μ×ν(A×Y)",
    "\\mu\\times\\nu(A\\times Y)"
  ],
  [
    "∥x+y∥",
    "\\|x+y\\|"
  ],
  [
    "f(x)=∥x∥",
    "f(x)=\\|x\\|"
  ],
  [
    "∥Jx∥=∥x∥",
    "\\|Jx\\|=\\|x\\|"
  ],
  [
    "∥Jx∥=0",
    "\\|Jx\\|=0"
  ],
  [
    "∥Jx∥=2∥x∥",
    "\\|Jx\\|=2\\|x\\|"
  ],
  [
    "M⊊X",
    "M\\subsetneq X"
  ],
  [
    "∥·∥₁",
    "\\|\\cdot\\|_1"
  ],
  [
    "p(x)=∥x∥",
    "p(x)=\\|x\\|"
  ],
  [
    "T(x_n)=(x_n/n)",
    "T(x_n)=(x_n/n)"
  ],
  [
    "f(x,y)=2x²+2xy+3y²",
    "f(x,y)=2x^2+2xy+3y^2"
  ],
  [
    "f(x)=max(x,−2x)",
    "f(x)=\\max(x,-2x)"
  ],
  [
    "g(x*)=−2",
    "g(x^*)=-2"
  ],
  [
    "λg(x*)=0",
    "\\lambda g(x^*)=0"
  ],
  [
    "sup_x(3x−x²)",
    "\\sup_x(3x-x^2)"
  ],
  [
    "3x+2y=2(x+y)+x≤10",
    "3x+2y=2(x+y)+x\\le10"
  ],
  [
    "x+4y≤2(x+2y)≤12",
    "x+4y\\le2(x+2y)\\le12"
  ],
  [
    "f(x)=3x²",
    "f(x)=3x^2"
  ],
  [
    "B=(0,1)ᵀ",
    "B=(0,1)^T"
  ],
  [
    "AB=(1,0)ᵀ",
    "AB=(1,0)^T"
  ],
  [
    "B=(1,0)ᵀ",
    "B=(1,0)^T"
  ],
  [
    "AB=0",
    "AB=0"
  ],
  [
    "J[y]=∫₀¹(y')² dx",
    "J[y]=\\int_0^1(y')^2\\,dx"
  ],
  [
    "L(y,y')=(y')²/2+y²/2",
    "L(y,y')=(y')^2/2+y^2/2"
  ],
  [
    "y''=−y",
    "y''=-y"
  ],
  [
    "2−(4−5)/4=9/4",
    "2-(4-5)/4=9/4"
  ],
  [
    "f'≠0",
    "f'\\ne0"
  ],
  [
    "x−x³/(3x²)=2x/3",
    "x-\\frac{x^3}{3x^2}=\\frac{2x}3"
  ],
  [
    "(2/6)(0+4·1+8)=4",
    "(2/6)(0+4\\cdot1+8)=4"
  ],
  [
    "f''≥0",
    "f''\\ge0"
  ],
  [
    "L₁₁=2,L₂₁=1,L₂₂²=5−1=4",
    "L_{11}=2,L_{21}=1,L_{22}^2=5-1=4"
  ],
  [
    "b=(3,0)ᵀ",
    "b=(3,0)^T"
  ],
  [
    "2x₁+x₂=3",
    "2x_1+x_2=3"
  ],
  [
    "x₁+2x₂=0",
    "x_1+2x_2=0"
  ],
  [
    "x₁=2",
    "x_1=2"
  ],
  [
    "A=QR",
    "A=QR"
  ],
  [
    "Rx=Qᵀb",
    "Rx=Q^Tb"
  ],
  [
    "Qx=Rb",
    "Qx=Rb"
  ],
  [
    "Rᵀx=Qb",
    "R^Tx=Qb"
  ],
  [
    "κ₂(AᵀA)=1",
    "\\kappa_2(A^TA)=1"
  ],
  [
    "y'=−2y",
    "y'=-2y"
  ],
  [
    "y'=−3y",
    "y'=-3y"
  ],
  [
    "y₀=1",
    "y_0=1"
  ],
  [
    "y₁=1−3y₁",
    "y_1=1-3y_1"
  ],
  [
    "y'=λy",
    "y'=\\lambda y"
  ],
  [
    "Re λ<0",
    "\\operatorname{Re}\\lambda<0"
  ],
  [
    "1/(1−hλ)",
    "\\frac1{1-h\\lambda}"
  ],
  [
    "y'=−4y",
    "y'=-4y"
  ],
  [
    "Hom_R(F,−)",
    "\\operatorname{Hom}_R(F,-)"
  ],
  [
    "trdeg_K L",
    "\\operatorname{trdeg}_K L"
  ],
  [
    "[g,I]⊂I",
    "[g,I]\\subset I"
  ],
  [
    "0<p<∞",
    "0<p<\\infty"
  ],
  [
    "sup_Q (1/|Q|)∫_Q |f−f_Q|",
    "\\sup_Q\\frac1{|Q|}\\int_Q|f-f_Q|"
  ],
  [
    "sup_Q ∫_Q |f|²",
    "\\sup_Q\\int_Q|f|^2"
  ],
  [
    "f_Q=|Q|⁻¹∫_Q f",
    "f_Q=|Q|^{-1}\\int_Q f"
  ],
  [
    "‖a‖∞≤1/|Q|",
    "\\|a\\|_\\infty\\le1/|Q|"
  ],
  [
    "1<p<∞",
    "1<p<\\infty"
  ],
  [
    "sup_Q (avg_Q w)(avg_Q w^(−1/(p−1)))^(p−1)<∞",
    "\\sup_Q(\\operatorname{avg}_Q w)(\\operatorname{avg}_Q w^{-1/(p-1)})^{p-1}<\\infty"
  ],
  [
    "Mw≤Cw",
    "Mw\\le Cw"
  ],
  [
    "Mw=0",
    "Mw=0"
  ],
  [
    "μ(B(x,2r))≤Cμ(B(x,r))",
    "\\mu(B(x,2r))\\le C\\mu(B(x,r))"
  ],
  [
    "u_t=Δu",
    "u_t=\\Delta u"
  ],
  [
    "s(u_R−u_L)=F(u_R)−F(u_L)",
    "s(u_R-u_L)=F(u_R)-F(u_L)"
  ],
  [
    "(η,q)",
    "(\\eta,q)"
  ],
  [
    "q'=η'F'",
    "q'=\\eta'F'"
  ],
  [
    "q'=η+F",
    "q'=\\eta+F"
  ],
  [
    "q=η'",
    "q=\\eta'"
  ],
  [
    "α∧(dα)^n",
    "\\alpha\\wedge(d\\alpha)^n"
  ],
  [
    "ker α",
    "\\ker\\alpha"
  ],
  [
    "α(R)=0, i_R dα=α",
    "\\alpha(R)=0,\\ i_Rd\\alpha=\\alpha"
  ],
  [
    "J²=−Id",
    "J^2=-\\operatorname{Id}"
  ],
  [
    "g(v,w)=ω(v,Jw)",
    "g(v,w)=\\omega(v,Jw)"
  ],
  [
    "ω(v,Jv)=0",
    "\\omega(v,Jv)=0"
  ],
  [
    "J=Id",
    "J=\\operatorname{Id}"
  ],
  [
    "ω|_{W×W}=0",
    "\\omega|_{W\\times W}=0"
  ],
  [
    "ω|_W",
    "\\omega|_W"
  ],
  [
    "(A∪B)∖(A∩B)",
    "(A\\cup B)\\setminus(A\\cap B)"
  ],
  [
    "P∧Q",
    "P\\wedge Q"
  ],
  [
    "(P∨Q)∧¬(P∧Q)",
    "(P\\vee Q)\\wedge\\neg(P\\wedge Q)"
  ],
  [
    "P∨Q",
    "P\\vee Q"
  ],
  [
    "Q⇒R",
    "Q\\Rightarrow R"
  ],
  [
    "P⇒R",
    "P\\Rightarrow R"
  ],
  [
    "R⇒P",
    "R\\Rightarrow P"
  ],
  [
    "¬Q⇒¬P",
    "\\neg Q\\Rightarrow\\neg P"
  ],
  [
    "(2a+1)+(2b+1)=2(a+b+1)",
    "(2a+1)+(2b+1)=2(a+b+1)"
  ],
  [
    "2a+2b=2(a+b)",
    "2a+2b=2(a+b)"
  ],
  [
    "(2a+1)(2b+1)=2(2ab+a+b)+1",
    "(2a+1)(2b+1)=2(2ab+a+b)+1"
  ],
  [
    "c=bℓ",
    "c=b\\ell"
  ],
  [
    "c=a(kℓ)",
    "c=a(k\\ell)"
  ],
  [
    "c=a(k+ℓ)",
    "c=a(k+\\ell)"
  ],
  [
    "a=c(kℓ)",
    "a=c(k\\ell)"
  ],
  [
    "kℓ",
    "k\\ell"
  ],
  [
    "n²−1=4k(k+1)",
    "n^2-1=4k(k+1)"
  ],
  [
    "x²+y²≥2xy",
    "x^2+y^2\\ge2xy"
  ],
  [
    "x²+y²−2xy=(x−y)²",
    "x^2+y^2-2xy=(x-y)^2"
  ],
  [
    "x²+y²+2xy=(x+y)²",
    "x^2+y^2+2xy=(x+y)^2"
  ],
  [
    "x²−y²=(x−y)(x+y)",
    "x^2-y^2=(x-y)(x+y)"
  ],
  [
    "ab≠0",
    "ab\\ne0"
  ],
  [
    "ab=0",
    "ab=0"
  ],
  [
    "n²≡1 (mod 4)",
    "n^2\\equiv1\\pmod4"
  ],
  [
    "n²≡0 (mod 4)",
    "n^2\\equiv0\\pmod4"
  ],
  [
    "n²≡2 (mod 4)",
    "n^2\\equiv2\\pmod4"
  ],
  [
    "p₁,…,pₖ",
    "p_1,\\ldots,p_k"
  ],
  [
    "N=p₁⋯pₖ+1",
    "N=p_1\\cdots p_k+1"
  ],
  [
    "1+⋯+n=n(n+1)/2",
    "1+\\cdots+n=n(n+1)/2"
  ],
  [
    "2ⁿ≥n²",
    "2^n\\ge n^2"
  ],
  [
    "P(n)⇒P(n+2)",
    "P(n)\\Rightarrow P(n+2)"
  ],
  [
    "P(n)⇒P(n+1)",
    "P(n)\\Rightarrow P(n+1)"
  ],
  [
    "n²+2n−1",
    "n^2+2n-1"
  ],
  [
    "2(n+1)−1",
    "2(n+1)-1"
  ],
  [
    "(n+1)²",
    "(n+1)^2"
  ],
  [
    "g∘f",
    "g\\circ f"
  ],
  [
    "f:ℝ→[0,∞)",
    "f:\\mathbb R\\to[0,\\infty)"
  ],
  [
    "f⁻¹({4})",
    "f^{-1}(\\{4\\})"
  ],
  [
    "a∼b",
    "a\\sim b"
  ],
  [
    "x∼y",
    "x\\sim y"
  ],
  [
    "x²=y²",
    "x^2=y^2"
  ],
  [
    "(a−1)(b+1)−ab=a−b−1",
    "(a-1)(b+1)-ab=a-b-1"
  ],
  [
    "t²+(1−t)²=2(t−1/2)²+1/2",
    "t^2+(1-t)^2=2(t-1/2)^2+1/2"
  ],
  [
    "Kₙ,ₙ",
    "K_{n,n}"
  ],
  [
    "r(k−1)=λ(v−1)",
    "r(k-1)=\\lambda(v-1)"
  ],
  [
    "vr=bk",
    "vr=bk"
  ],
  [
    "vk=br",
    "vk=br"
  ],
  [
    "2(k−t)",
    "2(k-t)"
  ],
  [
    "(v,k,λ,μ)",
    "(v,k,\\lambda,\\mu)"
  ],
  [
    "k(k−λ−1)=(v−k−1)μ",
    "k(k-\\lambda-1)=(v-k-1)\\mu"
  ],
  [
    "kλ=(v−1)μ",
    "k\\lambda=(v-1)\\mu"
  ],
  [
    "vλ=kμ",
    "v\\lambda=k\\mu"
  ],
  [
    "(L,M)=(1,4)",
    "(L,M)=(1,4)"
  ],
  [
    "Lₐ(i,j)=i+aj",
    "L_a(i,j)=i+aj"
  ],
  [
    "Lₐ=i+aj, Lᵦ=i+bj",
    "L_a=i+aj,\\ L_b=i+bj"
  ],
  [
    "a,b≠0",
    "a,b\\ne0"
  ],
  [
    "(b−a)j",
    "(b-a)j"
  ],
  [
    "q²+q+1=13",
    "q^2+q+1=13"
  ],
  [
    "q²−q",
    "q^2-q"
  ],
  [
    "𝔽₂³",
    "\\mathbb F_2^3"
  ],
  [
    "𝔽₃²",
    "\\mathbb F_3^2"
  ],
  [
    "B∖A",
    "B\\setminus A"
  ],
  [
    "(−1)ᵏ",
    "(-1)^k"
  ],
  [
    "(v,k,λ)",
    "(v,k,\\lambda)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed advanced core concepts and chapter depth expressions.
  for(const [raw,tex] of [
  [
    "g=4dx²+9dy²",
    "g=4dx^2+9dy^2"
  ],
  [
    "g=4dx²+dy²",
    "g=4dx^2+dy^2"
  ],
  [
    "g^{-1}df=(1/4,1)",
    "g^{-1}df=(1/4,1)"
  ],
  [
    "C∞",
    "C^\\infty"
  ],
  [
    "V=γ'",
    "V=\\gamma'"
  ],
  [
    "n(n−1)K=4·3·3",
    "n(n-1)K=4\\cdot3\\cdot3"
  ],
  [
    "(n−1)K=−4",
    "(n-1)K=-4"
  ],
  [
    "γ'=0",
    "\\gamma'=0"
  ],
  [
    "F:R²→R³",
    "F:R^2\\to R^3"
  ],
  [
    "F:R³→R",
    "F:R^3\\to R"
  ],
  [
    "F(x,y,z)=x²+y²+z²",
    "F(x,y,z)=x^2+y^2+z^2"
  ],
  [
    "R→R²",
    "R\\to R^2"
  ],
  [
    "F(x,y)=(x²,y)",
    "F(x,y)=(x^2,y)"
  ],
  [
    "p∈F⁻¹(y)",
    "p\\in F^{-1}(y)"
  ],
  [
    "F:M^m→R^k",
    "F:M^m\\to R^k"
  ],
  [
    "F:R³→R²",
    "F:R^3\\to R^2"
  ],
  [
    "F*α",
    "F^*\\alpha"
  ],
  [
    "α(dF v₁,…,dF v_k)",
    "\\alpha(dFv_1,\\ldots,dFv_k)"
  ],
  [
    "dF(α(v₁,…,v_k))",
    "dF(\\alpha(v_1,\\ldots,v_k))"
  ],
  [
    "dx∧dy∧dx",
    "dx\\wedge dy\\wedge dx"
  ],
  [
    "dx∧dy∧dz",
    "dx\\wedge dy\\wedge dz"
  ],
  [
    "2dx∧dy∧dx",
    "2dx\\wedge dy\\wedge dx"
  ],
  [
    "α=x dy+2y dx",
    "\\alpha=x\\,dy+2y\\,dx"
  ],
  [
    "dx∧dy",
    "dx\\wedge dy"
  ],
  [
    "d(xdy)=dx∧dy",
    "d(xdy)=dx\\wedge dy"
  ],
  [
    "d(2ydx)=−2dx∧dy",
    "d(2ydx)=-2dx\\wedge dy"
  ],
  [
    "F:R²→R²",
    "F:R^2\\to R^2"
  ],
  [
    "F*(dx∧dy)",
    "F^*(dx\\wedge dy)"
  ],
  [
    "(2du)∧(3dv)=6du∧dv",
    "(2du)\\wedge(3dv)=6du\\wedge dv"
  ],
  [
    "dα=2dx∧dy",
    "d\\alpha=2dx\\wedge dy"
  ],
  [
    "ker d_k / im d_(k−1)",
    "\\ker d_k/\\operatorname{im}d_{k-1}"
  ],
  [
    "d(α∧β)=(−1)^deg α α∧dβ",
    "d(\\alpha\\wedge\\beta)=(-1)^{\\deg\\alpha}\\alpha\\wedge d\\beta"
  ],
  [
    "z↦z³",
    "z\\mapsto z^3"
  ],
  [
    "f(z)=z²/(z−1)",
    "f(z)=\\frac{z^2}{z-1}"
  ],
  [
    "E∞",
    "E_\\infty"
  ],
  [
    "(2+3,5+1−3)",
    "(2+3,5+1-3)"
  ],
  [
    "(5−2,1+2−1)",
    "(5-2,1+2-1)"
  ],
  [
    "F×{b}",
    "F\\times\\{b\\}"
  ],
  [
    "{b}×B",
    "\\{b\\}\\times B"
  ],
  [
    "π₁(E)→π₁(B)",
    "\\pi_1(E)\\to\\pi_1(B)"
  ],
  [
    "[P⊕Q]=[P]+[Q]",
    "[P\\oplus Q]=[P]+[Q]"
  ],
  [
    "[P⊕Q]=[P][Q]",
    "[P\\oplus Q]=[P][Q]"
  ],
  [
    "[P⊕Q]=0",
    "[P\\oplus Q]=0"
  ],
  [
    "K⁰(X)→K⁰(pt)",
    "K^0(X)\\to K^0(\\mathrm{pt})"
  ],
  [
    "k×",
    "k^\\times"
  ],
  [
    "K₀(k)≅Z",
    "K_0(k)\\cong Z"
  ],
  [
    "[k³]−[k]",
    "[k^3]-[k]"
  ],
  [
    "K₀(k×k)",
    "K_0(k\\times k)"
  ],
  [
    "x_i∈m",
    "x_i\\in m"
  ],
  [
    "M/(x₁,…,x_(i−1))M",
    "M/(x_1,\\ldots,x_{i-1})M"
  ],
  [
    "depth R=dim R",
    "\\operatorname{depth}R=\\dim R"
  ],
  [
    "a^n≡1 mod m",
    "a^n\\equiv1\\pmod m"
  ],
  [
    "a≡n mod m",
    "a\\equiv n\\pmod m"
  ],
  [
    "a^p≡0 mod p",
    "a^p\\equiv0\\pmod p"
  ],
  [
    "a^(p+1)≡1 mod p",
    "a^{p+1}\\equiv1\\pmod p"
  ],
  [
    "3³≡−1, 3²≡2, 3⁶≡1",
    "3^3\\equiv-1,\\ 3^2\\equiv2,\\ 3^6\\equiv1"
  ],
  [
    "20≡2 mod 3",
    "20\\equiv2\\pmod3"
  ],
  [
    "2⁴≡1",
    "2^4\\equiv1"
  ],
  [
    "φ(45)",
    "\\phi(45)"
  ],
  [
    "45(1−1/3)(1−1/5)",
    "45(1-1/3)(1-1/5)"
  ],
  [
    "∅⊆x",
    "\\varnothing\\subseteq x"
  ],
  [
    "A∪B",
    "A\\cup B"
  ],
  [
    "(f(z+h)−f(z))/h",
    "\\frac{f(z+h)-f(z)}h"
  ],
  [
    "u_x=v_y, u_y=−v_x",
    "u_x=v_y,\\ u_y=-v_x"
  ],
  [
    "u_x=−v_y, u_y=v_x",
    "u_x=-v_y,\\ u_y=v_x"
  ],
  [
    "f(z)=z³−2z",
    "f(z)=z^3-2z"
  ],
  [
    "f(z)=conj(z)",
    "f(z)=\\operatorname{conj}(z)"
  ],
  [
    "1,−1",
    "1,-1"
  ],
  [
    "f'=e^z≠0",
    "f'=e^z\\ne0"
  ],
  [
    "x⁴=−1",
    "x^4=-1"
  ],
  [
    "x⁸−1",
    "x^8-1"
  ],
  [
    "x⁴−1",
    "x^4-1"
  ],
  [
    "x²−x+1",
    "x^2-x+1"
  ],
  [
    "f(gh)=f(g)+f(h)",
    "f(gh)=f(g)+f(h)"
  ],
  [
    "0=V₀⊂V₁⊂…⊂V_n=V",
    "0=V_0\\subset V_1\\subset\\cdots\\subset V_n=V"
  ],
  [
    "dim V_i=i",
    "\\dim V_i=i"
  ],
  [
    "k(n−k)=2·3",
    "k(n-k)=2\\cdot3"
  ],
  [
    "CP^(n−1)",
    "CP^{n-1}"
  ],
  [
    "U*=−U",
    "U^*=-U"
  ],
  [
    "Aᵀ=−A",
    "A^T=-A"
  ],
  [
    "A=diag(1,−2,5)",
    "A=\\operatorname{diag}(1,-2,5)"
  ],
  [
    "det(tI−P⁻¹AP)=det(tI−A)",
    "\\det(tI-P^{-1}AP)=\\det(tI-A)"
  ],
  [
    "A=[[3,i],[−i,3]]",
    "A=\\begin{pmatrix}3&i\\\\-i&3\\end{pmatrix}"
  ],
  [
    "(3−λ)²−1",
    "(3-\\lambda)^2-1"
  ],
  [
    "C×",
    "C^\\times"
  ],
  [
    "z↦(az+b)/(cz+d)",
    "z\\mapsto\\frac{az+b}{cz+d}"
  ],
  [
    "z↦az+b+cz+d",
    "z\\mapsto az+b+cz+d"
  ],
  [
    "z↦(a+c)z",
    "z\\mapsto(a+c)z"
  ],
  [
    "γ=[[a,b],[c,d]]∈SL₂(R)",
    "\\gamma=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\in SL_2(R)"
  ],
  [
    "Im γz",
    "\\operatorname{Im}\\gamma z"
  ],
  [
    "[[0,−1],[1,0]]",
    "\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}"
  ],
  [
    "z²=−1",
    "z^2=-1"
  ],
  [
    "z↦conj z",
    "z\\mapsto\\operatorname{conj}z"
  ],
  [
    "(az+b)/(cz+d), ad−bc≠0",
    "\\frac{az+b}{cz+d},\\ ad-bc\\ne0"
  ],
  [
    "(z₁−z₃)(z₂−z₄)/((z₁−z₄)(z₂−z₃))",
    "\\frac{(z_1-z_3)(z_2-z_4)}{(z_1-z_4)(z_2-z_3)}"
  ],
  [
    "z₁+z₂−z₃−z₄",
    "z_1+z_2-z_3-z_4"
  ],
  [
    "A↦diag(A,1)",
    "A\\mapsto\\operatorname{diag}(A,1)"
  ],
  [
    "I+aE_ij",
    "I+aE_{ij}"
  ],
  [
    "I−aI",
    "I-aI"
  ],
  [
    "R×",
    "R^\\times"
  ],
  [
    "F₇×",
    "F_7^\\times"
  ],
  [
    "I+3E₁₂",
    "I+3E_{12}"
  ],
  [
    "S²×S¹→S²",
    "S^2\\times S^1\\to S^2"
  ],
  [
    "H²(S²)⊗H⁰(S¹)",
    "H^2(S^2)\\otimes H^0(S^1)"
  ],
  [
    "p⁻¹(U)=E",
    "p^{-1}(U)=E"
  ],
  [
    "p∘h=p",
    "p\\circ h=p"
  ],
  [
    "P(|X_n−X|>ε)→0",
    "P(|X_n-X|>\\varepsilon)\\to0"
  ],
  [
    "P({ω:X_n(ω)→X(ω)})=1",
    "P(\\{\\omega:X_n(\\omega)\\to X(\\omega)\\})=1"
  ],
  [
    "P(X_n=X)=1",
    "P(X_n=X)=1"
  ],
  [
    "F_n(x)→F(x)",
    "F_n(x)\\to F(x)"
  ],
  [
    "E|X_n−X|²→0",
    "E|X_n-X|^2\\to0"
  ],
  [
    "E[X_n−X]=0",
    "E[X_n-X]=0"
  ],
  [
    "X_n→X",
    "X_n\\to X"
  ],
  [
    "X_n→0",
    "X_n\\to0"
  ],
  [
    "X×_Y X",
    "X\\times_Y X"
  ],
  [
    "f:{1,2,3}→{a,b}",
    "f:\\{1,2,3\\}\\to\\{a,b\\}"
  ],
  [
    "D_t²J+R(J,γ')γ'=0",
    "D_t^2J+R(J,\\gamma')\\gamma'=0"
  ],
  [
    "D_tJ=0",
    "D_tJ=0"
  ],
  [
    "D_t²J=J",
    "D_t^2J=J"
  ],
  [
    "γ(0),γ(a)",
    "\\gamma(0),\\gamma(a)"
  ],
  [
    "D_tJ(0)",
    "D_tJ(0)"
  ],
  [
    "J(t)=A+tB",
    "J(t)=A+tB"
  ],
  [
    "J(t)=e^tA",
    "J(t)=e^tA"
  ],
  [
    "J(t)=sin(t)A",
    "J(t)=\\sin(t)A"
  ],
  [
    "J(0)=J(2)=0",
    "J(0)=J(2)=0"
  ],
  [
    "J(t)=sin(t)E(t)",
    "J(t)=\\sin(t)E(t)"
  ],
  [
    "j''+j=0",
    "j''+j=0"
  ],
  [
    "II(X,Y)=g(X,Y)",
    "II(X,Y)=g(X,Y)"
  ],
  [
    "n(n−1)K=−20",
    "n(n-1)K=-20"
  ],
  [
    "Δ=dδ+δd",
    "\\Delta=d\\delta+\\delta d"
  ],
  [
    "Δ=d²",
    "\\Delta=d^2"
  ],
  [
    "Δα=0",
    "\\Delta\\alpha=0"
  ],
  [
    "(Δα,α)=‖dα‖²+‖δα‖²",
    "(\\Delta\\alpha,\\alpha)=\\|d\\alpha\\|^2+\\|\\delta\\alpha\\|^2"
  ],
  [
    "dx∧*dx=dx∧dy",
    "dx\\wedge *dx=dx\\wedge dy"
  ],
  [
    "−dy",
    "-dy"
  ],
  [
    "c(f*E)=f*c(E)",
    "c(f^*E)=f^*c(E)"
  ],
  [
    "c(f*E)=0",
    "c(f^*E)=0"
  ],
  [
    "w(E⊕F)=w(E)+w(F)",
    "w(E\\oplus F)=w(E)+w(F)"
  ],
  [
    "w(E⊕F)=0",
    "w(E\\oplus F)=0"
  ],
  [
    "w₁(L⊕M)",
    "w_1(L\\oplus M)"
  ],
  [
    "d_(n−1) d_n=0",
    "d_{n-1}d_n=0"
  ],
  [
    "d_D f_n=f_(n−1)d_C",
    "d_D f_n=f_{n-1}d_C"
  ],
  [
    "H^p×H^q→H^{p−q}",
    "H^p\\times H^q\\to H^{p-q}"
  ],
  [
    "a∪b=(−1)^{pq} b∪a",
    "a\\cup b=(-1)^{pq}b\\cup a"
  ],
  [
    "a∪b=−b∪a",
    "a\\cup b=-b\\cup a"
  ],
  [
    "a∪b=b∪a",
    "a\\cup b=b\\cup a"
  ],
  [
    "2(a∪a)",
    "2(a\\cup a)"
  ],
  [
    "a²=−a²",
    "a^2=-a^2"
  ],
  [
    "H*(CP²;Z)=Z[x]/(x³)",
    "H^*(CP^2;Z)=Z[x]/(x^3)"
  ],
  [
    "H^k×H_n→H_(n+k)",
    "H^k\\times H_n\\to H_{n+k}"
  ],
  [
    "H^k(M)→H_k(M)",
    "H^k(M)\\to H_k(M)"
  ],
  [
    "H^k(M)→H^{k+1}(M)",
    "H^k(M)\\to H^{k+1}(M)"
  ],
  [
    "b_k=b_(n−k)",
    "b_k=b_{n-k}"
  ],
  [
    "b_k=−b_(n−k)",
    "b_k=-b_{n-k}"
  ],
  [
    "div(f)+D≥0",
    "\\operatorname{div}(f)+D\\ge0"
  ],
  [
    "l(D)−l(K−D)=deg D+1−g",
    "l(D)-l(K-D)=\\deg D+1-g"
  ],
  [
    "l(D)+l(K−D)=deg D",
    "l(D)+l(K-D)=\\deg D"
  ],
  [
    "deg(K−D)=−5",
    "\\deg(K-D)=-5"
  ],
  [
    "l(K−D)=0",
    "l(K-D)=0"
  ],
  [
    "deg(K−D)=2−5<0",
    "\\deg(K-D)=2-5<0"
  ],
  [
    "Zω₁+Zω₂",
    "Z\\omega_1+Z\\omega_2"
  ],
  [
    "ω₁,ω₂",
    "\\omega_1,\\omega_2"
  ],
  [
    "Λ=Z+iZ",
    "\\Lambda=Z+iZ"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed advanced chapters, knot invariants and complex analysis expressions.
  for(const [raw,tex] of [
  [
    "γ:[a,b]→M",
    "\\gamma:[a,b]\\to M"
  ],
  [
    "∫_a^b |γ'|dt",
    "\\int_a^b|\\gamma'|\\,dt"
  ],
  [
    "∫_a^b γ'dt",
    "\\int_a^b\\gamma'\\,dt"
  ],
  [
    "L²≤2TE",
    "L^2\\le2TE"
  ],
  [
    "L²≥2TE",
    "L^2\\ge2TE"
  ],
  [
    "γ(t)=(t,2t)",
    "\\gamma(t)=(t,2t)"
  ],
  [
    "L_Xg=0",
    "L_Xg=0"
  ],
  [
    "L_Xg≠0",
    "L_Xg\\ne0"
  ],
  [
    "g(X,γ')",
    "g(X,\\gamma')"
  ],
  [
    "Ric≥(n−1)kg",
    "\\operatorname{Ric}\\ge(n-1)kg"
  ],
  [
    "Ric(v,v)≥(n−1)k g(v,v)",
    "\\operatorname{Ric}(v,v)\\ge(n-1)k g(v,v)"
  ],
  [
    "det(g_ij)",
    "\\det(g_{ij})"
  ],
  [
    "tr(g_ij)",
    "\\operatorname{tr}(g_{ij})"
  ],
  [
    "exp_p(r v)",
    "\\exp_p(rv)"
  ],
  [
    "sup_{x,y∈X}d(x,y)",
    "\\sup_{x,y\\in X}d(x,y)"
  ],
  [
    "inf_{x,y}d(x,y)",
    "\\inf_{x,y}d(x,y)"
  ],
  [
    "Ric≥0",
    "\\operatorname{Ric}\\ge0"
  ],
  [
    "Vol B(p,r)/r^n",
    "\\operatorname{Vol}B(p,r)/r^n"
  ],
  [
    "(n−1)k=12",
    "(n-1)k=12"
  ],
  [
    "Ric=(n−1)Kg",
    "\\operatorname{Ric}=(n-1)Kg"
  ],
  [
    "f:(M,g)→(N,h)",
    "f:(M,g)\\to(N,h)"
  ],
  [
    "f*h=λg",
    "f^*h=\\lambda g"
  ],
  [
    "f(x,y)=(x²−y²,2xy)",
    "f(x,y)=(x^2-y^2,2xy)"
  ],
  [
    "f:R²→R²",
    "f:R^2\\to R^2"
  ],
  [
    "f(x,y)=(2x,3y)",
    "f(x,y)=(2x,3y)"
  ],
  [
    "H_n(M,M∖{p};Z)",
    "H_n(M,M\\setminus\\{p\\};Z)"
  ],
  [
    "M/⟨gm−m⟩",
    "M/\\langle gm-m\\rangle"
  ],
  [
    "{m:gm=m}",
    "\\{m:gm=m\\}"
  ],
  [
    "M⊗M",
    "M\\otimes M"
  ],
  [
    "gm−m=−2m",
    "gm-m=-2m"
  ],
  [
    "H₁(S¹;Z_sign)",
    "H_1(S^1;Z_{\\mathrm{sign}})"
  ],
  [
    "M⊔(−N)",
    "M\\sqcup(-N)"
  ],
  [
    "M⊔N",
    "M\\sqcup N"
  ],
  [
    "[−M]",
    "[-M]"
  ],
  [
    "[M×M]",
    "[M\\times M]"
  ],
  [
    "M×[0,1]",
    "M\\times[0,1]"
  ],
  [
    "M⊔(−M)",
    "M\\sqcup(-M)"
  ],
  [
    "M⊔M",
    "M\\sqcup M"
  ],
  [
    "M×S¹",
    "M\\times S^1"
  ],
  [
    "H^n→H^{n+i}",
    "H^n\\to H^{n+i}"
  ],
  [
    "H^n→H^{n−i}",
    "H^n\\to H^{n-i}"
  ],
  [
    "H^n→H^i",
    "H^n\\to H^i"
  ],
  [
    "Sq^k(a∪b)",
    "Sq^k(a\\cup b)"
  ],
  [
    "Sq^k(a)∪Sq^k(b)",
    "Sq^k(a)\\cup Sq^k(b)"
  ],
  [
    "Sq^k(a)+Sq^k(b)",
    "Sq^k(a)+Sq^k(b)"
  ],
  [
    "a∪a",
    "a\\cup a"
  ],
  [
    "H^n(X;Z)→H^n(X;Z/m)",
    "H^n(X;Z)\\to H^n(X;Z/m)"
  ],
  [
    "H_n→H_{n+1}",
    "H_n\\to H_{n+1}"
  ],
  [
    "O_{X,x}",
    "O_{X,x}"
  ],
  [
    "k[ε]/(ε²)",
    "k[\\varepsilon]/(\\varepsilon^2)"
  ],
  [
    "(ε)",
    "(\\varepsilon)"
  ],
  [
    "D(bb')=bD(b')+b'D(b)",
    "D(bb')=bD(b')+b'D(b)"
  ],
  [
    "D(bb')=D(b)D(b')",
    "D(bb')=D(b)D(b')"
  ],
  [
    "D(b+b')=0",
    "D(b+b')=0"
  ],
  [
    "Hom_A(B,M)≅M",
    "\\operatorname{Hom}_A(B,M)\\cong M"
  ],
  [
    "d:B→Ω_{B/A}",
    "d:B\\to\\Omega_{B/A}"
  ],
  [
    "B=A[x₁,…,x_n]",
    "B=A[x_1,\\ldots,x_n]"
  ],
  [
    "dx₁,…,dx_n",
    "dx_1,\\ldots,dx_n"
  ],
  [
    "x^{p−1}dx",
    "x^{p-1}dx"
  ],
  [
    "B=k[x]/(x²)",
    "B=k[x]/(x^2)"
  ],
  [
    "d(x²)=2x dx=0",
    "d(x^2)=2x\\,dx=0"
  ],
  [
    "⊕_{n≥0} A/I^n",
    "\\bigoplus_{n\\ge0}A/I^n"
  ],
  [
    "gr_I A",
    "\\operatorname{gr}_I A"
  ],
  [
    "(x,xu)=(x)",
    "(x,xu)=(x)"
  ],
  [
    "(yv,y)=(y)",
    "(yv,y)=(y)"
  ],
  [
    "n↦dim_k A_n",
    "n\\mapsto\\dim_k A_n"
  ],
  [
    "n↦dim Spec A",
    "n\\mapsto\\dim\\operatorname{Spec}A"
  ],
  [
    "det(tI−A)",
    "\\det(tI-A)"
  ],
  [
    "1/(1−t)^r",
    "\\frac1{(1-t)^r}"
  ],
  [
    "0→M'→M→M''→0",
    "0\\to M'\\to M\\to M''\\to0"
  ],
  [
    "x^iy^(5−i)",
    "x^iy^{5-i}"
  ],
  [
    "A=k[x,y]/(x²)",
    "A=k[x,y]/(x^2)"
  ],
  [
    "dim A₃",
    "\\dim A_3"
  ],
  [
    "1/(1−t)",
    "\\frac1{1-t}"
  ],
  [
    "k[Δ]",
    "k[\\Delta]"
  ],
  [
    "dim Δ+1",
    "\\dim\\Delta+1"
  ],
  [
    "dim Δ−1",
    "\\dim\\Delta-1"
  ],
  [
    "(x₁x₂)",
    "(x_1x_2)"
  ],
  [
    "(x₁x₂x₃)",
    "(x_1x_2x_3)"
  ],
  [
    "(x₁x₂,x₂x₃,x₁x₃)",
    "(x_1x_2,x_2x_3,x_1x_3)"
  ],
  [
    "x₁²x₂",
    "x_1^2x_2"
  ],
  [
    "(r+1)×(r+1)",
    "(r+1)\\times(r+1)"
  ],
  [
    "C(3,2)C(4,2)=3·6",
    "C(3,2)C(4,2)=3\\cdot6"
  ],
  [
    "ad−bc=0",
    "ad-bc=0"
  ],
  [
    "F×⊗_Z F×",
    "F^\\times\\otimes_Z F^\\times"
  ],
  [
    "a⊗(1−a)",
    "a\\otimes(1-a)"
  ],
  [
    "a≠0,1",
    "a\\ne0,1"
  ],
  [
    "F×",
    "F^\\times"
  ],
  [
    "{a,1−a}",
    "\\{a,1-a\\}"
  ],
  [
    "{a,b⁻¹}",
    "\\{a,b^{-1}\\}"
  ],
  [
    "−{a,b}",
    "-\\{a,b\\}"
  ],
  [
    "2{−1,−1}={1,−1}=0",
    "2\\{-1,-1\\}=\\{1,-1\\}=0"
  ],
  [
    "F₅×",
    "F_5^\\times"
  ],
  [
    "[M]=[M']+[M'']",
    "[M]=[M']+[M'']"
  ],
  [
    "K₀(R)→G₀(R)",
    "K_0(R)\\to G_0(R)"
  ],
  [
    "∏X_i",
    "\\prod X_i"
  ],
  [
    "π_i∘f",
    "\\pi_i\\circ f"
  ],
  [
    "{0,1}^ℕ",
    "\\{0,1\\}^{\\mathbb N}"
  ],
  [
    "∏[0,1]",
    "\\prod[0,1]"
  ],
  [
    "{ (−1/n,1/n):n≥1 }",
    "\\{(-1/n,1/n):n\\ge1\\}"
  ],
  [
    "X×∅",
    "X\\times\\varnothing"
  ],
  [
    "U∘V",
    "U\\circ V"
  ],
  [
    "(x,y)∈U",
    "(x,y)\\in U"
  ],
  [
    "(y,z)∈V",
    "(y,z)\\in V"
  ],
  [
    "(f×f)⁻¹(V)",
    "(f\\times f)^{-1}(V)"
  ],
  [
    "U∘U",
    "U\\circ U"
  ],
  [
    "V_unknot(t)=1",
    "V_{\\mathrm{unknot}}(t)=1"
  ],
  [
    "V_unknot(t)=0",
    "V_{\\mathrm{unknot}}(t)=0"
  ],
  [
    "V_unknot(t)=t−1",
    "V_{\\mathrm{unknot}}(t)=t-1"
  ],
  [
    "V_mK(t)=V_K(t⁻¹)",
    "V_{mK}(t)=V_K(t^{-1})"
  ],
  [
    "V_mK(t)=−V_K(t)",
    "V_{mK}(t)=-V_K(t)"
  ],
  [
    "V_mK(t)=tV_K(t)",
    "V_{mK}(t)=tV_K(t)"
  ],
  [
    "V_(K#J)=V_K V_J",
    "V_{K\\#J}=V_KV_J"
  ],
  [
    "V_(K#J)=V_K+V_J",
    "V_{K\\#J}=V_K+V_J"
  ],
  [
    "V_(K#J)=V_K−V_J",
    "V_{K\\#J}=V_K-V_J"
  ],
  [
    "V_K(t)=t²+t⁴−t⁵",
    "V_K(t)=t^2+t^4-t^5"
  ],
  [
    "⟨D⊔O⟩=(−A²−A⁻²)⟨D⟩",
    "\\langle D\\sqcup O\\rangle=(-A^2-A^{-2})\\langle D\\rangle"
  ],
  [
    "⟨O⟩=1",
    "\\langle O\\rangle=1"
  ],
  [
    "(−A²−A⁻²)²",
    "(-A^2-A^{-2})^2"
  ],
  [
    "−A²−A⁻²",
    "-A^2-A^{-2}"
  ],
  [
    "t↦t⁻¹",
    "t\\mapsto t^{-1}"
  ],
  [
    "π₁(X)→ℤ/2ℤ",
    "\\pi_1(X)\\to\\mathbb Z/2\\mathbb Z"
  ],
  [
    "π₁(X)→0",
    "\\pi_1(X)\\to0"
  ],
  [
    "ℤ[t,t⁻¹]",
    "\\mathbb Z[t,t^{-1}]"
  ],
  [
    "±t^k",
    "\\pm t^k"
  ],
  [
    "det(V−tVᵀ)",
    "\\det(V-tV^T)"
  ],
  [
    "tr(V−tVᵀ)",
    "\\operatorname{tr}(V-tV^T)"
  ],
  [
    "Δ_K≤2g",
    "\\Delta_K\\le2g"
  ],
  [
    "Δ_K≥4g",
    "\\Delta_K\\ge4g"
  ],
  [
    "Δ(t)=t²−3t+1",
    "\\Delta(t)=t^2-3t+1"
  ],
  [
    "V=[[1,0],[−1,1]]",
    "V=\\begin{pmatrix}1&0\\\\-1&1\\end{pmatrix}"
  ],
  [
    "[[1−t,t],[−1,1−t]]",
    "\\begin{pmatrix}1-t&t\\\\-1&1-t\\end{pmatrix}"
  ],
  [
    "1−t²",
    "1-t^2"
  ],
  [
    "Δ_K(t)=2t−3+2t⁻¹",
    "\\Delta_K(t)=2t-3+2t^{-1}"
  ],
  [
    "abs(Δ_K(−1))",
    "\\operatorname{abs}(\\Delta_K(-1))"
  ],
  [
    "(z,s)↦(z²,s)",
    "(z,s)\\mapsto(z^2,s)"
  ],
  [
    "(z,s)↦(z,s²)",
    "(z,s)\\mapsto(z,s^2)"
  ],
  [
    "(z,s)↦(z,s)",
    "(z,s)\\mapsto(z,s)"
  ],
  [
    "Δ_K(−1)=3",
    "\\Delta_K(-1)=3"
  ],
  [
    "[[3,−1],[−1,2]]",
    "\\begin{pmatrix}3&-1\\\\-1&2\\end{pmatrix}"
  ],
  [
    "det=6−1=5",
    "\\det=6-1=5"
  ],
  [
    "ℤG",
    "\\mathbb ZG"
  ],
  [
    "Hⁿ(G;M)",
    "H^n(G;M)"
  ],
  [
    "Hom_{ℤG}(ℤ,−)",
    "\\operatorname{Hom}_{\\mathbb ZG}(\\mathbb Z,-)"
  ],
  [
    "Extⁿ_{ℤG}(ℤ,M)",
    "\\operatorname{Ext}^n_{\\mathbb ZG}(\\mathbb Z,M)"
  ],
  [
    "Torⁿ_{ℤG}(ℤ,M)",
    "\\operatorname{Tor}^n_{\\mathbb ZG}(\\mathbb Z,M)"
  ],
  [
    "Tor_n^{ℤG}(ℤ,M)",
    "\\operatorname{Tor}_n^{\\mathbb ZG}(\\mathbb Z,M)"
  ],
  [
    "Extⁿ_{ℤG}(M,ℤ)",
    "\\operatorname{Ext}^n_{\\mathbb ZG}(M,\\mathbb Z)"
  ],
  [
    "r(m+N)=rm+N",
    "r(m+N)=rm+N"
  ],
  [
    "r(m+N)=m+N",
    "r(m+N)=m+N"
  ],
  [
    "r(m+N)=r+N",
    "r(m+N)=r+N"
  ],
  [
    "F[x]/((x−λ)³)",
    "F[x]/((x-\\lambda)^3)"
  ],
  [
    "1,x−λ,(x−λ)²",
    "1,x-\\lambda,(x-\\lambda)^2"
  ],
  [
    "im f=ker g",
    "\\operatorname{im}f=\\ker g"
  ],
  [
    "im d₃⊆ker d₂",
    "\\operatorname{im}d_3\\subseteq\\ker d_2"
  ],
  [
    "Tor₁^ℤ(ℤ/6ℤ,ℤ/9ℤ)",
    "\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6\\mathbb Z,\\mathbb Z/9\\mathbb Z)"
  ],
  [
    "gcd(8,12)=4",
    "\\gcd(8,12)=4"
  ],
  [
    "f(z)=(eᶻ−1−z)/z²",
    "f(z)=\\frac{e^z-1-z}{z^2}"
  ],
  [
    "f′(z)=5z⁴+6z",
    "f'(z)=5z^4+6z"
  ],
  [
    "f(z)=e^(2z)",
    "f(z)=e^{2z}"
  ],
  [
    "f⁽³⁾(0)",
    "f^{(3)}(0)"
  ],
  [
    "2ⁿe^(2z)",
    "2^ne^{2z}"
  ],
  [
    "|z−a|≤R",
    "|z-a|\\le R"
  ],
  [
    "|f|≤M",
    "|f|\\le M"
  ],
  [
    "|f⁽ⁿ⁾(a)|≤MRⁿ",
    "|f^{(n)}(a)|\\le MR^n"
  ],
  [
    "ℂ∖{0}",
    "\\mathbb C\\setminus\\{0\\}"
  ],
  [
    "2πi≠0",
    "2\\pi i\\ne0"
  ],
  [
    "|f(z)|≤C(1+|z|²)",
    "|f(z)|\\le C(1+|z|^2)"
  ],
  [
    "∣z∣≤2",
    "|z|\\le2"
  ],
  [
    "∣f∣≤8",
    "|f|\\le8"
  ],
  [
    "∣f′(0)∣",
    "|f'(0)|"
  ],
  [
    "∣z−2∣=1",
    "|z-2|=1"
  ],
  [
    "f(z)=1/(z²−1)",
    "f(z)=\\frac1{z^2-1}"
  ],
  [
    "lim(z−1)f(z)=1/2",
    "\\lim(z-1)f(z)=1/2"
  ],
  [
    "f(z)=1/(z−2)³",
    "f(z)=\\frac1{(z-2)^3}"
  ],
  [
    "(z−2)⁻³",
    "(z-2)^{-3}"
  ],
  [
    "f(z)=(eᶻ−1)²/z⁷",
    "f(z)=\\frac{(e^z-1)^2}{z^7}"
  ],
  [
    "f(z)=(3+2i)/(z−i)",
    "f(z)=\\frac{3+2i}{z-i}"
  ],
  [
    "−z⁻¹/(1−z⁻¹)",
    "-\\frac{z^{-1}}{1-z^{-1}}"
  ],
  [
    "f(z)=(1−cos z)/z²",
    "f(z)=\\frac{1-\\cos z}{z^2}"
  ],
  [
    "1−cos z=z²/2+O(z⁴)",
    "1-\\cos z=z^2/2+O(z^4)"
  ],
  [
    "f=(z−a)^4g",
    "f=(z-a)^4g"
  ],
  [
    "f(z)=z³+2z",
    "f(z)=z^3+2z"
  ],
  [
    "w⁻³+2w⁻¹",
    "w^{-3}+2w^{-1}"
  ],
  [
    "∣z∣<1",
    "|z|<1"
  ],
  [
    "z³−4z+1",
    "z^3-4z+1"
  ],
  [
    "∣z³+1∣≤2<4",
    "|z^3+1|\\le2<4"
  ],
  [
    "|f(z)|≤|z|",
    "|f(z)|\\le|z|"
  ],
  [
    "|f′(0)|≤1",
    "|f'(0)|\\le1"
  ],
  [
    "|f(z)|≥|z|",
    "|f(z)|\\ge|z|"
  ],
  [
    "(z−1/2)/(1−z/2)",
    "\\frac{z-1/2}{1-z/2}"
  ],
  [
    "z²−1/2",
    "z^2-1/2"
  ],
  [
    "f′(a)≠0",
    "f'(a)\\ne0"
  ],
  [
    "u(eⁱᶿ)=3+2cos θ",
    "u(e^{i\\theta})=3+2\\cos\\theta"
  ],
  [
    "|z−i|<|z+i|",
    "|z-i|<|z+i|"
  ],
  [
    "(z−i)/(z+i)",
    "\\frac{z-i}{z+i}"
  ],
  [
    "(z+i)/(z−i)",
    "\\frac{z+i}{z-i}"
  ],
  [
    "u(x,y)=x²−y²",
    "u(x,y)=x^2-y^2"
  ],
  [
    "z²=(x²−y²)+2ixy",
    "z^2=(x^2-y^2)+2ixy"
  ],
  [
    "v(x,y)=2xy",
    "v(x,y)=2xy"
  ],
  [
    "v(x,y)=−2xy",
    "v(x,y)=-2xy"
  ],
  [
    "Hom(H₂,ℤ)=0",
    "\\operatorname{Hom}(H_2,\\mathbb Z)=0"
  ],
  [
    "Ext¹(H₁,ℤ)=ℤ/2ℤ",
    "\\operatorname{Ext}^1(H_1,\\mathbb Z)=\\mathbb Z/2\\mathbb Z"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed complete expressions to avoid splitting operators and operands.
  for(const [raw,tex] of [
  [
    "f(3)=5",
    "f(3)=5"
  ],
  [
    "n=pq",
    "n=pq"
  ],
  [
    "1+2x+4x²+8x³+⋯",
    "1+2x+4x^2+8x^3+\\cdots"
  ],
  [
    "1/(1−x²)",
    "\\frac1{1-x^2}"
  ],
  [
    "c=bm",
    "c=bm"
  ],
  [
    "c=a(km)",
    "c=a(km)"
  ],
  [
    "a=bk",
    "a=bk"
  ],
  [
    "b=cm",
    "b=cm"
  ],
  [
    "c=ak",
    "c=ak"
  ],
  [
    "Θ(2ⁿ)",
    "\\Theta(2^n)"
  ],
  [
    "4n≤4n²",
    "4n\\le4n^2"
  ],
  [
    "3n²+4n≤7n²",
    "3n^2+4n\\le7n^2"
  ],
  [
    "Θ(n log n)",
    "\\Theta(n\\log n)"
  ],
  [
    "Θ(n² log n)",
    "\\Theta(n^2\\log n)"
  ],
  [
    "S→aSb",
    "S\\to aSb"
  ],
  [
    "C(n,k)·2^(1−C(k,2))",
    "C(n,k)\\cdot2^{1-C(k,2)}"
  ],
  [
    "C(n,k)·2^(−k)",
    "C(n,k)\\cdot2^{-k}"
  ],
  [
    "C(k,2)·2^(1−n)",
    "C(k,2)\\cdot2^{1-n}"
  ],
  [
    "2^(1−n)",
    "2^{1-n}"
  ],
  [
    "2^(−n)",
    "2^{-n}"
  ],
  [
    "np−mp²",
    "np-mp^2"
  ],
  [
    "n−mp²",
    "n-mp^2"
  ],
  [
    "1−pᵏ",
    "1-p^k"
  ],
  [
    "n−2mp",
    "n-2mp"
  ],
  [
    "P(X>0)",
    "P(X>0)"
  ],
  [
    "X=X·1_{X>0}",
    "X=X\\cdot1_{X>0}"
  ],
  [
    "E[X]>0",
    "E[X]>0"
  ],
  [
    "Var(X)/E[X]²→0",
    "\\operatorname{Var}(X)/E[X]^2\\to0"
  ],
  [
    "P(X=0)→0",
    "P(X=0)\\to0"
  ],
  [
    "P(X=0)→1",
    "P(X=0)\\to1"
  ],
  [
    "p(1−p)",
    "p(1-p)"
  ],
  [
    "np(1−p)",
    "np(1-p)"
  ],
  [
    "n²p(1−p)",
    "n^2p(1-p)"
  ],
  [
    "p⁵−p⁶",
    "p^5-p^6"
  ],
  [
    "ep(d+1)≤1",
    "ep(d+1)\\le1"
  ],
  [
    "ep(d+1)>1",
    "ep(d+1)>1"
  ],
  [
    "p(d+1)≥e",
    "p(d+1)\\ge e"
  ],
  [
    "2^(1−k)",
    "2^{1-k}"
  ],
  [
    "2^(−2k)",
    "2^{-2k}"
  ],
  [
    "P(Aᵢ)=1−xᵢ",
    "P(A_i)=1-x_i"
  ],
  [
    "P(A∩B)≥P(A)P(B)",
    "P(A\\cap B)\\ge P(A)P(B)"
  ],
  [
    "P(A∩B)≤P(A)P(B)",
    "P(A\\cap B)\\le P(A)P(B)"
  ],
  [
    "P(A∩D)≥max(P(A),P(D))",
    "P(A\\cap D)\\ge\\max(P(A),P(D))"
  ],
  [
    "P(A∩D)=1",
    "P(A\\cap D)=1"
  ],
  [
    "μ(x∨y)μ(x∧y)≥μ(x)μ(y)",
    "\\mu(x\\vee y)\\mu(x\\wedge y)\\ge\\mu(x)\\mu(y)"
  ],
  [
    "μ(x∨y)=0",
    "\\mu(x\\vee y)=0"
  ],
  [
    "μ(x∧y)≥1",
    "\\mu(x\\wedge y)\\ge1"
  ],
  [
    "Mₖ₊₁≥Mₖ",
    "M_{k+1}\\ge M_k"
  ],
  [
    "exp(−λ)",
    "\\exp(-\\lambda)"
  ],
  [
    "(1−λ/n)ⁿ",
    "(1-\\lambda/n)^n"
  ],
  [
    "λe^(−λ)",
    "\\lambda e^{-\\lambda}"
  ],
  [
    "e^(−λ)",
    "e^{-\\lambda}"
  ],
  [
    "W^{1,p}",
    "W^{1,p}"
  ],
  [
    "u=x(1−x)",
    "u=x(1-x)"
  ],
  [
    "ξᵀA(x)ξ≥λ|ξ|²",
    "\\xi^TA(x)\\xi\\ge\\lambda|\\xi|^2"
  ],
  [
    "u∈H₀¹(Ω)",
    "u\\in H_0^1(\\Omega)"
  ],
  [
    "a(u,u)≥α‖u‖²",
    "a(u,u)\\ge\\alpha\\|u\\|^2"
  ],
  [
    "⟨T',φ⟩=−⟨T,φ'⟩",
    "\\langle T',\\phi\\rangle=-\\langle T,\\phi'\\rangle"
  ],
  [
    "⟨T',φ⟩=⟨T,φ'⟩",
    "\\langle T',\\phi\\rangle=\\langle T,\\phi'\\rangle"
  ],
  [
    "⟨T',φ⟩=φ(0)",
    "\\langle T',\\phi\\rangle=\\phi(0)"
  ],
  [
    "−φ'(0)",
    "-\\phi'(0)"
  ],
  [
    "φ'(0)",
    "\\phi'(0)"
  ],
  [
    "φ(0)",
    "\\phi(0)"
  ],
  [
    "xδ₀",
    "x\\delta_0"
  ],
  [
    "⟨δ₀,xφ⟩=0",
    "\\langle\\delta_0,x\\phi\\rangle=0"
  ],
  [
    "xδ₀'",
    "x\\delta_0'"
  ],
  [
    "−(xφ)'(0)=−φ(0)",
    "-(x\\phi)'(0)=-\\phi(0)"
  ],
  [
    "−δ₀",
    "-\\delta_0"
  ],
  [
    "δ_(a+b)",
    "\\delta_{a+b}"
  ],
  [
    "δ_(a−b)",
    "\\delta_{a-b}"
  ],
  [
    "fφ",
    "f\\phi"
  ],
  [
    "⟨fT,φ⟩=⟨T,fφ⟩",
    "\\langle fT,\\phi\\rangle=\\langle T,f\\phi\\rangle"
  ],
  [
    "φ''(0)",
    "\\phi''(0)"
  ],
  [
    "−φ''(0)",
    "-\\phi''(0)"
  ],
  [
    "f(x)=cos 3x",
    "f(x)=\\cos 3x"
  ],
  [
    "cos 3x=(e³ⁱˣ+e⁻³ⁱˣ)/2",
    "\\cos3x=\\frac{e^{3ix}+e^{-3ix}}2"
  ],
  [
    "f(x)=2+sin x",
    "f(x)=2+\\sin x"
  ],
  [
    "f(x)=e^(−2ix)",
    "f(x)=e^{-2ix}"
  ],
  [
    "c_−n",
    "c_{-n}"
  ],
  [
    "−cₙ",
    "-c_n"
  ],
  [
    "f(x)=e^(−πx²)",
    "f(x)=e^{-\\pi x^2}"
  ],
  [
    "e^(−πξ²)",
    "e^{-\\pi\\xi^2}"
  ],
  [
    "e^(−2πξ²)",
    "e^{-2\\pi\\xi^2}"
  ],
  [
    "f(x−a)",
    "f(x-a)"
  ],
  [
    "aFf(ξ)",
    "aFf(\\xi)"
  ],
  [
    "e^(2πiax)f(x)",
    "e^{2\\pi iax}f(x)"
  ],
  [
    "Ff(ξ+a)",
    "Ff(\\xi+a)"
  ],
  [
    "2πiξFf(ξ)",
    "2\\pi i\\xi Ff(\\xi)"
  ],
  [
    "−2πiξFf(ξ)",
    "-2\\pi i\\xi Ff(\\xi)"
  ],
  [
    "Ff'(ξ)",
    "Ff'(\\xi)"
  ],
  [
    "a⁻¹Ff(ξ/a)",
    "a^{-1}Ff(\\xi/a)"
  ],
  [
    "aFf(aξ)",
    "aFf(a\\xi)"
  ],
  [
    "f(−x)",
    "f(-x)"
  ],
  [
    "−2πix",
    "-2\\pi ix"
  ],
  [
    "−(Ff)'/(2πi)",
    "-\\frac{(Ff)'}{2\\pi i}"
  ],
  [
    "ξFf(ξ)",
    "\\xi Ff(\\xi)"
  ],
  [
    "f=g=1_[0,1]",
    "f=g=1_{[0,1]}"
  ],
  [
    "(f*g)(1/2)",
    "(f*g)(1/2)"
  ],
  [
    "f∈L¹,g∈L²",
    "f\\in L^1,g\\in L^2"
  ],
  [
    "‖f*g‖₂≥‖f‖₁‖g‖₂",
    "\\|f*g\\|_2\\ge\\|f\\|_1\\|g\\|_2"
  ],
  [
    "f∈Lᵖ",
    "f\\in L^p"
  ],
  [
    "1≤p<∞",
    "1\\le p<\\infty"
  ],
  [
    "f*φ_ε→f",
    "f*\\phi_\\varepsilon\\to f"
  ],
  [
    "f,g∈L¹",
    "f,g\\in L^1"
  ],
  [
    "M(f+g)≤Mf+Mg",
    "M(f+g)\\le Mf+Mg"
  ],
  [
    "M(f+g)=Mf+Mg",
    "M(f+g)=Mf+Mg"
  ],
  [
    "y(0)=2",
    "y(0)=2"
  ],
  [
    "(a₀≠0)",
    "(a_0\\ne0)"
  ],
  [
    "(a>0)",
    "(a>0)"
  ],
  [
    "(c,k>0)",
    "(c,k>0)"
  ],
  [
    "y(2)=5",
    "y(2)=5"
  ],
  [
    "y=sin x",
    "y=\\sin x"
  ],
  [
    "1±2i",
    "1\\pm2i"
  ],
  [
    "A=diag(−1,2)",
    "A=\\operatorname{diag}(-1,2)"
  ],
  [
    "X(0)=(2,3)",
    "X(0)=(2,3)"
  ],
  [
    "(2e^(−t),3e^(2t))",
    "(2e^{-t},3e^{2t})"
  ],
  [
    "(2e^t,3e^(−2t))",
    "(2e^t,3e^{-2t})"
  ],
  [
    "(2−t,3+2t)",
    "(2-t,3+2t)"
  ],
  [
    "c₁X₁+c₂X₂",
    "c_1X_1+c_2X_2"
  ],
  [
    "c₁X₁X₂",
    "c_1X_1X_2"
  ],
  [
    "X₁∘X₂",
    "X_1\\circ X_2"
  ],
  [
    "e^t v−e^(2t) w",
    "e^tv-e^{2t}w"
  ],
  [
    "e^t(v−w)",
    "e^t(v-w)"
  ],
  [
    "e^(2t)(v−w)",
    "e^{2t}(v-w)"
  ],
  [
    "diag(2,2,−1)",
    "\\operatorname{diag}(2,2,-1)"
  ],
  [
    "(A−λI)w=v",
    "(A-\\lambda I)w=v"
  ],
  [
    "(A−λI)v=0",
    "(A-\\lambda I)v=0"
  ],
  [
    "DF(p)=0",
    "DF(p)=0"
  ],
  [
    "−2x²−4y²",
    "-2x^2-4y^2"
  ],
  [
    "−x²−2y²",
    "-x^2-2y^2"
  ],
  [
    "dH/dt=0",
    "\\frac{dH}{dt}=0"
  ],
  [
    "t→+∞",
    "t\\to+\\infty"
  ],
  [
    "t→−∞",
    "t\\to-\\infty"
  ],
  [
    "βS>γ",
    "\\beta S>\\gamma"
  ],
  [
    "βS<γ",
    "\\beta S<\\gamma"
  ],
  [
    "(α>0)",
    "(\\alpha>0)"
  ],
  [
    "−αx",
    "-\\alpha x"
  ],
  [
    "(r,K>0)",
    "(r,K>0)"
  ],
  [
    "−Ri²",
    "-Ri^2"
  ],
  [
    "−Rq²",
    "-Rq^2"
  ],
  [
    "c=mk",
    "c=mk"
  ],
  [
    "πℓ/g",
    "\\pi\\ell/g"
  ],
  [
    "sin θ",
    "\\sin\\theta"
  ],
  [
    "(x,y,z)→(−x,−y,z)",
    "(x,y,z)\\to(-x,-y,z)"
  ],
  [
    "(x,y,z)→(x,−y,−z)",
    "(x,y,z)\\to(x,-y,-z)"
  ],
  [
    "(x,y,z)→(−x,−y,−z)",
    "(x,y,z)\\to(-x,-y,-z)"
  ],
  [
    "(ρ,ρ,ρ)",
    "(\\rho,\\rho,\\rho)"
  ],
  [
    "σβ",
    "\\sigma\\beta"
  ],
  [
    "xy−βz",
    "xy-\\beta z"
  ],
  [
    "σ(1−ρ)",
    "\\sigma(1-\\rho)"
  ],
  [
    "σ(1+ρ)",
    "\\sigma(1+\\rho)"
  ],
  [
    "β(1−ρ)",
    "\\beta(1-\\rho)"
  ],
  [
    "(−σ,σ)",
    "(-\\sigma,\\sigma)"
  ],
  [
    "(ρ,−1)",
    "(\\rho,-1)"
  ],
  [
    "1=3(1−x)",
    "1=3(1-x)"
  ],
  [
    "f(f(x))=x",
    "f(f(x))=x"
  ],
  [
    "f(f(x))=f(x)",
    "f(f(x))=f(x)"
  ],
  [
    "f∘f",
    "f\\circ f"
  ],
  [
    "f(x)=rx(1−x)",
    "f(x)=rx(1-x)"
  ],
  [
    "t→±∞",
    "t\\to\\pm\\infty"
  ],
  [
    "Wᵘ(p)∩Wˢ(q)",
    "W^u(p)\\cap W^s(q)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Reviewed remaining short-bank formulas and mixed notation.
  for(const [raw,tex] of [
  [
    "{h ∈ H : h=f(g)인 g가 존재}",
    "\\{h\\in H:h=f(g)\\text{인 }g\\text{가 존재}\\}"
  ],
  [
    "Euclidean domain ⇒ PID ⇒ UFD",
    "\\text{Euclidean domain}\\Rightarrow\\mathrm{PID}\\Rightarrow\\mathrm{UFD}"
  ],
  [
    "UFD ⇒ PID ⇒ Euclidean domain",
    "\\mathrm{UFD}\\Rightarrow\\mathrm{PID}\\Rightarrow\\text{Euclidean domain}"
  ],
  [
    "PID ⇒ field",
    "\\mathrm{PID}\\Rightarrow\\text{field}"
  ],
  [
    "p∣ab ⇒ p∣a",
    "p\\mid ab\\Rightarrow p\\mid a"
  ],
  [
    "f(x,y)=x²−y²",
    "f(x,y)=x^2-y^2"
  ],
  [
    "e_ij(a)",
    "e_{ij}(a)"
  ],
  [
    "f(1)=f(2)=a,f(3)=b",
    "f(1)=f(2)=a,\\ f(3)=b"
  ],
  [
    "dim U=3",
    "\\dim U=3"
  ],
  [
    "dim W=7",
    "\\dim W=7"
  ],
  [
    "f=cg",
    "f=cg"
  ],
  [
    "f(z)=(sin z)/z⁴",
    "f(z)=\\frac{\\sin z}{z^4}"
  ],
  [
    "∞",
    "\\infty"
  ],
  [
    "cos θ",
    "\\cos\\theta"
  ],
  [
    "v(0,0)=0",
    "v(0,0)=0"
  ],
  [
    "a∪b=(−1)^(pq)b∪a",
    "a\\cup b=(-1)^{pq}b\\cup a"
  ],
  [
    "a∪b=(−1)^(p+q)b∪a",
    "a\\cup b=(-1)^{p+q}b\\cup a"
  ],
  [
    "a∪a=−a∪a",
    "a\\cup a=-a\\cup a"
  ],
  [
    "f*(a∪b)=f*(a)+f*(b)",
    "f^*(a\\cup b)=f^*(a)+f^*(b)"
  ],
  [
    "Hom(ℤ/2,ℤ)=0",
    "\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)=0"
  ],
  [
    "Ext(H₀,ℤ)=0",
    "\\operatorname{Ext}(H_0,\\mathbb Z)=0"
  ],
  [
    "x∈H²",
    "x\\in H^2"
  ],
  [
    "H²(−;ℤ)",
    "H^2(-;\\mathbb Z)"
  ],
  [
    "t∈H¹",
    "t\\in H^1"
  ],
  [
    "f:S²→S²",
    "f:S^2\\to S^2"
  ],
  [
    "χ=8−13=−5=1−rank H₁",
    "\\chi=8-13=-5=1-\\operatorname{rank}H_1"
  ],
  [
    "H₂(D²,S¹)≅H₁(S¹)",
    "H_2(D^2,S^1)\\cong H_1(S^1)"
  ],
  [
    "H₃(−;ℤ)",
    "H_3(-;\\mathbb Z)"
  ],
  [
    "≤n",
    "\\le n"
  ],
  [
    "g→gl(V)",
    "g\\to gl(V)"
  ],
  [
    "≥1",
    "\\ge1"
  ],
  [
    "T^{1,0}",
    "T^{1,0}"
  ],
  [
    "W^ω⊂W",
    "W^\\omega\\subset W"
  ],
  [
    "W⊂W^ω",
    "W\\subset W^\\omega"
  ],
  [
    "W∩W^ω=0",
    "W\\cap W^\\omega=0"
  ],
  [
    "surface×[0,1]",
    "\\text{surface}\\times[0,1]"
  ],
  [
    "gK∩K≠∅",
    "gK\\cap K\\ne\\varnothing"
  ],
  [
    "D^k×D^(n−k)",
    "D^k\\times D^{n-k}"
  ],
  [
    "S^k×S^(n−k)",
    "S^k\\times S^{n-k}"
  ],
  [
    "D^n×D^k",
    "D^n\\times D^k"
  ],
  [
    "D^k×{0}",
    "D^k\\times\\{0\\}"
  ],
  [
    "b_m=na_m",
    "b_m=na_m"
  ],
  [
    "U={(x,y):거리(x,y)<2}",
    "U=\\{(x,y):\\text{거리}(x,y)<2\\}"
  ],
  [
    "거리(x,z)<4",
    "\\text{거리}(x,z)<4"
  ],
  [
    "거리(x,z)<2",
    "\\text{거리}(x,z)<2"
  ],
  [
    "거리(x,z)<1",
    "\\text{거리}(x,z)<1"
  ],
  [
    "disk×interval",
    "\\text{disk}\\times\\text{interval}"
  ],
  [
    "S²×S¹",
    "S^2\\times S^1"
  ],
  [
    "gm=m",
    "gm=m"
  ],
  [
    "gm=0",
    "gm=0"
  ],
  [
    "f(gh)=f(g)f(h)",
    "f(gh)=f(g)f(h)"
  ],
  [
    "f(gh)=f(g)−f(h)",
    "f(gh)=f(g)-f(h)"
  ],
  [
    "p_K(f)=sup_{z∈K} abs(f(z))",
    "p_K(f)=\\sup_{z\\in K}\\operatorname{abs}(f(z))"
  ],
  [
    "p_K(f)=inf_{z∈K} abs(f(z))",
    "p_K(f)=\\inf_{z\\in K}\\operatorname{abs}(f(z))"
  ],
  [
    "p_K(f)=f(0)",
    "p_K(f)=f(0)"
  ],
  [
    "abs(z)≤r<1",
    "\\operatorname{abs}(z)\\le r<1"
  ],
  [
    "f_n(z)=nz",
    "f_n(z)=nz"
  ],
  [
    "nr^(n−1)→0",
    "nr^{n-1}\\to0"
  ],
  [
    "abs(f_n)≤1",
    "\\operatorname{abs}(f_n)\\le1"
  ],
  [
    "u_xx+u_yy=0",
    "u_{xx}+u_{yy}=0"
  ],
  [
    "u_xx−u_yy=0",
    "u_{xx}-u_{yy}=0"
  ],
  [
    "v_y=u_x, v_x=−u_y",
    "v_y=u_x,\\ v_x=-u_y"
  ],
  [
    "P_r(θ)",
    "P_r(\\theta)"
  ],
  [
    "(1−r²)/(1−2r cos θ+r²)",
    "\\frac{1-r^2}{1-2r\\cos\\theta+r^2}"
  ],
  [
    "(1+r²)/(1−2r cos θ+r²)",
    "\\frac{1+r^2}{1-2r\\cos\\theta+r^2}"
  ],
  [
    "(1−r)/(1+2r cos θ+r²)",
    "\\frac{1-r}{1+2r\\cos\\theta+r^2}"
  ],
  [
    "−2xy",
    "-2xy"
  ],
  [
    "1<abs(z)<2",
    "1<\\operatorname{abs}(z)<2"
  ],
  [
    "u(z)=log abs(z)",
    "u(z)=\\log\\operatorname{abs}(z)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // Whole-field arithmetic also needs explicit coverage within prose.
  for(const [raw,tex] of [
  [
    "6+18ℤ",
    "6+18\\mathbb Z"
  ],
  [
    "ℤ/60ℤ",
    "\\mathbb Z/60\\mathbb Z"
  ],
  [
    "(2,−1)",
    "(2,-1)"
  ],
  [
    "ℤ/15ℤ",
    "\\mathbb Z/15\\mathbb Z"
  ],
  [
    "2ℤ⊂ℤ",
    "2\\mathbb Z\\subset\\mathbb Z"
  ],
  [
    "1↦2",
    "1\\mapsto2"
  ],
  [
    "A⊆B⊆X",
    "A\\subseteq B\\subseteq X"
  ],
  [
    "ω(v,w)=0",
    "\\omega(v,w)=0"
  ],
  [
    "(−1,1)",
    "(-1,1)"
  ]
]) {
    if(!authored.has(raw))authored.set(raw,tex);
  }
  // General Algebra priority bank: reviewed formulas, including distractors.
  for(const [raw,tex] of [
  [
    "aℤ+bℤ",
    "a\\mathbb Z+b\\mathbb Z"
  ],
  [
    "aℤ+bℤ=gcd(a,b)ℤ",
    "a\\mathbb Z+b\\mathbb Z=\\gcd(a,b)\\mathbb Z"
  ],
  [
    "gcd(a,b)",
    "\\gcd(a,b)"
  ],
  [
    "lcm(a,b)",
    "\\operatorname{lcm}(a,b)"
  ],
  [
    "ax+by=1",
    "ax+by=1"
  ],
  [
    "gcd(252,198)",
    "\\gcd(252,198)"
  ],
  [
    "252=198+54",
    "252=198+54"
  ],
  [
    "198=3·54+36",
    "198=3\\cdot54+36"
  ],
  [
    "54=36+18",
    "54=36+18"
  ],
  [
    "7x≡1 (mod 26)",
    "7x\\equiv1\\pmod{26}"
  ],
  [
    "7·15=105=4·26+1",
    "7\\cdot15=105=4\\cdot26+1"
  ],
  [
    "gcd(2,6)=2",
    "\\gcd(2,6)=2"
  ],
  [
    "gcd(3,6)=3",
    "\\gcd(3,6)=3"
  ],
  [
    "gcd(5,6)=1",
    "\\gcd(5,6)=1"
  ],
  [
    "ℤ/(mn)ℤ",
    "\\mathbb Z/(mn)\\mathbb Z"
  ],
  [
    "ℤ/mℤ × ℤ/nℤ",
    "\\mathbb Z/m\\mathbb Z\\times\\mathbb Z/n\\mathbb Z"
  ],
  [
    "ℤ/(m+n)ℤ",
    "\\mathbb Z/(m+n)\\mathbb Z"
  ],
  [
    "ℤ/mℤ",
    "\\mathbb Z/m\\mathbb Z"
  ],
  [
    "G=NH",
    "G=NH"
  ],
  [
    "G=N⋊H",
    "G=N\\rtimes H"
  ],
  [
    "N⋊H",
    "N\\rtimes H"
  ],
  [
    "N◁G, N∩H={e}",
    "N\\triangleleft G,\\ N\\cap H=\\{e\\}"
  ],
  [
    "H◁G, N=H",
    "H\\triangleleft G,\\ N=H"
  ],
  [
    "N∩H=G",
    "N\\cap H=G"
  ],
  [
    "H→Aut(N)",
    "H\\to\\operatorname{Aut}(N)"
  ],
  [
    "N→Aut(N)",
    "N\\to\\operatorname{Aut}(N)"
  ],
  [
    "[N,H]⊂N∩H={e}",
    "[N,H]\\subset N\\cap H=\\{e\\}"
  ],
  [
    "G≅N×H",
    "G\\cong N\\times H"
  ],
  [
    "C₈×C₁₂",
    "C_8\\times C_{12}"
  ],
  [
    "C₄×C₂",
    "C_4\\times C_2"
  ],
  [
    "C₃⋊C₂",
    "C_3\\rtimes C_2"
  ],
  [
    "V*",
    "V^*"
  ],
  [
    "Hom_F(V,F)",
    "\\operatorname{Hom}_F(V,F)"
  ],
  [
    "End_F(V)",
    "\\operatorname{End}_F(V)"
  ],
  [
    "dim(V/W)",
    "\\dim(V/W)"
  ],
  [
    "dim V−dim W",
    "\\dim V-\\dim W"
  ],
  [
    "dim V+dim W",
    "\\dim V+\\dim W"
  ],
  [
    "dim W",
    "\\dim W"
  ],
  [
    "W=span{(1,0,0),(0,1,0)}",
    "W=\\operatorname{span}\\{(1,0,0),(0,1,0)\\}"
  ],
  [
    "W⁰",
    "W^0"
  ],
  [
    "F[x]",
    "F[x]"
  ],
  [
    "f↦xf",
    "f\\mapsto xf"
  ],
  [
    "f↦f",
    "f\\mapsto f"
  ],
  [
    "f↦0",
    "f\\mapsto0"
  ],
  [
    "ab∈p",
    "ab\\in p"
  ],
  [
    "a∈p",
    "a\\in p"
  ],
  [
    "b∈p",
    "b\\in p"
  ],
  [
    "k[x,y]",
    "k[x,y]"
  ],
  [
    "V(I)⊆k²",
    "V(I)\\subseteq k^2"
  ],
  [
    "I⊂k[x₁,…,xₙ]",
    "I\\subset k[x_1,\\ldots,x_n]"
  ],
  [
    "V(xy)⊆k²",
    "V(xy)\\subseteq k^2"
  ],
  [
    "xy=0",
    "xy=0"
  ],
  [
    "(πⁿ)",
    "(\\pi^n)"
  ],
  [
    "(π)",
    "(\\pi)"
  ],
  [
    "v(t⁷/t³)",
    "v(t^7/t^3)"
  ],
  [
    "(π²)+(π⁵)=(πⁿ)",
    "(\\pi^2)+(\\pi^5)=(\\pi^n)"
  ],
  [
    "(π⁵)⊂(π²)",
    "(\\pi^5)\\subset(\\pi^2)"
  ],
  [
    "(π²)",
    "(\\pi^2)"
  ],
  [
    "ρ:G→GL(V)",
    "\\rho:G\\to\\operatorname{GL}(V)"
  ],
  [
    "ρ:G→V",
    "\\rho:G\\to V"
  ],
  [
    "ρ:G→k[V]",
    "\\rho:G\\to k[V]"
  ],
  [
    "ρ(g)W=W",
    "\\rho(g)W=W"
  ],
  [
    "ρ(g)W⊂W",
    "\\rho(g)W\\subset W"
  ],
  [
    "ρ(g)W={0}",
    "\\rho(g)W=\\{0\\}"
  ],
  [
    "char(k)=0",
    "\\operatorname{char}(k)=0"
  ],
  [
    "char(k)=p>0",
    "\\operatorname{char}(k)=p>0"
  ],
  [
    "p∤|G|",
    "p\\nmid |G|"
  ],
  [
    "p∣|G|",
    "p\\mid |G|"
  ],
  [
    "[[1,1],[0,1]]",
    "\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}"
  ],
  [
    "χ(g)",
    "\\chi(g)"
  ],
  [
    "tr(ρ(g))",
    "\\operatorname{tr}(\\rho(g))"
  ],
  [
    "det(ρ(g))",
    "\\det(\\rho(g))"
  ],
  [
    "rank(ρ(g))",
    "\\operatorname{rank}(\\rho(g))"
  ],
  [
    "⟨χ_V,χ_W⟩",
    "\\langle\\chi_V,\\chi_W\\rangle"
  ],
  [
    "dim_C Hom_G(V,W)",
    "\\dim_{\\mathbb C}\\operatorname{Hom}_G(V,W)"
  ],
  [
    "dim_C(V)+dim_C(W)",
    "\\dim_{\\mathbb C}(V)+\\dim_{\\mathbb C}(W)"
  ],
  [
    "F_{p^n}⊆F_{p^m}",
    "F_{p^n}\\subseteq F_{p^m}"
  ],
  [
    "x^(p^n)−x",
    "x^{p^n}-x"
  ],
  [
    "F_{p^m}",
    "F_{p^m}"
  ],
  [
    "gcd(n,m)=1",
    "\\gcd(n,m)=1"
  ],
  [
    "F₂[x]",
    "F_2[x]"
  ],
  [
    "x⁸−x",
    "x^8-x"
  ],
  [
    "x^(2³)−x",
    "x^{2^3}-x"
  ],
  [
    "⟨X | R⟩",
    "\\langle X\\mid R\\rangle"
  ],
  [
    "⟨a,b | ab=ba⟩",
    "\\langle a,b\\mid ab=ba\\rangle"
  ],
  [
    "2ℤ³",
    "2\\mathbb Z^3"
  ],
  [
    "F(id_X)=id_{F(X)}",
    "F(\\mathrm{id}_X)=\\mathrm{id}_{F(X)}"
  ],
  [
    "G∩H",
    "G\\cap H"
  ],
  [
    "{0}↪{0,1}",
    "\\{0\\}\\hookrightarrow\\{0,1\\}"
  ],
  [
    "{0,1}→{0}",
    "\\{0,1\\}\\to\\{0\\}"
  ],
  [
    "{0,1}→{0,1}",
    "\\{0,1\\}\\to\\{0,1\\}"
  ],
  [
    "M⊗_R N",
    "M\\otimes_R N"
  ],
  [
    "M×N→P",
    "M\\times N\\to P"
  ],
  [
    "M⊗N→P",
    "M\\otimes N\\to P"
  ],
  [
    "−⊗_R M",
    "-\\otimes_R M"
  ],
  [
    "ℤ/12ℤ ⊗_ℤ ℤ/18ℤ",
    "\\mathbb Z/12\\mathbb Z\\otimes_{\\mathbb Z}\\mathbb Z/18\\mathbb Z"
  ],
  [
    "(ℤ/m)⊗(ℤ/n)≅ℤ/gcd(m,n)",
    "(\\mathbb Z/m)\\otimes(\\mathbb Z/n)\\cong\\mathbb Z/\\gcd(m,n)"
  ],
  [
    "∧²V",
    "\\bigwedge^2 V"
  ],
  [
    "e_i∧e_j",
    "e_i\\wedge e_j"
  ],
  [
    "i<j",
    "i<j"
  ],
  [
    "binomial(6,2)=15",
    "\\binom62=15"
  ],
  [
    "∧ⁿT",
    "\\bigwedge^n T"
  ],
  [
    "∧ⁿV",
    "\\bigwedge^n V"
  ],
  [
    "det(T)",
    "\\det(T)"
  ],
  [
    "tr(T)",
    "\\operatorname{tr}(T)"
  ],
  [
    "rank(T)",
    "\\operatorname{rank}(T)"
  ],
  [
    "M₃(F₅)",
    "M_3(F_5)"
  ],
  [
    "M₂(k)e₁₁",
    "M_2(k)e_{11}"
  ],
  [
    "M₂(k)e₂₂",
    "M_2(k)e_{22}"
  ],
  [
    "eᵢⱼ",
    "e_{ij}"
  ],
  [
    "f∈F[x]",
    "f\\in F[x]"
  ],
  [
    "φ(15)=15(1−1/3)(1−1/5)=8",
    "\\phi(15)=15(1-1/3)(1-1/5)=8"
  ],
  [
    "ℚ(∛2)",
    "\\mathbb Q(\\sqrt[3]{2})"
  ],
  [
    "ℚ(∛2)/ℚ",
    "\\mathbb Q(\\sqrt[3]{2})/\\mathbb Q"
  ],
  [
    "ℚ(i)/ℚ",
    "\\mathbb Q(i)/\\mathbb Q"
  ],
  [
    "ℚ(√2)/ℚ",
    "\\mathbb Q(\\sqrt2)/\\mathbb Q"
  ],
  [
    "3ℤ×2ℤ×ℤ×5ℤ",
    "3\\mathbb Z\\times2\\mathbb Z\\times\\mathbb Z\\times5\\mathbb Z"
  ],
  [
    "ℤ=2ℤ⊕H",
    "\\mathbb Z=2\\mathbb Z\\oplus H"
  ],
  [
    "H≅ℤ/2ℤ",
    "H\\cong\\mathbb Z/2\\mathbb Z"
  ],
  [
    "ℤ³→A",
    "\\mathbb Z^3\\to A"
  ],
  [
    "gcd(f,f′)=1",
    "\\gcd(f,f')=1"
  ],
  [
    "gcd(f,f′)=f",
    "\\gcd(f,f')=f"
  ],
  [
    "F₅[x]",
    "F_5[x]"
  ],
  [
    "x⁵−2=(x−2)⁵",
    "x^5-2=(x-2)^5"
  ],
  [
    "x⁵−2",
    "x^5-2"
  ],
  [
    "F_p(t)",
    "F_p(t)"
  ],
  [
    "F_p[t]",
    "F_p[t]"
  ],
  [
    "x^p−t",
    "x^p-t"
  ],
  [
    "x^p−x−t",
    "x^p-x-t"
  ],
  [
    "Φ_n(x)",
    "\\Phi_n(x)"
  ],
  [
    "x^n−1",
    "x^n-1"
  ],
  [
    "ℚ(ζ_n)/ℚ",
    "\\mathbb Q(\\zeta_n)/\\mathbb Q"
  ],
  [
    "ζ_n^a",
    "\\zeta_n^a"
  ],
  [
    "(ℤ/nℤ)×",
    "(\\mathbb Z/n\\mathbb Z)^\\times"
  ],
  [
    "ℤ/nℤ",
    "\\mathbb Z/n\\mathbb Z"
  ],
  [
    "φ(12)=12·(1−1/2)·(1−1/3)=4",
    "\\phi(12)=12\\cdot(1-1/2)\\cdot(1-1/3)=4"
  ],
  [
    "Φ₁₂(x)",
    "\\Phi_{12}(x)"
  ],
  [
    "Φ₈(x)",
    "\\Phi_8(x)"
  ],
  [
    "x⁸−1=(x⁴−1)(x⁴+1)",
    "x^8-1=(x^4-1)(x^4+1)"
  ],
  [
    "ℚ(ζ₇)",
    "\\mathbb Q(\\zeta_7)"
  ],
  [
    "ζ₇↦ζ₇³",
    "\\zeta_7\\mapsto\\zeta_7^3"
  ],
  [
    "(ℤ/8ℤ)×≅C₂×C₂",
    "(\\mathbb Z/8\\mathbb Z)^\\times\\cong C_2\\times C_2"
  ]
]) if(!authored.has(raw))authored.set(raw,tex);
  if(!authored.has("n∣m"))authored.set("n∣m","n\\mid m");
  const escapeRE=s=>s.replace(/[.*+?^{}()|[\]\\$]/g,c=>'\\'+c);
  const bb={'ℕ':'N','ℤ':'Z','ℚ':'Q','ℝ':'R','ℂ':'C','ℍ':'H','ℙ':'P'};
  const greek={α:'alpha',β:'beta',γ:'gamma',δ:'delta',ε:'varepsilon',ζ:'zeta',η:'eta',θ:'theta',ι:'iota',κ:'kappa',λ:'lambda',μ:'mu',ν:'nu',ξ:'xi',π:'pi',ρ:'rho',σ:'sigma',τ:'tau',φ:'phi',χ:'chi',ψ:'psi',ω:'omega',Γ:'Gamma',Δ:'Delta',Θ:'Theta',Λ:'Lambda',Ξ:'Xi',Π:'Pi',Σ:'Sigma',Φ:'Phi',Ψ:'Psi',Ω:'Omega'};
  const letters=Object.keys(bb).join('')+Object.keys(greek).join('');
  const scriptChars=Object.keys(sub).join('')+Object.keys(sup).join('');
  const unicodeScript='['+scriptChars+']';
  const asciiScript='[_^](?:\\{[A-Za-z0-9+\\-]+\\}|[0-9]+|[A-Za-z]|['+letters+'])';
  const suffixAtom='(?:'+unicodeScript+'+|'+asciiScript+')';
  const atomBase='(?:[ℝℂ]P|[A-Za-z]|[0-9]+|['+letters+']|(?:Ext|Tor|Hom|End|GL|SL|PSL|PGL))';
  const atom=new RegExp('^('+atomBase+')('+suffixAtom+'+)(?![A-Za-z0-9_{}^'+scriptChars+'])','u');
  const scriptAtom=new RegExp(unicodeScript+'+|'+asciiScript,'gu');
  const translateBase=s=>s==='ℝP'?'\\mathbb{R}P':s==='ℂP'?'\\mathbb{C}P':Object.hasOwn(bb,s)?'\\mathbb{'+bb[s]+'}':Object.hasOwn(greek,s)?'\\'+greek[s]:/^(Ext|Tor|Hom|End|GL|SL|PSL|PGL)$/.test(s)?'\\operatorname{'+s+'}':s;
  const authoredPattern=new RegExp('(?:'+[...authored.keys()].sort((a,b)=>b.length-a.length).map(escapeRE).join('|')+')(?![A-Za-z0-9_^'+scriptChars+'])','gu');
  function atomicParts(text){
    const out=[];let pos=0,plain=0;
    const emit=(raw,tex)=>{if(pos>plain)out.push({kind:'text',text:text.slice(plain,pos)});out.push({kind:'tex',raw,tex,display:false,converted:true});pos+=raw.length;plain=pos;};
    while(pos<text.length){
      const ch=text[pos], before=text[pos-1]||'';
      // In the probability bank, a standalone capital Sigma denotes covariance.
      if(ch==='Σ'&&/^(?:이면|의 행렬식|의 entries)/u.test(text.slice(pos+1))&&!/[A-Za-z0-9]/u.test(before)){emit(ch,'\\Sigma');continue;}
      if(!/[A-Za-z0-9_\\^{}]/.test(before)){
        const m=atom.exec(text.slice(pos));
        if(m){
          let scriptsSeen=new Set(), code=translateBase(m[1]), valid=true;
          for(const entry of m[2].matchAll(scriptAtom)){
            let groups=[];
            if(entry[0][0]==='_'||entry[0][0]==='^'){
              groups.push([entry[0][0],entry[0].slice(1).replace(/^\{|\}$/g,'')]);
            } else {
              for(const v of entry[0]){
                const role=Object.hasOwn(sub,v)?'_':'^', val=(role==='_'?sub:sup)[v];
                if(groups.at(-1)?.[0]===role)groups.at(-1)[1]+=val;else groups.push([role,val]);
              }
            }
            for(const [role,val] of groups){
              if(scriptsSeen.has(role)||!val){valid=false;break;}
              scriptsSeen.add(role);
              code+=role+'{'+(Object.hasOwn(bb,val)||Object.hasOwn(greek,val)?translateBase(val):val)+'}';
            }
          }
          if(valid){emit(m[0],code);continue;}
          pos+=m[0].length;continue;
        }
        // Isolated blackboard symbols only. Don't split ℝP or ℂP.
        if(Object.hasOwn(bb,ch)&&!/[A-Za-z0-9_^{}]/.test(text[pos+1]||'')&&!Object.hasOwn(sub,text[pos+1])&&!Object.hasOwn(sup,text[pos+1])){
          emit(ch,translateBase(ch));continue;
        }
      }
      pos++;
    }
    if(plain<text.length)out.push({kind:'text',text:text.slice(plain)});
    return out;
  }
  // Complete numeric fields have unambiguous boundaries.
  // Never apply this rule to a fragment of a prose sentence.
  function numericFieldTex(raw) {
    const s=raw.replace(/−/g,'-');
    const n='[+-]?\\d+(?:\\.\\d+)?';
    const f='[+-]?\\d+\\s*/\\s*[1-9]\\d*';
    const num=new RegExp('^(?:'+n+')$');
    const frac=new RegExp('^([+-]?)(\\d+)\\s*/\\s*([1-9]\\d*)$');
    const item=new RegExp('^(?:'+n+'|'+f+')$');
    const format=v=>{
      const m=frac.exec(v);
      return m?m[1]+'\\frac{'+m[2]+'}{'+m[3]+'}':v;
    };
    if(num.test(s)||frac.test(s))return format(s);
    if(/^[+-]?\d+(?:\.\d+)?%$/.test(s))return s.slice(0,-1)+'\\%';
    const left=s[0],right=s.at(-1);
    if((left==='('||left==='[')&&(right===')'||right===']')||left==='{'&&right==='}'){
      const values=s.slice(1,-1).split(',').map(v=>v.trim());
      if(values.length<2&&left!=='{')return null;
      if(!values.every(v=>item.test(v)))return null;
      return (left==='{'?'\\{':left)+values.map(format).join(',')+(right==='}'?'\\}':right);
    }
    return null;
  }
  // A deliberately small grammar for complete algebraic answer fields.
  // Multi-letter words, ambiguous scripts and prose stay in the review queue.
  function algebraFieldTex(raw) {
    const variable='[A-Za-z'+letters+']';
    const number='\\d+(?:\\.\\d+)?';
    const term='(?:'+number+'(?:'+variable+')?|'+variable+'(?:\\('+variable+'(?:,'+variable+')*\\))?)';
    const expr='[+−-]?'+term+'(?:\\s*[+−×·/-]\\s*'+term+')*';
    const relation='(?:=|≠|≤|≥|<|>|∈|∉|⊆|⊂|→|↦|≅|≡)';
    const whole=new RegExp('^'+expr+'(?:\\s*'+relation+'\\s*'+expr+')+$','u');
    const arithmetic=new RegExp('^'+expr+'$','u');
    const atomOnly=new RegExp('^'+variable+'(?:\\('+variable+'(?:,'+variable+')*\\))?$','u');
    if(/^[+−-]?\d+\s*\/\s*0+$/.test(raw))return null;
    if(!whole.test(raw)&&!atomOnly.test(raw)&&!(arithmetic.test(raw)&&/[+−×·/]/u.test(raw)))return null;
    // Keep slash notation: a quotient group must not become a fraction.
    const ops={'−':'-','×':'\\times ','·':'\\cdot ','≠':'\\ne ','≤':'\\le ','≥':'\\ge ','∈':'\\in ','∉':'\\notin ','⊆':'\\subseteq ','⊂':'\\subset ','→':'\\to ','↦':'\\mapsto ','≅':'\\cong ','≡':'\\equiv '};
    return [...raw].map(c=>Object.hasOwn(ops,c)?ops[c]:Object.hasOwn(bb,c)||Object.hasOwn(greek,c)?translateBase(c)+' ':c).join('').trim();
  }
  // Review complete arithmetic runs, including decimals, before isolated atoms.
  // A narrow grammar and explicit boundary checks avoid guessing prose syntax.
  const compactOperand='(?:\\d+(?:\\.\\d+)?(?:[A-Za-z'+letters.replace('Σ','').replace('Π','')+'])?|[A-Za-z'+letters.replace('Σ','').replace('Π','')+'])';
  const compactExpression='[+−-]?'+compactOperand+'(?:\\s*[+−×·/]\\s*'+compactOperand+')*';
  const compactOperator='(?:=|≠|≤|≥|<|>|∈|∉|⊆|⊂|→|↦|≅|≡)';
  const compactRun=new RegExp(compactExpression+'(?:\\s*'+compactOperator+'\\s*'+compactExpression+')*','gu');
  const compactMathNeighbor=/[A-Za-z0-9_\u0370-\u03ff\u2070-\u209f\u2100-\u214f\\^{}'′″+−×·/∪∩⊕⊗⊥∥∣|=≠≤≥<>∈∉⊆⊂→↦≅≡∂∫√∞()[\]]/u;
  function reviewedEmbedded(source,from,to){
    const text=source.slice(from,to),out=[];let last=0;
    // These prose descriptors have a signed numeric argument, not an operator expression.
    const candidates=[...text.matchAll(compactRun)];
    for(const m of text.matchAll(/(?<=(?:degree|curvature) )−\d+(?:\.\d+)?(?![A-Za-z0-9.]|\^)/gu)){
      if(!candidates.some(x=>x.index===m.index&&x[0]===m[0]))candidates.push(m);
    }
    candidates.sort((a,b)=>a.index-b.index||b[0].length-a[0].length);
    for(const m of candidates){
      const raw=m[0],start=m.index,end=start+raw.length;
      if(start<last)continue;
      const left=source.slice(0,from+start),right=source.slice(from+end);
      if(compactMathNeighbor.test(left.at(-1)||'')||compactMathNeighbor.test(right[0]||''))continue;
      if(Object.hasOwn(sub,left.at(-1))||Object.hasOwn(sup,left.at(-1))||Object.hasOwn(sub,right[0])||Object.hasOwn(sup,right[0]))continue;
      if(/\d\.$/u.test(left)||/^\.\d/u.test(right))continue;
      if(/(?:\b(?:dim|det|rank|ker|im|tr|deg|mod|lim|log|sin|cos|sup|inf|ord|char|gcd|exp|Re|Im)\s+|[=+−×·/∪∩⊕⊗→↦]\s*)$/u.test(left))continue;
      if(/^\s*(?:mod\b|[=+−×·/∪∩⊕⊗→↦])/u.test(right))continue;
      const greekAtom=raw.length===1&&Object.hasOwn(greek,raw)&&raw!=='Σ'&&raw!=='Π';
      if(!greekAtom&&!/[−×·≠≤≥∈∉⊆⊂→↦≅≡=<>]/u.test(raw))continue;
      const tex=algebraFieldTex(raw)??(greekAtom?translateBase(raw):/^−\d+(?:\.\d+)?$/u.test(raw)?numericFieldTex(raw):null);
      if(tex===null)continue;
      if(start>last)out.push(...atomicParts(text.slice(last,start)));
      out.push({kind:'tex',raw,tex,display:false,converted:true});
      last=end;
    }
    if(last<text.length)out.push(...atomicParts(text.slice(last)));
    return out;
  }
  // Embedded relations: accept only complete, narrowly bounded expressions.
  // Reject partial matches adjacent to another mathematical token or operator.
  const embeddedRelation=new RegExp('[A-Za-z0-9'+letters+'](?:[A-Za-z0-9'+letters+'()]|[+−×·/]|\\s*[=≠≤≥<>∈∉⊆⊂→↦≅≡]\\s*)*','gu');
  const mathBoundary=/[A-Za-z0-9_\\^{}'′″+−×·/∪∩⊕⊗⊥∥∣|=≠≤≥<>∈∉⊆⊂→↦≅≡∂∫√∞()[\]\u0370-\u03ff\u2070-\u209f\u2100-\u214f]/u;
  function embeddedParts(source,from,to) {
    const text=source.slice(from,to),out=[];let last=0;
    for(const m of text.matchAll(embeddedRelation)){
      const raw=m[0],start=m.index,end=start+raw.length;
      if(!/[=≠≤≥<>∈∉⊆⊂→↦≅≡]/u.test(raw))continue;
      const left=source.slice(0,from+start),right=source.slice(from+end);
      if(mathBoundary.test(left.at(-1)||'')||mathBoundary.test(right[0]||'')||/\d\.$/u.test(left)||/^\.\d/u.test(right))continue;
      if(Object.hasOwn(sub,right[0])||Object.hasOwn(sup,right[0])||Object.hasOwn(sub,left.at(-1))||Object.hasOwn(sup,left.at(-1)))continue;
      // Operators such as det A, dim V, and congruences need whole-expression review.
      if(/(?:\b(?:dim|det|rank|ker|im|tr|deg|mod|lim|log|sin|cos|sup|inf|ord|char|gcd)\s+|[=+−×·/∪∩⊕⊗→↦]\s*)$/u.test(left))continue;
      if(/^\s*(?:mod\b|[=+−×·/∪∩⊕⊗→↦])/u.test(right))continue;
      const tex=algebraFieldTex(raw);
      if(tex===null)continue;
      if(start>last)out.push(...reviewedEmbedded(source,from+last,from+start));
      out.push({kind:'tex',raw,tex,display:false,converted:true});
      last=end;
    }
    if(last<text.length)out.push(...reviewedEmbedded(source,from+last,to));
    return out;
  }
  function migratedParts(text, strict=false) {
    const raw=String(text??'');
    if(!authored.has(raw)){
      const numeric=numericFieldTex(raw)??algebraFieldTex(raw);
      if(numeric!==null)return [{kind:'tex',raw,tex:numeric,display:false,converted:true}];
    }
    return texParts(text,strict).flatMap(p=>{
      if(p.kind==='tex')return [p];
      const out=[];let last=0;
      for(const m of p.text.matchAll(authoredPattern)){
        if(/[A-Za-z0-9_\\^]/.test(p.text[m.index-1]||''))continue;
        if(m.index>last)out.push(...embeddedParts(p.text,last,m.index));
        out.push({kind:'tex',raw:m[0],tex:authored.get(m[0]),display:false,converted:true});
        last=m.index+m[0].length;
      }
      if(last<p.text.length)out.push(...embeddedParts(p.text,last,p.text.length));
      return out;
    });
  }
  const options=display=>({displayMode:display,output:'htmlAndMathml',trust:false,
    throwOnError:true,strict:'error',maxExpand:500,maxSize:20,macros:{}});
  function render(text) {
    const root=document.createElement('span');
    root.className='math-text';
    for(const p of migratedParts(text)){
      if(p.kind==='text'){root.append(renderLegacy(p.text));continue;}
      const node=document.createElement('span');
      node.className=p.display?'math-display':'math-inline';
      try{
        if(!globalThis.katex)throw Error('KaTeX unavailable');
        globalThis.katex.render(p.tex,node,options(p.display));
      }catch{
        node.classList.add('math-fallback');node.textContent=p.raw;
      }
      root.append(node);
    }
    return root;
  }
  // The written answer is trusted bank data, not what the user typed.
  function writtenTex(q){
    if(!q.written)return null;
    const s=q.answer;
    if(q.written.type==='rational'&&/^-?\d+\/[1-9]\d*$/.test(s)){
      const [a,b]=s.split('/');
      return (a.startsWith('-')?'-':'')+'\\frac{'+a.replace(/^-/,'')+'}{'+b+'}';
    }
    if(/^-?\d+(?:\.\d+)?$/.test(s))return s;
    if(q.written.type==='integer-set'&&/^\{(?:-?\d+(?:,-?\d+)*)?\}$/.test(s))return '\\{'+s.slice(1,-1)+'\\}';
    if(q.written.type==='integer-vector'&&/^\(-?\d+(?:,-?\d+)*\)$/.test(s))return s;
    return null;
  }
  function renderAnswer(q){
    const formula=writtenTex(q);
    return render(formula===null?q.answer:'\\('+formula+'\\)');
  }
  function cyclicNotation(q){
    // C_n may denote a chain group elsewhere; only annotate explicit algebra topics.
    if(!/^(?:group\.|field\.galois|ga\.priority\.(?:products|chars|finitefield|series|cyclotomic))/.test(q.topic||''))return false;
    return [q.prompt,q.why,...q.choices].some(s=>/(?:^|[^A-Za-z])C(?:[₀₁₂₃₄₅₆₇₈₉ₙₘ]+|_(?:\{[0-9nm]+\}|[0-9]+|[nm]))(?![A-Za-z])/u.test(s));
  }
  return {parts,texParts,migratedParts,options,render,writtenTex,renderAnswer,cyclicNotation};
})();
