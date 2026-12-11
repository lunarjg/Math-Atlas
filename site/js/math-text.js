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
  const options=display=>({displayMode:display,output:'htmlAndMathml',trust:false,
    throwOnError:true,strict:'error',maxExpand:500,maxSize:20,macros:{}});
  function render(text) {
    const root=document.createElement('span');
    root.className='math-text';
    for(const p of texParts(text)){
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
  return {parts,texParts,options,render};
})();
