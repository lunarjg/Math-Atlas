// Local RPG rewards. A catalog entry has one collectible per source and never stacks.
'use strict';
MA.loot = (() => {
  const levels = [1, 3, 6, 10, 15];
  // Weapons are rare: about one chapter win in twenty at the first tier. Bosses double it.
  const chances = [5, 4, 3, 2, 1];
  const colors = ['#90ebad', '#56daff', '#cd89ff', '#ff9763', '#ffe161'];
  const cache = new WeakMap();
  function catalog(cat) {
    if (cache.has(cat)) return cache.get(cat);
    const items = new Map();
    const areas=MA.world.areasFor(cat);
    function add(id, region, tier, bonus) {
      const area=bonus===3?'final':bonus===2?region.key:areas.find(a=>a.fields.includes(region.key)).key;
      const style=MA.relics.dropStyle(area,region?.key,bonus);
      items.set(id, {...style,id, region, tier, level:levels[tier], color:colors[tier],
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
    return [...new Set(list)].map(id=>catalog(cat).get(id)).filter(Boolean)
      .concat(MA.relics.owned(cat,p,'weapon')).sort((a,b)=>b.attack-a.attack);
  }
  const equipped = (cat,p) => inventory(cat,p).find(item=>item.id===p.weapon);
  // Elite odds affect the chapter roll only. Base rarity and regional rolls stay fixed.
  const chance=(item,elite)=>elite && item.id.startsWith('chapter.') ? 2*item.chance : item.chance;
  function roll(cat,p,source,random=Math.random,elite=false) {
    const item = catalog(cat).get(source);
    if (!item || !(random() < chance(item,elite)/100)) return {progress:p};
    const owned = inventory(cat,p);
    if (owned.includes(item)) return {progress:p,item,duplicate:true};
    return {progress:{...p,weapons:[...owned.filter(w=>!w.kind).map(w=>w.id),item.id]},item};
  }
  // Rarity reflects the existing chance per eligible win. It never changes the roll.
  const grade = item => [5,3,1,0.5].filter(limit=>item.chance<=limit).length;
  const gradeName = n => MA.lang.t(...[['일반','Common'],['고급','Fine'],['희귀','Rare'],['영웅','Epic'],['전설','Legendary']][n]);
  const label = MA.relics.label;
  const stats = item => label(item)+' · '+MA.lang.t('공격력 +','ATK +')+item.attack;
  // Drop previews use existing inventory IDs, including migrated regional gear.
  // Shop offers and equipped items never pass through the mystery display.
  function preview(item,p) {
    const have=!!(item.kind ? p.relics : p.weapons)?.includes(item.id);
    const tier=grade(item), rarity=gradeName(tier);
    const type=item.kind==='armor' ? MA.lang.t('방어구','Armor') : MA.lang.t('무기','Weapon');
    const name=have ? label(item) : type+' ???';
    const text=have ? (item.kind==='armor' ? name+MA.lang.t(' · 피해 −',' · Damage −')+item.reduction+'%' : stats(item)) : name;
    const icon=()=>have ? MA.sprites.icon(item) : MA.ui.h('span',{class:'mystery','aria-hidden':'true','data-tier':String(tier)},
      MA.sprites.icon(item,true));
    return {have,name,text,rarity,icon};
  }
  function hint(cat,source,p) {
    const item=catalog(cat).get(source), gear=preview(item,p);
    return MA.lang.t('권장 Lv ','Suggested Lv ')+item.level+' · '+gear.text+' · '+gear.rarity+' · '+MA.lang.t('드롭 ','Drop ')+item.chance+'%';
  }
  function collectionCount(cat,p) {
    const have=inventory(cat,p).length+MA.bosses.account(cat,p).owned.length;
    const total=catalog(cat).size+MA.relics.sets(cat).reduce((n,s)=>n+s.rewards.length,0)+MA.bosses.offers.length;
    return have+'/'+total;
  }
  function discovery(item) {
    const A=MA.app, h=MA.ui.h, t=MA.lang.t;
    const armor=item.kind==='armor', slot=armor?'armor':'weapon';
    const title=item.kind ? t('지역 드롭','Regional drop') : t('무기 획득','Weapon found');
    const info=armor ? label(item)+t(' · 피해 −',' · Damage −')+item.reduction+'%' : stats(item);
    const equip=h('button',{type:'button',class:'px-btn','data-equip-drop':item.id,onclick:()=>{
      if(!preview(item,A.progress).have || A.progress[slot]===item.id) return;
      const next=armor ? MA.bosses.equip(A.cat,A.progress,item.id) : {...A.progress,weapon:item.id};
      if(next===A.progress || !A.setProgress(next)) return;
      for(const button of document.querySelectorAll('#dialogWrap [data-equip-drop]')) {
        if(button.dataset.slot!==slot) continue;
        button.disabled=button===equip;
        button.textContent=button===equip?t('장착 중','Equipped'):t('장착','Equip');
      }
    },'data-slot':slot},t('장착','Equip'));
    return h('div',{class:(item.kind?'relic-prize':'loot-drop')+' discovery'},MA.sprites.icon(item),
      h('div',null,h('small',null,title+' · '+gradeName(grade(item))),h('div',null,info)),equip);
  }

  // Build the reveal only for new items, after the caller has saved the roll.
  function prize(message,drop,regional) {
    const items=[drop.duplicate ? null : drop.item,regional].filter(Boolean);
    const duplicate=drop.duplicate ? MA.ui.h('p',{class:'loot-drop'},MA.lang.t('이미 보유 중 · ','Already owned · ')+label(drop.item)) : null;
    const record=items.length ? MA.ui.h('small',{class:'discovery-count'},
      MA.lang.t('자동 보관 완료 · 도감 ','Stored · Collection ')+collectionCount(MA.app.cat,MA.app.progress)) : null;
    return {items,message:[message,duplicate,record,items.map(discovery)]};
  }
  function draw(g,item,x,y,scale) {
    if(item) MA.sprites.blit(g,MA.sprites.weapon(item),x-2*scale,y-5*scale,21*scale,21*scale);
  }
  function drawArmor(g,item,x,y,scale) {
    if(item) MA.sprites.blit(g,MA.sprites.armor(item),x-4*scale,y-3*scale,22*scale,18*scale);
  }
  return {grade,gradeName,drawArmor, catalog, inventory, equipped, roll, chance, label, stats, preview, hint, prize, draw,collectionCount};
})();
