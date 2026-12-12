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
    document.title = t('Math Atlas · 수학 전공서 지도', 'Math Atlas · Mathematics book map');
    const tools = [
      ['btnQuests', '퀘스트', 'Quests', ' (Q)'], ['btnShelf', '책장', 'Bookshelf', ' (B)'],
      ['btnList', '목록', 'Fields', ' (L)'], ['btnFriends', '동료', 'Friends', ' (F)'],
      ['btnData', '데이터', 'Data', ''], ['btnSettings', '설정', 'Settings', ''],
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
      ['map', '수학 전공서 지도. 분야는 지방, 책은 마을입니다. 아래 분야 목록으로도 둘러볼 수 있습니다.', 'Mathematics atlas. Fields are regions and books are towns. Explore using the field list.'],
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
        MA.quizEnglish.counts().english + ' / ' + MA.quizEnglish.counts().total +
        t('문제 · 미번역 문제는 원문으로 표시됩니다.', ' questions. Untranslated questions use the original text.')),
      choice('atlasUiScale', t('UI 크기', 'Interface size'), prefs.uiScale,
        MA.settings.scales.map(size => [size, size + '%']), size => {
          set('uiScale', size);
          ui.hideTip();
          measureInsets();
        }),
      choice('atlasBossSeconds', t('보스전 제한 시간', 'Boss timer'), prefs.bossSeconds,
        [['60', t('기본 · 60초', 'Standard · 60s')], ['120', t('연장 · 120초', 'Extended · 120s')]], value => set('bossSeconds', value)),
      choice('atlasQuizScale', t('문제 글자·수식 크기', 'Question and math size'), prefs.quizScale,
        MA.settings.scales.map(size => [size, size + '%']), size => set('quizScale', size)),
      h('p', {class:'setting-help'}, t('문제 크기는 풀이 중에도 바꿀 수 있어요. 지도 확대는 별도입니다.', 'Change question size during a quiz, too. Map zoom is separate.')),
      choice('atlasTheme', t('화면 테마', 'Theme'), prefs.theme, [
        ['system', t('기기 설정 따르기', 'System default')],
        ['light', t('라이트 모드', 'Light')], ['dark', t('다크 모드', 'Dark')],
      ], theme => { set('theme', theme); updatePalette(); }),
      accountSettings(),
    ];
  }

  // Account: who is signed in, with sign-out, on pages served by the account server.
  function accountSettings() {
    if (MA.accounts.access().kind !== 'server') return null;
    const user = MA.accounts.currentUser();
    return [
      h('h3', null, t('계정', 'Account')),
      user ? h('p', null, t('로그인 중 · ', 'Signed in · '), h('strong', null, '@' + user.username))
        : h('p', null, t('로그인하지 않았어요. 진행 상황은 이 기기에 저장돼요.', 'Not signed in. Progress is saved on this device.')),
      h('div', { class: 'row' }, user
        ? h('button', { class: 'px-btn', type: 'button', id: 'settingsSignOut', onclick: signOut }, t('로그아웃', 'Sign out'))
        : h('button', { class: 'px-btn primary', type: 'button', id: 'settingsSignIn', onclick: () => backToTitle() }, t('로그인', 'Sign in'))),
    ];
  }
  async function signOut() {
    if (!await ui.confirmBox(t('로그아웃', 'Sign out'), t('로그아웃하고 시작 화면으로 돌아갈까요? 진행 상황은 이 기기에 그대로 남아요.', 'Sign out and return to the title screen? Your progress stays on this device.'), t('로그아웃', 'Sign out'))) return;
    try { await MA.accounts.logout() } catch (err) { ui.toast(err.message); return }
    ui.toast(t('로그아웃했어요.', 'Signed out.'));
    backToTitle();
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

  function revealMap() {
    const overlay = $('loading');
    $('game').inert = false;
    document.body.dataset.ready = '1';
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
      btn.textContent = t('다음: ', 'Next: ') + field(A.map.region(c.field)) + (c.reason === 'closest' ? ' · ' + need : s ? ' · 『' + s.title + '』' : '');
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
    if (!key || !A.world.conts.some(c => c.key === key)) return;
    try { localStorage.setItem(visitKey, key); } catch {}
  }
  function openBook(id, o = {}) {
    if (!A.map.books.has(id)) return;
    if (!$('hub').hidden) showHub(false);
    rememberContinent(province(A.world.books.get(id)?.province)?.area);
    A.view.v.selected = id; A.view.v.focusProvince = null;
    openPanel(() => ui.panels.book(A, id), o.push); if (o.fly) flyToBook(id); A.view.redraw();
  }
  function openField(key, o = {}) {
    if (!A.map.region(key)) return;
    if (!$('hub').hidden) showHub(false);
    rememberContinent(province(key)?.area);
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
    const raw = currentSave();
    if (raw === undefined || raw === savedText) return false;
    if (unsaved) {
      ui.toast(t('다른 탭에서도 기록이 바뀌었어요.', 'Progress also changed in another tab.'),
        t('이 탭의 기록을 내보낸 뒤 새로고침하세요.', 'Export this tab’s progress before reloading.'));
      return true;
    }
    savedText = raw;
    setProgress(tidy(game.load()), true);
    return true;
  }
  function setProgress(next, external = false) {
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
        game.save(A.progress);
        savedText = JSON.stringify(A.progress);
        unsaved = false;
      } catch {
        unsaved = true;
        ui.toast(t('저장 실패 · 현재 탭에서만 유지돼요.', 'Save failed. Changes are only in this tab.'),
          t('닫기 전에 기록을 내보내세요.', 'Export your progress before closing.'), 9000);
      }
      MA.accounts.sync(MA.accounts.snapshotOf(A));
    }
    if (!A.view || !A.canvas) return true;
    const terrain = ['cleared','started','tutorial','bossWins'];
    if (terrain.some(key => prev[key] !== next[key] && JSON.stringify(prev[key]) !== JSON.stringify(next[key]))) paint();
    else {
      A.view.v.map = A.map;
      A.view.v.friendMarks = MA.friends.marks(A.progress);
      A.view.redraw();
    }
    hud(); tutorialCard();
    if (A.stack.length) renderPanel(false);
    if (external) return true;
    if (A.map.level.level > before) ui.toast(t('레벨 업! Lv ', 'Level up! Lv ') + A.map.level.level, t('총 ', 'Total ') + A.map.level.total + ' XP');
    for (const x of a.fresh) ui.toast(x.text, x.kind === 'field' ? t('지도에서 안개가 걷혔습니다', 'The fog has lifted from the map.') : null, 5200);
    return true;
  }
  // Soft locks: studying in a locked field is allowed; the first time, say what is recommended first.
  function warnLocked(id) {
    const f = A.cat.byId.get(id).primary;
    if (!f || A.map.game.state(f) !== 'locked' || A.progress.warned.includes(f)) return;
    ui.toast(t('권장 선행 미충족', 'Recommended prerequisites pending'), field(A.map.region(f)) + ': ' + A.map.game.fields.get(f).requirement.text, 5200);
    A.progress = { ...A.progress, warned: [...A.progress.warned, f] };
  }
  async function toggleStage(id, n, on, replay = false) {
    const b = A.cat.byId.get(id);
    const stage = b?.stages.find(s => s.n === n);
    const cleared = n in (A.progress.cleared[id] || {});
    if (!stage || $('dialogWrap') || (replay ? !on || !cleared : cleared === on)) return;
    if (on) {
      await ui.chapterChallenge(b, stage, () => {
        const first = !(n in (A.progress.cleared[id] || {}));
        if (first) warnLocked(id);
        const earned = first ? game.clearStage(A.progress, b, n) : A.progress;
        const drop = MA.loot.roll(A.cat, earned, 'chapter.' + b.primary);
        if (drop.progress !== A.progress && !setProgress(drop.progress))
          return t('저장 충돌 · 보상이 반영되지 않았어요.', 'Save conflict. Rewards were not recorded.');
        if (first) ui.toast('+' + stage.xp + ' XP', stage.label + '. ' + stage.title, 2600);
        const prize = first && MA.relics.reward(A.cat,earned,b.primary);
        return [first ? '+' + stage.xp + ' XP' : t('재도전 · 0 XP', 'Replay · 0 XP'), MA.loot.announce(drop),
          prize ? ui.h('p',{class:'relic-prize'},MA.sprites.icon(prize),
            t('지역 보상 · ','Region reward · ')+MA.relics.label(prize)) : null];
      }, replay);
      return;
    }
    if (!await ui.confirmBox(t('이 장의 완료 기록을 지울까요?', 'Undo completion for this chapter?'),
      MA.challenge.ready(id,n) ? t('획득한 XP가 차감되고 지역 장비가 다시 잠길 수 있어요.', 'This removes the XP and may relock regional equipment.') :
      t('획득한 XP가 차감됩니다. 이 장은 문제가 준비된 뒤에 다시 클리어할 수 있습니다.', 'Your XP will be deducted. You can clear this chapter again when its questions are ready.'), t('완료 취소', 'Undo completion'))) return;
    if (!(n in (A.progress.cleared[id] || {}))) return;
    warnLocked(id);
    setProgress(game.clearStage(A.progress, b, n, false));
  }
  const clearNext = id => { const b = A.map.books.get(id); if (b.next) toggleStage(id, b.next.n, true) };
  const start = id => { warnLocked(id); setProgress(game.start(A.progress, A.cat.byId.get(id))) };
  const setTitle = t => setProgress({ ...A.progress, title: t });
  const skipTutorial = on => setProgress({ ...A.progress, tutorial: on ? 'skipped' : null });
  function tutorialCard() {
    const card = $('tutorialCard'), body = ui.tutorial(A, true);
    card.hidden = !body;
    if (body) { const tutorial = A.map.game.tutorial; card.replaceChildren(h('h2', null, t('튜토리얼 ', 'Tutorial ') + (tutorial.steps.indexOf(tutorial.active) + 1) + '/' + tutorial.steps.length), ...[body].flat(Infinity).filter(Boolean)) }
    measureInsets();
  }
  // Screen areas covered by the HUD and toolbars; the fit view and home view stay clear of them.
  function measureInsets() {
    if (!A.view) return;
    const r = id => $(id).hidden ? null : $(id).getBoundingClientRect(), hud = r('hud'), tools = r('tools'), phone = innerWidth <= 700;
    document.documentElement.style.setProperty('--hud-bottom', Math.ceil((hud?.bottom || 0) + 8) + 'px');
    A.view.v.blocked = ['hud', 'tools', 'tutorialCard', 'zoom', 'miniWrap', 'panel'].map(r).filter(x => x && x.width).map(x => ({ x: x.left, y: x.top, w: x.width, h: x.height }));
    A.view.redraw();
    A.view.v.insets = phone ? { top: hud ? hud.bottom + 4 : 0, bottom: tools ? innerHeight - tools.top + 4 : 0, left: 0, right: 0 }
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

  function exportProgress() {
    const blob = new Blob([JSON.stringify(A.progress, null, 2)], { type: 'application/json' }), url = URL.createObjectURL(blob);
    const a = h('a', { href: url, download: 'math-atlas-progress-' + new Date().toISOString().slice(0, 10) + '.json' });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  const tidy = p => MA.friends.ensureProfile(MA.friends.normalize(MA.bosses.restore(A.cat,game.normalize(p)), A.cat));
  async function importText(text) {
    let p; try { p = JSON.parse(text) } catch { p = null }
    if (!game.validProgress(p)) { ui.toast(t('가져오기 실패', 'Import failed'), t('올바른 Math Atlas 진행 데이터가 아닙니다.', 'This file does not contain valid Math Atlas progress.')); return false }
    if (!await ui.confirmBox(t('가져오기', 'Import'), t('가져온 데이터로 현재 진행, 프로필, 친구 목록을 덮어쓸까요?', 'Replace your progress, profile, and friends with the imported data?'), t('덮어쓰기', 'Replace'))) return false;
    if (!setProgress(tidy(p))) return false;
    ui.toast(t('가져오기 완료', 'Import complete'), 'Lv ' + A.map.level.level + ' · ' + A.map.level.total + ' XP');
    return true;
  }
  const importProgress = async file => importText(await file.text());
  async function resetProgress() {
    if (!await ui.confirmBox(t('초기화', 'Reset'), t('진행, 프로필, 친구 목록을 모두 지울까요? 먼저 내보내기나 복사를 해 두면 되돌릴 수 있습니다.', 'Erase your progress, profile, and friends? Export or copy a backup first if you want to restore them.'), t('모두 지우기', 'Erase all'))) return;
    try { localStorage.removeItem(visitKey); } catch {}
    if (!setProgress(MA.friends.ensureProfile(game.empty()))) return;
    ui.toast(t('초기화했습니다', 'Progress reset'));
  }
  // Clipboard copy from a click; if the host refuses, select the text so it can be copied by hand.
  async function copyText(text, field) {
    try { await navigator.clipboard.writeText(text); ui.toast(t('복사했습니다', 'Copied')); return true }
    catch {
      if (!field) { field = h('textarea', { rows: '6', readonly: true, class: 'copy-field' }, text); ui.dialog(t('직접 복사하기', 'Copy manually'), [h('p', null, t('자동 복사가 막혔습니다. 아래 내용을 선택해 복사하세요.', 'Select and copy the text below.')), field], [{ label: t('닫기', 'Close'), value: true, primary: true }]) }
      field.focus(); field.select(); ui.toast(t('자동 복사가 막혔습니다', 'Clipboard unavailable'), t('선택된 내용을 Ctrl+C(⌘C)로 복사하세요', 'Copy the selection with Ctrl+C (⌘C).'));
      return false;
    }
  }
  const copyProgress = () => copyText(JSON.stringify(A.progress, null, 1));

  // ---- friends ----
  function setProfile(patch) {
    const pr = MA.friends.profileOf(A.progress), next = { ...pr, ...patch };
    next.nick = MA.friends.cleanText(next.nick, 20) || t('탐험가', 'Explorer');
    setProgress({ ...A.progress, profile: next });
  }
  async function openShare() {
    const card = MA.friends.card(A.cat, A.map, A.progress), code = await MA.friends.encode(card);
    openPanel(() => ui.panels.share(A, card, code), true);
  }
  const previewFriend = text => ui.previewFriend(A, text);
  function addFriend(card) {
    const r = MA.friends.add(A.progress, card);
    const msg = { added: [t('친구 추가: ', 'Friend added: ') + card.nick], updated: [t('업데이트됨: ', 'Updated: ') + card.nick], older: [t('더 오래된 카드입니다', 'Older card'), t('갖고 있는 카드가 더 새롭습니다.', 'You already have a newer card.')], same: [t('이미 같은 카드가 있습니다', 'You already have this card.')], self: [t('내 카드입니다', 'This is your card.'), t('내 카드는 친구로 추가할 수 없습니다.', 'You cannot add yourself as a friend.')] }[r.result];
    ui.toast(msg[0], msg[1]);
    if (r.progress !== A.progress) setProgress(r.progress);
    return r.result;
  }
  async function removeFriend(id) {
    const f = MA.friends.list(A.progress).find(x => x.id === id); if (!f) return;
    if (!await ui.confirmBox(t('친구 삭제', 'Remove friend'), t(f.nick + ' 님을 친구 목록에서 지울까요?', 'Remove ' + f.nick + ' from your friends?'), t('삭제', 'Remove'))) return;
    setProgress(MA.friends.remove(A.progress, id));
  }
  const showFriend = (id, on) => setProgress({ ...A.progress, showFriends: { ...(A.progress.showFriends || {}), [id]: !!on } });
  // Study: record session time only; never write chapter progress or award study XP.
  const study = (id, n) => { if (!MA.library.open()) MA.library.enter(A, id, n) };
  Object.assign(A, { study, showHub, openPanel, importText, copyProgress, copyText, setProfile, openShare, previewFriend, addFriend, removeFriend, showFriend, skipTutorial, openBook, openField, flyToBook, flyToField, closePanel, toggleStage, clearNext, start, setTitle, exportProgress, resetProgress, setProgress });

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
    const continents = A.world.conts;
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
    A.world = await MA.world.generateAsync(A.cat, fraction => loadingProgress(8 + Math.floor(72 * fraction)));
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
    function routeFriendLink(event) {
      if (location.hash.startsWith('#friend=') || MA.accounts.inviteToken() || location.hash === '#account') {
        $('btnFriends').click();
      } else if (event && new URL(event.oldURL).hash.startsWith('#friend=')) {
        closePanel();
      }
    }
    window.addEventListener('hashchange', routeFriendLink);
    await nextPaint();
    let toHub = !!intro;
    try { toHub ||= sessionStorage.getItem(hubKey) === '1' } catch {}
    if (intro) {
      intro.ready();
      await intro.entered;
      intro.close();
      intro = null;
    }
    if (toHub) showHub(true);
    revealMap();
    if (toHub) $('hubExplore').focus({preventScroll:true});
    for (const x of first.fresh) ui.toast(x.text);
    MA.accounts.start(() => MA.accounts.snapshotOf(A));
    routeFriendLink();
    // A study session left open by a refresh or a lost connection continues where it was.
    if (MA.study.peek()) MA.library.enter(A, null, null, { recover: true });
  }

  function wire() {
    $('zoomIn').onclick = () => A.view.zoomBy(1.5);
    $('zoomOut').onclick = () => A.view.zoomBy(1 / 1.5);
    $('zoomFit').onclick = () => A.view.fit();
    $('btnHub').onclick = () => showHub(true);
    $('btnLibrary').onclick = () => { closePanel(); study(null, null) };
    $('btnQuests').onclick = () => openPanel(() => ui.panels.quests(A));
    $('btnShelf').onclick = () => openPanel(() => ui.panels.shelf(A));
    $('btnList').onclick = () => openPanel(() => ui.panels.list(A));
    $('btnSettings').onclick = () => openPanel(settingsPanel);
    $('btnData').onclick = () => openPanel(() => ui.panels.data(A));
    $('btnFriends').onclick = () => openPanel(() => ui.panels.friends(A));
    $('panelClose').onclick = closePanel;
    $('panelBack').onclick = () => { A.stack.pop(); renderPanel(true) };
    $('importFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) importProgress(f) };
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
