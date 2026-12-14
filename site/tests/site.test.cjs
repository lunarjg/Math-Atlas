// End-to-end check of the Math Atlas website in Chromium, loaded from file:// with synthetic
// fixture progress. Run: NODE_PATH=$(npm root -g) node site/tests/site.test.cjs
// Screenshots go to $SHOTS (default: <tmp>/math-atlas-shots).
'use strict';
const { chromium } = require('playwright');
const navigation = require('./navigation.cjs');
const skipTitle = require('./skip-title.cjs');
const path = require('path'), fs = require('fs'), os = require('os');

const { pathToFileURL } = require('url');
const SITE = process.env.ATLAS_TEST_URL || pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;
const OUT = process.env.SHOTS || path.join(os.tmpdir(), 'math-atlas-shots');
const FIXTURE = path.join(__dirname, 'fixture-progress.json');
const KEY = 'math-atlas-progress-v1';
const DESKTOP = { width: 1440, height: 900 }, PHONE = { width: 390, height: 844 };
fs.mkdirSync(OUT, { recursive: true });

let failures = 0, passes = 0;
const errors = [];
function check(ok, name, detail = '') {
  if (ok) { passes++; console.log('PASS', name) } else { failures++; console.log('FAIL', name, detail) }
}
const wait = ms => new Promise(r => setTimeout(r, ms));

async function open(browser, { viewport = DESKTOP, scheme = 'light', progress = null, phone = false, name }) {
  const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] });
  await skipTitle(ctx);
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(name + ': ' + m.text()) });
  page.on('pageerror', e => errors.push(name + ': ' + e.message));
  page.on('dialog', d => { errors.push(name + ': native dialog used: ' + d.message()); d.dismiss() });
  await page.goto(SITE);
  await page.waitForSelector('body[data-ready]', { timeout: 60000 });
  // Seed only from the page; file:// init-script storage access caused reload flakes (PR #7).
  if (progress) {
    await page.evaluate(([key,json]) => { localStorage.clear(); localStorage.setItem(key,json); }, [KEY,JSON.stringify(progress)]);
    await page.reload();
    await page.waitForSelector('body[data-ready]', { timeout: 60000 });
  }
  await wait(300);
  return { ctx, page };
}
const shot = (page, file) => page.screenshot({ path: path.join(OUT, file) });
const app = (page, fn, arg) => page.evaluate(fn, arg);
const settle = page => wait(750);
const cam = page => app(page, () => ({ ...MA.app.view.v.cam }));
const total = page => app(page, () => MA.app.map.level.total);
async function lookAt(page, key, z) {
  await app(page, ([key, z]) => { const p = MA.app.world.provinces.find(q => q.key === key); MA.app.view.v.cam = { x: p.x + p.w / 2, y: p.y + p.h / 2 + 10, z }; MA.app.view.resize() }, [key, z]);
  await settle(page);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const fixture = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));

  // This synthetic profile is one clear away from the advanced analysis ports.
  fixture.bossWins = ['field.calculus'];
  delete fixture.cleared.abbott;
  fixture.cleared.anton = Object.fromEntries(require('../../catalog.json').books.find(b=>b.id==='anton').stages.map(s=>[s.n,s.xp]));
  delete fixture.cleared.pugh[3];

  // ---- desktop, light: zoom levels, panels and the progress loop ----
  {
    const { ctx, page } = await open(browser, { progress: fixture, name: 'desktop-light' });
    check(await app(page, () => document.documentElement.scrollHeight <= innerHeight && getComputedStyle(document.body).overflow === 'hidden'), 'no page scroll');
    const size = await app(page, () => { const c = document.getElementById('map'); return [c.clientWidth, c.clientHeight, innerWidth, innerHeight] });
    check(size[0] === size[2] && size[1] === size[3], 'map canvas fills the viewport', size.join(','));
    await navigation.framed(page, 'analysis');
    check(true, 'legacy last-book progress frames its continent');
    await shot(page, 'desktop-light-mid.png');

    // Zoom by keys, anchored at the centre, then snapped to whole pixels.
    const z0 = (await cam(page)).z;
    await page.keyboard.press('+'); await settle(page);
    const z1 = (await cam(page)).z;
    check(z1 > z0 && (z1 < 1 || Math.abs(z1 - Math.round(z1)) < 1e-6), 'key + zooms in, snapping when above one pixel', z0 + ' -> ' + z1);
    await page.keyboard.press('+'); await settle(page);
    await shot(page, 'desktop-light-near.png');
    // Wheel zoom keeps the point under the cursor fixed.
    const before = await app(page, () => MA.app.view.toWorld(500, 400));
    await page.mouse.move(500, 400); await page.mouse.wheel(0, 240); await wait(60);
    const after = await app(page, () => MA.app.view.toWorld(500, 400));
    check(Math.hypot(before[0] - after[0], before[1] - after[1]) < 2, 'wheel zoom anchored at the cursor', JSON.stringify([before, after]));
    await settle(page);
    // Drag pans; arrow keys pan.
    const c0 = await cam(page);
    await page.mouse.move(700, 500); await page.mouse.down(); await page.mouse.move(600, 450, { steps: 5 }); await page.mouse.up(); await settle(page);
    const c1 = await cam(page);
    check(c1.x > c0.x && c1.y > c0.y, 'drag pans the map', JSON.stringify([c0, c1]));
    await page.focus('#map'); await page.keyboard.press('ArrowLeft'); await settle(page);
    check((await cam(page)).x < c1.x, 'arrow key pans');
    await page.click('#zoomOut'); await settle(page);
    check((await cam(page)).z < c1.z, 'zoom-out button');
    // Fit (0): the whole map in view.
    await page.keyboard.press('0'); await settle(page);
    const fit = await app(page, () => { const v = MA.app.view.v; return v.cam.z <= Math.min(v.w / MA.app.world.W, v.h / MA.app.world.H) + 1e-6 });
    check(fit, 'key 0 fits the whole map');
    // Zooming out stops at the whole map, with the map centred.
    await page.click('#zoomOut'); await settle(page);
    await page.mouse.move(700, 500);
    for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 400);
    await settle(page); await page.waitForTimeout(400); await settle(page);
    const limit = await app(page, () => { const view = MA.app.view, f = view.fitView(); return { z: view.v.cam.z, fit: view.fitZoom(), dx: Math.abs(view.v.cam.x - f.x), dy: Math.abs(view.v.cam.y - f.y) } });
    check(Math.abs(limit.z - limit.fit) < 1e-6 && limit.dx < 1 && limit.dy < 1, 'zoom-out stops at the whole map', JSON.stringify(limit));
    await shot(page, 'desktop-light-far.png');

    // Locked region close up.
    const locked = 'measure';
    await lookAt(page, locked, 2);
    await shot(page, 'desktop-light-locked.png');

    // Hovering a road shows why it exists; the reasons arrive after the map, from catalog-details.js.
    check(await page.evaluate(async () => await MA.app.details() === true && !window.CATALOG.books.some(b => 'notes' in b || 'source' in b)),
      'book and road notes load after the map from their own file');
    await lookAt(page, 'basic-analysis', 3);
    const roadPt = await app(page, () => {
      const A = MA.app, r = A.world.roads.find(r => r.why && A.world.books.get(r.from).province === 'basic-analysis' && r.pts.length > 4);
      const [x, y] = r.pts[Math.floor(r.pts.length / 2)], [sx, sy] = A.view.toScreen(x, y);
      return { sx, sy, why: r.why };
    });
    await page.mouse.move(roadPt.sx, roadPt.sy); await wait(100);
    check(await page.isVisible('#tip') && (await page.textContent('#tip')).length > 0, 'road tooltip on hover', JSON.stringify(roadPt));
    await page.mouse.move(5, 450);

    // Search (Korean and English, chapter titles).
    await page.fill('#search', '선형대수');
    check(await page.locator('#results .result').count() > 0, 'search finds Korean or chapter text');
    await page.fill('#search', 'Lebesgue');
    check(await page.locator('#results .result').count() > 0, 'search finds English titles');
    await page.keyboard.press('Escape');
    await page.fill('#search', '');

    // Book panel, then clear a chapter: XP, unlock toast and quest progress.
    await app(page, () => MA.app.openBook('pugh', { fly: true })); await settle(page);
    const pughWhy = await page.evaluate(() => Object.values(window.CATALOG_DETAILS.books.pugh[1])[0]);
    check(!!pughWhy && (await page.textContent('#panel')).includes(pughWhy), 'the book page shows each chapter\'s reason');
    await shot(page, 'desktop-light-book-panel.png');
    const xp0 = await total(page);
    const stageXP = await app(page, () => MA.app.map.books.get('pugh').next.xp);
    const locked0 = await app(page, () => MA.app.map.game.state('measure'));
    await page.click('[data-action=clear-next]');
    const quiz = page.getByRole('dialog');
    const grade = quiz.getByRole('button', { name: '채점하기' });
    check(await grade.isDisabled() && await total(page) === xp0, 'opening a challenge grants no XP');
    const questions = quiz.locator('fieldset');
    check(await questions.count() === 1, 'a battle shows one question at a time');
    await page.keyboard.press('Escape');
    check(!await quiz.count() && await total(page) === xp0, 'leaving a challenge preserves progress');
    await page.click('[data-stage="3"]');
    const answerTurn = require('./answer-turn.cjs');
    for (let i = 0; i < 4; i++) {
      await answerTurn(page, false);
      if (i < 3) await quiz.locator('[data-dialog=true]').click();
    }
    check(await quiz.locator('[data-result=dead]').isVisible() && await total(page) === xp0,
      'four wrong answers end the battle without changing XP');
    check(await quiz.locator('.defeat-title').isVisible() && JSON.stringify(await quiz.locator('.row button').allInnerTexts()) === JSON.stringify(['다시 도전', '나가기']),
      'a defeat dims the screen and offers retry on the left, leave on the right');
    await quiz.getByRole('button', { name: '나가기' }).click();
    check(!await quiz.count() && await total(page) === xp0, 'leaving after a defeat returns to the map');
    await page.click('[data-stage="3"]');
    let turns = 0;
    for (; turns < 10; turns++) {
      await answerTurn(page);
      if (await quiz.locator('[data-result=victory]').count()) { turns++; break }
      await quiz.locator('[data-dialog=true]').click();
    }
    check(await quiz.locator('[data-result=victory]').isVisible() && turns >= 5, 'answering every monster question clears the chapter', turns + ' turns');
    check(!await page.locator('#toasts .toast').filter({hasText:'새 지역 개방'}).count(), 'unlock waits for chapter exit');
    await quiz.getByRole('button', { name: '확인' }).click();
    await wait(300);
    const xp1 = await total(page);
    check(xp1 === xp0 + stageXP, 'clearing a chapter adds its XP', xp0 + ' + ' + stageXP + ' = ' + xp1);
    check(locked0 === 'locked' && await app(page, () => MA.app.map.game.state('measure')) === 'unlocked', 'measure theory unlocks');
    const toasts = await page.locator('#toasts .toast').allTextContents();
    check(toasts.some(t => t.includes('새 지역 개방')), 'unlock toast shown', JSON.stringify(toasts));
    check(toasts.some(t => t.includes('+' + stageXP + ' XP')), 'XP toast shown');
    check((await page.textContent('#xptext')).includes('총 ' + xp1 + ' XP'), 'HUD shows the new total');
    // Clearing the same chapter again earns nothing.
    const n = await app(page, () => { const s = MA.app.cat.byId.get('pugh').stages.find(s => s.n in MA.app.progress.cleared.pugh); return s.n });
    await app(page, n => MA.app.toggleStage('pugh', n, true), n);
    check(await total(page) === xp1, 'a cleared chapter earns once');
    await shot(page, 'desktop-light-after-clear.png');
    await wait(4500);

    // Quest log: progress moved with the new XP.
    await page.keyboard.press('q'); await wait(200);
    const log = await page.textContent('#panelBody');
    const baXP = await app(page, () => MA.app.map.region('basic-analysis').xp);
    check(log.includes('(' + baXP + '/'), 'quest log shows updated field progress', 'basic-analysis ' + baXP);
    await shot(page, 'desktop-light-quests.png');
    // Bookshelf and field list.
    await page.keyboard.press('b'); await wait(200);
    check(await page.locator('#panelBody .shelf .cover').count() >= 2, 'bookshelf lists cleared books');
    await shot(page, 'desktop-light-shelf.png');
    await page.keyboard.press('l'); await wait(200);
    check(await page.locator('#panelBody .line').count() >= 30, 'field list fallback lists the fields');
    await page.keyboard.press('Escape');

    check(!await page.locator('#btnData').count(), 'no separate data button: progress saves automatically');
    await page.click('#btnSettings');
    check(!await page.locator('#importFile,#importText,#exportBtn,#copyBtn').count(), 'no manual JSON transfer controls');
    check(await page.locator('[data-save-state]').isVisible(), 'device autosave status is visible in settings');
    check(!await page.locator('#resetBtn').count(), 'no progress reset button; signed-in players delete their account instead');
    await page.reload(); await page.waitForSelector('body[data-ready]');
    { const t = await total(page); const dbg = await app(page, k => [(localStorage.getItem(k) || '').length], KEY); check(t === xp1, 'progress survives a reload', t + ' vs ' + xp1 + ' ' + JSON.stringify(dbg)) }
    await ctx.close();
  }

  // ---- desktop, dark ----
  {
    const { ctx, page } = await open(browser, { scheme: 'dark', progress: fixture, name: 'desktop-dark' });
    await shot(page, 'desktop-dark-mid.png');
    await page.keyboard.press('0'); await settle(page);
    await shot(page, 'desktop-dark-far.png');
    await lookAt(page, 'functional', 3);
    await shot(page, 'desktop-dark-near.png');
    await ctx.close();
  }

  // ---- explore without earning XP: continent home, label controls, and return after reload ----
  for (const phone of [false, true]) {
    const { ctx, page } = await open(browser, { viewport: phone ? PHONE : DESKTOP, phone, name: 'new-player' });
    check(await page.isVisible('#tutorialCard'), 'tutorial card shown to a new player');
    if (!phone) await shot(page, 'desktop-light-new-player.png');
    await navigation.explore(page, phone);
    check(true, (phone ? 'English touch' : 'Korean mouse') + ' labels navigate and persist the continent at zero XP');
    await ctx.close();
  }

  // ---- phone, light and dark ----
  for (const scheme of ['light', 'dark']) {
    const { ctx, page } = await open(browser, { viewport: PHONE, scheme, phone: true, progress: fixture, name: 'phone-' + scheme });
    const vp = await app(page, () => [document.getElementById('map').clientWidth, document.getElementById('map').clientHeight, innerWidth, innerHeight]);
    check(vp[0] === vp[2] && vp[1] === vp[3], 'phone map fills the screen (' + scheme + ')');
    const small = await app(page, () => [...document.querySelectorAll('button:not([hidden])')].filter(b => b.offsetParent && (b.getBoundingClientRect().height < 44 || b.getBoundingClientRect().width < 44) && b.closest('#tools,#zoom')).length);
    check(small === 0, 'phone toolbar touch targets are at least 44px (' + scheme + ')');
    await shot(page, 'phone-' + scheme + '-mid.png');
    // Two-finger pinch zooms in around the pinch centre.
    const z0 = (await cam(page)).z;
    await page.evaluate(() => {
      const c = document.getElementById('map'), ev = (type, id, x, y) => c.dispatchEvent(new PointerEvent(type, { pointerId: id, clientX: x, clientY: y, pointerType: 'touch', bubbles: true, isPrimary: id === 1 }));
      ev('pointerdown', 1, 150, 400); ev('pointerdown', 2, 240, 400);
      for (let k = 1; k <= 6; k++) { ev('pointermove', 1, 150 - k * 10, 400); ev('pointermove', 2, 240 + k * 10, 400) }
      ev('pointerup', 1, 90, 400); ev('pointerup', 2, 300, 400);
    });
    await settle(page);
    check((await cam(page)).z > z0, 'pinch zooms in (' + scheme + ')');
    await shot(page, 'phone-' + scheme + '-near.png');
    await page.click('#zoomFit'); await settle(page);
    await require('./world-labels.cjs')(page);
    await shot(page, 'phone-' + scheme + '-far.png');
    await app(page, () => MA.app.openBook('pugh', { fly: true })); await settle(page);
    const sheet = await app(page, () => { const r = document.getElementById('panel').getBoundingClientRect(); return r.bottom >= innerHeight - 1 && r.left <= 0 && r.top > innerHeight * 0.3 });
    check(sheet, 'book panel is a bottom sheet on phones (' + scheme + ')');
    await shot(page, 'phone-' + scheme + '-book-panel.png');
    if (scheme === 'light') {
      await app(page, () => MA.app.openBook('velleman', { fly: true }));
      await page.click('[data-stage="1"]');
      const modal = page.getByRole('dialog');
      const fits = await modal.evaluate(el => el.getBoundingClientRect().width <= innerWidth && el.scrollWidth <= el.clientWidth);
      check(fits && await modal.getByRole('radio').count() >= 3 && await modal.locator('.dungeon').isVisible(), 'phone challenge fits and shows answer choices');
      await shot(page, 'phone-chapter-challenge.png');
      await modal.getByRole('button', { name: '나가기' }).click();
    }
    await page.click('#panelClose');
    await page.click('#btnQuests'); await wait(200);
    await shot(page, 'phone-' + scheme + '-quests.png');
    await ctx.close();
  }

  // ---- friends: share codes (synthetic cards only), validation, map marks, compare ----
  {
    const { ctx, page } = await open(browser, { progress: fixture, name: 'friends' });
    const mk = (id, nick, t, extra = {}) => ({ v: 1, id, nick, avatar: 3, title: '정착민', level: 5, totalXP: 900, fieldXP: { 'linear-algebra': 420, 'basic-analysis': 300, 'general-algebra': 180 },
      cleared: ['leon', 'abbott', 'anton'], reading: [['pugh', 2, 6], ['wade', 4, 14]], quests: ['first-steps'], updatedAt: t, books: 178, ...extra });
    const T1 = '2026-12-01T10:00:00.000Z', T2 = '2026-12-05T10:00:00.000Z', T0 = '2026-11-20T10:00:00.000Z';
    const a = mk('a1b2c3d4e5f60718', '수학하는 고양이', T1);
    const rt = await app(page, async c => { const code = await MA.friends.encode(c), r = await MA.friends.decode(code, MA.app.cat); return { code, card: r.card, want: MA.friends.sanitize(c, MA.app.cat) } }, a);
    check(rt.code.startsWith('MA1.z.') && JSON.stringify(rt.card) === JSON.stringify(rt.want), 'friend code round trip (compressed)', rt.code.slice(0, 20));
    const bad = await app(page, async code => {
      const D = c => MA.friends.decode(c, MA.app.cat).then(r => !!r.error);
      const mid = Math.floor(code.length / 2), flip = code.slice(0, mid) + (code[mid] === 'A' ? 'B' : 'A') + code.slice(mid + 1);
      const plain = o => 'MA1.j.' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      return { truncated: await D(code.slice(0, -12)), flipped: await D(flip), oversized: await D('MA1.j.' + 'A'.repeat(20000)), garbage: await D('hello world'), badChars: await D('MA1.z.!!!!'),
        badId: await D(plain({ v: 1, id: 'xyz', nick: 'n', updatedAt: '2026-12-01' })), noDate: await D(plain({ v: 1, id: 'a1b2c3d4e5f60718', nick: 'n' })), bomb: await D('MA1.z.' + 'A'.repeat(16000)) };
    }, rt.code);
    check(Object.values(bad).every(Boolean), 'tampered, oversized and garbage codes are rejected', JSON.stringify(bad));
    // Preserve old local cards as text, but no UI or URL can add new ones.
    const evil = mk('0f0e0d0c0b0a0908', '<img src=x onerror="window.__xss=1">', T1, { reading: [['pugh', 1, 6]] });
    await app(page, cards=>MA.app.setProgress(MA.friends.normalize({...MA.app.progress,friends:cards,
      showFriends:Object.fromEntries(cards.map(c=>[c.id,true]))},MA.app.cat)),[evil,a]);
    await page.keyboard.press('f'); await wait(150);
    check(!await page.locator('#friendCode,#shareBtn,#friendAdd').count(), 'friend-code controls are gone');
    const shown = await app(page, () => ({ text: document.getElementById('panelBody').textContent, img: !!document.querySelector('#panel img[src="x"]'), xss: window.__xss === 1 }));
    check(shown.text.includes('<img src=x') && !shown.img && !shown.xss, 'HTML in a nickname is shown as text');
    check(await app(page, () => ['social-first-friend', 'social-same-road'].every(id => MA.app.map.game.quests.find(q => q.id === id).done)), 'social quests: first friend and same road');
    await shot(page, 'desktop-light-friends.png');
    // Map marks and their toggle.
    check(await app(page, () => MA.app.view.v.friendMarks.size) > 0, 'friend marks on the map');
    await page.uncheck('[data-friend-toggle="a1b2c3d4e5f60718"]'); await page.uncheck('[data-friend-toggle="0f0e0d0c0b0a0908"]'); await wait(200);
    check(await app(page, () => MA.app.view.v.friendMarks.size) === 0, 'friend marks toggle off');
    await page.check('[data-friend-toggle="a1b2c3d4e5f60718"]'); await page.check('[data-friend-toggle="0f0e0d0c0b0a0908"]'); await wait(200);
    // Compare view and share card.
    await page.click('[data-compare="a1b2c3d4e5f60718"]'); await wait(200);
    check((await page.textContent('#panelBody')).includes('같이 가는 길'), 'compare view');
    await shot(page, 'desktop-light-compare.png');
    await page.keyboard.press('f'); await wait(150);
    // Book panel lists friends; map shows pennants.
    await app(page, () => MA.app.openBook('leon')); await wait(150);
    check((await page.textContent('#panelBody')).includes('수학하는 고양이'), 'book panel lists friends who cleared it');
    await app(page, () => MA.app.closePanel());
    await lookAt(page, 'basic-analysis', 3);
    await shot(page, 'desktop-light-friend-pennants.png');
    // Device save carries legacy friends; remove one.
    check(await app(page, key => JSON.parse(localStorage.getItem(key)).friends.length, KEY) === 2, 'saved progress includes friends');
    await page.keyboard.press('f'); await wait(150);
    await page.click('[data-remove="0f0e0d0c0b0a0908"]'); await page.click('[data-dialog=true]'); await wait(200);
    check(await app(page, () => MA.friends.list(MA.app.progress).length) === 1, 'remove a friend');
    await ctx.close();
    // Phone layout of the friends panel.
    const ph = await open(browser, { viewport: PHONE, phone: true, progress: { ...fixture, friends: [a], showFriends: { [a.id]: true } }, name: 'phone-friends' });
    await ph.page.click('#btnFriends'); await wait(200);
    check(await ph.page.isVisible('#nickInput'), 'friends panel on phone');
    await shot(ph.page, 'phone-light-friends.png');
    await ph.ctx.close();
  }

  // ---- cover gallery: about 24 covers, real and procedural, with status overlays ----
  {
    const { ctx, page } = await open(browser, { progress: fixture, name: 'covers' });
    await page.evaluate(() => {
      const A = MA.app, books = A.cat.books, real = books.filter(b => b.cover && b.cover.image).slice(0, 12), made = books.filter(b => !(b.cover && b.cover.image)).slice(0, 12);
      const g = document.createElement('div');
      g.style.cssText = 'position:fixed;inset:0;z-index:99;background:#f1e2b8;display:flex;flex-wrap:wrap;gap:14px;padding:16px;align-content:flex-start;overflow:hidden';
      [...real, ...made].forEach((b, i) => {
        const cell = document.createElement('div'); cell.style.cssText = 'width:150px;font:11px Galmuri11;color:#2e2218;text-align:center';
        cell.append(MA.covers.element(b, 'big', i % 5 === 0 ? 'cleared' : i % 5 === 1 ? 'in-progress' : null));
        const t = document.createElement('div'); t.textContent = b.title.slice(0, 26) + (b.cover && b.cover.image ? '' : ' *'); cell.append(t); g.append(cell);
      });
      document.body.append(g);
    });
    await wait(800);
    await shot(page, 'covers-gallery.png');
    await ctx.close();
  }

  await browser.close();
  check(errors.length === 0, 'no console errors', errors.join('\n'));
  console.log(`\n${passes} passed, ${failures} failed. Screenshots: ${OUT}`);
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
