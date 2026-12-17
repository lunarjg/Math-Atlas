// The lodge is the first stop after the title. The existing map stays mounted behind it.
'use strict';
MA.hub = (() => {
  const { h } = MA.ui;
  const t = (ko,en) => MA.lang.t(ko,en);

  // A hand-drawn, low-resolution study overlooking a moonlit mountain pass.
  // A room drawing that swaps itself for a fresh one once the pixel character arrives.
  function liveRoom(A) {
    const scene=room(A,()=>{ if(scene.isConnected) scene.replaceWith(liveRoom(A)) });
    return scene;
  }
  function room(A, relook) {
    const canvas = h('canvas',{width:240,height:92,class:'lodge', 'aria-hidden':'true'});
    const g = canvas.getContext('2d');
    g.imageSmoothingEnabled = false;
    const fill = (x,y,w,height,c) => { g.fillStyle=c; g.fillRect(x,y,w,height) };
    const ink='#21172a', wood='#754037', trim='#bc7d47', brass='#f7bf5b', glow='#fff6bc';
    fill(0,0,240,92,ink);
    for (let x=0;x<240;x+=8) {
      fill(x,0,7,72,x%16?'#50303a':'#613737');
      fill(x,0,1,72,wood);
    }
    // Window, moon, stars, distant ridges.
    const sky = g.createLinearGradient(0,0,0,69);
    sky.addColorStop(0,'#151738'); sky.addColorStop(.6,'#435891'); sky.addColorStop(1,'#ce86a7');
    fill(75,0,90,69,sky);
    for (let i=0;i<58;i++) fill(75+i*41%88,(i*i*7+i*5)%48,1,1,i%3?'#8a9ecc':'#fff8dc');
    for (let j=-8;j<=8;j++) {
      const w=Math.floor(Math.sqrt(75-j*j));
      fill(140-w,19+j,w*2,1,glow);
    }
    for (let x=75;x<165;x++) {
      const y = Math.round(46+7*Math.sin(x/6)+2*Math.sin(x/2));
      fill(x,y,1,67-y,'#373967');
      const front = Math.round(54+4*Math.cos(x/4));
      fill(x,front,1,68-front,'#22234a');
    }
    for (const x of [77,82,91,95,149,156,161]) {
      for(let y=0;y<16;y++) {
        const w=Math.floor((y%6+y/3)/2);
        fill(x-w,42+x%8+y,2*w+1,1,'#191d38');
      }
    }
    for (const x of [76,103,135,162]) { fill(x,0,3,66,ink);fill(x,0,1,66,trim) }
    for (const y of [31,63]) { fill(73,y,94,4,ink);fill(73,y,94,1,trim) }
    for (let i=0;i<8;i++) for (const x of [74+i*3,163-i*3]) fill(x,0,4,16-i*2,ink);
    // Compass construction: a regular hexagon and two inscribed equilateral triangles.
    const point = (a,r) => [120+Math.cos(a)*r,35+Math.sin(a)*r];
    function path(points, color, width) {
      g.beginPath();
      for (const [x,y] of points) g.lineTo(x,y);
      g.strokeStyle=color;g.lineWidth=width;g.stroke();
    }
    for (const radius of [30,32]) {
      g.beginPath();g.arc(120,35,radius,0,Math.PI*2);
      g.strokeStyle=radius===30?'#ffe8a9ba':'#ffdb8175';g.lineWidth=0.55;g.stroke();
    }
    for(let i=0;i<60;i++) {
      const a=i*Math.PI/30;
      path([point(a,32),point(a,i%5?31:29)],'#fff5bad9',.55);
    }
    const vertices=Array.from({length:6},(_,i)=>point(Math.PI*i/3,30));
    for(let i=0;i<6;i++) {
      path([vertices[i],vertices[(i+2)%6]],'#fff2c19c',.52);
      const [x,y]=vertices[i];
      fill(Math.round(x)-1,Math.round(y)-1,3,3,brass);
      fill(Math.round(x),Math.round(y),1,1,glow);
    }
    // Bookcases, suspended lamps and their pools of light.
    for (const x of [3,177]) {
      fill(x,0,60,73,ink);
      for(let j=0;j<4;j++) {
        const y=16+j*17;
        for(let i=0;i<13;i++) {
          const height=7+(i*13+x+j*4)%7, bx=x+4+i*4;
          fill(bx,y-height,3,height,['#915255','#396065','#ac6840','#52354a','#575486'][(i*3+j+x)%5]);
          fill(bx,y-height+2,3,1,i%2?trim:'#dbb580');
        }
        fill(x,y,60,3,wood); fill(x,y,60,1,trim);
      }
      for (const post of [x,x+57]) { fill(post,0,3,72,wood);fill(post,0,1,72,trim) }
    }
    for (const x of [68,171]) {
      const light=g.createRadialGradient(x,29,1,x,29,41);
      light.addColorStop(0,'#ffa731ba');light.addColorStop(1,'#ec6e1900');
      fill(x-41,0,82,70,light);
      fill(x,0,1,20,brass);
      fill(x-5,20,11,16,ink); fill(x-4,22,9,12,brass);fill(x-2,23,5,10,glow);
      fill(x-6,20,13,1,brass);fill(x-4,36,9,1,brass);
    }
    for (let y=70;y<92;y+=5) for(let x=-(y%2)*20;x<240;x+=40) {
      fill(x,y,39,4,wood);fill(x,y,39,1,'#a45e40');
    }
    for(let y=0;y<20;y++) {
      const w=39+y*2;
      fill(120-w,72+y,w*2,1,'#832f39');
      fill(121-w,72+y,3,1,brass);fill(116+w,72+y,3,1,brass);
      if(y===2 || y===17) fill(120-w,72+y,w*2,1,trim);
    }
    fill(101,80,38,3,'#4b2031');
    // The chosen pixel character, twice its size and standing on the rug, without worn gear.
    // Until it has loaded the rug stays empty, and the room is redrawn on arrival.
    const look=MA.pixelArt.player(MA.character.look(A.progress),'south',relook);
    if(look) MA.sprites.blit(g,look,120-look.width,81-2*look.height,2*look.width,2*look.height);
    return canvas;
  }

  // Extend the room in world pixels, keeping the avatar undistorted on tall and wide screens.
  function backdrop(A) {
    const canvas=h('canvas',{class:'hub-world','aria-hidden':'true'});
    let scene=room(A,relook);
    function relook() { scene=room(A); paint() }
    function paint() {
      if (!canvas.isConnected || !canvas.clientHeight) return;
      const phone=matchMedia('(max-width:700px)').matches;
      const H=canvas.height=phone?286:214;
      const W=canvas.width=Math.ceil(H*canvas.clientWidth/canvas.clientHeight/2)*2;
      const cx=W/2, y=phone?71:53, floor=y+70;
      const g=canvas.getContext('2d');
      g.imageSmoothingEnabled=false;
      const fill=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
      const ink='#1c1424', deep='#321e2b', plank='#653437', edge='#a55c3b', gold='#eabb68';
      fill(0,0,W,H,ink);
      for(let x=0;x<W;x+=10) {
        fill(x,0,9,floor,plank);
        fill(x,0,1,floor,edge);
      }
      for(let shift=-1;shift<=1;shift+=2) {
        for(let offset=0;offset<W/2;offset+=64) {
          const x=shift<0?cx-180-offset:cx+120+offset;
          g.drawImage(scene,2,0,62,70,x,y,64,70);
        }
      }
      // Timbers and banners above the shelves.
      for(let x=cx-24* Math.ceil(W/48);x<W;x+=24) {
        fill(x,0,23,y,deep); fill(x+1,0,1,y,plank);
      }
      for(const x of [cx-103,cx+74]) {
        for(let i=0;i<29;i++) {
          const height=y-7-Math.abs(i-14);
          fill(x+i,0,1,height,'#822e3e');
          fill(x+i,height-3,1,2,gold);
        }
        const glyph=x<cx ?
          ['.........','..#######','.########','..#..#...','..#..#...','..#..#...','..#..#..#','.##..####','.##...##.'] :
          ['#########','##.....##','.##......','..##.....','...##....','..##.....','.##......','##.....##','#########'];
        glyph.forEach((row,j)=>[...row].forEach((c,i)=>{if(c==='#')fill(x+5+i*2,8+j*2,2,2,gold)}));
      }
      for(const top of [0,y-6]) {
        fill(0,top,W,6,ink);fill(0,top+1,W,3,plank);fill(0,top+1,W,1,edge);
      }
      for(let x=0;x<W;x+=13) fill(x,y-4,2,1,gold);
      for(let row=0;row<H-floor;row+=6) {
        for(let x=-20*(row%12?1:0);x<W;x+=40) {
          fill(x,floor+row,39,5,plank);fill(x,floor+row,39,1,edge);
          fill(x+5,floor+row+3,14,1,'#79413b');
        }
      }
      for(let j=2;j<H-floor;j++) {
        const w=Math.min(39+(j-2)*2,82+Math.floor(j/2));
        fill(cx-w,floor+j,2*w,1,'#7d2b3f');
        for(const d of [-1,1]) {
          fill(cx+d*(w-4),floor+j,3,1,gold);
          fill(cx+d*(w-11),floor+j,1,1,'#bf6845');
          if(j%8===0) fill(cx+d*(w-17),floor+j,3,3,'#bf6845');
        }
      }
      g.drawImage(scene,0,0,240,90,cx-120,y,240,90);
      // Slates on both sides of the room, in the space beyond the banners.
      if (W>324) for(const side of [-1,1]) {
        const x=cx+side*133;
        fill(x-24,9,48,31,ink);fill(x-23,10,46,29,edge);fill(x-22,11,44,27,'#193840');
        fill(x-19,25,38,1,'#739087'); fill(x,13,1,23,'#739087');
        for(let i=-18;i<=18;i++) {
          const dy=side<0?Math.round(7*Math.sin(i*Math.PI/12)):Math.round(i*i/12-7);
          if (Math.abs(dy)<12) fill(x+i,25-dy,1,side<0?1:2,'#fff1bd');
        }
        fill(x+10,37,6,1,'#fda796');
      }
      // In the foreground, piles of books, brass candle holders and a pair of reading desks.
      for(const side of [-1,1]) {
        g.save();
        if(side===1) { g.translate(W,0); g.scale(-1,1) }
        const top=H-33, width=Math.floor(W*.24);
        fill(0,top,width,H-top,ink);fill(0,top+1,width-2,9,edge);
        fill(0,top+3,width-2,6,plank);fill(0,top+11,width,2,gold);
        fill(0,top+15,width-7,18,deep);fill(width-12,top+14,4,19,plank);
        for(let j=0;j<4;j++) {
          const x=width-45+j%2*4, yy=top-5*j;
          fill(x,yy,22,6,ink);fill(x+1,yy+1,20,4,['#519394','#a9493a','#674680','#355583'][j]);
          fill(x+3,yy+2,16,2,'#edd497');
        }
        const x=width-13;
        fill(x-6,top+2,13,2,gold);fill(x-1,top-7,3,10,edge);
        fill(x-5,top-9,11,3,gold);fill(x-2,top-19,5,10,'#ffe09b');
        const light=g.createRadialGradient(x,top-24,0,x,top-24,27);
        light.addColorStop(0,'#ffb342a6');light.addColorStop(1,'#ff8f1000');
        fill(x-27,top-51,54,54,light);fill(x-1,top-25,3,5,'#fff7b6');
        g.restore();
      }
    }
    requestAnimationFrame(paint);
    return canvas;
  }

  const itemName = item => item.area && item.kind==='armor' ? MA.relics.label(item) : t(item.ko,item.en);
  const money = item => item.gold + t(' 골드',' Gold') + (item.diamonds ? ' + ' + item.diamonds + ' ◆' : '');
  const balance = wallet => h('div',{class:'purse',role:'status'},
    h('span',null,t('보유 재화','Balance')),h('strong',null,wallet.gold+t(' 골드',' Gold')),
    h('strong',null,wallet.diamonds+t(' 다이아',' Diamonds')));
  const mitigation = item => t('피해 −','Damage −')+item.reduction+'%';
  const armorIcon=MA.sprites.icon;
  function armorButton(A,item) {
    const equipped=A.progress.armor===item.id;
    return h('button',{type:'button',class:'px-btn armor-choice','aria-pressed':String(equipped),
      'data-armor':item.id,onclick:()=>{
        A.setProgress(MA.bosses.equip(A.cat,A.progress,equipped?null:item.id));
        document.querySelector('[data-armor="'+item.id+'"]')?.focus();
      }},armorIcon(item),h('span',null,itemName(item),h('small',null,mitigation(item))),
      equipped?t('해제','Remove'):t('장착','Equip'));
  }
  function shop(A) {
    const B=MA.bosses, {owned,wallet}=B.account(A.cat,A.progress);
    async function buy(item) {
      if (document.getElementById('dialogWrap')) return;
      const ok=await MA.ui.confirmBox(itemName(item),
        t(money(item)+'를 사용해 구매할까요? 구매 후 장착할 수 있어요.',
          'Spend '+money(item)+'? You can equip this after purchase.'),t('구매','Buy'));
      if (!ok) return;
      const next=B.buy(A.cat,A.progress,item.id);
      if (next===A.progress) return;
      if (!A.setProgress(next)) return;
      document.querySelector('[data-armor="'+item.id+'"]')?.focus();
      MA.ui.toast(t('구매 완료','Purchased'),itemName(item)+' · '+mitigation(item));
    }
    return [h('h2',{tabindex:'-1'},t('장비 상점','Equipment shop')),balance(wallet),
      h('div',{class:'offer-list'},B.offers.map(item=>{
        if (owned.includes(item)) return armorButton(A,item);
        const canBuy=B.affordable(wallet,item);
        return h('div',{class:'armor-offer'},armorIcon(item),
          h('div',null,h('strong',null,itemName(item)),h('small',null,mitigation(item)),h('small',null,money(item))),
          h('button',{type:'button',class:'px-btn'+(canBuy?' primary':''),'data-buy':item.id,
            'aria-label':itemName(item)+' · '+money(item),disabled:!canBuy,onclick:()=>buy(item)},
            canBuy?t('구매','Buy'):t('부족','Need more')));
      }))];
  }
  const crit = stats => t('치명타 ','Crit ')+Math.round(stats.critChance*100)+'% ×'+Number(stats.critMultiplier.toFixed(2));
  function masteryList(A) {
    return h('details',{class:'mastery-list'},h('summary',null,t('대륙별 무기 숙련도','Weapon mastery by region')),
      MA.world.areasFor(A.cat).map(area=>{
        const stats=MA.bosses.mastery(area,A.progress);
        return h('div',{'data-area':area.key},h('strong',null,itemName(area)+' '+stats.mastery+'/'+area.fields.length),
          h('small',null,t('공격력 +','ATK +')+(stats.attack-20)+' · '+crit(stats)));
      }));
  }

  // Regional collection: each region's eight set pieces and its continent weapon, how many are
  // owned, and for a missing piece the way to earn it (from the existing need and drop rate).
  function itemInfo(item) {
    const skill=MA.combat.weaponSkill(item);
    return MA.loot.gradeName(MA.loot.grade(item))+(skill?' · '+MA.battleUI.skillName(skill):'');
  }
  function skillHelp(item) {
    const skill=MA.combat.weaponSkill(item);
    const effect=skill && MA.battleUI.skillText(skill,false);
    return h('small',{class:'skill-help'},itemInfo(item),!skill ? '' : skill==='ward' ? ' · '+effect
      : ' · '+t('던전 ','Dungeon ')+effect+' · '+t('보스 ','Boss ')+MA.battleUI.skillText(skill,true));
  }
  // Link to an existing entry button, never bypass a gate or start a timed battle here.
  function sourceLink(A,set,item) {
    const link=(label,go)=>h('button',{type:'button',class:'px-link loot-source','data-source':item.id,onclick:go},label+'  ›');
    const locked=h('small',null,t('지역 잠김','Region locked'));
    const [kind,key]=item.id.split('.');
    if (['field','continent','final'].includes(kind)) {
      const field=kind==='field'?key:set.area.fields.find(k=>!A.map.unexploredLand(k));
      if (!field || A.map.unexploredLand(field)) return locked;
      const info=MA.bosses.inspect(A.cat,A.progress,kind,key);
      return link(info.ready?t('보스 보기','View boss'):t('해금 조건','Requirements'),()=>{
        A.openField(field);
        MA.ui.showFieldTab(field,'boss');
        const card=document.querySelector('[data-boss="'+item.id+'"]');
        card.open=true;
        card.querySelector('summary').focus();
      });
    }
    const eligible=set.books.filter(b=>A.map.canRead(b.id) && (kind!=='chapter'||b.primary===key));
    if (!eligible.length) return locked;
    // Prefer new clears for regional thresholds, then replays if all playable stages are done.
    let book=eligible.find(b=>A.map.books.get(b.id).playable);
    const replay=!book;
    if (replay) book=eligible.find(b=>b.stages.some(s=>MA.challenge.ready(b.id,s.n)));
    if (!book) return h('small',null,t('전투 준비 중','Battles pending'));
    const stage=replay?book.stages.find(s=>MA.challenge.ready(book.id,s.n)):A.map.books.get(book.id).playable;
    const label=stage.label || stage.n;
    return link(book.title+' · '+t(label+'장','Ch. '+label)+(replay?t(' 재도전',' replay'):''),()=>{
      A.openBook(book.id);
      const target=document.querySelector('[data-'+(replay?'replay':'stage')+'="'+stage.n+'"]');
      target?.focus();
      target?.scrollIntoView({block:'center'});
    });
  }
  function collectionRow(A,set,title,items) {
    const detail=h('div',{class:'collection-detail','aria-live':'polite'});
    const count=MA.relics.count(set,A.progress);
    let have=0;
    const cells=items.map(item=>{
      const gear=MA.loot.preview(item,A.progress);
      if(gear.have) have++;
      const source=item.id.startsWith('continent.') ? t('대륙 보스','Continent boss') :
        item.id.startsWith('field.') ? t('분야 보스','Field boss') :
        item.need>count ? t('추가 클리어 '+(item.need-count)+'장','Clear '+(item.need-count)+' more chapters') :
        t('챕터 승리','Chapter victory');
      const how=[gear.have?t('보유 중','Owned'):gear.rarity,source,item.chance+'%'].join(' · ');
      return h('button',{type:'button',class:'collection-cell','data-item':item.id,
        'data-owned':String(gear.have),'aria-label':gear.name+' · '+how,
        onclick:()=>detail.replaceChildren(h('strong',null,gear.text),' · '+how,
          ...(gear.have?[skillHelp(item)]:[]),sourceLink(A,set,item))},gear.icon());
    });
    return h('details',{class:'collection-area','data-area':set.area.key},
      h('summary',null,title,h('strong',null,have+'/'+items.length)),
      h('div',{class:'collection-grid'},cells),detail);
  }
  function fieldCollection(A,key) {
    const set=MA.relics.sets(A.cat).find(s=>s.area.fields.includes(key));
    if(!set) return null;
    const weapons=MA.loot.catalog(A.cat);
    return h('div',{class:'field-collection'},
      collectionRow(A,set,t('분야 무기','Field weapons'),[weapons.get('chapter.'+key),weapons.get('field.'+key)]),
      ...['weapon','armor'].map(kind=>collectionRow(A,set,kind==='weapon'?t('지역 공용 무기','Regional weapons'):t('지역 공용 방어구','Regional armor'),
        set.rewards.filter(i=>i.kind===kind))));
  }
  function collection(A) {
    const weapons=MA.loot.catalog(A.cat);
    // Only regions the player has reached; sealed regions stay unlisted.
    const rows=MA.relics.sets(A.cat).filter(set=>set.area.fields.some(f=>!A.map.unexploredLand(f))).map(set=>{
      const items=[...set.rewards,weapons.get('continent.'+set.area.key)].filter(Boolean);
      return collectionRow(A,set,itemName(set.area),items);
    });
    return h('section',{class:'collection',id:'gearCollection'},h('h3',null,t('지역 수집','Regional collection')),...rows);
  }
  // Drawn art first; the encounter's pixel art replaces it as soon as it has loaded.
  function portrait(enemy) {
    const face=h('canvas',{'aria-hidden':'true',class:'beast-icon','data-enemy':enemy.id});
    const draw=img=>{
      face.width=img.width;face.height=img.height;
      const g=face.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,0,0);
      face.dataset.pixel=String(MA.bestiary.pixel(img));
    };
    draw(MA.bestiary.art(enemy));
    MA.pixelArt.enemy(enemy.id,draw);
    return face;
  }
  function trophy(A,enemy,item) {
    const gear=MA.loot.preview(item,A.progress);
    return h('div',{class:'enemy-trophy'},portrait(enemy),
      h('div',null,h('strong',null,MA.bestiary.name(enemy)),h('small',null,MA.loot.hint(A.cat,item.id,A.progress)),gear.have && skillHelp(item)),
      gear.icon());
  }
  function folio(A) {
    const sets=MA.relics.sets(A.cat);
    let key='tutorial', drops=false;
    A.openPanel(()=>{
      const body=h('div',{id:'folioBody'});
      const menu=h('select',{id:'folioRegion','aria-label':t('지역','Region'),
        onchange:e=>{key=e.target.value;render()}},
        sets.map(({area})=>h('option',{value:area.key,selected:key===area.key},itemName(area))));
      const tabs=[t('지역 보상','Region rewards'),t('몬스터 드롭','Monster drops')].map((text,i)=>
        h('button',{type:'button',class:'px-btn',id:i?'folioDrops':'folioRewards',
          onclick:()=>{drops=!!i;render()}},text));
      const items=MA.loot.catalog(A.cat);
      const all=MA.bestiary.list(A.cat);
      const owned=new Set([...MA.loot.inventory(A.cat,A.progress),...MA.bosses.account(A.cat,A.progress).owned].map(i=>i.id));
      function render() {
        tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(!!i===drops)));
        const set=sets.find(s=>s.area.key===key);
        const count=MA.relics.count(set,A.progress);
        const enemies=all.filter(e=>e.area===key && e.kind==='monster');
        const residents=h('div',{class:'residents'},enemies.map(e=>
          h('div',null,portrait(e),h('small',null,MA.bestiary.name(e)))));
        if(!drops) {
          const detail=h('div',{class:'relic-detail','aria-live':'polite'});
          const choices=set.rewards.map(item=>{
            const gear=MA.loot.preview(item,A.progress), have=gear.have;
            const btn=h('button',{class:'relic-cell',type:'button','data-relic':item.id,
              'aria-label':[gear.name,gear.rarity,item.chance+'%'].join(' · '),'data-owned':String(have),onclick:()=>pick(item)},
              gear.icon(),h('small',null,(have?'✓ ':'')+item.chance+'%'));
            return btn;
          });
          function pick(item) {
            choices.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.relic===item.id)));
            const gear=MA.loot.preview(item,A.progress);
            detail.replaceChildren(gear.icon(),h('div',null,
              h('strong',null,gear.text),!gear.have && h('small',null,gear.rarity+' · '+item.chance+'%'),
              h('small',null,owned.has(item.id)?t('보유 중 · 장비에서 장착','Owned · Equip in Equipment'):
                item.need>count ? t('추가 클리어 '+(item.need-count)+'장','Clear '+(item.need-count)+' more chapters') :
                t('챕터 승리 시 획득 가능','Drops on chapter wins')),gear.have && skillHelp(item),sourceLink(A,set,item)));
          }
          pick(set.rewards.find(i=>!owned.has(i.id))||set.rewards.at(-1));
          body.replaceChildren(residents,h('h3',null,t('지역 보상','Region rewards')+' · '+set.rewards.filter(i=>owned.has(i.id)).length+'/8'),
            h('p',null,t('완료 '+count+'장 · 새 장을 깨면 드롭 후보가 늘어요. 재도전에서도 획득할 수 있어요.',
              count+' cleared · New clears unlock more drops. Replays also roll for gear.')),
            h('div',{class:'relic-grid'},choices),detail);
        } else {
          const rows=[];
          for(const field of set.area.fields) {
            const item=items.get('chapter.'+field);
            const playable=!A.map.unexploredLand(field)&&set.books.some(b=>b.primary===field&&b.stages.some(s=>MA.challenge.ready(b.id,s.n)));
            const gear=MA.loot.preview(item,A.progress);
            rows.push(h('h3',null,itemName(item.region)),h('div',{class:'relic-detail'},gear.icon(),
              h('div',null,h('strong',null,gear.text),h('small',null,
                (gear.have?'✓ ':gear.rarity+' · ')+(playable?t('챕터 승리 · ','Chapter victory · ')+item.chance+'%':t('챕터 전투 준비 중','Chapter battles pending'))),gear.have && skillHelp(item),sourceLink(A,set,item))));
            rows.push(bossRow('field',field));
          }
          function bossRow(kind,id) {
            const info=MA.bosses.inspect(A.cat,A.progress,kind,id);
            const enemy=all.find(e=>e.id===info.bossId);
            return h('section',{class:'folio-boss','data-foe':info.bossId},
              h('small',null,(kind==='field'?t('분야 보스','Field boss'):kind==='final'?t('최종 보스','Final boss'):t('지역 보스','Region boss'))+
                ' · '+(info.won?t('정복','Conquered'):info.ready && (kind!=='field'||!A.map.unexploredLand(id))?t('도전 가능','Ready'):t('잠김','Locked'))+
                (owned.has(info.bossId)?t(' · 무기 보유',' · Weapon owned'):'')),
              trophy(A,enemy,items.get(info.bossId)),sourceLink(A,set,items.get(info.bossId)));
          }
          body.replaceChildren(residents,...rows,bossRow('continent',key),bossRow('final'));
        }
      }
      render();
      return [h('h2',{tabindex:'-1'},t('탐험 도감','Field guide')),
        h('div',{class:'folio-heading'},menu,h('strong',null,t('장비 ','Gear ')+MA.loot.collectionCount(A.cat,A.progress))),
        h('div',{class:'folio-tabs'},tabs),body];
    },true);
  }

  function equipment(A) {
    const weapons=MA.loot.inventory(A.cat,A.progress), active=MA.loot.equipped(A.cat,A.progress);
    const {owned,wallet}=MA.bosses.account(A.cat,A.progress);
    const stats=MA.bosses.loadout(A.cat,A.progress);
    return [h('h2',{tabindex:'-1'},t('장비','Equipment')),liveRoom(A),
      h('div',{class:'gear-links'},h('button',{id:'gearShop',type:'button',class:'px-btn shop-link',onclick:()=>A.openPanel(()=>shop(A),true)},
        t('장비 상점','Equipment shop'),h('strong',null,wallet.gold+' G · '+wallet.diamonds+' ◆  ›')),
      h('button',{id:'gearGuide',type:'button',class:'px-btn shop-link',onclick:()=>folio(A)},
        t('탐험 도감','Field guide'),h('small',null,t('몬스터 · 장비  ›','Monsters · gear  ›')))),
      h('h3',null,t('보스전 능력치','Boss stats')),
      h('p',{id:'gearStats'},t('무기 보너스 +','Weapon bonus +')+(stats.attack-20)+' · '+crit(stats)+' · '+t('받는 피해 ','Damage taken ')+stats.loss),
      stats.area?h('small',null,itemName(stats.area)+t(' 숙련도 ',' mastery ')+stats.mastery+'/'+stats.area.fields.length):null,
      masteryList(A),
      collection(A),
      h('h3',null,t('방어구','Armor')),
      owned.length?h('div',{class:'gear-list'},owned.map(item=>armorButton(A,item))):h('small',null,t('아직 없어요.','None yet.')),
      h('h3',null,t('무기','Weapons')),
      weapons.length ? h('div',{class:'gear-list'},weapons.map(item=>h('button',{type:'button',class:'px-btn weapon-choice',
        'data-weapon':item.id,'aria-pressed':String(item===active),onclick:()=>{
          A.setProgress({...A.progress,weapon:item===active?null:item.id});
          document.querySelector('[data-weapon="'+item.id+'"]')?.focus();
        }},MA.sprites.icon(item),h('span',null,MA.loot.stats(item),
        item===active?t(' · 해제',' · Remove'):t(' · 장착',' · Equip'),skillHelp(item))))) :
        h('small',null,t('아직 없어요.','None yet.')),
      h('h3',null,t('칭호','Title')),MA.ui.titlePicker(A)];
  }

  // Newest first. Each new entry needs a stable ID for the local unread marker.
  function nextSkill(level) {
    const entry=Object.entries(MA.combat.unlocks).find(([,at])=>at>level);
    return entry?t('다음 ','Next ')+'Lv.'+entry[1]+' '+MA.battleUI.skillName(entry[0])+' ›':t('기술 모두 해금 ›','All skills unlocked ›');
  }
  function skillPanel(A) {
    const lv=A.map.level.level, weapon=MA.loot.equipped(A.cat,A.progress);
    return [h('h2',null,t('전투 기술','Battle skills')),
      h('p',null,t('전투마다 한 번, 답을 제출하기 전에 기술을 고르세요. 선택한 기술을 다시 누르면 취소돼요.',
        'Choose one skill per battle before submitting an answer. Tap it again to cancel.')),
      ...Object.entries(MA.combat.unlocks).map(([id,at])=>h('section',{class:'skill-entry'},
        h('strong',null,lv>=at?'✓ ':'','Lv.'+at+' · '+MA.battleUI.skillName(id)),
        h('small',null,id==='rhythm'?t('3연속 정답마다 자동으로 HP 회복 · 던전 +1, 보스 +10','Every 3 hits, automatically heal 1 HP in dungeons or 10 against bosses')
          : t('던전 ','Dungeon ')+MA.battleUI.skillText(id,false)+' · '+t('보스 ','Boss ')+MA.battleUI.skillText(id,true)))),
      h('h3',null,t('무기 기술','Weapon skill')),
      weapon?skillHelp(weapon):t('무기를 장착하면 기술 선택지가 하나 더 생겨요.','Equip a weapon to add a skill choice.'),
      h('button',{class:'px-btn',type:'button',onclick:()=>folio(A)},t('탐험 도감','Field guide'))];
  }
  const notices = [
    {id:'battle-skills-v03', date:'2026-12-17', title:['v0.3 · 전투 기술과 몬스터 특성','v0.3 · Battle skills and monster traits'],
      lines:[
        ['레벨 옆에서 다음 기술을 확인하세요. 무기를 바꾸면 전투에서 쓸 수 있는 기술도 달라져요.',
         'See your next unlock beside your level. Switch weapon types to change your skill options.'],
        ['위험 표시가 뜨면 오답 피해가 커져요. 기술을 쓸 타이밍을 고르세요.',
         'Danger means a miss costs extra HP. Choose when to spend your skill.'],
        ['도감에서 원하는 장비를 얻을 수 있는 책과 보스를 찾아보세요.',
         'Find the book or boss that drops your target gear in the field guide.']
      ]},
    {id:'short-battles-v02', date:'2026-12-17', title:['v0.2 · 짧은 던전과 보스 전술','v0.2 · Shorter dungeons and boss tactics'],
      lines:[
        ['처음에는 서로 다른 다섯 문제를 맞히면 승리해요. 오답만 뒤로 돌아가요.',
         'Win your first clear with five distinct correct answers. Only missed questions return.'],
        ['이미 깬 장은 공격력에 따라 정답 2~4개로 다시 깰 수 있어요. 첫 XP와 골드는 한 번만 받아요.',
         'Replays take 2–4 correct answers based on attack. XP and gold are awarded only on the first clear.'],
        ['미적분학 보스의 HP가 절반이 되면 강공이나 방어를 골라 보세요. 선택하는 동안 타이머는 멈춰요.',
         'At half health, the Calculus boss gives you a choice between Strike and Guard. The timer pauses while you decide.']
      ]},
    {id:'coastal-adventures', date:'2026-12-12', title:['새 항로와 캐릭터 만들기','New routes and character creation'],
      lines:[
        ['로비에서 머리 모양과 색, 피부톤, 의상을 바꿔 보세요. 전투 중에도 내 모습이 그대로 보여요.',
         'Choose a hairstyle, colors, skin tone and outfit in the lobby. Wear the same look in battle.'],
        ['이산수학 보스를 이기면 조합론 섬이 열려요. 새 5개 지역에서 객관식, 직접입력, 참·거짓으로 연습할 수 있어요.',
         'Beat the discrete math boss to reach Combinatorics Island. Practice in five regions with multiple choice, written answers and true or false.'],
        ['도서관에 들어가면 자유 공부가 시작돼요. 공동 열람실에서는 채팅을 열고 닫을 수 있어요.',
         'Enter the library for free study. Open or close chat in the shared reading room.']
      ]},
    {id:'guest-dungeons', date:'2026-12-12', title:['대수와 위상수학 던전','Algebra and topology dungeons'],
      lines:[
        ['479개 챕터에서 한국어와 영어로 문제를 풀 수 있어요. 설정에서 문제 언어를 선택하세요.',
         'Choose Korean or English in Settings for questions in 479 chapters.'],
        ['던전을 처음 깨면 장별 XP와 50골드를 받아요. 이전에 깬 던전도 포함돼요. 재도전에는 XP나 골드가 추가되지 않아요.',
         'Earn chapter XP and 50 gold per dungeon. Past clears count too. Replays give no extra XP or gold.'],
        ['게스트로 바로 시작할 수 있어요. 게스트 진도는 이 브라우저에만 저장돼요.',
         'Play as a guest without signing up. Guest progress stays in this browser.']
      ]},
    {id:'field-guide', date:'2026-12-12', title:['아홉 지역의 탐험 도감','A field guide to nine regions'],
      lines:[
        ['장비에서 탐험 도감을 열어 지역별 몬스터와 보스가 떨어뜨리는 무기를 확인하세요.',
         'Open the field guide in Equipment to see local monsters and the weapons each boss drops.'],
        ['한 지역에서 서로 다른 챕터를 1·3·6·10개 깨면 방어구를, 2·4·8·12개 깨면 무기를 얻을 기회가 열려요. 재도전에서도 드롭돼요.',
         'Clear 1, 3, 6 or 10 distinct chapters in one region for armor, and 2, 4, 8 or 12 for weapons. Drops are random and replays also count.']
      ]},
    {id:'conquest', date:'2026-12-12', title:['보스 정복과 장비 상점','Conquest and the equipment shop'],
      lines:[
        ['분야 보스를 처음 쓰러뜨리면 지도에 왕관이 나타나고 그 지역 무기의 숙련도가 올라가요.',
         'Defeat a field boss for the first time to reveal a map crown and improve mastery of weapons from that region.'],
        ['첫 승리로 얻은 골드와 다이아로 방어구를 구매하세요. 착용하면 보스전에서 받는 피해가 줄어요.',
         'Spend first-win gold and diamonds on armor. Equip it to reduce damage in boss battles.']
      ]}
  ];
  const readKey='math-atlas-notice-read-v1';
  let lastRead;
  try { lastRead=localStorage.getItem(readKey) } catch {}
  function bulletin(A) {
    const label=t('공지','News');
    const button=h('button',{id:'hubNews',type:'button',class:'px-btn',title:label,'aria-label':label,
      onclick:()=>{
        lastRead=notices[0].id;
        try { localStorage.setItem(readKey,lastRead) } catch {}
        button.removeAttribute('data-unread');
        button.setAttribute('aria-label',label);
        A.openPanel(()=>[
          h('h2',{tabindex:'-1'},t('공지 · 업데이트 노트','News · Update notes')),
          notices.map((note,i)=>h('article',{class:'news-entry'},
            h('time',{datetime:note.date},note.date),
            h('h3',null,t(...note.title)),
            i===0?h('div',{class:'notice-art','aria-hidden':'true'},
              ...['monster.tutorial.2','field.combinatorics','continent.combinatorics','final']
                .map(id=>portrait(MA.bestiary.list(A.cat).find(e=>e.id===id)))):null,
            note.lines.map(line=>h('p',null,t(...line))),
            i===0?h('button',{class:'px-btn primary',type:'button',onclick:()=>folio(A)},
              t('탐험 도감 열기','Open field guide')+'  ›'):null))
        ]);
      }},h('i',{class:'ic ic-mail','aria-hidden':'true'}),h('span',null,label));
    if(lastRead!==notices[0].id) {
      button.dataset.unread='true';
      button.setAttribute('aria-label',t('공지 · 새 소식','News · Unread'));
    }
    return button;
  }

  function loadoutRack(A) {
    const weapon=MA.loot.equipped(A.cat,A.progress), armor=MA.bosses.account(A.cat,A.progress).armor;
    const none=t('미착용','Unequipped');
    const slot=(type,label,item,description,fallback)=>{
      const image=item ? MA.sprites.icon(item) : h('i',{class:'ic ic-'+fallback,'aria-hidden':'true'});
      return h('button',{type:'button',class:'rack-slot worn-'+type,title:label+' · '+description,
        'aria-label':label+' · '+description, 'data-empty':String(!item),
        onclick:()=>{
          A.openPanel(()=>equipment(A));
          const target=item ? '[data-'+type+'="'+item.id+'"]' : type==='weapon' ? '#gearGuide' : '#gearShop';
          const control=document.querySelector(target);
          control?.focus({preventScroll:true});
          control?.scrollIntoView({block:'nearest'});
        }},image,h('span',null,description));
    };
    return h('section',{class:'hero-meta','aria-label':t('착용 장비','Equipped gear')},
      h('strong',null,t('장비','Gear')),
      slot('weapon',t('무기','Weapon'),weapon,weapon?MA.loot.stats(weapon):none,'blade'),
      slot('armor',t('방어구','Armor'),armor,armor?itemName(armor)+' −'+armor.reduction+'%':none,'vest'));
  }
  function render(A) {
    const hub=document.getElementById('hub');
    if(hub.hidden)return;
    const lv=A.map.level, profile=MA.friends.profileOf(A.progress), g=A.map.game;
    const title=g.titles.includes(A.progress.title)?A.progress.title:null;
    const nick=MA.accounts.currentUser()?.nick||(MA.accounts.isGuest()?t('게스트','Guest'):profile.nick)||t('탐험가','Explorer');
    const badge=title?g.titleLabel(title):t('칭호 없음','No title');
    const go=(id,icon,label,click)=>h('button',{id,type:'button',class:'px-btn',onclick:click},
      h('i',{class:'ic ic-'+icon,'aria-hidden':'true'}),h('span',null,label));
    const open=id=>()=>document.getElementById(id).click();
    hub.replaceChildren(h('div',{class:'hub-inner'},backdrop(A),
      h('h1',null,'Math Atlas'),
      h('header',{class:'hub-header'},
        h('strong',{class:'hero-name',title:nick},nick),
        h('button',{type:'button',class:'hero-title','data-rarity':title?g.titleRarity(title):'common',
          title:badge,onclick:()=>{
            A.openPanel(()=>equipment(A));
            document.querySelector('#titleSelect')?.focus();
          }},h('span',null,badge))),
      loadoutRack(A),
      h('section',{class:'hero-level'},
        h('strong',null,'Lv. '+lv.level),
        h('button',{type:'button',class:'skill-next',onclick:()=>A.openPanel(()=>skillPanel(A))},nextSkill(lv.level)),
        h('div',{class:'xpbar'},h('span',{style:'width:'+100*lv.within/lv.needed+'%'})),
        h('small',null,lv.within+' / '+lv.needed+' XP · '+t('총 ','Total ')+lv.total+' XP')),
      h('button',{id:'hubCharacter',type:'button',onclick:()=>MA.character.edit(A)},t('캐릭터 선택','Character')),
      h('button',{id:'hubRanking',type:'button',class:'px-btn','data-short':t('랭킹','Rank'),
        'aria-label':t('레벨 랭킹','Level ranking'),title:t('레벨 랭킹','Level ranking'),
        onclick:()=>A.openPanel(()=>MA.accounts.panel(A,true))},
        h('i',{class:'ic ic-trophy','aria-hidden':'true'}),h('span',null,t('레벨 랭킹','Ranking'))),
      bulletin(A),
      h('nav',{class:'hub-side','aria-label':t('친구와 설정','Friends and settings')},
        go('hubFriends','friends',t('친구','Friends'),open('btnFriends')),
        go('hubSettings','settings',t('설정','Settings'),open('btnSettings'))),
      h('nav',{class:'hub-nav','aria-label':t('메인 메뉴','Main menu')},
        go('hubGear','cloak',t('장비','Equipment'),()=>A.openPanel(()=>equipment(A))),
        go('hubExplore','compass',t('탐험','Explore'),()=>A.showHub(false)),
        go('hubLibrary','shelf',t('도서관','Library'),open('btnLibrary')))));
  }
  return {render,trophy,portrait,fieldCollection};
})();
