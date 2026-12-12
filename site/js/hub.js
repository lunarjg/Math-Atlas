// The lodge is the first stop after the title. The existing map stays mounted behind it.
'use strict';
MA.hub = (() => {
  const { h } = MA.ui;
  const t = (ko,en) => MA.lang.t(ko,en);
  const cloaks = [
    ['none','미착용','Unequipped',null],
    ['ember','노을 망토','Ember cloak','#cc4935'],
    ['lake','호수 망토','Lake cloak','#1b958f'],
    ['iris','붓꽃 망토','Iris cloak','#9165cd']
  ];
  const worn = p => cloaks.find(c => c[0] === p.cloak) || cloaks[0];
  const cloakColor = p => worn(p)[3];
  const name = c => t(c[1],c[2]);

  // A hand-drawn, low-resolution study overlooking a moonlit mountain pass.
  function room(A) {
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
    const profile=MA.friends.profileOf(A.progress), shade=cloakColor(A.progress);
    const hero=new Image();
    hero.onload=()=>{
      if (shade) {
        for (let y=0;y<25;y++) {
          const w=12+Math.floor(y/3);
          fill(120-w,54+y,w*2,1,ink);
          fill(122-w,54+y,w*2-4,1,y===22?brass:shade);
        }
      }
      fill(108,72,10,9,ink);fill(123,72,10,9,ink);
      fill(105,57,30,18,ink);fill(108,59,24,14,shade||'#48528d');
      g.drawImage(hero,0,0,12,13,102,24,36,39);
      fill(107,65,26,3,ink);fill(117,64,6,5,brass);
      if (shade) {fill(105,58,30,4,shade);fill(118,58,4,4,glow)}
    };
    hero.src=MA.friends.avatarURL(profile.avatar,1);
    return canvas;
  }

  function equipment(A) {
    return [h('h2',{tabindex:'-1'},t('장비','Equipment')),room(A),
      h('h3',null,t('망토','Cloak') + ' · ' + name(worn(A.progress))),
      h('p',null,t('망토는 외형만 바꿔요. 전투 능력치는 그대로예요.','Cloaks change appearance only. Combat stats stay the same.')),
      h('div',{class:'cloak-options'},cloaks.map(c=>h('button',{type:'button',class:'px-btn',
        'data-cloak':c[0], 'aria-pressed':String(worn(A.progress)===c), onclick:()=>{
          A.setProgress({...A.progress,cloak:c[0]});
          document.querySelector('[data-cloak="'+c[0]+'"]')?.focus();
        }},h('span',{class:'cloak-swatch',style:'background:'+(c[3]||'transparent')}), name(c),worn(A.progress)===c?' ✓':''))),
      h('h3',null,t('칭호','Title')),MA.ui.titlePicker(A)];
  }

  function render(A) {
    const hub=document.getElementById('hub');
    if(hub.hidden)return;
    const lv=A.map.level, profile=MA.friends.profileOf(A.progress), g=A.map.game;
    const title=g.titles.includes(A.progress.title)?A.progress.title:null;
    const go=(id,icon,label,click)=>h('button',{id,type:'button',class:id==='hubExplore'?'px-btn primary':'px-btn',onclick:click},
      h('i',{class:'ic ic-'+icon,'aria-hidden':'true'}),label);
    const open=id=>()=>document.getElementById(id).click();
    hub.replaceChildren(h('div',{class:'hub-inner'},
      h('h1',null,'Math Atlas'),
      h('section',{class:'px-panel hero-card'},
        h('div',{class:'hero-name'},h('strong',null,profile.nick||MA.accounts.currentUser()?.username||t('탐험가','Explorer')),
          h('strong',null,'Lv '+lv.level)),
        room(A),
        h('div',{class:'hero-meta'},
          h('span',{class:title?'atlas-medal':'','data-rarity':title?g.titleRarity(title):'common'},
            title?g.titleLabel(title):t('칭호 없음','No title')),
          h('span',{class:'worn-cloak'},t('망토 · ','Cloak · '),name(worn(A.progress)))),
        h('div',{class:'xpbar'},h('span',{style:'display:block;height:100%;background:var(--accent);width:'+100*lv.within/lv.needed+'%'})),
        h('small',null,lv.within+' / '+lv.needed+' XP · '+t('총 ','Total ')+lv.total+' XP')),
      h('nav',{class:'hub-nav','aria-label':t('메인 메뉴','Main menu')},
        go('hubExplore','compass',t('탐험','Explore'),()=>A.showHub(false)),
        go('hubLibrary','shelf',t('도서관','Library'),open('btnLibrary')),
        go('hubFriends','friends',t('친구','Friends'),open('btnFriends')),
        go('hubGear','cloak',t('장비','Equipment'),()=>A.openPanel(()=>equipment(A))),
        go('hubSettings','settings',t('설정','Settings'),open('btnSettings')))));
  }
  return {render,cloakColor};
})();
