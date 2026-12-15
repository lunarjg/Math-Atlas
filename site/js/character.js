// The player picks one of the pixel characters (progress.look). The avatar byte from before
// (IDs 0..11 the original portraits, 12..251 the retired hair/skin/outfit builder) is kept in
// saves and still draws the earlier portrait wherever a picture is missing.
'use strict';
MA.character=(()=>{
  const base=12, sizes=[4,5,3,4];
  const custom=id=>Number.isInteger(id)&&id>=base&&id<252;
  const encode=([style,hair,skin,robe])=>base+style+4*(hair+5*(skin+3*robe));
  const decode=id=>{
    let n=custom(id)?id-base:0;
    return sizes.map(size=>{const index=n%size;n=Math.floor(n/size);return index});
  };
  const hairColors=[
    ['#22192e','#392945','#614358','#996573'],
    ['#522433','#913c38','#d4663f','#ffb355'],
    ['#764231','#ba6c38','#eda94a','#ffe595'],
    ['#393752','#797298','#b7b3d4','#f0f5ff'],
    ['#182547','#234568','#338696','#89dbd8']
  ];
  const skinColors=[
    ['#b96759','#ed9c73','#ffd9a4','#ffb49a'],
    ['#903f42','#cb704c','#edab71','#e4836b'],
    ['#552837','#874139','#ae6246','#c57256']
  ];
  const robes=[
    ['#29234e','#37488f','#5973cf','#92befb'],
    ['#541f36','#942e46','#d84b52','#ff926b'],
    ['#113e43','#19716a','#25a18b','#72d6b0'],
    ['#442258','#713888','#a967be','#ef9cef']
  ];
  const ink='#170f25',gold='#f9bf56',light='#fff4bc';
  // Integer scanlines give sharp stair-step contours, even in the 1x dungeon.
  function sprite(id,cloak) {
    const [style,hair,skin,robe]=decode(id);
    const [hd,hm,hb,hl]=hairColors[hair], [sd,sm,sb,blush]=skinColors[skin], [rd,rm,rb,rl]=robes[robe];
    const c=document.createElement('canvas'); c.width=48;c.height=60;
    const g=c.getContext('2d');
    function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
    function poly(col,...v){
      const ys=v.filter((_,i)=>i%2);
      for(let y=Math.min(...ys);y<Math.max(...ys);y++){
        const xs=[];
        for(let i=0,j=v.length-2;i<v.length;j=i,i+=2) {
          if((v[i+1]>y)!==(v[j+1]>y)) xs.push(Math.round(v[i]+(v[j]-v[i])*(y+.5-v[i+1])/(v[j+1]-v[i+1])));
        }
        xs.sort((a,b)=>a-b);
        for(let i=1;i<xs.length;i+=2)rect(xs[i-1],y,xs[i]-xs[i-1],1,col);
      }
    }
    function oval(x,y,w,h,col) {
      for(let dy=-h;dy<h;dy++){
        const n=Math.round(w*Math.sqrt(1-((dy+.5)/h)**2));
        rect(x-n,y+dy,2*n,1,col);
      }
    }
    const pair=fn=>{fn();g.save();g.translate(48,0);g.scale(-1,1);fn();g.restore()};
    function star(x,y){rect(x-2,y,5,1,gold);rect(x,y-3,1,7,gold);rect(x-1,y-1,3,3,light)}
    // Cape, boot buckles, cuffs, brocade and sash.
    if(cloak){
      poly(ink,12,31,36,31,46,54,30,52,19,54,2,55);
      poly(cloak,13,33,35,33,43,52,28,49,5,53);
      poly(gold,5,51,22,48,41,50,42,51,22,49,5,52);
    }
    if(style===2) {
      oval(24,27,20,18,ink);oval(24,27,19,16,hd);
      pair(()=>{oval(8,30,5,10,ink);oval(8,30,4,9,hm);oval(7,30,2,6,hb)});
    }
    pair(()=>{
      rect(15,48,9,10,ink);rect(13,55,10,4,ink);rect(16,51,6,5,'#69354a');
      rect(16,52,6,1,gold);rect(15,55,5,2,'#ac5e45');rect(16,55,3,1,'#f09763');
      poly(ink,15,32,24,31,24,52,10,51,13,45,7,43,9,37);
      oval(11,44,4,4,ink);oval(11,44,3,3,sm);rect(9,43,4,2,sb);
      poly(rm,16,33,23,33,24,50,12,50,16,42,9,42,11,37);
      poly(rb,14,35,19,34,14,39,10,41,12,37);
      rect(10,41,5,1,gold);
      poly(rd,16,36,18,45,14,49,15,44);
      rect(13,48,11,1,gold);rect(15,49,8,1,rd);
      poly(rb,20,44,23,45,23,48,17,48);
    });
    rect(20,34,8,15,rd);
    poly(light,18,34,30,34,24,44);
    poly(gold,19,34,25,42,24,45,17,35);
    poly(gold,29,34,23,42,24,45,31,35);
    rect(15,43,18,3,ink);rect(16,44,16,1,'#ac6148');
    rect(21,43,6,3,gold);rect(22,44,4,1,light);
    oval(24,37,3,3,ink);oval(24,37,2,2,gold);rect(23,36,2,2,'#7bffef');
    if(style===3) {
      oval(38,13,9,10,ink);oval(38,13,8,9,hm);oval(39,10,5,4,hb);
      poly(hd,38,15,45,11,45,18,40,22,35,18);
      rect(40,7,3,1,hl);rect(33,10,3,6,gold);
    }
    // Face, ears, hair shadows, irises and reflected light.
    oval(24,20,18,17,ink);oval(24,20,17,16,hd);
    oval(24,23,15,13,ink);oval(24,23,14,12,sm);oval(24,25,13,9,sb);
    pair(()=>{
      oval(10,26,4,4,ink);oval(10,26,3,3,sm);rect(8,25,2,2,sb);
      rect(12,20,3,7,sb);rect(14,28,4,2,blush);
      rect(16,21,5,1,hd);rect(16,23,5,1,ink);rect(17,24,4,4,ink);
      rect(18,26,2,2,rm);rect(18,27,2,1,rl);rect(17,24,2,1,'#ffffff');
    });
    rect(23,30,3,1,sd);rect(24,28,1,1,sm);
    // Side-swept fringe, tousled cut, long waves or a high ponytail.
    const fringe=[
      [6,24,6,13,10,7,17,4,27,3,35,6,40,12,42,20,38,29,35,23,32,16,29,20,27,13,22,19,17,21,20,16,14,20,12,26,10,22],
      [5,26,7,19,3,20,8,12,5,11,13,8,11,4,20,6,26,1,27,5,36,3,35,7,44,11,39,13,44,20,39,19,38,26,33,19,32,15,27,21,26,15,21,19,20,15,14,21,15,17,10,24],
      [6,27,5,15,8,8,15,4,25,3,33,4,39,9,42,16,41,28,37,24,34,18,32,21,28,20,23,13,21,18,18,20,13,21,12,30,9,27],
      [7,25,6,16,9,9,15,5,23,4,31,5,38,10,41,17,40,26,36,23,34,16,29,19,25,18,30,14,22,18,13,19,12,26,10,22]
    ][style];
    poly(ink,...fringe);
    poly(hm,...fringe.map((n,i)=>Math.round((n-(i%2?12:24))*.89)+(i%2?12:24)));
    poly(hb,9,15,13,9,19,7,23,7,18,10,16,14,15,11);
    poly(hb,18,13,24,7,30,7,25,9,21,13,22,10);
    poly(hb,29,8,35,10,38,16,34,13,34,15);
    rect(12,12,3,1,hl);rect(16,10,2,1,hl);rect(22,10,3,1,hl);rect(34,12,2,1,hl);
    if(style===1){rect(11,16,3,1,hb);rect(30,10,2,2,hb)}
    if(style===2){rect(36,25,2,6,hb);rect(10,23,1,9,hb);star(10,19)}
    star(36,17);
    return c;
  }
  function portrait(id,scale) {
    const c=document.createElement('canvas');c.width=12*scale;c.height=14*scale;
    const g=c.getContext('2d');
    g.drawImage(sprite(id),4,0,40,46,0,0,c.width,c.height);
    return c.toDataURL();
  }
  // The player's look: one of the pixel characters. Saves from before keep their avatar
  // number, which still draws their earlier portrait wherever a picture cannot load.
  const look=p=>MA.pixelArt.validLook(p?.look) ? p.look : MA.pixelArt.DEFAULT_LOOK;
  // A look's standing picture for an <img>: the PNG, or the earlier portrait if it fails.
  function picture(id,avatar,alt='') {
    const {h}=MA.ui;
    const img=h('img',{class:'look-img',alt,width:'32',height:'32',draggable:'false',decoding:'async'});
    const fallback=()=>{
      if(img.dataset.fallback) return;
      img.dataset.fallback='true';
      img.src=MA.friends.avatarURL(avatar,4);
    };
    img.onerror=fallback;
    const ready=MA.pixelArt.player(id,'south',loaded=>{ if(!img.dataset.fallback) img.src=loaded.src });
    if(ready) img.src=ready.src;
    else if(MA.pixelArt.failed(id)) fallback();
    // A picture still loading shows the earlier portrait in the meantime.
    else img.src=MA.friends.avatarURL(avatar,4);
    return img;
  }
  async function edit(A,first=false) {
    if(document.getElementById('dialogWrap') || MA.saves.busy()) return;
    const {h,dialog}=MA.ui,t=MA.lang.t;
    const original=MA.friends.profileOf(A.progress), owner=MA.accounts.currentUser()?.username;
    let chosen=look(A.progress);
    const name=id=>{ const l=MA.pixelArt.looks().find(x=>x.id===id); return t(l.ko,l.en) };
    const preview=h('div',{class:'char-preview'}), caption=h('strong',{class:'look-name'});
    const buttons=MA.pixelArt.looks().map(l=>h('button',{type:'button',class:'look-choice','data-look':l.id,
      'aria-label':t(l.ko,l.en),title:t(l.ko,l.en),onclick:()=>{chosen=l.id;paint()}},picture(l.id,original.avatar)));
    const grid=h('div',{class:'look-grid',role:'group','aria-label':t('캐릭터','Character')},buttons);
    function paint(){
      preview.replaceChildren(picture(chosen,original.avatar,name(chosen)));
      caption.textContent=name(chosen);
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.look===chosen)));
    }
    const body=h('div',{id:'characterEditor'},preview,caption,grid);
    paint();
    const ok=await dialog(first?t('캐릭터 고르기','Choose your character'):t('캐릭터 선택','Character'),
      body,[{value:false,label:first?t('나중에','Later'):t('취소','Cancel')},
        {value:true,primary:true,label:first?t('모험 시작','Begin adventure'):t('저장','Save')}]);
    if(!ok || owner!==MA.accounts.currentUser()?.username || original.id!==MA.friends.profileOf(A.progress).id) return;
    if(chosen===A.progress.look || A.setProgress({...A.progress,look:chosen})) {
      document.getElementById(first?'hubExplore':'hubCharacter')?.focus({preventScroll:true});
      if(MA.saves.active()) await MA.saves.flush();
    }
  }
  function welcome(A) {
    const p=A.progress;
    if(!p.look && MA.friends.profileOf(p).avatar===0 && !Object.keys(p.cleared).length &&
       !Object.keys(p.started).length && !p.bossWins?.length) return edit(A,true);
  }
  return {custom,encode,decode,sprite,portrait,look,picture,edit,welcome};
})();
