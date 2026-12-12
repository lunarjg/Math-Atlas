// Local RPG rewards. A catalog entry has one collectible per source and never stacks.
'use strict';
MA.loot = (() => {
  const levels = [1, 3, 6, 10, 15];
  const chances = [24, 18, 12, 8, 5];
  const colors = ['#90ebad', '#56daff', '#cd89ff', '#ff9763', '#ffe161'];
  const cache = new WeakMap();
  function catalog(cat) {
    if (cache.has(cat)) return cache.get(cat);
    const items = new Map();
    function add(id, region, tier, bonus) {
      items.set(id, {id, region, tier, level:levels[tier], color:colors[tier],
        chance:chances[tier]*(bonus ? 2 : 1), attack:3*(tier+1)+bonus});
    }
    for (const field of cat.categories) {
      const stages = cat.books.filter(b => b.primary === field.key).flatMap(b => b.stages);
      const mean = stages.reduce((sum,s) => sum+s.xp,0) / Math.max(1,stages.length);
      const tier = field.tutorial ? 0 : [25,40,48,55].filter(cutoff => mean >= cutoff).length;
      add('chapter.'+field.key,field,tier,0);
      add('field.'+field.key,field,tier,1);
    }
    for (const area of MA.world.areasFor(cat)) {
      const tier = Math.max(0,...area.fields.map(f=>items.get('field.'+f).tier));
      add('continent.'+area.key,area,tier,2);
    }
    add('final',null,4,3);
    cache.set(cat,items);
    return items;
  }
  function inventory(cat,p) {
    const list = Array.isArray(p.weapons) ? p.weapons : [];
    return [...new Set(list)].map(id=>catalog(cat).get(id)).filter(Boolean).sort((a,b)=>b.attack-a.attack);
  }
  const equipped = (cat,p) => inventory(cat,p).find(item=>item.id===p.weapon);
  function roll(cat,p,source,random=Math.random) {
    const item = catalog(cat).get(source);
    if (!item || !(random() < item.chance/100)) return {progress:p};
    const owned = inventory(cat,p);
    if (owned.includes(item)) return {progress:p,item,duplicate:true};
    return {progress:{...p,weapons:[...owned.map(w=>w.id),item.id]},item};
  }
  function label(item) {
    const t=MA.lang.t;
    if (!item.region) return t('무한의 홀','Scepter of Infinity');
    const region=t(item.region.ko,item.region.en);
    if (item.id.startsWith('continent.')) return t(region+'의 홀',region+' Scepter');
    if (item.id.startsWith('field.')) return t(region+'의 지팡이',region+' Staff');
    return t(region+'의 마도서',region+' Grimoire');
  }
  const stats = item => label(item)+' · '+MA.lang.t('공격력 +','ATK +')+item.attack;
  function hint(cat,source) {
    const item = catalog(cat).get(source);
    return MA.lang.t('권장 Lv ','Suggested Lv ')+item.level+' · '+stats(item)+' · '+MA.lang.t('드롭 ','Drop ')+item.chance+'%';
  }
  function announce(drop) {
    if (!drop.item) return null;
    return MA.ui.h('p',{class:'loot-drop'},drop.duplicate ? MA.lang.t('이미 보유 중 · ','Already owned · ') :
      MA.lang.t('무기 획득! 장비에서 착용 · ','Weapon found! Equip at home · '),stats(drop.item));
  }

  // The same spell focus is visible in the lodge and in combat.
  function draw(g,item,x,y,scale) {
    if (!item) return;
    const palette={k:'#1b1327',c:item.color,g:'#ffa83e',w:'#fff9de'};
    const rows = item.id.startsWith('chapter.') ?
      ['.kkkkkkk.','.kgcccck.','.kckkkck.','.kckwkck.','.kckkkck.','.kgcccck.','.kwwwwwk.','.kkkkkkk.'] :
      ['....k....','...kck...','..kcwck..','k.kccck.k','kg.kck.gk','.kgggggk.','...kgk...','...kck...','...kgk...','...kgk...','...kgk...','...kck...','...kgk...','...kgk...','...kgk...','...kgk...','....k....'];
    rows.forEach((row,j)=>[...row].forEach((c,i)=>{
      if (c!=='.') {g.fillStyle=palette[c];g.fillRect(x+i*scale,y+j*scale,scale,scale)}
    }));
  }
  function drawArmor(g,item,x,y,scale) {
    if (!item) return;
    const palette={k:'#251832',s:item.shadow,c:item.tint,w:'#fff5cd',g:'#eea53f'};
    const rows=['..kkk....kkk..','.kwcck..kccck.','kwccsckkcsccck','kccksccccskcck',
      'kskkwcggcckksk','kk.kwgcwgsk.kk','...kscggcck...','...kssccssk...',
      '...kggkkggk...','...kssggssk...','....kssssk....','.....kkkk.....'];
    rows.forEach((row,j)=>[...row].forEach((c,i)=>{
      if (c!=='.') { g.fillStyle=palette[c]; g.fillRect(x+i*scale,y+j*scale,scale,scale) }
    }));
  }
  return {drawArmor, catalog, inventory, equipped, roll, label, stats, hint, announce, draw};
})();
