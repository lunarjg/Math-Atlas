// Regional loot is rolled separately from the field weapon and shop purchases.
'use strict';
MA.relics = (() => {
  const themes = {
    tutorial: ['새벽','Dawn','#71f4bb','#288c84','#104056','#ffb051','sprout','blade'],
    foundations: ['공리','Axiom','#afe4ff','#626feb','#302877','#ffc859','scribe','quill'],
    combinatorics: ['순열','Permutation','#ffba56','#d35325','#7e213b','#a2ffde','hive','axe'],
    algebra: ['갈루아','Galois','#ff889e','#ca305c','#5c1e58','#ffcf48','knight','greatsword'],
    representations: ['거울','Mirror','#f3aeff','#8655e9','#492265','#7ffff1','phantom','mirror'],
    analysis: ['극한','Limit','#84f4ff','#2b9ddd','#173284','#fff394','tide','trident'],
    geometry: ['곡률','Curvature','#bcff83','#499b50','#184450','#ffba88','dragon','compass'],
    numbers: ['소수','Prime','#ffed83','#e08e20','#832852','#97f6ff','sun','hammer'],
    applied: ['궤도','Orbit','#8df8ea','#399eaf','#294173','#ff715b','mech','orb'],
    final: ['무한','Infinity','#fff3b2','#ff9d40','#912b53','#db79ff','royal','star']
  };
  const shapes = {
    blade:['세검','Rapier'], greatsword:['대검','Greatsword'], saber:['곡도','Saber'], twin:['쌍검','Twins'],
    quill:['깃펜','Quill'], tome:['마도서','Grimoire'], axe:['전투도끼','Axe'], hammer:['망치','Hammer'],
    staff:['지팡이','Staff'], trident:['삼지창','Trident'], spear:['창','Lance'], bow:['활','Bow'],
    crescent:['초승달','Crescent'], star:['별의 홀','Star scepter'], orb:['천구','Orrery'], mirror:['거울','Mirror'],
    compass:['컴퍼스','Compass'], scythe:['낫','Scythe'], harp:['하프','Harp'], fan:['부채','Fan']
  };
  const types = Object.keys(shapes);
  const localWeapons={
    tutorial:['blade','hammer','orb','greatsword'],foundations:['twin','spear','scythe','saber'],
    combinatorics:['bow','star','blade','hammer'],algebra:['axe','compass','twin','spear'],
    representations:['crescent','fan','axe','star'],analysis:['mirror','saber','quill','compass'],
    geometry:['staff','tome','crescent','fan'],numbers:['greatsword','staff','mirror','saber'],
    applied:['quill','bow','harp','tome']
  };
  const armorNames=[['여행복','Garb'],['경갑','Mail'],['흉갑','Cuirass'],['성갑','Regalia']];
  const rankNames=[['여명','Daybreak'],['월식','Eclipse'],['천공','Celestial'],['영원','Eternal']];
  const theme = key => themes[key] || themes.tutorial;
  const name = pair => MA.lang.t(pair[0],pair[1]);
  function style(area, shape, rank, seed) {
    const [,,light,mid,dark,accent] = theme(area);
    return {area,shape,rank,seed,light,mid,dark,accent};
  }
  // Explicit field order keeps saved trophies visually stable as the catalog grows.
  const keys=('calculus proofs discrete ode prob-intro set-theory logic category general-math history combinatorics '+
    'linear-algebra general-algebra group-theory finite-groups rings fields commutative homological k-theory '+
    'rep-finite rep-general rep-compact alg-groups quantum-alg basic-analysis measure complex scv fourier functional '+
    'spectral operator-alg classical-ode pde dynamical probability point-set alg-top geom-top diff-top diff-geom '+
    'symplectic metric-geom riemann-surfaces alg-geom elem-nt alg-nt analytic-nt modular numerical optimization statistics math-phys info-theory intro-linear').split(' ');
  function dropStyle(area,field,bonus) {
    const index = Math.max(0,keys.indexOf(field));
    const shape = field==='combinatorics' && bonus===1 ? 'twin' : bonus>=2 ? theme(area)[7] : types[(index*7+bonus*11+5)%types.length];
    return style(area,shape,bonus,index);
  }
  function label(item) {
    if (item.title) return name(item.title);
    if (item.kind==='armor') return name(theme(item.area))+' '+name(armorNames[item.rank]);
    if (item.kind==='weapon') return name(theme(item.area))+' '+name(rankNames[item.rank])+' '+name(shapes[item.shape]);
    const region=item.region ? MA.lang.t(item.region.ko,item.region.en) : name(theme('final'));
    return region+' '+name(shapes[item.shape]);
  }
  const cache=new WeakMap();
  function sets(cat) {
    if (cache.has(cat)) return cache.get(cat);
    const result=MA.world.areasFor(cat).map(area=>{
      const seed=Object.keys(themes).indexOf(area.key);
      const rewards=[];
      for (let rank=0;rank<4;rank++) {
        const make=(kind,shape,need)=>({kind,need,
          chance:(kind==='armor'?[12,6,3,1]:[2,1,0.5,0.1])[rank],region:area,id:kind+'.'+area.key+'.'+rank,
          ...style(area.key,shape,rank,seed)});
        rewards.push({...make('armor',theme(area.key)[6],[1,3,6,10][rank]),reduction:5*(rank+1)});
        rewards.push({...make('weapon',localWeapons[area.key][rank],[2,4,8,12][rank]),
          attack:[2,4,6,8][rank],color:theme(area.key)[2]});
      }
      const books=cat.books.filter(b=>area.fields.includes(b.primary));
      return {area,rewards,books};
    });
    cache.set(cat,result);
    return result;
  }
  function count(set,p) {
    let n=0;
    for (const b of set.books) {
      const cleared=p.cleared?.[b.id];
      if (cleared) for (const s of b.stages || []) if (Object.hasOwn(cleared,s.n)) n++;
    }
    return n;
  }
  function owned(cat,p,kind) {
    const ids=new Set(p.relics);
    return sets(cat).flatMap(set=>set.rewards.filter(i=>i.kind===kind && ids.has(i.id)));
  }
  // Only pre-drop saves lack this list. Preserve earned gear using the original
  // primary fields, before introductory linear algebra moved to Tutorial Island.
  function migrate(cat,p) {
    if (Array.isArray(p.relics)) return p;
    const relics=[];
    for (const set of sets(cat)) {
      const books=cat.raw.books.filter(b=>set.area.fields.includes(b.categories[0]));
      const previous=count({books},p);
      for (const item of set.rewards) if (previous>=item.need) relics.push(item.id);
    }
    return {...p,relics};
  }
  // Each eligible, unowned item has its own slice of a single 100% roll.
  // Repeat victories remain eligible and never stack duplicate equipment.
  function roll(cat,p,field,random=Math.random) {
    p=migrate(cat,p);
    const set=sets(cat).find(s=>s.area.fields.includes(field));
    if (!set) return {progress:p};
    const n=count(set,p), draw=random()*100;
    let end=0;
    for (const item of set.rewards) {
      if (n<item.need || p.relics.includes(item.id)) continue;
      end+=item.chance;
      if (draw<end) return {item,progress:{...p,relics:[...p.relics,item.id]}};
    }
    return {progress:p};
  }
  return {theme,keys,types,dropStyle,label,sets,count,owned,migrate,roll};
})();
