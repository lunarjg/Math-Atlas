// Account saves never replace the pre-account device ledger. Only game fields travel.
'use strict';
MA.saves = (() => {
  const {game,ui,lang:{t}}=MA, {h}=ui;
  const keys=['format','version','cleared','started','announced','warned','title','last','tutorial',
    'bossWins','relics','weapons','weapon','purchases','armor','cloak','look'];
  // Recently seen questions travel with the save (the newest SEEN of them) so another device
  // avoids repeating them. They live in the question history, not in the game progress.
  const SEEN=1000;
  // Library study time (per day and per book) travels the same way; it lives in the study log.
  const snapshot=p=>({...Object.fromEntries(keys.filter(k=>k in p).map(k=>[k,p[k]])),avatar:MA.friends.profileOf(p).avatar,
    seen:MA.challenge.history().slice(-SEEN),studyTime:MA.study.totalsSnapshot()});
  const restore=({seen,studyTime,...p})=>{ MA.challenge.mergeHistory(seen); MA.study.mergeTotals(studyTime); return {...p,profile:{avatar:p.avatar}} };
  const joinTime=(a={},b={})=>{ const out={...b}; for (const [k,v] of Object.entries(a)) out[k]=Math.max(out[k]??0,v); return out };
  // Server-only questions are older than this device's; keep the newest SEEN.
  const joinSeen=(device=[],server=[])=>{
    const mine=new Set(device);
    return [...server.filter(x=>!mine.has(x)),...device].slice(-SEEN);
  };
  let slot=null, apply, timer, generation=0;
  // Combine two saves without losing a clear: chapters keep the higher XP, lists are joined,
  // and equipped or last-used choices come from this device. Purchases are replayed against
  // earnings when the merged save is applied, so the wallet cannot go negative.
  function merge(device,server) {
    if (!server) return device;
    const out={...server,...device};
    out.cleared={};
    for (const p of [server,device]) for (const [id,stages] of Object.entries(p.cleared||{}))
      for (const [n,xp] of Object.entries(stages)) {
        const book=out.cleared[id]||(out.cleared[id]={});
        book[n]=Math.max(book[n]??0,xp);
      }
    out.started={...(server.started||{})};
    for (const [id,v] of Object.entries(device.started||{})) out.started[id]=out.started[id]||v;
    for (const k of ['announced','warned','bossWins','relics','weapons','purchases']) {
      if (server[k]==null && device[k]==null) continue;
      out[k]=[...new Set([...(device[k]||[]),...(server[k]||[])])];
    }
    if (server.seen || device.seen) out.seen=joinSeen(device.seen,server.seen);
    if (server.studyTime || device.studyTime) out.studyTime={days:joinTime(device.studyTime?.days,server.studyTime?.days),
      books:joinTime(device.studyTime?.books,server.studyTime?.books)};
    return out;
  }
  const status=s=>({
    device:t('이 기기에 자동 저장돼요.','Autosaved on this device.'),
    loading:t('계정 기록을 불러오는 중…','Loading account progress…'),
    saved:t('계정에 자동 저장돼요.','Autosaved to your account.'),
    pending:t('계정에 저장 중…','Saving to your account…'),
    offline:t('기기에 저장했어요. 연결되면 다시 시도해요.','Saved on this device. Will retry when connected.'),
    signin:t('기기에 저장했어요. 다시 로그인하면 계정에 이어서 저장돼요.','Saved on this device. Sign in again to keep saving to your account.'),
    rejected:t('기기에 저장했어요. 계정 서버가 이 기록을 받지 않았어요.','Saved on this device. The account server did not accept this save.'),
    conflict:t('다른 기기의 기록과 달라요. 두 기록 중 하나를 선택해 주세요.','Progress differs between devices. Choose which save to keep.'),
    failed:t('기기에 저장할 수 없어요. 저장 공간을 확인해 주세요.','Device save failed. Check available storage.')
  })[s?.state || 'device'];
  function state(s,value) {
    if (slot!==s) return;
    s.state=value;
    for (const node of document.querySelectorAll('[data-save-state]')) node.replaceWith(panel());
  }
  function cache(s) {
    const text=JSON.stringify({revision:s.revision,progress:s.progress,dirty:s.dirty});
    try { localStorage.setItem(s.key,text); s.raw=text; return true }
    catch { state(s,'failed'); return false }
  }
  function read(s) {
    try {
      s.raw=localStorage.getItem(s.key);
      const item=JSON.parse(s.raw);
      if (!item || !game.validProgress(item.progress) || !Number.isSafeInteger(item.revision)) return;
      s.revision=item.revision; s.progress=item.progress; s.dirty=item.dirty===true;
    } catch { /* A server read can recover an unavailable device cache. */ }
  }
  function schedule(s,delay) {
    if (slot!==s) return;
    clearTimeout(timer);
    timer=setTimeout(()=>flush(s),delay);
  }
  async function flush(s=slot) {
    if (!s || slot!==s || s.state==='conflict' || s.loading) return;
    if (s.sending) return s.sending;
    if (!s.dirty) return;
    const progress=s.progress;
    state(s,'pending');
    s.sending=(async()=>{
      try {
        const {revision}=await MA.accounts.api('progress','PUT',{username:s.owner,revision:s.revision,progress});
        if (slot!==s || changed(s)) return;
        s.revision=revision;
        s.dirty=s.progress!==progress;
        if (cache(s)) state(s,s.dirty?'pending':'saved');
        if (s.dirty) schedule(s,0);
      } catch (err) {
        if (slot!==s) return;
        if (err.status===409) return conflict(s);
        // Only network and server errors retry on their own; a refused save says why and offers a retry.
        const retry=!err.status || err.status>=500;
        if (s.state!=='failed') state(s,retry?'offline':err.status===401?'signin':'rejected');
        if (retry) schedule(s,15000);
      } finally { s.sending=null }
    })();
    return s.sending;
  }
  function conflict(s) {
    state(s,'conflict');
    ui.toast(t('저장 기록 충돌','Conflicting saves'),t('설정에서 사용할 기록을 선택하세요.','Choose a save in Settings.'),7000);
  }
  function changed(s) {
    try { return localStorage.getItem(s.key)!==s.raw } catch { return false }
  }
  function refresh() {
    const s=slot;
    if (!s || !changed(s) || s.loading) return false;
    read(s);
    if (s.progress) apply(restore(s.progress));
    state(s,s.dirty?'pending':'saved');
    if (s.dirty) schedule(s,800);
    return true;
  }
  async function download(s,choose=false) {
    if (s.loading || s.sending || slot!==s) return;
    s.loading=true;
    try {
      const remote=await MA.accounts.api('progress');
      if (slot!==s || remote.username!==s.owner) return;
      if (remote.progress && !game.validProgress(remote.progress)) throw Error();
      if (changed(s)) read(s);
      if (s.dirty && s.revision!==remote.revision && JSON.stringify(s.progress)!==JSON.stringify(remote.progress)) {
        if (!choose) return conflict(s);
        const xp=p=>game.summarize(MA.app.cat,game.normalize(p)).level.total;
        const answer=await ui.dialog(t('사용할 기록 선택','Choose a save'),
          h('p',null,t('선택한 기록으로 두 곳에 저장합니다. 합치면 두 기록에서 깬 챕터를 모두 남기고, 장착 상태는 이 기기를 따릅니다.',
            'The selected save is stored on both devices. Merging keeps every chapter cleared on either one and uses this device’s equipment.')),[
          {label:t('나중에','Later'),value:false},
          {label:t('이 기기','This device')+' · '+xp(s.progress)+' XP',value:'device'},
          {label:t('서버','Server')+' · '+xp(remote.progress)+' XP',value:'server'},
          {label:t('둘 다 합치기','Merge both')+' · '+xp(merge(s.progress,remote.progress))+' XP',value:'merge'}]);
        if (!answer || slot!==s || changed(s)) return;
        if (answer==='merge') {
          s.revision=remote.revision; state(s,'pending');
          apply(restore(merge(s.progress,remote.progress))); put(MA.app.progress); return;
        }
        if (answer==='device') {
          s.revision=remote.revision; cache(s); state(s,'pending'); schedule(s,0); return;
        }
        s.dirty=false;
      }
      if (s.dirty) { state(s,'pending'); schedule(s,0); return }
      s.revision=remote.revision;
      s.progress=remote.progress || snapshot(game.empty());
      if (cache(s)) state(s,'saved');
      apply(restore(s.progress));
    } catch {
      if (slot===s) state(s,'offline');
    } finally { s.loading=false }
  }
  async function select(user) {
    if (!apply) return;
    const owner=user?.nick ? user.username : null;
    if (owner===(slot?.owner ?? null)) return slot?.ready;
    const turn=++generation;
    clearTimeout(timer);
    slot=null;
    if (!owner) { apply(null); return }
    const s=slot={owner,state:'loading',loading:true,revision:0,dirty:false,progress:null};
    s.ready=(async()=>{
      const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('atlas-save/'+owner));
      if (turn!==generation) return;
      s.key=game.STORE_KEY+'.'+Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
      read(s);
      apply(s.progress ? restore(s.progress) : game.empty());
      s.loading=false;
      await download(s);
    })();
    return s.ready;
  }
  function put(p) {
    const s=slot;
    s.progress=snapshot(p); s.dirty=true;
    const cached=cache(s);
    if (s.state!=='conflict') {
      if (cached) state(s,'pending');
      schedule(s,100);
    }
    if (!cached) throw Error('Device storage unavailable');
  }
  function panel() {
    const s=slot;
    const row=h('div',{class:'row','data-save-state':s?.state||'device'},
      h('span',{role:'status'},status(s)));
    const action=(label,onclick)=>row.append(h('button',{class:'px-btn',type:'button',onclick},label));
    if (s?.state==='conflict') action(t('기록 선택','Choose save'),()=>download(s,true));
    else if (['offline','signin','rejected'].includes(s?.state)) action(t('다시 시도','Retry'),()=>s.dirty?flush(s):download(s));
    if (s?.state==='saved' && !s.revision) {
      const guest=game.load();
      if (Object.keys(guest.started).length || Object.keys(guest.cleared).length || guest.bossWins.length) {
        action(t('기기 진도 복사','Copy device progress'),async()=>{
          if (await ui.confirmBox(t('계정에 진도 복사','Copy to account'),
            t('이 기기의 기존 진도와 장비를 계정에 복사할까요? 원본은 기기에 남아요.',
              'Copy existing progress and gear into your account? The original stays on this device.'))
              && slot===s && !s.revision && !s.dirty) {
            const progress=restore(snapshot(guest));
            apply(progress); put(MA.app.progress);
          }
        });
      }
    }
    return row;
  }
  function init(fn) {
    apply=fn;
    window.addEventListener('storage',e=>{if (slot && e.key===slot.key) refresh()});
    window.addEventListener('online',()=>{if (slot) slot.dirty?flush():download(slot)});
    window.addEventListener('pagehide',()=>flush());
    document.addEventListener('visibilitychange',()=>{if (document.hidden) flush()});
  }
  return {init,select,put,refresh,panel,flush,merge,storageKey:()=>slot?.key,active:()=>!!slot,busy:()=>!!slot?.loading};
})();
