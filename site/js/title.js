// Title screen. It is loaded before the large catalog and shown at once, so the player can sign in
// (or start without an account) while the catalog downloads and the world is generated behind it.
// main.js drives it through MA.title.current: attach(), progress(), world(), ready(), entered,
// close() and fail(). Account access works as in the friends panel (MA.accounts.access()).
'use strict';
(() => {
  const MA = window.MA;
  const KEY = 'math-atlas-title-v1';
  const USERNAME = /^[A-Za-z0-9_]{3,32}$/;
  const t = (ko, en) => MA.lang.t(ko, en);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)');

  function el(tag, attrs, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else if (k === 'class') node.className = v;
      else node.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid !== null && kid !== undefined && kid !== false) node.append(kid instanceof Node ? kid : String(kid));
    return node;
  }

  // The title is skipped once a tab has passed it, for account links, which open their
  // own panel, and when a library session is being resumed.
  function wanted() {
    try { if (sessionStorage.getItem(KEY)) return false } catch { }
    if (location.hash === '#account') return false;
    if (MA.study && MA.study.peek()) return false;
    return true;
  }

  // ---- drifting mathematical symbols: hand-drawn bitmaps, one '#' per cell ----
  const GLYPHS = [
    ['....##.', '...#..#', '...#...', '...#...', '...#...', '...#...', '...#...', '#..#...', '.##....'], // integral
    ['#######', '#......', '.#.....', '..#....', '...#...', '..#....', '.#.....', '#......', '#######'], // sum
    ['#######', '.#...#.', '.#...#.', '.#...#.', '.#...#.', '.#...#.', '.#...##'], // pi
    ['.##...##.', '#..#.#..#', '#...#...#', '#..#.#..#', '.##...##.'], // infinity
    ['.....###', '.....#..', '.....#..', '....#...', '#...#...', '.#.#....', '..#.....'], // root
    ['..###.', '.#...#', '.....#', '..####', '.#...#', '#....#', '#...#.', '.###..'], // partial
    ['#######', '#.....#', '.#...#.', '.#...#.', '..#.#..', '..#.#..', '...#...'], // nabla
    ['..###..', '.#...#.', '#.....#', '#######', '#.....#', '.#...#.', '..###..'], // theta
    ['##.....', '..#....', '..#....', '...#...', '..##...', '.#..#..', '#....##'], // lambda
    ['..####', '.#....', '#.....', '######', '#.....', '.#....', '..####'], // element of
    ['#.....#', '#.....#', '.#####.', '.#...#.', '..#.#..', '..#.#..', '...#...'], // for all
    ['#####', '....#', '....#', '#####', '....#', '....#', '#####'], // exists
    ['.##...#', '#..###.', '.......', '.##...#', '#..###.'], // approximately
    ['...#...', '...#...', '#######', '...#...', '...#...', '.......', '#######'], // plus-minus
    ['...#...', '..#.#..', '..#.#..', '.#...#.', '.#...#.', '#######'], // delta
    ['..###..', '.#...#.', '#.....#', '#.....#', '#.....#', '.#...#.', '##...##'], // omega
    ['..###.#', '.#...#.', '#...#.#', '#..#..#', '#.#...#', '.#...#.', '#.###..'], // empty set
    ['#####.', '##...#', '##...#', '#####.', '##.#..', '##..#.', '##...#'], // real numbers
    ['...#...', '.#####.', '#..#..#', '#..#..#', '#..#..#', '.#####.', '...#...'], // phi
    ['......###', '........#', '#...#.###', '.#.#..#..', '..#...###', '.#.#.....', '#...#....'], // x squared
  ];

  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let x = Math.imul(a ^ (a >>> 15), a | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function symbolField(canvas) {
    const g = canvas.getContext('2d');
    const sprites = new Map();
    let items = [], w = 0, h = 0, raf = 0, last = 0, ink = '', running = false;
    function sprite(index, scale) {
      const key = index + ':' + scale + ':' + ink;
      if (sprites.has(key)) return sprites.get(key);
      const rows = GLYPHS[index], c = document.createElement('canvas');
      c.width = rows[0].length * scale; c.height = rows.length * scale;
      const cg = c.getContext('2d');
      cg.fillStyle = ink;
      rows.forEach((row, y) => [...row].forEach((cell, x) => { if (cell === '#') cg.fillRect(x * scale, y * scale, scale, scale) }));
      sprites.set(key, c);
      return c;
    }
    function layout() {
      w = canvas.clientWidth || innerWidth; h = canvas.clientHeight || innerHeight;
      canvas.width = w; canvas.height = h;
      ink = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#3b2412';
      const random = rng(20261211), count = Math.max(14, Math.min(46, Math.round(w * h / 24000)));
      items = Array.from({ length: count }, (_, i) => {
        const scale = 2 + Math.floor(random() * 3);
        return {
          glyph: (i * 7 + Math.floor(random() * GLYPHS.length)) % GLYPHS.length, scale,
          x: random() * (w + 80) - 40, y: random() * h,
          vx: (6 + 7 * scale) * (random() < .8 ? 1 : -1), vy: -(1 + random() * 3),
          bob: 2 + random() * 5, phase: random() * 6.283, alpha: .1 + .07 * scale,
        };
      });
      draw(0);
    }
    function draw(time) {
      g.clearRect(0, 0, w, h);
      for (const s of items) {
        const img = sprite(s.glyph, s.scale);
        g.globalAlpha = s.alpha;
        g.drawImage(img, Math.round(s.x), Math.round(s.y + Math.sin(time / 1700 + s.phase) * s.bob));
      }
      g.globalAlpha = 1;
    }
    function step(now) {
      if (!running) return;
      const dt = Math.min(.05, last ? (now - last) / 1000 : 0); last = now;
      for (const s of items) {
        s.x += s.vx * dt; s.y += s.vy * dt;
        const size = 12 * s.scale;
        if (s.x > w + size) s.x = -size; else if (s.x < -size * 2) s.x = w + size;
        if (s.y < -size) s.y = h + size;
      }
      draw(now);
      raf = requestAnimationFrame(step);
    }
    function start() {
      if (running || still.matches) return;
      running = true; last = 0; raf = requestAnimationFrame(step);
    }
    function stop() { running = false; cancelAnimationFrame(raf) }
    const motion = () => { if (still.matches) { stop(); draw(0) } else start() };
    still.addEventListener('change', motion);
    window.addEventListener('resize', layout);
    layout(); start();
    return {
      recolor: layout,
      destroy() { stop(); still.removeEventListener('change', motion); window.removeEventListener('resize', layout) },
    };
  }

  // ---- the screen ----
  function open() {
    // Back on the title (for example after signing out), a reload must show it again.
    try { sessionStorage.removeItem(KEY) } catch { }
    const hooks = {};
    const state = { view: 'checking', user: null, publicSignup: false, error: '', entered: false, ready: false, percent: 0, values: {} };
    let enter;
    const entered = new Promise(resolve => { enter = resolve });

    const world = el('canvas', { class: 'intro-world', 'aria-hidden': 'true' });
    const symbols = el('canvas', { class: 'intro-symbols', 'aria-hidden': 'true' });
    const fog = n => el('div', { class: 'intro-fog intro-fog-' + n, 'aria-hidden': 'true' }, el('i'), el('i'), el('i'));
    const logo = el('h1', { class: 'intro-logo', id: 'introLogo', 'data-text': 'Math Atlas' }, el('span', { class: 'intro-ink' }, 'Math Atlas'));
    // Worn, frayed edges for the logo; the filter lives in the page so CSS can refer to it by id.
    const svg = 'http://www.w3.org/2000/svg', rough = document.createElementNS(svg, 'svg');
    rough.setAttribute('width', '0'); rough.setAttribute('height', '0'); rough.setAttribute('aria-hidden', 'true');
    rough.style.position = 'absolute';
    rough.innerHTML = '<filter id="introRough" x="-5%" y="-5%" width="110%" height="110%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>';
    logo.style.filter = 'url(#introRough)';
    const card = el('div', { class: 'intro-card' });
    const bar = el('progress', { max: '100', value: '0' });
    const barLabel = el('span', { class: 'intro-foot-label' });
    const foot = el('div', { class: 'intro-foot' }, barLabel, bar);
    const langButton = el('button', { class: 'intro-btn intro-small', type: 'button', onclick: switchLanguage });
    const themeButton = el('button', { class: 'intro-btn intro-small', type: 'button', onclick: switchTheme });
    const root = el('section', { id: 'intro', 'aria-labelledby': 'introLogo' },
      rough, world, fog('back'), symbols, fog('front'),
      el('div', { class: 'intro-corner' }, langButton, themeButton),
      el('div', { class: 'intro-stage' }, el('header', { class: 'intro-head' }, logo), card, foot));
    document.body.append(root);
    const loading = document.getElementById('loading');
    if (loading) loading.setAttribute('aria-hidden', 'true');
    const field = symbolField(symbols);

    function labels() {
      langButton.textContent = t('English', '한국어');
      langButton.setAttribute('aria-label', t('Switch to English', '한국어로 보기'));
      const dark = document.documentElement.dataset.theme === 'dark';
      themeButton.textContent = dark ? t('라이트', 'Light') : t('다크', 'Dark');
      themeButton.setAttribute('aria-label', dark ? t('라이트 모드로 바꾸기', 'Switch to light mode') : t('다크 모드로 바꾸기', 'Switch to dark mode'));
      progress(state.percent);
    }
    function switchLanguage() {
      MA.settings.set('language', MA.settings.prefs.language === 'en' ? 'ko' : 'en');
      if (hooks.relabel) hooks.relabel();
      labels(); render(false);
      langButton.focus({ preventScroll: true });
    }
    function switchTheme() {
      const dark = document.documentElement.dataset.theme === 'dark';
      MA.settings.set('theme', dark ? 'light' : 'dark');
      if (hooks.palette) hooks.palette();
      field.recolor(); labels();
      themeButton.focus({ preventScroll: true });
    }

    function progress(percent) {
      state.percent = percent;
      bar.value = percent;
      barLabel.textContent = state.ready ? t('지도 준비 완료', 'Map ready') : t('지도 준비 중 ', 'Preparing the map ') + percent + '%';
      const wait = card.querySelector('.intro-wait progress');
      if (wait) { wait.value = percent; card.querySelector('.intro-wait-label').textContent = t('지도를 펼치는 중… ', 'Unrolling the map… ') + percent + '%' }
    }

    // ---- card views ----
    const button = (label, onclick, cls = '') => el('button', { class: 'intro-btn ' + cls, type: 'button', onclick }, label);
    const link = (label, onclick) => el('button', { class: 'intro-link', type: 'button', onclick }, label);
    const note = text => el('p', { class: 'intro-note' }, text);
    const status = () => el('p', { class: 'intro-status', role: 'alert' });
    function playGuest() {
      if (state.entered || card.getAttribute('aria-busy')==='true') return;
      state.user = null;
      MA.accounts.setGuest(true);
      proceed();
    }
    const guest = (primary=false) => button(t('게스트 로그인','Play as guest'),playGuest,
      'intro-guest'+(primary?' primary':''));
    const guestHint = () => el('small',{class:'intro-hint'},t('게스트 진도는 이 기기에만 저장돼요.',
      'Guest progress is saved only on this device.'));

    function input(name, label, attrs) {
      const id = 'intro-' + name;
      return [el('label', { for: id }, label), el('input', { id, name, ...attrs })];
    }

    // "Remember me" is shared with the friends panel (MA.accounts.remembered / remember).
    function form(signup) {
      const invite = MA.accounts.inviteToken(), saved = MA.accounts.remembered();
      const rows = [
        ...input('username', t('아이디', 'Username'), { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', maxlength: '32', required: true }),
        ...input('password', t('비밀번호', 'Password'), { type: 'password', autocomplete: signup ? 'new-password' : 'current-password', maxlength: '128', required: true }),
        ...(signup ? input('confirm', t('비밀번호 확인', 'Confirm'), { type: 'password', autocomplete: 'new-password', maxlength: '128', required: true }) : []),
      ];
      // Sign-up says at once whether the username is free; the server checks again on submit.
      if (signup) rows.splice(2, 0, MA.accounts.nameHint(rows[1], { id: 'intro-name-hint', className: 'intro-name-hint' }));
      if (!signup && saved.on && saved.username) rows[1].value = saved.username;
      const go = el('button', { class: 'intro-btn primary intro-go', type: 'submit' }, signup ? t('가입', 'Sign up') : t('로그인', 'Sign in'));
      const keep = el('input', { id: 'intro-remember', name: 'remember', type: 'checkbox' });
      keep.checked = saved.on;
      const keepRow = el('label', { class: 'intro-remember', for: 'intro-remember', title: t('아이디를 이 기기에 기억하고 30일 동안 로그인 상태를 유지해요. 끄면 브라우저를 닫을 때 로그아웃돼요.', 'Remember your username on this device and stay signed in for 30 days. Off, you are signed out when the browser closes.') },
        keep, el('span', null, t('로그인 정보 기억하기', 'Remember me')));
      const message = status();
      const f = el('form', { class: 'intro-form' + (signup ? ' signup' : ''), novalidate: true, 'aria-label': signup ? t('새 계정 만들기', 'Create an account') : t('로그인', 'Sign in') }, rows, go, keepRow);
      f.addEventListener('submit', async event => {
        event.preventDefault();
        const username = f.elements.username.value.trim(), password = f.elements.password.value;
        const problem = !USERNAME.test(username) ? t('아이디는 영문, 숫자, 밑줄 3~32자로 입력하세요.', 'Use 3–32 English letters, digits or underscores for your username.')
          : password.length < 10 ? t('비밀번호는 10~128자로 입력하세요.', 'Use 10–128 characters for your password.')
            : signup && f.elements.confirm.value !== password ? t('두 비밀번호가 달라요.', 'The two passwords do not match.') : '';
        const hint = f.querySelector('.intro-name-hint');
        if (!problem && hint && hint.dataset.state === 'taken') { message.textContent = hint.textContent; f.elements.username.focus(); return }
        if (problem) { message.textContent = problem; (problem.includes('비밀번호') || problem.includes('password') ? f.elements.password : f.elements.username).focus(); return }
        message.textContent = '';
        f.inert = true; card.setAttribute('aria-busy', 'true'); go.textContent = t('확인 중…', 'Checking…');
        try {
          const session = await MA.accounts.api(signup ? 'signup' : 'login', 'POST', { username, password, remember: keep.checked, ...(signup && invite ? { invite } : {}) });
          MA.accounts.remember(keep.checked, session.user ? session.user.username : username);
          if (signup && invite) history.replaceState(history.state, '', location.pathname + location.search);
          state.user = session.user;
          state.values = {};
          if (!session.user.nick) {
            f.reset();
            card.removeAttribute('aria-busy');
            show('nickname');
          } else proceed();
        } catch (err) {
          f.inert = false; card.removeAttribute('aria-busy');
          go.textContent = signup ? t('가입', 'Sign up') : t('로그인', 'Sign in');
          message.textContent = err.message;
          f.elements.password.value = '';
          if (signup) f.elements.confirm.value = '';
          f.elements.password.focus();
        }
      });
      const others = [];
      if (signup) others.push(link(t('로그인으로', 'Back to sign in'), () => show('signin')));
      else if (state.publicSignup || invite) others.push(link(state.publicSignup ? t('새 계정 만들기', 'Create an account') : t('초대로 가입', 'Join with an invitation'), () => show('signup')));
      others.push(guest());
      return [
        signup && invite ? note(t('초대 링크로 새 계정을 만들어요.', 'Create an account with your invitation.')) : null,
        f,
        signup ? el('small', { class: 'intro-hint' }, t('아이디는 영문·숫자·밑줄 3~32자, 비밀번호는 10~128자예요.', 'Usernames are 3–32 letters, digits or underscores; passwords are 10–128 characters.')) : null,
        message,
        !signup && !state.publicSignup && !invite ? el('small', { class: 'intro-hint' }, t('새 계정은 운영자에게 받은 초대 링크에서 만들 수 있어요.', 'To create an account, open an invitation link from the site operator.')) : null,
        el('div', { class: 'intro-links' }, others), guestHint(),
      ];
    }

    // The account already exists. A failed claim or reload must never repeat signup.
    function chooseNickname() {
      const message=status();
      const [label,nick]=input('nick',t('닉네임','Nickname'),{type:'text',autocomplete:'nickname',
        maxlength:'40',required:true,autocapitalize:'none',spellcheck:'false'});
      const hint=MA.accounts.nameHint(nick,{nickname:true,id:'intro-nick-hint',className:'intro-name-hint'});
      const form=el('form',{class:'intro-form',novalidate:true},label,nick,hint,
        el('button',{class:'intro-btn primary intro-go',type:'submit'},t('확인','Save')));
      nick.addEventListener('input',()=>{ message.textContent=''; });
      form.onsubmit=async e=>{
        e.preventDefault();
        if (form.inert) return;
        if (!nick.value.trim() || hint.dataset.state==='taken') {
          message.textContent=hint.dataset.state==='taken' ? '' : t('닉네임을 설정해 주세요.','Please choose a nickname.');
          nick.focus();
          return;
        }
        form.inert=true;
        try {
          const session=await MA.accounts.api('nickname','PUT',{nick:nick.value,previous:null});
          state.user=session.user;
          proceed();
        } catch (err) {
          form.inert=false;
          message.textContent=err.message;
          nick.focus();
        }
      };
      return [
        el('p',{class:'intro-welcome'},t('닉네임을 설정해 주세요','Choose a nickname')),
        note(MA.accounts.nicknameGuide()),
        form,message,
        el('div',{class:'intro-links'},link(t('다른 계정으로 로그인','Use another account'),async()=>{
          try { await MA.accounts.logout(); state.user=null; show('signin') } catch(err) { message.textContent=err.message }
        }))
      ];
    }

    function views() {
      const where = MA.accounts.access();
      switch (state.view) {
        case 'checking': return [el('p', { class: 'intro-note', role: 'status' }, t('계정 서버에 연결하는 중…', 'Connecting to the account server…')), el('div', { class: 'intro-links' }, guest())];
        case 'signin': return form(false);
        case 'signup': return form(true);
        case 'nickname': return chooseNickname();
        case 'welcome': {
          const message = status();
          return [
            el('p', { class: 'intro-welcome' }, t('다시 오셨네요, ', 'Welcome back, '), el('strong', null, '@' + state.user.username)),
            el('div', { class: 'intro-actions' }, button(t('모험 계속하기', 'Continue'), () => proceed(), 'primary intro-wide')),
            message, guestHint(),
            el('div', { class: 'intro-links' }, guest(), link(t('다른 계정으로 로그인', 'Use another account'), async () => {
              try { await MA.accounts.api('logout', 'POST', {}); state.user = null; show('signin') } catch (err) { message.textContent = err.message }
            })),
          ];
        }
        case 'offline': return [
          note(state.error || t('계정 서버가 응답하지 않아요.', 'The account server did not respond.')),
          el('div', { class: 'intro-actions' }, button(t('다시 연결', 'Retry'), check), guest(true)), guestHint(),
        ];
        case 'linked': return [
          note(t('로그인과 친구 기능은 게임 서버에서 쓸 수 있어요. 여기서 시작하면 진행 상황은 이 기기에만 저장돼요.', 'Sign-in and friends live on the game server. Progress made here stays on this device.')),
          el('div', { class: 'intro-actions' },
            el('a', { class: 'intro-btn primary', href: where.url || '#', rel: 'noreferrer' }, t('게임 서버에서 로그인', 'Sign in on the game server')),
            guest()),
        ];
        case 'waiting': return [
          el('div', { class: 'intro-wait', role: 'status' }, el('span', { class: 'intro-wait-label' }), el('progress', { max: '100', value: String(state.percent) })),
        ];
        default: return [
          note(where.kind === 'pages'
            ? t('이 사본에는 계정 서버가 없어요. 진행 상황은 이 기기에 저장돼요.', 'This copy has no account server. Progress is saved on this device.')
            : t('이 페이지에서는 계정 서버를 쓸 수 없어요. 진행 상황은 이 기기에 저장돼요.', 'Accounts are not available on this page. Progress is saved on this device.')),
          el('div', { class: 'intro-actions' }, guest(true)),
        ];
      }
    }

    function render(focus = true) {
      for (const node of card.querySelectorAll('input')) state.values[node.name] = node.type === 'checkbox' ? node.checked : node.value;
      card.replaceChildren(...views().filter(Boolean));
      for (const node of card.querySelectorAll('input')) {
        const v = state.values[node.name];
        if (node.type === 'checkbox') { if (typeof v === 'boolean') node.checked = v }
        else if (v) node.value = v;
      }
      card.dataset.view = state.view;
      if (state.view === 'waiting') progress(state.percent);
      if (focus && finePointer.matches) {
        const first = [...card.querySelectorAll('input:not([type=checkbox])')].find(node => !node.value) || card.querySelector('.intro-btn.primary');
        if (first) first.focus({ preventScroll: true });
      }
    }
    function show(view) { state.view = view; state.values = {}; render() }

    async function check() {
      show('checking');
      try {
        const session = await Promise.race([
          MA.accounts.api('session'),
          new Promise((_, reject) => setTimeout(() => reject(Error(t('계정 서버가 응답하지 않아요. 연결을 확인하고 다시 시도해 주세요.', 'The account server did not respond. Check your connection and try again.'))), 6000)),
        ]);
        if (state.entered) return;
        state.publicSignup = session.registrationMode === 'public';
        state.user = session.user || null;
        show(state.user ? (state.user.nick ? 'welcome' : 'nickname') : MA.accounts.inviteToken() ? 'signup' : 'signin');
      } catch (err) {
        if (state.entered) return;
        state.error = err.message;
        show('offline');
      }
    }

    function proceed() {
      if (state.entered) return;
      state.entered = true;
      try { sessionStorage.setItem(KEY, '1') } catch { }
      if (!state.ready) show('waiting');
      enter();
    }

    labels();
    const kind = MA.accounts.access().kind;
    if (kind === 'server') check();
    else show(kind === 'linked' ? 'linked' : 'start');

    let closed = false;
    function remove() {
      if (closed) return;
      closed = true;
      field.destroy();
      root.remove();
      if (loading) loading.removeAttribute('aria-hidden');
    }
    return {
      entered,
      get user() { return state.user },
      attach(next) { Object.assign(hooks, next) },
      progress(percent) { if (!state.ready) progress(percent) },
      world(source) {
        if (!source || !source.width) return;
        const scale = Math.min(1, 1600 / source.width);
        world.width = Math.round(source.width * scale); world.height = Math.round(source.height * scale);
        const g = world.getContext('2d');
        g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
        g.drawImage(source, 0, 0, world.width, world.height);
        world.classList.add('shown');
      },
      ready() { state.ready = true; progress(100) },
      close() {
        if (closed) return;
        if (still.matches) return remove();
        root.classList.add('leaving');
        root.inert = true;
        setTimeout(remove, 520);
      },
      fail: remove,
    };
  }

  // open() is also used to return to the title after signing out, over the map that is already loaded.
  MA.title = { KEY, wanted, open, current: null };
  if (wanted()) {
    try { MA.title.current = open() } catch (err) { console.error(err) }
  }
})();
