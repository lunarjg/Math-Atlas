// Account sessions live in an HttpOnly cookie. Game saves are private.
// Sharing a level or joining a ranking is a separate explicit action.
'use strict';
MA.accounts = (() => {
  const t = (ko, en) => MA.lang.t(ko, en);
  const inviteToken = () => /^#invite=([0-9a-f]{64})$/.exec(location.hash)?.[1];
  const apiMessages = {
    "다른 창에서 닉네임을 변경했어요. 새로고침해 주세요.": "Nickname changed in another tab. Refresh this page.",
    "닉네임은 보이는 글자 1~20자로 입력하세요.": "Use 1–20 visible characters for your nickname.",
    "닉네임은 변경 후 30일이 지나야 다시 바꿀 수 있어요.": "You can change your nickname once every 30 days.",
    "닉네임을 설정해 주세요.": "Please choose a nickname.",
    "이 닉네임은 사용할 수 없습니다.": "This nickname is unavailable.",
    "해당 닉네임을 찾을 수 없어요.": "Nickname not found.",
    "아이디는 영문, 숫자, 밑줄 3~32자로 입력하세요.": "Use 3–32 English letters, digits or underscores for your username.",
    "요청이 많아요. 잠시 후 다시 시도하세요.": "Too many requests. Please try again later.",
    "로그인이 혼잡해요. 잠시 후 다시 시도하세요.": "Sign-in is busy. Please try again shortly.",
    "비밀번호는 10~128자로 입력하세요.": "Use 10–128 characters for your password.",
    "사용할 수 없는 초대 링크예요. 운영자에게 새 링크를 요청해 주세요.": "This invitation is invalid or expired. Ask the operator for a new link.",
    "이미 사용 중인 아이디예요.": "That username is already in use.",
    "아이디 또는 비밀번호를 확인하세요.": "Check your username and password.",
    "공유할 프로필 값을 확인하세요.": "Check the details in your shared profile.",
    "해당 아이디를 찾을 수 없어요.": "That username was not found.",
    "다른 사용자의 닉네임을 입력하세요.": "Enter someone else’s nickname.",
    "친구 목록과 받은 요청을 확인하세요.": "Check your friends and incoming requests.",
    "받은 요청이 없어요.": "No incoming request from this user.",
    "보낸 요청이 없어요.": "No outgoing request to this user.",
    "친구 상태를 확인하세요.": "Check whether this user is already a friend.",
    "JSON 형식으로 보내 주세요.": "The server expects JSON.",
    "요청 내용이 너무 커요.": "This request is too large.",
    "잘못된 JSON 요청이에요.": "The server could not read the request.",
    "허용된 항목만 보내 주세요.": "The request contained unexpected fields.",
    "페이지를 찾을 수 없어요.": "Page not found.",
    "사이트 주소를 확인하세요.": "Check the site address.",
    "이 사이트에서 다시 시도하세요.": "Open the game and try again.",
    "로그인해 주세요.": "Please sign in.",
    "비밀번호를 입력하세요.": "Enter your password.",
    "비밀번호가 맞지 않아요.": "That password is not correct.",
    "라틴 문자와 비슷하게 생긴 키릴·그리스 문자는 함께 쓸 수 없어요.": "Cyrillic or Greek letters that look like Latin ones cannot be mixed with Latin letters.",
    "요청 경로를 찾을 수 없어요.": "Request not found.",
    "요청 처리에 실패했어요.": "The server could not complete the request.",
    "도서관이 가득 찼어요. 잠시 후 다시 시도하세요.": "The library is full. Please try again later.",
    "도서관 자리가 해제됐어요. 다시 입장하세요.": "Your library seat was released. Please enter again.",
    "다른 창에서 도서관을 열었어요.": "The library was opened in another window.",
    "닉네임은 1~20자로 입력하세요.": "Use 1–20 characters for your nickname.",
    "도서관 요청 값을 확인하세요.": "Check the library request.",
    "열람실을 찾을 수 없어요.": "That reading room was not found.",
    "그 자리에 아무도 없어요.": "Nobody is sitting there now.",
    "계정을 확인해 주세요.": "Please check your account."
  };
  // The latest account state any reply has shown: who is signed in and what they share.
  const known = { user: null, profile: null, checked: false };
  // A guest is a tab-local choice. Never attach a late session response to that game.
  const guestKey='math-atlas-guest-v1';
  let guest=false;
  try { guest=sessionStorage.getItem(guestKey)==='1' } catch {}
  function setGuest(on) {
    guest=on;
    try {
      if (on) sessionStorage.setItem(guestKey,'1');
      else sessionStorage.removeItem(guestKey);
    } catch {}
    if (on) {
      known.user=null; known.profile=null;
      clearTimeout(syncTimer); syncNext=null;
      MA.saves?.select(null);
    }
  }
  async function api(path, method = 'GET', data) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch('/api/' + path, {
        method, mode: 'same-origin', credentials: 'same-origin', cache: 'no-store', redirect: 'error',
        headers: data === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: data === undefined ? undefined : JSON.stringify(data),
        signal: controller.signal,
      });
      if (!res.headers.get('Content-Type')?.includes('application/json')) {
        throw Error(t("계정 서버에 연결할 수 없어요. 인터넷 연결과 사이트 주소를 확인해 주세요.", "Could not reach the account server. Check your connection and the site address."));
      }
      const result = await res.json();
      if (res.ok && (path==='login' || path==='signup')) setGuest(false);
      if (guest && path==='session' && res.ok) return {...result,user:null,profile:null};
      if (res.ok && result && Object.hasOwn(result, 'user')) { const old = known.user;
        known.user = result.user; known.profile = result.profile ?? null;
        if (old?.username !== known.user?.username || old?.nick !== known.user?.nick) {
          clearTimeout(syncTimer); syncNext=null;
          await MA.saves?.select(known.user);
          if (MA.app?.map && MA.hub && document.getElementById('hub')) MA.hub.render(MA.app);
        } }
      if (!res.ok) {
        const error = Error(Object.hasOwn(apiMessages, result.error) ? t(result.error, apiMessages[result.error]) : t("요청을 처리하지 못했어요. 다시 시도해 주세요.", "The request could not be completed. Please try again."));
        error.status = res.status;
        throw error;
      }
      return result;
    } catch (err) {
      if (err.name === 'TypeError' || err.name === 'AbortError') throw Error(t("계정 서버가 응답하지 않아요. 연결을 확인하고 다시 시도해 주세요.", "The account server did not respond. Check your connection and try again."));
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }

  // Where accounts can be used from this page: the account server that served it and marked it
  // (data-host="server"), a separate game server linked from a Pages copy ('linked', with its URL),
  // a Pages copy with none ('pages'), or any other copy, such as file://, a plain static host or an
  // insecure address ('local'). Only 'server' pages make account requests without being asked.
  function access() {
    if (document.documentElement.dataset.host === 'pages') {
      const origin = document.documentElement.dataset.accountOrigin;
      if (origin) {
        try {
          const url = new URL(origin);
          if (url.protocol === 'https:' && /^[a-z0-9.:[\]\-]+$/i.test(url.host) &&
              url.origin === origin && url.origin !== location.origin) return { kind: 'linked', url: url.href };
        } catch { /* Ignore invalid server origins. */ }
      }
      return { kind: 'pages' };
    }
    if (document.documentElement.dataset.host !== 'server' || !['https:', 'http:'].includes(location.protocol) || !window.isSecureContext) return { kind: 'local' };
    return { kind: 'server' };
  }
  // The study summary that friends (and, if chosen, the ranking) see. Chapter progress stays private.
  function snapshotOf(A) {
    const profile = MA.friends.profileOf(A.progress), g = A.map.game;
    return { nick: known.user?.nick || profile.nick || t("탐험가", "Explorer"), title: g.titles.includes(A.progress.title) ? A.progress.title : '', level: A.map.level.level, totalXP: A.map.level.total };
  }
  const same = (a, b) => a && b && a.nick === b.nick && a.title === b.title && a.level === b.level && a.totalXP === b.totalXP;
  // While a summary is shared, it follows the player's progress automatically, a moment after it changes.
  let syncTimer = 0, syncNext = null;
  function sync(snapshot) {
    if (!known.user || !known.profile || same(known.profile, snapshot)) return;
    syncNext = snapshot;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      const next = syncNext; syncNext = null;
      if (known.profile && !same(known.profile, next)) api('profile', 'PUT', next).catch(() => { /* retried on the next change */ });
    }, 1500);
  }
  // After the map opens: learn the session if the title screen did not, then bring the summary up to date.
  async function start(snapshot) {
    if (guest || access().kind !== 'server') return;
    if (!known.checked) { try { await api('session') } catch { return } }
    known.checked = true;
    await MA.saves.select(known.user);
    sync(snapshot());
  }
  const signedIn = () => access().kind === 'server' && Boolean(known.user);
  // "Remember me", shared by the title screen and the friends panel: on keeps the username on this
  // device and asks for a 30-day session; off forgets the username and asks for a browser-session
  // cookie. Both forms always send the choice. The page never stores passwords.
  const REMEMBER_KEY = 'math-atlas-remember-v1', USERNAME_RE = /^[A-Za-z0-9_]{3,32}$/;
  function remembered() {
    try {
      const r = JSON.parse(localStorage.getItem(REMEMBER_KEY));
      if (r && typeof r === 'object') return { on: r.on !== false, username: typeof r.username === 'string' && USERNAME_RE.test(r.username) ? r.username : '' };
    } catch { }
    return { on: true, username: '' };
  }
  function remember(on, username) {
    try { localStorage.setItem(REMEMBER_KEY, JSON.stringify(on ? { on: true, username } : { on: false })) } catch { }
  }
  const checkName = username => api('username', 'POST', { username });
  const nicknameGuide = () => t(
    '1~20자로 입력하세요. 나중에 변경할 수 있어요. 한 번 변경하면 30일 뒤에 다시 바꿀 수 있어요.',
    'Use 1–20 characters. You can change your nickname later. After each change, wait 30 days before changing it again.'
  );
  // Debounced availability feedback for either username or nickname.
  function nameHint(input, attrs = {}) {
    const hint = document.createElement('small');
    hint.id = attrs.id || 'name-hint-' + Math.random().toString(36).slice(2, 8);
    hint.className = attrs.className || 'name-hint';
    hint.setAttribute('aria-live', 'polite');
    input.setAttribute('aria-describedby', hint.id);
    let timer = 0, turn = 0;
    const say = (text, state) => { hint.textContent = text; hint.dataset.state = state || '' };
    input.addEventListener('input', () => {
      clearTimeout(timer);
      const name = input.value.trim(), mine = ++turn;
      say('');
      if (!name) return;
      if (!attrs.nickname && !/^[A-Za-z0-9_]{3,32}$/.test(name)) return say(t("영문, 숫자, 밑줄 3~32자로 입력하세요.", "Use 3–32 letters, digits or underscores."), 'bad');
      timer = setTimeout(async () => {
        say(t("확인 중…", "Checking…"));
        try {
          const { available } = attrs.nickname ? await api('nickname','POST',{nick:name}) : await checkName(name);
          if (attrs.nickname) {
            if (mine === turn) say(available ? t('사용할 수 있는 닉네임이에요.', 'This nickname is available.') :
              t('이 닉네임은 사용할 수 없습니다.', 'This nickname is unavailable.'), available ? 'ok' : 'taken');
            return;
          }
          if (mine === turn) say(available ? t("사용할 수 있는 아이디예요.", "This username is available.") : t("이미 사용 중인 아이디예요.", "That username is already in use."), available ? 'ok' : 'taken');
        } catch (error) { if (mine === turn) say(error.message, 'bad') }
      }, 400);
    });
    return hint;
  }

  function panel(A, rankOnly=false) {
    const { h, confirmBox } = MA.ui;
    const heading=rankOnly?t('레벨 랭킹','Level ranking'):t("온라인 친구","Online friends");
    const section=h('section',{'aria-label':heading,class:rankOnly?'level-board':'friend-panel'});
    const body = h('div', { class: 'online-body' });
    const status = h('p', { role: 'status', 'aria-live': 'polite', class: 'online-status' });
    section.append(rankOnly ? h('h2',{tabindex:'-1'},h('i',{class:'ic ic-trophy','aria-hidden':'true'}),heading)
      : h('h3', null, heading), body, status);
    const where = access();
    function personal() {
      const me=snapshotOf(A);
      return h('div',{class:'rank-player'},MA.ui.avatar(MA.friends.profileOf(A.progress).avatar,2),
        h('strong',null,me.nick),h('span',null,'Lv. '+me.level,h('small',null,me.totalXP.toLocaleString()+' XP')));
    }
    if (rankOnly && where.kind!=='server') {
      body.append(personal(),h('p',null,t('계정 서버에 로그인하면 전체 순위와 친구 순위를 볼 수 있어요.',
        'Sign in on the game server for global and friend rankings.')));
      if (where.kind==='linked') body.append(h('a',{class:'px-btn',href:where.url,rel:'noreferrer'},
        t('계정 서버에서 열기','Open game on account server')));
      return section;
    }
    if (where.kind === 'linked') {
      const game = new URL(where.url);
      game.hash = 'account';
      body.append(
        h('p', null, t('가입하거나 닉네임으로 친구를 추가하려면 계정 서버에서 지도를 여세요.', 'Open the game on the account server to sign up or add friends by nickname.')),
        h('a', { class: 'px-btn', href: game.href, rel: 'noreferrer' }, t('계정 서버에서 열기', 'Open game on account server')),
        h('small', null, game.host));
      return section;
    }
    if (where.kind !== 'server') {
      body.append(h('p', null, t('게임 서버에서 로그인한 뒤 친구의 닉네임을 입력해 주세요.',
        'Sign in on the game server and enter your friend’s nickname.')));
      return section;
    }

    let session = null, lists = null, tab='friends';
    let publicSignup = false;
    const button = (label, onClick) => h('button', { type: 'button', class: 'px-btn', onclick: onClick }, label);
    const submit = label => h('button', { type: 'submit', class: 'px-btn primary' }, label);
    function usernameInput(label, props) {
      return h('label', { class: 'online-field' }, label, h('input', {
        name: 'username', type: 'text', required: true, minlength: '3', maxlength: '32',
        pattern: '[A-Za-z0-9_]{3,32}', title: t("영문, 숫자, 밑줄 3~32자", "3–32 letters, numbers or underscores"), autocapitalize: 'none', spellcheck: 'false', ...props,
      }));
    }

    function nickField(label) {
      const input = h('input', {name:'nick',type:'text',required:true,autocomplete:'nickname',maxlength:'40',
        autocapitalize:'none',spellcheck:'false',placeholder:t('닉네임을 설정해 주세요','Choose a nickname')});
      return [h('label',{class:'online-field'},label,input),nameHint(input,{nickname:true})];
    }
    function renameForm() {
      const {nick,nextChange} = session.user;
      if (nextChange > Date.now()) {
        const date = new Date(nextChange).toLocaleString(t('ko-KR','en'));
        return h('small',{id:'nextNickname'},t('다음 닉네임 변경 가능일 · ','Next nickname change · ')+date);
      }
      const form=h('form',{class:'online-form',id:'renameForm'},
        nickField(nick?t('새 닉네임','New nickname'):t('닉네임을 설정해 주세요','Choose a nickname')),
        h('small',null,nick ? t('변경하면 30일 뒤에 다시 바꿀 수 있어요.',
          'After a change, you can change your nickname again in 30 days.') : nicknameGuide()),
        submit(nick?t('닉네임 변경','Change nickname'):t('닉네임 설정','Set nickname')));
      form.onsubmit=async e=>{
        e.preventDefault();
        const value=form.elements.nick.value.trim();
        if (!value || value===nick || form.querySelector('[data-state=taken]')) return;
        if (nick && !await confirmBox(t('닉네임 변경','Change nickname'),
          t('“'+value+'”으로 변경할까요? 다음 변경은 30일 후에 가능해요.',
            'Change to “'+value+'”? You can change it again in 30 days.'),t('변경','Change'))) return;
        run(async()=>{
          session=await api('nickname','PUT',{nick:value,previous:nick});
          everyone=null;
          board='friends';
          await showSession();
          return t('닉네임을 저장했어요.','Nickname saved.');
        });
      };
      return nick ? h('details',{id:'renameDetails'},h('summary',null,t('닉네임 변경','Change nickname')),form) : form;
    }
    let pending = false;
    async function run(action) {
      if (pending) return;
      pending = true;
      body.inert = true;
      section.setAttribute('aria-busy', 'true');
      status.textContent = t("연결 중…", "Connecting…");
      try {
        status.textContent = await action() || '';
      } catch (error) {
        if (error.status === 401 && session?.user) {
          session = null; lists = null;
          if (rankOnly) body.replaceChildren(button(t('다시 연결','Reconnect'),()=>run(connect)));
          else auth(false);
        } else if (rankOnly && !lists) body.replaceChildren(button(t('다시 연결','Reconnect'),()=>run(connect)));
        status.textContent = error.message;
      } finally {
        body.inert = false;
        section.removeAttribute('aria-busy');
        pending = false;
      }
    }

    async function connect() {
      session = await api('session');
      known.checked = true;
      publicSignup = session.registrationMode === 'public';
      return showSession();
    }
    async function showSession() {
      if (rankOnly && !session.user?.nick) {
        body.replaceChildren(personal(),h('p',null,t('로그인하고 닉네임을 설정하면 랭킹을 볼 수 있어요.',
          'Sign in and choose a nickname to see the rankings.')),
          button(t('계정 열기','Open account'),()=>document.getElementById('btnFriends').click()));
        return;
      }
      if (!session.user) { auth(Boolean(inviteToken())); return }
      if (!session.user.nick) { account(); return }
      lists = null;
      account();
      lists = await api('friends');
      if (rankOnly) everyone=await api('ranking');
      account();
    }
    function auth(signup) {
      const saved = remembered();
      const nameField = usernameInput(t("계정 아이디", "Username"), { autocomplete: 'username' });
      if (!signup && saved.on && saved.username) nameField.querySelector('input').value = saved.username;
      const form = h('form', { class: 'online-form' },
        signup ? null : h('p', null, t("로그인하면 닉네임으로 친구를 추가하고 레벨 랭킹을 볼 수 있어요.", "Sign in to add friends by nickname and see the level ranking.")),
        nameField,
        signup ? nameHint(nameField.querySelector('input')) : null,
        h('label', { class: 'online-field' }, t("비밀번호", "Password"), h('input', {
          type: 'password', name: 'password', required: true, minlength: '10', maxlength: '128',
          autocomplete: signup ? 'new-password' : 'current-password',
        })),
        h('label', { class: 'toggle online-remember' }, h('input', { type: 'checkbox', name: 'remember', id: 'onlineRemember', checked: saved.on }),
          h('span', null, t("로그인 정보 기억하기", "Remember me"), h('small', null, t("아이디를 이 기기에 기억하고 30일 동안 로그인 상태를 유지해요. 끄면 브라우저를 닫을 때 로그아웃돼요.", "Keeps your username on this device and keeps you signed in for 30 days. Off, you are signed out when the browser closes.")))),
        signup ? h('small', null, t("아이디는 영문·숫자·밑줄 3~32자, 비밀번호는 10~128자예요. 가입 후 닉네임을 정해 주세요.", "Use 3–32 English letters, digits or underscores for your username and 10–128 characters for your password. Choose a nickname after signup.")) : null,
        h('div', { class: 'row' }, submit(signup ? t("가입하기", "Sign up") : t("로그인", "Sign in")),
          (publicSignup || inviteToken()) ? button(signup ? t("로그인으로", "Back to sign in") : (publicSignup ? t("새 계정 만들기", "Create an account") : t("초대로 가입", "Join with an invitation")), () => { status.textContent = ''; auth(!signup) })
            : h('small', null, t("새 계정은 운영자에게 받은 초대 링크에서 만들 수 있어요.", "To create an account, open an invitation link from the site operator."))));
      form.addEventListener('submit', e => {
        e.preventDefault();
        run(async () => {
          const keep = form.elements.remember.checked;
          session = await api(signup ? 'signup' : 'login', 'POST', {
            username: form.elements.username.value.trim(), password: form.elements.password.value, remember: keep,
            ...(signup ? { invite: inviteToken() } : {}),
          });
          remember(keep, session.user ? session.user.username : form.elements.username.value.trim());
          if (signup) history.replaceState(history.state, '', location.pathname + location.search);
          form.elements.password.value = '';
          await showSession();
          return signup ? t("가입했어요.", "Account created.") : t("로그인했어요.", "Signed in.");
        });
      });
      body.replaceChildren(form);
    }

    function friendAction(label, path, method, username, confirmRemove = false) {
      return button(label, () => run(async () => {
        if (confirmRemove && !await confirmBox(t("친구 삭제", "Remove friend"), t('@' + username + ' 님을 온라인 친구에서 삭제할까요?', 'Remove @' + username + ' from your friends?'), t("삭제", "Remove"))) return '';
        lists = await api(path, method, { username });
        if (path==='friends/accept') tab='friends';
        account();
        return t('@' + username + ' · ' + label + ' 완료', '@' + username + ' · ' + label + ' ✓');
      }));
    }

    function describe(profile) {
      if (!profile) return t("공유한 학습 요약이 없어요.", "No study summary shared.");
      return [profile.nick, profile.title && A.map.game.titleLabel(profile.title), 'Lv ' + profile.level, profile.totalXP + ' XP'].filter(Boolean).join(' · ');
    }

    // ---- level ranking: accepted friends who share their level, or everyone who joined ----
    let board = rankOnly?'all':'friends', everyone = null;
    const rankRow = (rank, r) => h('li',{class:'rank-row'+(r.me?' me':''),'data-place':rank},
      h('strong',{class:'rank-n'},rank+t('위','.')),
      h('span',null,h('strong',null,r.nick+(r.me?t(' (나)',' (me)'):'')),
        h('small',null,'@'+r.username+(r.title?' · '+A.map.game.titleLabel(r.title):''))),
      h('span',{class:'rank-score'},'Lv. '+r.level,h('small',null,r.totalXP.toLocaleString()+' XP')));
    // Scores are what each player's browser reports; the server does not check them (MA-01).
    const unverified = () => h('small', { class: 'rank-unverified', 'data-rank': 'unverified' },
      t("순위의 레벨과 XP는 각 플레이어가 직접 보고한 값이며 서버가 검증하지 않아요.", "Levels and XP in this ranking are reported by each player and are not verified by the server."));
    function ranking() {
      return [...rankingRows(),unverified()];
    }
    function rankingRows() {
      if (board === 'friends') {
        const friends = lists ? lists.friends : [];
        const rows = [{ username: session.user.username, ...snapshotOf(A), me: true },
          ...friends.filter(f => f.profile).map(f => ({ username: f.username, ...f.profile }))]
          .sort((a, b) => b.totalXP - a.totalXP || b.level - a.level || a.username.localeCompare(b.username));
        const hidden = friends.filter(f => !f.profile).length;
        return [h('ol', { class: 'online-ranking', 'aria-label': t("친구 레벨 순위", "Friends by level") }, rows.map((r, i) => rankRow(i + 1, r))),
          hidden ? h('small', null, t('레벨을 공개하지 않은 친구 ' + hidden + '명은 순위에 없어요.', hidden + ' friend(s) who do not share their level are not ranked.')) : null,
          session.profile ? null : h('small', null, t("내 레벨은 아직 공개하지 않아서 친구에게는 보이지 않아요.", "Your level is not shared yet, so friends do not see it."))];
      }
      if (!everyone) return [h('p', null, t("불러오는 중…", "Loading…"))];
      const me = session.user.username;
      const nodes = [everyone.top.length
        ? h('ol', { class: 'online-ranking', 'aria-label': t("전체 레벨 순위", "Everyone by level") }, everyone.top.map(r => rankRow(r.rank, { ...r, me: r.username === me })))
        : h('p', null, t("아직 전체 랭킹에 참여한 사람이 없어요.", "Nobody has joined the ranking yet."))];
      if (everyone.me && everyone.me.rank > everyone.top.length) nodes.push(h('ol', { class: 'online-ranking' }, rankRow(everyone.me.rank, { ...everyone.me, me: true })));
      nodes.push(h('small', null, (everyone.me ? '' : t("전체 랭킹에 참여하면 내 순위도 보여요. ", "Join the ranking to see your place. ")) + t('참여 ' + everyone.total + '명', everyone.total + ' players')));
      return nodes;
    }
    function boardTab(key, label) {
      return h('button', { type: 'button', class: 'px-btn', 'data-board': key, 'aria-pressed': String(board === key), onclick: () => {
        board = key;
        if (key === 'all' && !everyone) run(async () => { everyone = await api('ranking'); account(); return '' });
        account();
        body.querySelector('[data-board=' + key + ']')?.focus();
      } }, label);
    }

    function friendsView(search) {
      const options=[['friends',t('친구 목록','Friends')],['outgoing',t('친구 추가','Add friend')],['incoming',t('받은 신청','Inbox')]];
      function switchTo(key) {
        tab=key;
        status.textContent='';
        account();
        body.querySelector('[aria-selected=true]')?.focus({preventScroll:true});
      }
      const tabs=h('div',{class:'friend-tabs',role:'tablist','aria-label':t('친구 메뉴','Friends menu')},
        options.map(([key,label],i)=>h('button',{type:'button',class:'px-btn',role:'tab',id:'tab-'+key,
          'aria-selected':String(tab===key),'aria-controls':'friendContent',tabindex:tab===key?'0':'-1',
          onclick:()=>switchTo(key),onkeydown:e=>{
            const idx={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
            if (idx!=null) { e.preventDefault(); switchTo(options[idx][0]) }
          }},label,key==='incoming' && lists?.incoming.length ? h('span',{class:'friend-badge'},String(lists.incoming.length)) : null)));
      const content=h('section',{id:'friendContent',role:'tabpanel','aria-labelledby':'tab-'+tab});
      if (!lists) return [tabs,content];
      if (tab==='outgoing') content.append(search);
      const label={friends:t('친구','Friends'),incoming:t('받은 신청','Incoming requests'),outgoing:t('보낸 요청','Sent requests')}[tab];
      const empty={friends:t('친구 추가 탭에서 닉네임으로 친구를 찾아보세요.','Find someone by nickname in Add friend.'),
        incoming:t('새로 받은 신청이 없어요.','No new requests.'),outgoing:t('보낸 요청이 없어요.','No pending requests.')}[tab];
      const people=lists[tab];
      const cards=h('ul',{class:'friend-scroll',tabindex:'0','aria-label':label});
      for (const person of people) {
        const {username,nick,profile}=person;
        const detail=tab!=='friends'?'@'+username:profile?
          'Lv. '+profile.level+' · '+profile.totalXP.toLocaleString()+' XP':t('레벨 비공개','Level private');
        const row=h('li',{class:'online-person'},
          h('div',{class:'friend-portrait'},MA.ui.avatar(person.avatar??0,3)),
          h('div',{class:'friend-info'},h('strong',null,nick||'@'+username),h('small',null,detail)));
        const controls=h('div',{class:'friend-actions'});
        if (tab==='incoming') controls.append(friendAction(t('수락','Accept'),'friends/accept','POST',username),
          friendAction(t('거절','Decline'),'friends/reject','POST',username));
        if (tab==='outgoing') controls.append(friendAction(t('요청 취소','Cancel request'),'friends/requests','DELETE',username));
        if (tab==='friends') {
          const remove=friendAction(t('친구 삭제','Remove friend'),'friends','DELETE',username,true);
          remove.title=t('친구 삭제','Remove friend');
          remove.setAttribute('aria-label',remove.title);
          remove.replaceChildren(h('i',{class:'ic ic-close','aria-hidden':'true'}));
          controls.append(remove);
        }
        row.append(controls);
        cards.append(row);
      }
      content.append(h('div',{class:'friends-heading'},h('strong',null,label+' ('+people.length+')'),
        button(t('새로고침','Refresh'),()=>run(connect))),people.length ? cards : h('p',{class:'friend-empty'},empty));
      return [tabs,content];
    }

    function friendSearch() {
      const label=t('친구의 닉네임','Friend’s nickname');
      const target=h('input',{type:'text',required:true,autocomplete:'off',autocapitalize:'none',
        maxlength:'40',spellcheck:'false',placeholder:label,'aria-label':label});
      const search=h('form',{class:'online-form online-add'},target,submit(t('친구 요청 보내기','Send friend request')));
      search.onsubmit=e=>{
        e.preventDefault();
        run(async()=>{
          const name=target.value.trim();
          lists=await api('friends/by-nickname','POST',{nick:name});
          account();
          return t(name+' 님에게 친구 요청을 보냈어요.', 'Friend request sent to '+name+'.');
        });
      };
      return search;
    }

    function account() {
      if (!rankOnly) {
        const {nick,username}=session.user;
        const identity=h('strong',null,(nick||t('닉네임 미설정','No nickname'))+' · @'+username);
        if (!nick) {
          body.replaceChildren(identity,renameForm());
          return;
        }
        body.replaceChildren(...friendsView(friendSearch()),
          h('div',{class:'friend-self'},identity,renameForm()));
        return;
      }
      const snapshot=snapshotOf(A);
      const nodes=[personal(),h('div',{class:'rank-tabs',role:'group','aria-label':t('랭킹 범위','Ranking scope')},
        boardTab('all',t('전체','Everyone')),boardTab('friends',t('친구','Friends')),
        button(t('새로고침','Refresh'),()=>run(connect))),...ranking()];

      // Sharing is opt-in. Once on, the summary follows progress automatically (see sync()).
      const toggle = (id, label, note, checked, change) => h('label', { class: 'toggle online-toggle' },
        h('input', { type: 'checkbox', id, checked, onchange: e => change(e.target.checked) }),
        h('span', null, label, h('small', null, note)));
      nodes.push(h('h4', null, t("내 레벨 공개", "Sharing my level")),
        h('p', null, t('공개되는 것: ', 'Shared: ') + describe(snapshot)),
        toggle('shareLevel', t("친구에게 내 레벨 공개", "Show my level to friends"),
          t("닉네임은 친구 요청에, 아바타는 친구 목록에 보여요. 켜면 수락한 친구에게 칭호·레벨·총 XP를 함께 공개해요. 책과 장별 진도는 친구에게 보이지 않아요.", "Requests show your nickname. Friends see your avatar. Sharing also shows accepted friends your title, level and XP. Book and chapter progress stay private."),
          Boolean(session.profile), on => run(async () => {
            if (on) await api('profile', 'PUT', { ...snapshot, share: true }); else await api('profile', 'DELETE', {});
            session.profile = known.profile; everyone = null;
            if (board === 'all') everyone = await api('ranking');
            account();
            return on ? t("친구에게 내 레벨을 공개했어요.", "Your level is now shown to friends.") : t("레벨 공개를 중단했어요.", "Your level is no longer shared.");
          })),
        toggle('joinRanking', t("전체 랭킹에 참여", "Join the ranking for everyone"),
          t("로그인한 모든 플레이어가 내 아이디·닉네임·칭호·레벨·총 XP를 볼 수 있어요. 켜면 친구 공개도 함께 켜져요.", "Every signed-in player can see your username, nickname, title, level and total XP. Turning this on also shares your level with friends."),
          Boolean(session.profile?.ranked), on => run(async () => {
            if (on || session.profile) await api('profile', 'PUT', { ...snapshot, ranked: on, ...(on ? { share: true } : {}) });
            session.profile = known.profile;
            everyone = await api('ranking');
            account();
            return on ? t("전체 랭킹에 참여했어요.", "You joined the ranking.") : t("전체 랭킹에서 빠졌어요.", "You left the ranking.");
          })));
      body.replaceChildren(...nodes);
    }

    // On a page served by the account server the panel connects at once: signed-in players see
    // their friends, others the sign-in form.
    run(connect);
    return section;
  }
  const currentUser = () => known.user;
  async function logout() { await MA.saves?.flush(); clearTimeout(syncTimer); syncNext = null; await api('logout', 'POST', {}) }
  // The server deletes the account and everything tied to it; this device then forgets
  // its copy of that account's save and a remembered username.
  async function deleteAccount(password) {
    const username = known.user?.username, key = MA.saves?.storageKey?.();
    clearTimeout(syncTimer); syncNext = null;
    await api('account/delete', 'POST', { password });
    try { if (key) localStorage.removeItem(key) } catch { }
    if (remembered().username === username) remember(remembered().on, '');
  }
  return { isGuest:()=>guest, setGuest, panel, inviteToken, api, access, snapshotOf, sync, start, signedIn, currentUser, logout, deleteAccount, checkName, nameHint, nicknameGuide, remembered, remember };

})();
