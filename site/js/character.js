// The player picks one of the pixel characters (progress.look); a save without one shows the
// first. The avatar number from before stays in saves but is no longer drawn.
'use strict';
MA.character=(()=>{
  const look=p=>MA.pixelArt.validLook(p?.look) ? p.look : MA.pixelArt.DEFAULT_LOOK;
  // A look's standing picture for an <img>. It stays empty until the PNG has loaded.
  function picture(id,alt='') {
    const img=MA.ui.h('img',{class:'look-img',alt,width:'32',height:'32',draggable:'false',decoding:'async'});
    const ready=MA.pixelArt.player(id,'south',loaded=>{ img.src=loaded.src });
    if(ready) img.src=ready.src;
    return img;
  }
  // Another player's picture, from the look their save or card carries.
  const face=(person,alt='')=>picture(look(person),alt);
  async function edit(A,first=false) {
    if(document.getElementById('dialogWrap') || MA.saves.busy()) return;
    const {h,dialog}=MA.ui,t=MA.lang.t;
    const original=MA.friends.profileOf(A.progress), owner=MA.accounts.currentUser()?.username;
    let chosen=look(A.progress);
    const name=id=>{ const l=MA.pixelArt.looks().find(x=>x.id===id); return t(l.ko,l.en) };
    const preview=h('div',{class:'char-preview'}), caption=h('strong',{class:'look-name'});
    const buttons=MA.pixelArt.looks().map(l=>h('button',{type:'button',class:'look-choice','data-look':l.id,
      'aria-label':t(l.ko,l.en),title:t(l.ko,l.en),onclick:()=>{chosen=l.id;paint()}},picture(l.id)));
    const grid=h('div',{class:'look-grid',role:'group','aria-label':t('캐릭터','Character')},buttons);
    function paint(){
      preview.replaceChildren(picture(chosen,name(chosen)));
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
  return {look,picture,face,edit,welcome};
})();
