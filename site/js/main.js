// Boot and state: load the catalog and saved progress, generate the world, paint it, and wire the
// map, HUD, search, panels and keys together. Every progress change goes through setProgress().
'use strict';
(() => {
  const { game, ui } = MA, { h } = ui;
  const $ = id => document.getElementById(id);
  const { t, field } = MA.lang;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const A = { cat: null, world: null, map: null, progress: null, view: null, night: document.documentElement.dataset.theme === 'dark', base: {}, stack: [], canvas: null, mini: null };
  window.MA.app = A; // for tests and debugging
  // The title screen (title.js) is already up when this runs; the map loads behind it.
  let intro = null;

  function shellLabels() {
    document.title = 'Math Atlas';
    const tools = [
      ['btnQuests', '퀘스트', 'Quests', ' (Q)'], ['btnShelf', '책장', 'Bookshelf', ' (B)'],
      ['btnList', '목록', 'Fields', ' (L)'], ['btnFriends', '동료', 'Friends', ' (F)'],
      ['btnSettings', '설정', 'Settings', ''],
    ];
    for (const [id, ko, en, shortcut] of tools) {
      const button = $(id);
      button.querySelector('span').textContent = t(ko, en);
      button.title = id === 'btnSettings' ? t('설정 / Settings', 'Settings / 설정') : t(ko, en) + shortcut;
      button.setAttribute('aria-label', button.title);
    }
    $('btnHub').textContent = t('메인', 'Home');
    $('btnLibrary').textContent = t('도서관', 'Library');
    $('btnLibrary').setAttribute('aria-label', t('도서관 입장', 'Enter library'));
    $('search').placeholder = t('검색 · Search (/)', 'Search (/)');
    document.querySelector('label[for="search"]').textContent = t('책, 저자, 장 제목, 분야 검색', 'Search books, authors, chapters, or fields');
    $('map').setAttribute('aria-roledescription', t('지도', 'map'));
    const labels = [
      ['map', '분야는 지방, 책은 마을입니다. 아래 분야 목록으로도 둘러볼 수 있습니다.', 'Fields are regions and books are towns. Explore using the field list.'],
      ['hud', '레벨', 'Level'], ['xpbar', '다음 레벨까지의 경험치', 'XP toward next level'],
      ['tutorialCard', '튜토리얼', 'Tutorial'], ['tools', '도구', 'Tools'],
      ['zoomIn', '확대 (+)', 'Zoom in (+)'], ['zoomOut', '축소 (−)', 'Zoom out (−)'],
      ['zoomFit', '전체 지도 (0)', 'Whole map (0)'], ['zoom', '확대 및 축소', 'Zoom'],
      ['minimap', '미니맵. 클릭하면 이동합니다.', 'Minimap. Click to move the view.'],
      ['panelClose', '닫기 (Esc)', 'Close (Esc)'], ['panelBack', '뒤로', 'Back'],
    ];
    for (const [id, ko, en] of labels) $(id).setAttribute('aria-label', t(ko, en));
  }

  function updatePalette() {
    MA.settings.apply();
    const night = document.documentElement.dataset.theme === 'dark';
    if (night === A.night) return;
    A.night = night;
    ui.chrome(night);
    if (A.view) paint();
  }

  // Language changes made on the title screen, possibly before the map exists.
  function relabel() {
    shellLabels();
    if (!A.progress) return;
    A.map = game.summarize(A.cat, A.progress);
    if (!A.view) return;
    A.view.v.map = A.map;
    hud(); tutorialCard(); scaleBar();
  }

  function settingsPanel() {
    const { prefs, set } = MA.settings;
    function choice(id, label, value, options, change) {
      const select = h('select', { id, onchange: event => change(event.target.value) },
        options.map(([key, text]) => h('option', { value: key }, text)));
      select.value = value;
      return h('label', { class: 'setting-row' }, label, select);
    }
    return [
      h('h2', { tabindex: '-1' }, t('설정', 'Settings')),
      choice('atlasLanguage', t('언어 / Language', 'Language / 언어'), prefs.language,
        [['ko', '한국어'], ['en', 'English']], language => {
          set('language', language);
          A.map = game.summarize(A.cat, A.progress);
          A.view.v.map = A.map;
          shellLabels();
          hud(); tutorialCard(); scaleBar();
          if (!$('results').hidden) search();
          ui.hideTip();
          renderPanel(false);
          $('atlasLanguage').focus({ preventScroll: true });
        }),
      choice('atlasQuizLanguage', t('문제 언어', 'Question language'), prefs.quizLanguage,
        [['auto', t('인터페이스 언어 따르기','Follow interface language')], ['ko','한국어'], ['en','English']], value => {
          set('quizLanguage', value);
          renderPanel(false);
          $('atlasQuizLanguage').focus({ preventScroll: true });
        }),
      h('p', {class:'setting-help'}, t('영어 번역: ', 'English translations: ') +
        MA.quizEnglish.counts().english + ' / ' + MA.quizEnglish.counts().total),
      choice('atlasUiScale', t('UI 크기', 'Interface size'), prefs.uiScale,
        MA.settings.scales.map(size => [size, size + '%']), size => {
          set('uiScale', size);
          ui.hideTip();
          measureInsets();
        }),
      choice('atlasQuizScale', t('문제 글자·수식 크기', 'Question and math size'), prefs.quizScale,
        MA.settings.scales.map(size => [size, size + '%']), size => set('quizScale', size)),
      choice('atlasTheme', t('화면 테마', 'Theme'), prefs.theme, [
        ['system', t('기기 설정 따르기', 'System default')],
        ['light', t('라이트 모드', 'Light')], ['dark', t('다크 모드', 'Dark')],
      ], theme => { set('theme', theme); updatePalette(); }),
      accountSettings(),
      MA.offline ? MA.offline.panel() : null,
      // Progress saves automatically, so the former Data panel's notes live here.
      h('h3', null, t('단축키', 'Keyboard shortcuts')),
      h('p', null, t('+ / − 확대·축소 · 0 전체 지도 · 화살표 이동 · / 검색 · Q 퀘스트 · B 책장 · L 목록 · Esc 닫기', '+ / − zoom · 0 fit map · arrows pan · / search · Q quests · B bookshelf · L fields · Esc close')),
      h('h3', null, t('글꼴', 'Font')),
      h('p', null, 'Galmuri (SIL Open Font License 1.1) — fonts/LICENSE.txt'),
    ];
  }

  // Account: who is signed in, with sign-out, on pages served by the account server.
  function accountSettings() {
    if (MA.accounts.access().kind !== 'server')
      return [h('h3',null,MA.accounts.isGuest() ? t('게스트','Guest') : t('저장','Saving')),MA.saves.panel()];
    const user = MA.accounts.currentUser();
    return [
      h('h3', null, t('계정', 'Account')),
      user ? MA.saves.panel() : null,
      user ? h('p', null, t('로그인 중 · ', 'Signed in · '), h('strong', null, '@' + user.username))
        : h('p', null, t('게스트 · 진행 상황은 이 기기에 저장돼요.', 'Guest · Progress is saved on this device.')),
      h('div', { class: 'row' }, user
        ? [h('button', { class: 'px-btn primary', type: 'button', id: 'settingsSignOut', onclick: signOut }, t('로그아웃', 'Sign out')),
          h('button', { class: 'px-btn', type: 'button', id: 'settingsDelete', onclick: deleteAccount }, t('탈퇴', 'Delete account'))]
        : h('button', { class: 'px-btn primary', type: 'button', id: 'settingsSignIn', onclick: () => backToTitle() }, t('로그인', 'Sign in'))),
    ];
  }
  async function signOut() {
    if (!await ui.confirmBox(t('로그아웃', 'Sign out'), t('로그아웃하고 시작 화면으로 돌아갈까요? 계정 기록은 다음 로그인 때 불러와요.', 'Sign out and return to the title screen? Account progress loads the next time you sign in.'), t('로그아웃', 'Sign out'))) return;
    try { await MA.accounts.logout() } catch (err) { ui.toast(err.message); return }
    ui.toast(t('로그아웃했어요.', 'Signed out.'));
    backToTitle();
  }
  // Deleting the account cannot be undone, so the password is asked again.
  async function deleteAccount() {
    const user = MA.accounts.currentUser();
    if (!user) return;
    const password = h('input', { type: 'password', id: 'deletePassword', autocomplete: 'current-password', maxlength: '128' });
    const status = h('p', { class: 'online-status', role: 'alert' });
    for (;;) {
      const body = h('div', null,
        h('p', null, t('탈퇴하면 @' + user.username + ' 계정의 진행 기록, 장비, 닉네임, 친구, 랭킹 기록이 모두 지워지고 되돌릴 수 없어요.',
          'Deleting @' + user.username + ' erases its progress, gear, nickname, friends and ranking. This cannot be undone.')),
        h('label', { class: 'online-field' }, t('비밀번호 확인', 'Confirm password'), password), status);
      const answer = await ui.dialog(t('계정 탈퇴', 'Delete account'), body, [
        { label: t('취소', 'Cancel'), value: false },
        { label: t('탈퇴하기', 'Delete account'), value: true, primary: true }], () => password.focus());
      if (!answer) return;
      if (!password.value) { status.textContent = t('비밀번호를 입력하세요.', 'Enter your password.'); continue; }
      try { await MA.accounts.deleteAccount(password.value) }
      catch (err) { status.textContent = err.message; password.value = ''; continue }
      ui.toast(t('탈퇴했어요. 계정 정보를 모두 지웠어요.', 'Account deleted. All of its data has been erased.'));
      return backToTitle();
    }
  }
  // The title screen over the loaded map: the faint world is the map itself and it opens at once.
  async function backToTitle() {
    if (intro) return;
    closePanel();
    try {
      intro = MA.title.open();
      intro.attach({ relabel, palette() { updatePalette(); if (intro && A.canvas) intro.world(A.canvas) } });
      intro.world(A.canvas);
      intro.ready();
      await intro.entered;
      intro.close();
    } catch (err) { console.error(err) } finally { intro = null }
    MA.accounts.sync(MA.accounts.snapshotOf(A));
    showHub(true);
    MA.character.welcome(A);
  }

  function loadingProgress(percent, label) {
    if (intro) intro.progress(percent);
    const bar = $('loadingBar');
    if (bar.value !== percent) {
      bar.value = percent;
      $('loadingPercent').textContent = percent + '%';
    }
    if (label) $('loadingLabel').textContent = label;
  }

  function nextPaint() {
    return new Promise(resolve => {
      if (document.hidden) setTimeout(resolve, 0);
      else requestAnimationFrame(() => setTimeout(resolve, 0));
    });
  }

  // The reading notes a book page shows (each chapter's and road's reason, the book's scope) come
  // from catalog-details.js once the map is up; the page names it in a prefetch link.
  let details = null;
  function loadDetails() {
    if (!details) details = new Promise(resolve => {
      if (window.CATALOG_DETAILS) return resolve(window.CATALOG_DETAILS);
      const tag = document.createElement('script');
      tag.src = document.getElementById('catalogDetails')?.getAttribute('href') || 'catalog-details.js';
      tag.onload = () => resolve(window.CATALOG_DETAILS || null);
      tag.onerror = () => { tag.remove(); resolve(null) };
      document.head.append(tag);
    }).then(found => {
      if (!found) { details = null; return false }
      applyDetails(found);
      return true;
    });
    return details;
  }
  function applyDetails(found) {
    for (const b of A.cat.books) {
      const [scope, why] = found.books[b.id] || [];
      if (scope) b.scope = scope;
      if (why) for (const s of b.stages) if (why[s.n]) s.why = why[s.n];
    }
    for (const r of [...A.cat.roads, ...(A.map?.roads || []), ...(A.world?.roads || [])]) {
      const why = found.roads[r.from + '>' + r.to + '>' + r.kind];
      if (why) r.why = why;
    }
    if (!$('panel').hidden && A.stack.length) renderPanel(false);
  }
  A.details = loadDetails;

  function revealMap() {
    const overlay = $('loading');
    $('game').inert = false;
    document.body.dataset.ready = '1';
    MA.offline?.start();
    loadDetails();
    loadingProgress(100, t('지도 준비 완료', 'Map ready'));
    if (still.matches) { overlay.hidden = true; return; }
    function dismiss(event) {
      if (event && (event.target !== overlay || event.animationName !== 'atlas-reveal')) return;
      clearTimeout(fallback);
      overlay.removeEventListener('animationend', dismiss);
      overlay.hidden = true;
    }
    const fallback = setTimeout(dismiss, 1200);
    overlay.addEventListener('animationend', dismiss);
    overlay.classList.add('revealing');
  }

  function fail(msg) {
    if (intro) { intro.fail(); intro = null }
    const overlay = $('loading');
    overlay.hidden = false;
    overlay.setAttribute('role', 'alert');
    $('loadingLabel').textContent = msg;
    $('loadingBar').hidden = true;
    $('loadingPercent').hidden = true;
  }

  // ---- painting ----
  // Only replace the chart when the set of reachable fields changes. If a
  // save switch overtakes generation, never install the previous player's chart.
  let chartTask;
  function updateChart() {
    if (chartTask) return chartTask;
    chartTask=(async()=>{
      while (A.world.chartKey!==A.map.chartKey) {
        const snapshot=A.map;
        const world=await MA.world.generateAsync(A.cat,undefined,snapshot);
        if (world.chartKey!==A.map.chartKey) continue;
        A.world=world;
        A.view.setWorld(world);
        A.base={};
        paint();
        if (A.view.v.selected && world.books.has(A.view.v.selected)) flyToBook(A.view.v.selected);
      }
    })().catch(err=>{
      console.error(err);
      ui.toast(t('지도를 새로고침해 주세요.','Please reload the map.'));
    }).finally(()=>{ chartTask=null });
    return chartTask;
  }
  function paint() {
    const key = A.night ? 'night' : 'day';
    if (!A.base[key]) A.base[key] = MA.art.paintBase(A.world, A.night);
    const dyn = MA.art.paintDynamic(A.base[key], A.world, A.map, A.night);
    const c = A.canvas || (A.canvas = document.createElement('canvas'));
    c.width = A.world.W; c.height = A.world.H;
    const g = c.getContext('2d'); g.putImageData(MA.art.toImageData(dyn, g), 0, 0);
    const m = A.mini || (A.mini = document.createElement('canvas'));
    m.width = 400; m.height = Math.round(400 * A.world.H / A.world.W);
    const mg = m.getContext('2d'); mg.imageSmoothingEnabled = true; mg.imageSmoothingQuality = 'high'; mg.drawImage(c, 0, 0, m.width, m.height);
    A.view.v.map = A.map; A.view.v.night = A.night; A.view.v.friendMarks = MA.friends.marks(A.progress);
    if (!A.tiles) A.tiles = {};
    if (!A.tiles[key]) { const t = MA.art.seaTile(A.night), tc = document.createElement('canvas'); tc.width = t.w; tc.height = t.h; const tg = tc.getContext('2d'); tg.putImageData(MA.art.toImageData(t, tg), 0, 0); A.tiles[key] = tc }
    A.view.v.seaTile = A.tiles[key];
    A.view.setImage(c, m);
  }

  // ---- HUD and scale bar ----
  function hud() {
    const lv = A.map.level, g = A.map.game, title = g.titles.includes(A.progress.title) ? A.progress.title : '';
    MA.hub.render(A);
    $('lv').textContent = 'Lv ' + lv.level;
    $('title').textContent = title ? g.titleLabel(title) : '';
    $('title').classList.toggle('atlas-medal', Boolean(title));
    $('title').dataset.rarity = title ? g.titleRarity(title) : 'common';
    $('xpfill').style.width = Math.round(100 * lv.within / lv.needed) + '%';
    const xb = $('xpbar'); xb.setAttribute('aria-valuemax', lv.needed); xb.setAttribute('aria-valuenow', lv.within);
    $('xptext').textContent = lv.within + ' / ' + lv.needed + t(' XP · 총 ', ' XP · Total ') + lv.total + ' XP';
    const c = g.challenges[0], btn = $('nextChallenge');
    btn.hidden = !c;
    if (c) {
      const s = c.starter && A.map.books.get(c.starter);
      const need = g.fields.get(c.field).requirement.groups.filter(x => !x.some(a => a.met)).map(x => x.map(a => a.label).join(t(' 또는 ', ' or '))).join(' · ');
      const route = g.routes.find(r=>!r.open && r.bosses.includes(c.field));
      const studyRoute = g.routes.find(r=>r.open && r.next.length && r.intro===c.field && r.clears<3);
      btn.textContent = route ? field(A.map.region(c.field))+t(' 보스 → ',' boss → ')+field(A.map.region(route.intro))
        : studyRoute ? field(A.map.region(c.field))+' · '+studyRoute.clears+'/3'+t('장',' chapters')
        : t('다음: ', 'Next: ') + field(A.map.region(c.field)) + (c.reason === 'closest' ? ' · ' + need : s ? ' · 『' + s.title + '』' : '');
      btn.title = c.reason === 'closest' ? g.fields.get(c.field).requirement.text : '';
      btn.onclick = () => openField(c.field, { fly: true });
    }
  }
  function scaleBar() {
    const z = A.view.scale() / A.view.v.dpr, L = [10, 20, 50, 100, 200, 500, 1000].find(l => l * z >= 60) || 1000;
    const el = $('scale'); el.querySelector('span').style.width = Math.round(L * z) + 'px'; el.querySelector('small').textContent = (L / 10) + t(' 리그', ' leagues');
  }

  // ---- panels ----
  const hubKey = 'math-atlas-hub-v1';
  function showHub(on) {
    closePanel();
    $('results').hidden = true;
    ui.hideTip();
    $('hub').hidden = !on;
    document.body.classList.toggle('at-hub', on);
    try { sessionStorage.setItem(hubKey, on ? '1' : '0') } catch {}
    if (on) MA.hub.render(A);
    else { measureInsets(); A.view.resize() }
    $(on ? 'hubExplore' : 'map').focus({preventScroll:true});
  }
  function renderPanel(focus) {
    const top = A.stack[A.stack.length - 1]; if (!top) return closePanel();
    const body = $('panelBody'), panel = $('panel'), y = panel.scrollTop;
    body.replaceChildren(...[top()].flat(Infinity).filter(Boolean));
    $('hub').inert = true;
    panel.hidden = false; document.body.classList.add('panel-open'); measureInsets();
    $('panelBack').hidden = A.stack.length < 2;
    if (focus) { panel.scrollTop = 0; body.querySelector('h2')?.focus({ preventScroll: true }) } else panel.scrollTop = y;
  }
  function openPanel(render, push) { if (!push) A.stack = []; A.stack.push(render); renderPanel(true) }
  function closePanel() {
    $('hub').inert = false;
    A.stack = []; $('panel').hidden = true; document.body.classList.remove('panel-open'); measureInsets();
    if (A.view) { A.view.v.selected = null; A.view.v.focusProvince = null; A.view.redraw() }
  }
  const visitKey = 'math-atlas-last-continent-v1';
  function province(key) { return A.world.provinces.find(p => p.key === key); }
  function rememberContinent(key) {
    if (!key || !A.world.conts.some(c => c.key === key && c.provinces.some(p=>!A.map.unexploredLand(p.key)))) return;
    try { localStorage.setItem(visitKey, key); } catch {}
  }
  function openBook(id, o = {}) {
    if (!A.map.books.has(id)) return;
    if (!A.map.canRead(id)) return openField(A.map.books.get(id).primary,o);
    if (!$('hub').hidden) showHub(false);
    rememberContinent(province(A.world.books.get(id)?.province)?.area);
    A.view.v.selected = id; A.view.v.focusProvince = null;
    openPanel(() => ui.panels.book(A, id), o.push); if (o.fly) flyToBook(id); A.view.redraw();
  }
  function openField(key, o = {}) {
    if (!A.map.region(key)) return;
    if (!$('hub').hidden) showHub(false);
    if (!A.map.unexploredLand(key)) rememberContinent(province(key)?.area);
    A.view.v.focusProvince = key; A.view.v.selected = null;
    openPanel(() => ui.panels.field(A, key), o.push); if (o.fly) flyToField(key); A.view.redraw();
  }
  // Keep the target clear of the panel: left of it on desktop, above the bottom sheet on phones.
  function offset(z) {
    if ($('panel').hidden) return [0, 0];
    return innerWidth > 700 ? [210 / z, 0] : [0, innerHeight * 0.3 / z];
  }
  function flyToBook(id) {
    const st = A.world.books.get(id); if (!st) return;
    const z = Math.max(A.view.v.cam.z, 3), [dx, dy] = offset(z);
    A.view.flyTo(st.x + dx, st.y + dy, z, [st.x, st.y]);
  }
  function flyToField(key) {
    const p = province(key);
    if (!p) return;
    const v = A.view.v, insets = { ...v.insets };
    if (!$('panel').hidden) {
      const panel = $('panel').getBoundingClientRect();
      if (innerWidth <= 700) insets.bottom = Math.max(insets.bottom, v.h - panel.top);
      else insets.right = Math.max(insets.right, v.w - panel.left);
    }
    v.focusContinent = p.area;
    const camera = frameLand([p], insets, 6);
    A.view.flyTo(camera.x, camera.y, camera.z, camera.destination);
  }

  // ---- progress ----
  let savedText, unsaved = false;
  function currentSave() {
    try { return localStorage.getItem(game.STORE_KEY) } catch { return undefined }
  }
  // A suspended tab may not have received its storage event when it resumes.
  // Never overwrite an intervening reset/import or resurrect a removed chapter.
  function refreshSave() {
    if (MA.saves.active()) return MA.saves.refresh();
    const raw = currentSave();
    if (raw === undefined || raw === savedText) return false;
    if (unsaved) {
      ui.toast(t('다른 탭에서도 기록이 바뀌었어요.', 'Progress also changed in another tab.'),
        t('이 탭을 닫기 전에 저장 공간을 확인하세요.', 'Check device storage before closing this tab.'));
      return true;
    }
    savedText = raw;
    setProgress(tidy(game.load()), {external:true});
    return true;
  }
  function setProgress(next, {external = false, switching = false, battleUnlocks} = {}) {
    if (!external && MA.saves.busy()) {
      ui.toast(t('기록을 불러온 후 다시 시도하세요.','Please retry after progress loads.'));
      return false;
    }
    if (!external && refreshSave()) {
      if (!unsaved) ui.toast(t('다른 탭의 변경을 불러왔어요. 다시 시도하세요.', 'Loaded changes from another tab. Please try again.'));
      return false;
    }
    const prev = A.progress;
    const before = A.map.level.level;
    A.progress = next; A.map = game.summarize(A.cat, next);
    const a = game.announce(A.progress, A.map); A.progress = a.progress;
    if (!external) {
      try {
        if (MA.saves.active()) MA.saves.put(A.progress);
        else { game.save(A.progress); savedText = JSON.stringify(A.progress) }
        unsaved = false;
      } catch {
        unsaved = true;
        ui.toast(t('저장 실패 · 현재 탭에서만 유지돼요.', 'Save failed. Changes are only in this tab.'),
          t('기기의 저장 공간을 확인해 주세요.', 'Check device storage before closing.'), 9000);
      }
      MA.accounts.sync(MA.accounts.snapshotOf(A));
    }
    if (!A.view || !A.canvas) return true;
    const terrain = ['cleared','started','tutorial','bossWins'];
    if (A.world.chartKey!==A.map.chartKey) {
      if (A.view.v.selected && !A.map.canRead(A.view.v.selected)) A.view.v.selected=null;
      A.view.v.map=A.map;
      if ([...A.world.books.keys()].some(id=>!A.map.canRead(id))) paint();
      updateChart();
    } else if (terrain.some(key => prev[key] !== next[key] && JSON.stringify(prev[key]) !== JSON.stringify(next[key]))) paint();
    else {
      A.view.v.map = A.map;
      A.view.v.friendMarks = MA.friends.marks(A.progress);
      A.view.redraw();
    }
    hud(); tutorialCard();
    if (!switching && A.stack.length) renderPanel(false);
    if (external) return true;
    // One notice per save, even when several levels arrive at once (Lv.3 → Lv.5).
    if (A.map.level.level > before) ui.toast(t('레벨 업! ', 'Level up! ') + (A.map.level.level - before > 1 ? 'Lv.' + before + ' → ' : '') + 'Lv.' + A.map.level.level,
      t('총 ', 'Total ') + A.map.level.total + ' XP');
    for (const x of a.fresh) {
      if (x.kind === 'field' && battleUnlocks) battleUnlocks.push(MA.lang.field(A.map.region(x.key)));
      else ui.toast(x.text, x.kind === 'field' ? t('지도에서 안개가 걷혔습니다', 'The fog has lifted from the map.') : null, 5200);
    }
    return true;
  }
  async function toggleStage(id, n, on, replay = false) {
    if (!A.map.canRead(id)) return;
    const b = A.cat.byId.get(id);
    const stage = b?.stages.find(s => s.n === n);
    const cleared = n in (A.progress.cleared[id] || {});
    if (!stage || $('dialogWrap') || (replay ? !on || !cleared : cleared === on)) return;
    if (on) {
      await ui.chapterChallenge(b, stage, battleUnlocks => {
        const first = !replay && !(n in (A.progress.cleared[id] || {}));
        if (!A.map.canRead(id)) return t('잠긴 지역','Region locked');
        const gold = first ? MA.bosses.chapterGoldFor(A.cat, A.progress, b, n) : 0;
        const novice = MA.loot.grantStarter(A.cat, A.progress, first ? game.clearStage(A.progress, b, n) : A.progress);
        const earned = novice.progress;
        const drop = MA.loot.roll(A.cat, earned, 'chapter.' + b.primary);
        const regional=MA.relics.roll(A.cat,drop.progress,b.primary);
        if (regional.progress !== A.progress && !setProgress(regional.progress, {battleUnlocks}))
          return t('저장 충돌 · 보상이 반영되지 않았어요.', 'Save conflict. Rewards were not recorded.');
        const prizeText=MA.bosses.chapterPrize(first ? stage.xp : 0,first,gold);
        if (first) ui.toast(prizeText, stage.label + '. ' + stage.title, 2600);
        const prize = MA.loot.prize(first ? prizeText : t('재도전 · ','Replay · ')+prizeText,drop,regional.item);
        return novice.item ? {items:[novice.item, ...prize.items], message:[...prize.message, noviceOffer(novice.item)]} : prize;
      }, replay);
      return;
    }
    // Undoing a clear takes back what it paid, the first-clear bonus included when it was the last one.
    const refund=()=>MA.bosses.earnings(A.cat,A.progress).gold-MA.bosses.earnings(A.cat,game.clearStage(A.progress,b,n,false)).gold;
    const funded=()=>A.map.wallet.gold>=refund();
    if (!funded()) {
      ui.toast(t('완료 취소에 필요한 골드가 부족해요.','Not enough gold to undo this clear.'),
        t('구매한 장비를 유지하려면 ','Keep at least ')+refund()+t(' 골드가 필요해요.',' gold to keep purchased gear.'));
      return;
    }
    if (!await ui.confirmBox(t('이 장의 완료 기록을 지울까요?', 'Undo completion for this chapter?'),
      MA.challenge.ready(id,n) ? t('획득한 XP와 골드가 차감돼요. 얻은 장비는 유지돼요.', 'XP and gold are removed. Collected gear stays yours.') :
      t('획득한 XP가 차감됩니다. 이 장은 문제가 준비된 뒤에 다시 클리어할 수 있습니다.', 'Your XP will be deducted. You can clear this chapter again when its questions are ready.'), t('완료 취소', 'Undo completion'))) return;
    if (!funded() || !(n in (A.progress.cleared[id] || {}))) return;
    if (!A.map.canRead(id)) return;
    setProgress(game.clearStage(A.progress, b, n, false));
  }
  // The novice blade arrives on the first valid clear. It is offered, never swapped in for a worn weapon.
  function noviceOffer(item) {
    const worn = () => MA.loot.equipped(A.cat, A.progress);
    const note = h('p', {class:'loot-drop'}, MA.sprites.icon(item), t('무기 획득! · ', 'Weapon found! · ') + MA.loot.stats(item));
    if (worn()) return note;
    const button = h('button', {type:'button', class:'px-btn', 'data-equip-starter':'', onclick: () => {
      if (worn() || !MA.loot.inventory(A.cat, A.progress).some(w => w.id === item.id)) return;
      if (setProgress({...A.progress, weapon:item.id})) { button.disabled = true; button.textContent = t('장착함', 'Equipped'); }
    }}, t('바로 장착', 'Equip now'));
    note.append(' ', button);
    return note;
  }
  const clearNext = id => { const b = A.map.books.get(id); if (b.next) toggleStage(id, b.next.n, true) };
  const start = id => { if (!A.map.canRead(id)) return; setProgress(game.start(A.progress, A.cat.byId.get(id))) };
  const setTitle = t => setProgress({ ...A.progress, title: t });
  const skipTutorial = on => setProgress({ ...A.progress, tutorial: on ? 'skipped' : null });
  function tutorialCard() {
    const card = $('tutorialCard'), body = ui.tutorial(A, true);
    card.hidden = !body;
    if (body) {
      const guide=h('details',null,h('summary',null,t('개척 항로','Sea routes')), ...body.flat(Infinity).filter(Boolean));
      guide.open=card.querySelector('details')?.open ?? (innerWidth>700);
      guide.addEventListener('toggle',measureInsets);
      card.replaceChildren(guide);
    }
    measureInsets();
  }
  // Screen areas covered by the HUD and toolbars; the fit view and home view stay clear of them.
  function measureInsets() {
    if (!A.view) return;
    const r = id => $(id).hidden ? null : $(id).getBoundingClientRect(), hud = r('hud'), tools = r('tools'), phone = innerWidth <= 700;
    document.documentElement.style.setProperty('--hud-bottom', Math.ceil((hud?.bottom || 0) + 8) + 'px');
    // Toasts drop in just below the controls they would otherwise cover: the HUD on a phone,
    // the toolbar on a wide screen.
    const above = phone ? hud : tools;
    document.documentElement.style.setProperty('--toast-top', Math.ceil((above?.bottom || 0) + 8) + 'px');
    A.view.v.blocked = ['hud', 'tools', 'tutorialCard', 'zoom', 'miniWrap', 'panel'].map(r).filter(x => x && x.width).map(x => ({ x: x.left, y: x.top, w: x.width, h: x.height }));
    A.view.redraw();
    // On a wide screen an open route card turns the HUD into a full left column: keep the
    // whole-map view to its right instead of drawing western regions underneath it.
    const card = phone ? null : r('tutorialCard'), column = card && card.width && card.bottom > innerHeight / 2;
    A.view.v.insets = phone ? { top: hud ? hud.bottom + 4 : 0, bottom: tools ? innerHeight - tools.top + 4 : 0, left: 0, right: 0 }
      : column ? { top: (tools ? tools.bottom : 0) + 4, bottom: 0, left: Math.max(card.right, hud ? hud.right : 0) + 4, right: 0 }
      : { top: Math.max(hud ? hud.bottom : 0, tools ? tools.bottom : 0) + 4, bottom: 0, left: 0, right: 0 };
  }
  // Camera framing a map rectangle inside the free area, at a whole-pixel zoom when zoomed in.
  function frameLand(provinces, insets, maxZoom) {
    const v = A.view.v;
    const left = Math.min(...provinces.map(p => p.bounds.left));
    const right = Math.max(...provinces.map(p => p.bounds.right));
    const top = Math.min(...provinces.map(p => p.bounds.top));
    const bottom = Math.max(...provinces.map(p => p.bounds.bottom));
    const width = Math.max(1, v.w - insets.left - insets.right - 32);
    const height = Math.max(1, v.h - insets.top - insets.bottom - 32);
    let z = Math.min(width / (right - left + 1), height / (bottom - top + 1), maxZoom);
    if (z * v.dpr >= 1) z = Math.floor(z * v.dpr) / v.dpr;
    return {
      destination: [(left + right) / 2, (top + bottom) / 2],
      x: (left + right) / 2 + (insets.right - insets.left) / (2 * z),
      y: (top + bottom) / 2 + (insets.bottom - insets.top) / (2 * z),
      z,
    };
  }

  const tidy = p => MA.friends.ensureProfile(MA.friends.normalize(MA.bosses.restore(A.cat,game.normalize(p)), A.cat));
  // ---- friends ----
  function setProfile(patch) {
    const pr = MA.friends.profileOf(A.progress), next = { ...pr, ...patch };
    next.nick = MA.friends.cleanText(next.nick, 20) || t('탐험가', 'Explorer');
    return setProgress({ ...A.progress, profile: next });
  }
  async function removeFriend(id) {
    const f = MA.friends.list(A.progress).find(x => x.id === id); if (!f) return;
    if (!await ui.confirmBox(t('친구 삭제', 'Remove friend'), t(f.nick + ' 님을 친구 목록에서 지울까요?', 'Remove ' + f.nick + ' from your friends?'), t('삭제', 'Remove'))) return;
    setProgress(MA.friends.remove(A.progress, id));
  }
  const showFriend = (id, on) => setProgress({ ...A.progress, showFriends: { ...(A.progress.showFriends || {}), [id]: !!on } });
  // Study: record session time only; never write chapter progress or award study XP.
  const study = (id, n) => { if ((!id || A.map.canRead(id)) && !MA.library.open()) MA.library.enter(A, id, n) };
  Object.assign(A, { saveStatus: MA.saves.panel, study, showHub, openPanel, setProfile, removeFriend, showFriend, skipTutorial, openBook, openField, flyToBook, flyToField, closePanel, toggleStage, clearNext, start, setTitle, setProgress });

  // ---- search ----
  function search() {
    const q = $('search').value, box = $('results'), hits = game.search(A.cat, q, 30);
    if (!q.trim()) { box.hidden = true; box.replaceChildren(); return }
    box.hidden = false;
    if (!hits.length) { box.replaceChildren(h('p', { style: 'padding:6px' }, t('찾는 책이나 분야가 없습니다.', 'No matching books or fields.'))); return }
    box.replaceChildren(...hits.map(x => {
      if (x.kind === 'field') { const r = A.map.region(x.key); return h('button', { class: 'result', role: 'option', type: 'button', onclick: () => pick(() => openField(x.key, { fly: true })) }, h('div', null, t('분야 · ', 'Field · ') + field(r), h('small', null, t(r.en, r.ko)))) }
      const b = A.map.books.get(x.id), s = x.stage && A.cat.byId.get(x.id).stages.find(t => t.n === x.stage);
      return h('button', { class: 'result', role: 'option', type: 'button', onclick: () => pick(() => openBook(x.id, { fly: true })) }, ui.coverOf(A, x.id),
        h('div', null, b.title, h('small', null, [b.author, s ? (s.label || s.n) + '. ' + s.title : ''].filter(Boolean).join(' · '))));
    }));
  }
  function pick(go) { $('results').hidden = true; go() }

  // ---- map hooks ----
  function roadTip(road) {
    const a = A.map.books.get(road.from), b = A.map.books.get(road.to), r = A.map.roads.find(x => x.from === road.from && x.to === road.to && x.kind === road.kind);
    return [h('b', null, ui.KIND[road.kind] + (r && r.ahead ? t(' · 앞길', ' · Next road') : '')), h('div', null, (a.author ? a.author + ' 『' : '『') + a.title + '』'), h('div', null, '→ ' + (b.author ? b.author + ' 『' : '『') + b.title + '』'), road.why ? h('small', null, road.why) : null].filter(Boolean);
  }
  const hooks = {
    onTap(hit, road, p) {
      ui.hideTip();
      if (hit.fieldLabel && A.map.unexploredLand(hit.fieldLabel)) return openField(hit.fieldLabel,{fly:true});
      if (hit.fieldLabel) {
        closePanel();
        A.view.v.focusProvince = hit.fieldLabel;
        rememberContinent(province(hit.fieldLabel)?.area);
        flyToField(hit.fieldLabel);
      } else if (hit.continentLabel) {
        const continent = A.world.conts.find(c => c.key === hit.continentLabel);
        if (continent) {
          closePanel();
          rememberContinent(continent.key);
          showContinent(continent, true);
        }
      } else if (hit.book) openBook(hit.book);
      else if (road) ui.tip(roadTip(road), p[0], p[1]);
      else if (hit.province) openField(hit.province);
      else closePanel();
    },
    onHover(hit, road, p) {
      if (hit.book) { const b = A.map.books.get(hit.book); ui.tip([h('b', null, b.title), h('div', null, [b.author, ui.STATUS[b.status], b.scored ? b.earnedXP + '/' + b.totalXP + ' XP' : ''].filter(Boolean).join(' · '))], p[0], p[1]) }
      else if (road) ui.tip(roadTip(road), p[0], p[1]);
      else ui.hideTip();
    },
    onExploreAt(x, y) {
      const hit = MA.world.hit(A.world, x, y);
      const area = hit.province && province(hit.province)?.area;
      if (area) {
        rememberContinent(area);
        A.view.v.focusContinent = area;
        A.view.redraw();
      }
    },
    onArrival(x, y) {
      if (!$('dialogWrap') && !MA.library.open()) MA.dungeon.shimmer('arrival', x, y);
    },
    onCamera() { scaleBar() },
  };

  function showContinent(continent, animate) {
    const view = A.view;
    view.v.focusContinent = continent.key;
    const cam = frameLand(continent.provinces, view.v.insets, 4);
    if (animate) view.flyTo(cam.x, cam.y, cam.z, cam.destination);
    else {
      view.v.cam = {x:cam.x, y:cam.y, z:cam.z};
      view.redraw();
      scaleBar();
    }
  }

  function home() {
    let key;
    try { key = localStorage.getItem(visitKey); } catch {}
    const lastBook = A.world.books.get(A.progress.last);
    const migratedArea = lastBook && province(lastBook.province)?.area;
    const continents = A.world.conts.filter(c=>c.provinces.some(p=>!A.map.unexploredLand(p.key)));
    const target = continents.find(c => c.key === key) || continents.find(c => c.key === migratedArea)
      || continents.find(c => c.key === 'tutorial');
    if (target) showContinent(target, false);
    else A.view.fit();
  }

  async function boot() {
    intro = MA.title ? MA.title.current : null;
    if (intro) intro.attach({ relabel, palette() { updatePalette(); if (A.canvas) intro.world(A.canvas) } });
    shellLabels();
    ui.chrome(A.night);
    if (!window.CATALOG) return fail(t('catalog.js를 불러오지 못했습니다.', 'Could not load the catalog.'));
    loadingProgress(2, t('교재 도감을 펼치는 중…', 'Opening the book catalog…'));
    await nextPaint();
    A.cat = game.prepare(window.CATALOG);
    MA.covers.init(A.cat, () => A.view && A.view.redraw());
    savedText = currentSave();
    const loaded = tidy(game.load());
    A.map = game.summarize(A.cat, loaded);
    const first = game.announce(loaded, A.map); A.progress = first.progress;
    // Preserve the original ledger on startup. Only a new profile needs an initial write.
    if (savedText === null) {
      try { game.save(A.progress); savedText = JSON.stringify(A.progress) } catch {}
    }
    window.addEventListener('storage', e => {
      if (e.key === game.STORE_KEY || e.key === null) refreshSave();
    });
    loadingProgress(8, t('육지와 바닷길을 그리는 중…', 'Charting the land and sea…'));
    A.world = await MA.world.generateAsync(A.cat, fraction => loadingProgress(8 + Math.floor(72 * fraction)), A.map);
    loadingProgress(80, t('지도 글꼴을 준비하는 중…', 'Preparing map labels…'));
    try { await Promise.all([document.fonts.load('11px Galmuri11'), document.fonts.load('11px "Galmuri11 Bold"')]) } catch { }
    A.view = MA.view.create($('map'), $('minimap'), hooks);
    Object.assign(A.view.v, { covers: MA.covers, reduce: still.matches, night: A.night });
    A.view.setWorld(A.world);
    loadingProgress(85, t('지도에 색을 입히는 중…', 'Coloring the map…'));
    await nextPaint();
    A.base[A.night ? 'night' : 'day'] = MA.art.paintBase(A.world, A.night);
    loadingProgress(94, t('책과 탐험 기록을 놓는 중…', 'Placing books and progress markers…'));
    await nextPaint();
    paint(); hud(); tutorialCard(); home();
    if (intro) intro.world(A.canvas);
    wire();
    function routeFriendLink() {
      if (location.hash.startsWith('#friend=')) history.replaceState(history.state,'',location.pathname+location.search);
      if (MA.accounts.inviteToken() || location.hash === '#account') $('btnFriends').click();
    }
    window.addEventListener('hashchange', routeFriendLink);
    await nextPaint();
    const passedTitle=!!intro;
    let toHub = passedTitle;
    try { toHub ||= sessionStorage.getItem(hubKey) === '1' } catch {}
    if (intro) {
      intro.ready();
      await intro.entered;
      intro.close();
      intro = null;
    }
    MA.saves.init(p=>{
      if (!p) savedText=currentSave();
      unsaved=false;
      setProgress(tidy(p || game.load()), {external:true, switching:true});
    });
    await MA.accounts.start(() => MA.accounts.snapshotOf(A));
    if (chartTask) { await chartTask; home() }
    if (toHub) showHub(true);
    revealMap();
    if (toHub) $('hubExplore').focus({preventScroll:true});
    for (const x of first.fresh) ui.toast(x.text);
    routeFriendLink();
    // A study session left open by a refresh or a lost connection continues where it was.
    if (MA.study.peek()) MA.library.enter(A, null, null, { recover: true });
    else if (passedTitle && !A.stack.length) MA.character.welcome(A);
  }

  function wire() {
    $('zoomIn').onclick = () => A.view.zoomBy(1.5);
    $('zoomOut').onclick = () => A.view.zoomBy(1 / 1.5);
    $('zoomFit').onclick = () => { measureInsets(); A.view.fit() };
    $('btnHub').onclick = () => showHub(true);
    $('btnLibrary').onclick = () => { closePanel(); study(null, null) };
    $('btnQuests').onclick = () => openPanel(() => ui.panels.quests(A));
    $('btnShelf').onclick = () => openPanel(() => ui.panels.shelf(A));
    $('btnList').onclick = () => openPanel(() => ui.panels.list(A));
    $('btnSettings').onclick = () => openPanel(settingsPanel);
    $('btnFriends').onclick = () => openPanel(() => ui.panels.friends(A));
    $('panelClose').onclick = closePanel;
    $('panelBack').onclick = () => { A.stack.pop(); renderPanel(true) };
    const s = $('search');
    s.addEventListener('input', search);
    s.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const first = $('results').querySelector('.result'); if (first) first.click() }
      if (e.key === 'ArrowDown') { const first = $('results').querySelector('.result'); if (first) { e.preventDefault(); first.focus() } }
    });
    $('results').addEventListener('keydown', e => {
      const items = [...$('results').querySelectorAll('.result')], i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && i < items.length - 1) { e.preventDefault(); items[i + 1].focus() }
      if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? items[i - 1] : s).focus() }
    });
    $('map').addEventListener('pointerleave', ui.hideTip);
    // Customizable native pickers bubble Escape to the surrounding panel/dialog.
    // Leave the default close action to the browser and keep the parent open.
    if (CSS.supports('selector(select:open)')) {
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && document.querySelector('select:open')) e.stopPropagation();
      }, true);
    }
    window.addEventListener('keydown', e => {
      if (intro || $('dialogWrap') || MA.library.open()) return;
      if (e.key === 'Escape') {
        if (!$('results').hidden) { $('results').hidden = true; s.focus() }
        else if (!$('tip').hidden) ui.hideTip();
        else if (!$('panel').hidden) { closePanel(); $($('hub').hidden ? 'map' : 'hubExplore').focus() }
        return;
      }
      if (!$('hub').hidden) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select')) return;
      if (e.key === '/') { e.preventDefault(); s.focus(); return }
      const k = e.key.toLowerCase();
      if (k === 'q') return $('btnQuests').click();
      if (k === 'b') return $('btnShelf').click();
      if (k === 'l') return $('btnList').click();
      if (k === 'f') return $('btnFriends').click();
      if (e.key.startsWith('Arrow') && e.target.closest('#panel,#results')) return;
      A.view.key(e);
    });
    MA.settings.media.addEventListener('change', updatePalette);
    updatePalette();
    still.addEventListener('change', () => { A.view.v.reduce = still.matches });
    let resizeFrame;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame=requestAnimationFrame(()=>{ measureInsets(); scaleBar(); MA.hub.render(A) });
    });
  }

  boot().catch(err => { console.error(err); fail(t('지도를 그리지 못했습니다: ', 'Could not draw the map: ') + err.message) });
})();
