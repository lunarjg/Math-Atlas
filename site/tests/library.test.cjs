// Study library in real Chromium sessions: the offline personal room from file://, and the shared
// room against the real local server with independent synthetic accounts.
// NODE_PATH=$(npm root -g) node site/tests/library.test.cjs        (Node 24 for the server part)
// Screenshots go to $ATLAS_TEST_OUTPUT (default: a temporary directory).
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');
const { once } = require('node:events');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const skipTitle = require('./skip-title.cjs');

const OUT = process.env.ATLAS_TEST_OUTPUT || fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-library-'));
const FILE = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const PASSWORD = 'synthetic-Library-Pass-77';
const results = [];
function check(ok, name, detail = '') {
  results.push({ ok, name });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail && !ok ? ' — ' + detail : ''));
  if (!ok) process.exitCode = 1;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const state = page => page.evaluate(() => MA.library.state());
const until = (page, fn, arg, timeout = 15000) => page.waitForFunction(fn, arg, { timeout });
const progressOf = page => page.evaluate(() => ({ total: MA.app.map.level.total, cleared: JSON.stringify(MA.app.progress.cleared) }));

async function ready(page, url) {
  await page.goto(url);
  await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
}
async function study(page, book, n) {
  await page.evaluate(id => MA.app.openBook(id), book);
  await page.click('#panel [data-study="' + n + '"]');
  await page.locator('#library').waitFor();
}
async function accept(page, friendRequests) {
  const dialog = page.locator('.dialog-wrap [role=dialog]');
  await dialog.waitFor();
  if (friendRequests) await dialog.locator('input[type=checkbox]').first().check();
  await dialog.locator('.px-btn.primary').click();
}
async function shot(page, name) { await page.screenshot({ path: path.join(OUT, name + '.png') }) }

async function offline(browser) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await skipTitle(page);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const api = [];
  page.on('request', r => { if (r.url().includes('/api/')) api.push(r.url()) });
  await ready(page, FILE);
  await page.click('#btnLibrary');
  await page.locator('#library').waitFor();
  check((await state(page)).session.book === null && !(await state(page)).session.running, 'HUD opens the library without a book or running timer');
  check(await page.locator('[data-lib=pause]').isDisabled(), 'study timer requires a selected book');
  await page.click('[data-lib=exit]');
  await page.locator('#library').waitFor({ state: 'detached' });
  await page.evaluate(() => MA.app.openBook('pugh'));
  check(await page.locator('#panel [data-study]').count() === await page.evaluate(() => MA.app.cat.byId.get('pugh').stages.length), 'every chapter of a scored book has a Study button');
  const before = await progressOf(page);
  await study(page, 'pugh', 1);
  let s = await state(page);
  check(s.mode === 'solo' && s.reason === 'file', 'file:// opens the personal library', JSON.stringify(s));
  check(s.drawn === 1 && s.seats === null, 'the personal library shows only the player, no invented readers', 'drawn ' + s.drawn);
  check(await page.locator('#library .lib-online').textContent() === '개인 열람실', 'HUD names the personal room instead of an online count');
  await sleep(2300);
  const t1 = await page.locator('.lib-time').textContent();
  check(t1 !== '0:00:00', 'the timer starts on entry', t1);
  await page.click('[data-lib=pause]');
  const paused = (await state(page)).session.acc;
  await sleep(1600);
  const still = (await state(page)).session.acc;
  check(still - paused < 50, 'pause stops the timer', paused + ' → ' + still);
  await page.click('[data-lib=pause]');
  await sleep(1300);
  check((await state(page)).session.acc > still + 900, 'resume restarts the timer');
  await page.selectOption('#libChapter', '3');
  check((await state(page)).session.chapter === 3, 'the chapter can be changed inside the library');
  await shot(page, 'offline-desktop-day');
  // Refresh: the session and its seat come back.
  const seat = (await state(page)).session.seat, acc = (await state(page)).session.acc;
  await page.reload();
  await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
  await page.locator('#library').waitFor();
  s = await state(page);
  check(s.session.seat === seat && s.session.chapter === 3 && s.session.acc >= acc, 'a refresh recovers the open session and seat', JSON.stringify([seat, acc, s.session]));
  // Dark theme, chosen in settings and applied on the next load; the session is recovered again.
  await page.evaluate(() => MA.settings.set('theme', 'dark'));
  await page.reload();
  await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
  await page.locator('#library').waitFor();
  await sleep(1300); // the loading fog finishes revealing the recovered library
  check((await state(page)).session.chapter === 3, 'the session is recovered in the dark theme as well');
  await shot(page, 'offline-desktop-night');
  await page.evaluate(() => MA.settings.set('theme', 'light'));
  await page.click('[data-lib=finish]');
  const summary = page.locator('.dialog-wrap');
  await summary.waitFor();
  const text = await summary.textContent(), m = /이번 공부 (\d+):(\d\d):(\d\d)/.exec(text);
  check(m && +m[3] + 60 * +m[2] >= 3 && text.includes('3장') && text.includes(await page.evaluate(() => MA.app.cat.byId.get('pugh').title)), 'finishing shows the session summary with book and chapter', text);
  check(text.includes('집중도를 확인한 기록은 아니며 경험치는 주지 않아요'), 'summary explains study time is not verified focus and grants no XP');
  check(await summary.locator('[data-lib=gained]').count() === 0, 'study XP reward UI is not released');
  await summary.locator('.px-btn.primary').click();
  await page.locator('#library').waitFor({ state: 'detached' });
  check(await page.locator('#panel h2').textContent() === await page.evaluate(() => MA.app.cat.byId.get('pugh').title), 'leaving returns to the book panel');
  const log = await page.evaluate(() => ({ log: MA.study.log(), session: localStorage.getItem(MA.study.SESSION_KEY) }));
  check(log.log.books.pugh >= 3000 && Object.values(log.log.days).some(v => v >= 3000) && log.session === null, 'per-book and daily totals are recorded and the session is closed', JSON.stringify(log));
  const after = await progressOf(page);
  check(after.total === before.total && after.cleared === before.cleared, 'a few seconds in the library change no XP or chapter progress');
  // Long synthetic study logs are retained but never folded into XP or chapter progress.
  await page.evaluate(() => {
    const today = MA.study.dayKey(Date.now()), log = MA.study.log();
    log.days = { ...log.days, [today]: 13 * 3600000, '2020-01-02': 31 * 60000 };
    localStorage.setItem(MA.study.LOG_KEY, JSON.stringify(log));
  });
  await page.reload();
  await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
  const sx = await progressOf(page);
  check(sx.total === after.total && sx.cleared === after.cleared, 'long study logs never award XP or clear chapters');
  await page.evaluate(() => MA.app.study('pugh', 1));
  await page.locator('#library').waitFor();
  check(await page.locator('#library [data-lib=study-xp]').count() === 0, 'study XP UI is deferred');
  await sleep(1200);
  check((await progressOf(page)).total === after.total, 'timer tick grants no XP');
  await page.click('[data-lib=finish]');
  await page.locator('.dialog-wrap').waitFor();
  check((await page.locator('.dialog-wrap').textContent()).includes('경험치는 주지 않아요'), 'summary explains no study XP');
  await page.locator('.dialog-wrap .px-btn.primary').click();
  await page.locator('#library').waitFor({ state: 'detached' });
  check(api.length === 0, 'the offline library makes no network requests', api.join());
  check(!errors.length, 'no page errors offline', errors.join(' | '));
  await page.close();

  // Phone: drag to pan and pinch to zoom.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await skipTitle(ctx);
  const phone = await ctx.newPage();
  await ready(phone, FILE);
  await phone.evaluate(() => MA.settings.set('language', 'en'));
  await ready(phone, FILE);
  await study(phone, 'pugh', 2);
  check(await phone.locator('.lib-online').textContent() === 'Personal room' && await phone.locator('[data-lib=finish]').textContent() === 'Finish',
    'the library follows the English setting');
  await sleep(300);
  const cam0 = (await state(phone)).camera;
  const cdp = await ctx.newCDPSession(phone);
  const touch = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
  await touch('touchStart', [[200, 300]]);
  for (let i = 1; i <= 6; i++) await touch('touchMove', [[200 - i * 12, 300 - i * 6]]);
  await touch('touchEnd', []);
  const cam1 = (await state(phone)).camera;
  check(Math.abs(cam1.x - cam0.x) > 5, 'one-finger drag pans the room', JSON.stringify([cam0, cam1]));
  await touch('touchStart', [[150, 300], [250, 300]]);
  for (let i = 1; i <= 6; i++) await touch('touchMove', [[150 - i * 10, 300], [250 + i * 10, 300]]);
  await touch('touchEnd', []);
  const cam2 = (await state(phone)).camera;
  check(cam2.z > cam1.z * 1.3, 'two-finger pinch zooms in', cam1.z + ' → ' + cam2.z);
  const hud = await phone.locator('.lib-hud').boundingBox(), desk = await phone.locator('.lib-desk').boundingBox();
  check(hud.width <= 390 && desk.y + desk.height <= 845 && desk.y > 400, 'phone layout keeps the HUD and study panel on screen', JSON.stringify([hud, desk]));
  await shot(phone, 'offline-phone');
  await ctx.close();
}

async function online(browser) {
  const { createAtlasServer } = await import(pathToFileURL(path.join(__dirname, '..', '..', 'server', 'index.mjs')).href);
  const port = Number(process.env.ATLAS_LIBRARY_TEST_PORT || 36339), origin = 'http://127.0.0.1:' + port;
  const server = createAtlasServer({ database: ':memory:', origin, library: { capacity: 3, grace: 8000, lease: 12000, sweep: 200 } });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  try {
    const contexts = {};
    async function player(name, nick, avatar, opts = {}) {
      const ctx = contexts[name] = await browser.newContext(opts);
      await skipTitle(ctx);
      const page = await ctx.newPage();
      page.on('pageerror', e => check(false, name + ' page error', e.message));
      await ready(page, origin);
      const status = await page.evaluate(async u => (await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: 'synthetic-Library-Pass-77' }) })).status, 'syn_' + name);
      assert.equal(status, 201);
      await page.evaluate(nick=>MA.accounts.api('nickname','PUT',{nick}),nick);
      await page.evaluate(([n, a]) => MA.app.setProfile({ nick: n, avatar: a }), [nick, avatar]);
      return page;
    }
    const alice = await player('alice', '앨리스', 4, { viewport: { width: 1440, height: 900 } });
    const bob = await player('bob', '<b onclick=x>밥', 9, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const beforeAlice = await progressOf(alice);

    // Unauthenticated access to the library API is refused.
    const anon = await browser.newPage();
    await skipTitle(anon);
    await ready(anon, origin);
    const anonStatus = await anon.evaluate(() => fetch('/api/library/join', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({}) }).then(r => r.status));
    check(anonStatus === 401, 'the library API refuses unauthenticated requests', String(anonStatus));
    await study(anon, 'pugh', 1);
    await until(anon, () => MA.library.state()?.reason === 'signed-out');
    check((await state(anon)).drawn === 1, 'signed-out players get the personal room with only themselves');
    await anon.close();

    // Complete Dummit & Foote on Bob's synthetic profile and equip its title.
    await bob.evaluate(() => {
      const A = MA.app, book = A.cat.byId.get('df');
      let p = A.progress;
      for (const stage of book.stages) p = MA.game.clearStage(p, book, stage.n);
      A.setProgress(p);
      A.setTitle('대수의 정복자');
    });
    // Two players press Study at the same moment.
    await Promise.all([study(alice, 'pugh', 2), study(bob, 'pugh', 3)]);
    await Promise.all([accept(alice, false), accept(bob, true)]);
    await Promise.all([until(alice, () => MA.library.state()?.online === 2), until(bob, () => MA.library.state()?.online === 2)]);
    const sa = await state(alice), sb = await state(bob);
    check(sa.mode === 'shared' && sb.mode === 'shared', 'both players sit in the shared room');
    const seats = sa.seats.map(s => s.seat);
    check(new Set(seats).size === 2 && JSON.stringify(seats) === JSON.stringify(sb.seats.map(s => s.seat)), 'simultaneous entry gives two different seats, seen the same by both', JSON.stringify([sa.seats, sb.seats]));
    check(await alice.locator('.lib-online').textContent() === '온라인 2/3', 'HUD shows the online count');
    const bobSeat = sa.seats.find(s => s.pid !== sa.me);
    check(bobSeat.nick === '<b onclick=x>밥' && bobSeat.title === '대수의 정복자' && bobSeat.book === null && bobSeat.chapter === null && bobSeat.level === null, 'the other reader’s nickname and equipped title arrive, without book or level', JSON.stringify(bobSeat));
    check(!JSON.stringify(sa).includes('syn_bob'), 'presence never includes the account name');
    // Bob's card from Alice's view of the canvas.
    await alice.waitForTimeout(300);
    const pt = await alice.evaluate(i => MA.library.seatPoint(i), bobSeat.seat);
    await alice.mouse.click(pt.x, pt.y);
    const card = alice.locator('.lib-card');
    await card.waitFor();
    const cardText = await card.textContent();
    check(cardText.includes('<b onclick=x>밥') && cardText.includes('대수의 정복자') && !cardText.includes('Lv ') && !cardText.includes('3장') && cardText.includes('이번 자리'), 'clicking a reader opens their card with nickname, title and time', cardText);
    check(await alice.locator('#library b').count() === 0 && await bob.locator('#library b').count() === 0, 'a nickname containing markup is shown as text, not HTML');
    await shot(alice, 'shared-desktop-card');
    await card.locator('[data-lib=friend]').click();
    await card.getByText('친구 요청을 보냈어요', { exact: false }).waitFor();
    const incoming = await bob.evaluate(() => fetch('/api/friends').then(r => r.json()));
    check(incoming.incoming.some(f => f.username === 'syn_alice'), 'the friend request from the library reaches the other player');
    await card.locator('button.close').click();
    // Bob pauses, then changes chapter; Alice sees both.
    await bob.click('[data-lib=pause]');
    await until(alice, () => MA.library.state().seats.some(s => s.pid !== MA.library.state().me && !s.running));
    check(true, 'pausing is shown to the other reader');
    await bob.selectOption('#libChapter', '4');
    check((await state(bob)).session.chapter === 4 && (await state(alice)).seats.every(s => s.chapter === null), 'changing chapter remains private');
    await bob.click('[data-lib=pause]');
    await sleep(2200);
    const bobTime = await bob.locator('.lib-time').textContent(), bobAcc = (await state(bob)).session.acc;
    check(bobTime !== '0:00:00' && bobAcc >= 1500, 'the shared room keeps the player’s own timer running', bobTime + ' / ' + bobAcc);
    await shot(bob, 'shared-phone');
    // Bob refreshes: the same seat comes back.
    await bob.reload();
    await bob.locator('body[data-ready]').waitFor({ timeout: 90000 });
    await until(bob, () => MA.library.state()?.reason === 'connected');
    const sb2 = await state(bob);
    check(sb2.seats.find(s => s.pid === sb2.me).seat === bobSeat.seat && sb2.session.chapter === 4, 'a refresh reconnects to the same seat and session', JSON.stringify(sb2.seats));
    await until(alice, () => MA.library.state().online === 2);
    // A third player fills the room; a fourth finds it full.
    const carol = await player('carol', '캐럴', 1, { viewport: { width: 1024, height: 768 } });
    await study(carol, 'pugh', 1); await accept(carol, false);
    await until(alice, () => MA.library.state().online === 3);
    const dave = await player('dave', '데이브', 2, { viewport: { width: 1024, height: 768 } });
    await study(dave, 'pugh', 1); await accept(dave, false);
    await until(dave, () => MA.library.state()?.reason === 'full');
    check((await state(dave)).drawn === 1, 'a full room sends the next player to a personal room');
    // Carol's browser disappears without leaving: the seat is freed after the grace period.
    await contexts.carol.close();
    await until(alice, () => MA.library.state().online === 2, null, 20000);
    check(true, 'an abnormal exit releases the seat');
    await dave.click('.lib-actions .px-btn');
    await until(dave, () => MA.library.state()?.reason === 'connected');
    check((await state(dave)).online === 3, 'the freed seat can be taken again');
    // Alice opens the library in a second window of the same account.
    const alice2 = await contexts.alice.newPage({ viewport: { width: 1280, height: 800 } });
    await ready(alice2, origin);
    // The open session is picked up in the new window, which takes the seat over.
    await until(alice2, () => MA.library.state()?.reason === 'connected');
    await until(alice, () => MA.library.state()?.reason === 'replaced');
    const both = await state(alice2);
    check(both.online === 3 && both.seats.filter(s => s.nick === '앨리스').length === 1, 'the same account holds one seat; the older window steps aside', JSON.stringify(both.seats));
    const t0 = (await state(alice2)).session.acc;
    await sleep(2200);
    check((await state(alice)).session === null && (await state(alice2)).session.acc > t0 + 1500, 'only the newest window keeps timing, so time is not counted twice');
    // Bob loses the network; others stop seeing him, and he returns when it comes back.
    await contexts.bob.setOffline(true);
    await until(bob, () => MA.library.state()?.reason === 'reconnecting', null, 10000);
    await until(alice2, () => MA.library.state().online === 2, null, 30000);
    check(true, 'a lost connection is detected and the seat released');
    await contexts.bob.setOffline(false);
    await until(bob, () => MA.library.state()?.reason === 'connected', null, 40000);
    await until(alice2, () => MA.library.state().online === 3);
    check(true, 'the player reconnects after the network returns');
    await shot(alice2, 'shared-desktop');
    // Leaving releases the seat at once.
    await alice2.click('[data-lib=exit]');
    await until(bob, () => MA.library.state().online === 2);
    check(true, 'exiting releases the seat immediately');
    const afterAlice = await progressOf(alice2);
    check(afterAlice.total === beforeAlice.total && afterAlice.cleared === beforeAlice.cleared, 'shared library time grants no XP');
    const stored = await alice2.evaluate(() => JSON.stringify(localStorage));
    check(!stored.includes(PASSWORD) && !stored.includes('syn_alice'), 'no credentials or account names in local storage');
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await offline(browser);
    if (process.env.ATLAS_LIBRARY_SKIP_SERVER !== '1') await online(browser);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
  const failed = results.filter(r => !r.ok).length;
  console.log((failed ? 'FAILED ' : 'ALL PASSED ') + (results.length - failed) + '/' + results.length + ' library checks. Screenshots: ' + OUT);
})();
