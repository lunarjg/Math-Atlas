// A family contains related exercises, including numerical variants. The first
// bilingual choice is correct. Answers stay in the source language after shuffling.
'use strict';
MA.coast = (() => {
  const C=MA.challenge, fields=new Map(), chapters=new Map();
  const advanced=new Set([
    'sequence-net','projection','identification','uniform-limits','sierpinski-target','connected-fibers','quotient-order',
    'rotation-burnside','frobenius-roots','polygon-reflections','generating-set','quotient-dimension',
    'sieve-onto','prime-orbits','turan-forbidden-clique','random-triangles',
    'helix-torsion','oblique-section','integrated-curvature','spherical-excess','stokes-disk','bracket-field'
  ]);
  function field(key) {
    const topics=[], anchors=new Map();
    fields.set(key,{topics,anchors,size:0});
    return (slug,kind,keys,rows,level)=>{
      const hard=slug.startsWith('mastery') || advanced.has(slug);
      const difficulty=level ?? (hard?3:kind==='definition'?1:2);
      const topic='coast.'+key+'.'+slug;
      const records=rows.map(([prompt,en,answer,why,reason],i)=>{
        const id=topic+'.q'+(i+1);
        const q={id,prompt,why,language:'ko',difficulty};
        let choices=[];
        if(typeof answer==='boolean') {
          choices=[['참','True'],['거짓','False']];
          q.binary=true;
          q.answerIndex=answer?0:1;
        } else if(Array.isArray(answer)) {
          choices=answer;
          q.answerIndex=0;
        } else {
          const expected=String(answer);
          q.written={type:expected.includes('/')?'rational':'integer',expected};
        }
        if(choices.length) q.choices=choices.map(c=>c[0]);
        MA.frontierEnglish[id]={source:[prompt,why,...choices.map(c=>c[0])],en:[en,reason,...choices.map(c=>c[1])]};
        return q;
      });
      C.registerTopic(topic,records);
      C.registerKinds(Object.fromEntries(records.map(q=>[q.id,kind])));
      fields.get(key).size+=records.length;
      topics.push(topic);
      anchors.set(topic,keys);
      for (const k of keys) {
        if (!chapters.has(k)) chapters.set(k,[]);
        chapters.get(k).push(topic);
      }
    };
  }
  function connect() {
    for (const [key,topics] of chapters) {
      const [id,n]=key.split('/');
      C.supplement(id,Number(n),topics);
    }
  }
  const draw=key=>C.practice(fields.get(key).topics);
  return {field,connect,fields,draw};
})();
