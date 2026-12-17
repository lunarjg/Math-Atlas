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
  // The novice blade: every account's first valid chapter clear unlocks it, once. Saves from
  // before it existed own it already if they have such a clear; a later undo keeps it, because
  // the first clear also writes it into the weapon list.
  let novice = null;
  const starter = () => novice ??= Object.freeze({...MA.relics.dropStyle('tutorial','calculus',0), shape:'blade',
    id:'starter', title:['초보 모험가의 검','Novice blade'], region:null, tier:0, level:1, color:colors[0], chance:0, attack:2});
  const ownsStarter = (cat,p) => (Array.isArray(p.weapons) && p.weapons.includes('starter')) || MA.bosses.validClears(cat,p) > 0;
  function inventory(cat,p) {
    const list = Array.isArray(p.weapons) ? p.weapons : [];
    return [...new Set(list)].map(id=>catalog(cat).get(id)).filter(Boolean)
      .concat(MA.relics.owned(cat,p,'weapon'), ownsStarter(cat,p) ? [starter()] : []).sort((a,b)=>b.attack-a.attack);
  }
  // Record the novice blade on the account's first valid clear (no change once it is owned).
  function grantStarter(cat,before,after) {
    if (ownsStarter(cat,before) || !ownsStarter(cat,after)) return {progress:after};
    const list = Array.isArray(after.weapons) ? after.weapons : [];
    return {progress:{...after,weapons:[...list,'starter']},item:starter()};
  }
  const equipped = (cat,p) => inventory(cat,p).find(item=>item.id===p.weapon);
  function roll(cat,p,source,random=Math.random) {
    const item = catalog(cat).get(source);
    if (!item || !(random() < item.chance/100)) return {progress:p};
    const owned = inventory(cat,p);
    if (owned.includes(item)) return {progress:p,item,duplicate:true};
    return {progress:{...p,weapons:[...owned.filter(w=>!w.kind).map(w=>w.id),item.id]},item};
  }
  const label = MA.relics.label;
  const stats = item => label(item)+' · '+MA.lang.t('공격력 +','ATK +')+item.attack;
  function hint(cat,source) {
    const item = catalog(cat).get(source);
    return MA.lang.t('권장 Lv ','Suggested Lv ')+item.level+' · '+stats(item)+' · '+MA.lang.t('드롭 ','Drop ')+item.chance+'%';
  }
  function announce(drop) {
    if (!drop.item) return null;
    return MA.ui.h('p',{class:'loot-drop'},MA.sprites.icon(drop.item),drop.duplicate ? MA.lang.t('이미 보유 중 · ','Already owned · ') :
      MA.lang.t('무기 획득! 장비에서 착용 · ','Weapon found! Equip at home · '),stats(drop.item));
  }

  // Build the reveal only for new items, after the caller has saved the roll.
  function prize(message,drop,regional) {
    const items=[drop.duplicate ? null : drop.item,regional].filter(Boolean);
    return {items,message:[message,announce(drop),regional ?
      MA.ui.h('p',{class:'relic-prize'},MA.sprites.icon(regional),
        MA.lang.t('지역 드롭 · ','Regional drop · ')+label(regional)+' · '+regional.chance+'%') : null]};
  }
  function draw(g,item,x,y,scale) {
    if(item) MA.sprites.blit(g,MA.sprites.weapon(item),x-2*scale,y-5*scale,21*scale,21*scale);
  }
  function drawArmor(g,item,x,y,scale) {
    if(item) MA.sprites.blit(g,MA.sprites.armor(item),x-4*scale,y-3*scale,22*scale,18*scale);
  }
  return {drawArmor, catalog, starter, grantStarter, inventory, equipped, roll, label, stats, hint, prize, draw};
})();
