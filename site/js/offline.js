// Install and offline play. On an https page (or localhost) the service worker (sw.js) keeps the
// game's files on the device; this file registers it, downloads every question chunk in the
// background (Settings: off, or now), offers the browser's install prompt, and tells a long-open
// page when a newer version is out. A page opened as a file is already on the device.
'use strict';
MA.offline = (() => {
  const BANKS = 'math-atlas-banks-v1';
  const m = MA.bankManifest;
  const t = (ko, en) => MA.lang.t(ko, en);
  const web = /^https?:$/.test(location.protocol);
  const usable = web && !!m && 'caches' in window;
  // Browser tests get no worker or background download unless they ask for one.
  const automatic = () => usable && 'serviceWorker' in navigator &&
    (!navigator.webdriver || (() => { try { return !!localStorage.getItem('math-atlas-test-offline') } catch { return false } })());
  const state = { done: 0, total: 0, running: false, failed: 0 };
  const listeners = new Set();
  const emit = () => { for (const f of [...listeners]) f() };
  const url = file => new URL('banks/' + file, location.href).href;
  const english = () => MA.quizEnglish.mode();

  // Every chunk this version needs: Korean, and English in English mode.
  const wanted = (withEnglish = english()) => m.chunks.flatMap(([, ko, en, koBytes, enBytes]) =>
    [[url(ko), koBytes || 0], ...(withEnglish && en ? [[url(en), enBytes || 0]] : [])]);
  async function stored() {
    if (!usable) return new Set();
    return new Set((await (await caches.open(BANKS)).keys()).map(r => r.url));
  }
  async function status(withEnglish = english()) {
    const files = wanted(withEnglish), have = await stored();
    const kept = files.filter(([u]) => have.has(u));
    const sum = list => list.reduce((s, [, b]) => s + b, 0);
    return { have: kept.length, total: files.length, haveBytes: sum(kept), bytes: sum(files) };
  }
  // Four at a time, at low priority, so a battle that starts meanwhile is not held up.
  async function download({ withEnglish = english(), persist = false } = {}) {
    if (!usable) return false;
    if (state.running) return state.promise;
    if (persist) navigator.storage?.persist?.().catch(() => {});
    state.promise = (async () => {
      const cache = await caches.open(BANKS), have = await stored();
      const todo = wanted(withEnglish).map(([u]) => u).filter(u => !have.has(u));
      Object.assign(state, { running: true, done: 0, total: todo.length, failed: 0 });
      emit();
      let next = 0;
      const worker = async () => {
        while (next < todo.length) {
          const file = todo[next++];
          try {
            const response = await fetch(file, { priority: 'low' });
            if (!response.ok) throw Error(response.status);
            await cache.put(file, response);
          } catch { state.failed++ }
          state.done++;
          emit();
        }
      };
      await Promise.all(Array.from({ length: 4 }, worker));
      state.running = false;
      emit();
      return state.failed === 0;
    })();
    return state.promise;
  }
  // Chunks of older versions are dropped once this version is running.
  async function prune() {
    if (!usable) return;
    const keep = new Set(m.chunks.flatMap(([, ko, en]) => [url(ko), en && url(en)]));
    const cache = await caches.open(BANKS);
    for (const request of await cache.keys()) if (!keep.has(request.url)) await cache.delete(request);
  }

  // The browser's own install prompt, where it offers one.
  let prompt = null;
  addEventListener('beforeinstallprompt', event => { event.preventDefault(); prompt = event; emit() });
  addEventListener('appinstalled', () => { prompt = null; emit() });
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  async function install() {
    if (!prompt) return false;
    const event = prompt;
    prompt = null;
    event.prompt();
    const choice = await event.userChoice.catch(() => null);
    emit();
    return choice?.outcome === 'accepted';
  }

  // A newer version: a new bank manifest, or new versions of the page's scripts and styles.
  let fresh = false, checked = 0;
  const versioned = list => [...list].filter(s => s.includes('?v=')).sort().join(' ');
  async function checkUpdate(force = false) {
    if (fresh) return true;
    if (!web || !m || (!force && Date.now() - checked < 10 * 60 * 1000)) return false;
    checked = Date.now();
    try {
      const text = await (await fetch('banks/manifest.js', { cache: 'no-store' })).text();
      const next = JSON.parse(text.slice(text.indexOf('=') + 1, text.lastIndexOf(';')));
      const names = list => list.map(c => c[1] + ' ' + c[2]).join(',');
      fresh = names(next.chunks) !== names(m.chunks);
      if (!fresh) {
        const html = await (await fetch(location.pathname, { cache: 'no-store' })).text();
        const mine = versioned([...document.querySelectorAll('script[src],link[rel=stylesheet][href]')].map(e => e.getAttribute('src') ?? e.getAttribute('href')));
        fresh = !!mine && mine !== versioned([...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(x => x[1]));
      }
    } catch { return false }
    if (fresh) notifyUpdate();
    return fresh;
  }
  function notifyUpdate() {
    if (document.getElementById('updateReady')) return;
    const { h } = MA.ui;
    document.getElementById('toasts')?.append(h('div', { class: 'toast update-ready', id: 'updateReady', role: 'status' },
      h('span', null, t('새 버전이 나왔어요.', 'A new version is ready.')),
      h('button', { class: 'px-btn primary', type: 'button', onclick: () => location.reload() }, t('새로고침', 'Reload'))));
  }

  let started = false;
  function start() {
    if (started) return;
    started = true;
    if (automatic()) navigator.serviceWorker.register('sw.js').catch(() => {});
    if (usable) prune().catch(() => {});
    if (standalone()) navigator.storage?.persist?.().catch(() => {});
    const saveData = navigator.connection?.saveData === true;
    if (automatic() && MA.settings.prefs.offline === 'auto' && !saveData && navigator.onLine !== false) {
      const later = window.requestIdleCallback ? fn => requestIdleCallback(fn, { timeout: 15000 }) : fn => setTimeout(fn, 5000);
      setTimeout(() => later(() => download().catch(() => {})), 3000);
    }
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate() });
  }

  // Settings: what is on this device, download now, automatic download, install.
  function panel() {
    const { h } = MA.ui, mb = bytes => (bytes / 1048576).toFixed(1) + 'MB';
    const line = h('p', { class: 'setting-help', id: 'offlineStatus' }, usable ? '…' :
      web ? t('이 브라우저에서는 기기 저장을 쓸 수 없어요.', 'This browser cannot keep the game on the device.')
        : t('파일로 연 게임은 이미 이 기기에 있어요.', 'Opened as a file, the game is already on this device.'));
    const bar = h('progress', { id: 'offlineProgress', max: 1, value: 0, hidden: true });
    const now = h('button', { class: 'px-btn', type: 'button', id: 'offlineDownload', hidden: !usable,
      onclick: () => download({ persist: true }) }, t('지금 모두 받기', 'Download all now'));
    const auto = h('select', { id: 'atlasOffline', disabled: !usable, onchange: event => {
      MA.settings.set('offline', event.target.value);
      if (event.target.value === 'auto') download().catch(() => {});
    } }, [['auto', t('자동으로 받기', 'Download automatically')], ['off', t('전투할 때만 받기', 'Only when a battle needs it')]]
      .map(([value, text]) => h('option', { value }, text)));
    auto.value = MA.settings.prefs.offline;
    const installRow = h('div', { class: 'row', id: 'installRow' });
    let mounted = false;
    async function refresh() {
      // Updates stop once the settings panel has closed.
      if (line.isConnected) mounted = true;
      else if (mounted) { listeners.delete(refresh); return }
      installRow.replaceChildren(...(standalone() ? [h('p', { class: 'setting-help' }, t('앱으로 실행 중이에요.', 'Running as an installed app.'))]
        : prompt ? [h('button', { class: 'px-btn primary', type: 'button', id: 'installApp', onclick: install }, t('앱으로 설치', 'Install app'))]
        : ios() ? [h('p', { class: 'setting-help' }, t('Safari의 공유 버튼에서 "홈 화면에 추가"를 누르면 앱처럼 설치돼요.', 'In Safari, tap Share, then "Add to Home Screen" to install.'))]
        : []));
      if (!usable) return;
      bar.hidden = !state.running;
      if (state.running) { bar.max = state.total || 1; bar.value = state.done }
      now.disabled = state.running;
      const s = await status();
      line.textContent = state.running
        ? t('받는 중 ', 'Downloading ') + state.done + ' / ' + state.total
        : t('기기에 받은 문제 파일 ', 'Question files on this device ') + s.have + ' / ' + s.total +
          ' · ' + mb(s.haveBytes) + ' / ' + mb(s.bytes) +
          (s.have === s.total ? t(' · 인터넷 없이 전투할 수 있어요.', ' · Battles work offline.') : '') +
          (state.failed ? t(' · 일부를 받지 못했어요. 다시 시도해 주세요.', ' · Some files did not download. Try again.') : '');
      now.hidden = s.have === s.total && !state.running;
    }
    listeners.add(refresh);
    refresh();
    return [
      h('h3', null, t('앱 · 오프라인', 'App and offline play')),
      h('p', { class: 'setting-help' }, t('문제 파일을 기기에 받아 두면 전투가 바로 열리고 인터넷 없이도 할 수 있어요. 새 버전이 나오면 바뀐 파일만 다시 받아요.',
        'With the question files on this device, battles open at once and work offline. A new version downloads only the files that changed.')),
      h('label', { class: 'setting-row' }, t('문제 파일 받기', 'Question files'), auto),
      line, bar, h('div', { class: 'row' }, now), installRow,
    ];
  }

  return { usable, status, download, prune, install, canInstall: () => !!prompt, standalone, checkUpdate, start, panel,
    state: () => ({ ...state, promise: undefined }), BANKS };
})();
