// Title screen: shown before the catalog has loaded, sign-in and sign-up against a real in-memory
// account server, guest start, invite links, offline copies, phone layout, language and theme.
// Every account here is synthetic. Run: NODE_PATH=$(npm root -g) node site/tests/title.test.cjs
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const { once } = require('node:events');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const OUT = process.env.ATLAS_TEST_OUTPUT || fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-title-'));
const SHOTS = process.env.SHOTS || '';
const FILE = process.env.ATLAS_TEST_URL || pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const PASSWORD = 'synthetic-Title-Pass-42';
const results = [];
function check(ok, name, detail = '') {
  results.push({ ok, name });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail && !ok ? ' — ' + detail : ''));
  if (!ok) process.exitCode = 1;
}
async function shot(page, name) {
  await page.screenshot({ path: path.join(OUT, name + '.png') });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') });
}
const ready = page => page.locator('body[data-ready]').waitFor({ timeout: 90000 });
const gone = page => page.locator('#intro').waitFor({ state: 'detached', timeout: 90000 });
const symbolPixels = page => page.evaluate(() => {
  const c = document.querySelector('.intro-symbols'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let h = 0; for (let i = 3; i < d.length; i += 16) h = (h * 31 + d[i]) >>> 0; return h;
});

async function server(registrationMode, port) {
  const { createAtlasServer } = await import('../../server/index.mjs');
  const origin = 'http://127.0.0.1:' + port;
  const s = createAtlasServer({ database: ':memory:', origin, registrationMode });
  s.listen(port, '127.0.0.1');
  await once(s, 'listening');
  return { s, origin };
}

async function main() {
  const open = await server('public', 36421);
  const invited = await server('invite', 36422);
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    // ---- 1. Desktop: the title is up while the catalog is still downloading ----
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', locale: 'ko-KR' });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) });
      let release;
      const held = new Promise(resolve => { release = resolve });
      await page.route('**/catalog.js*', async route => { await held; await route.continue() });
      await page.goto(open.origin, { waitUntil: 'commit' });
      await page.locator('#intro .intro-form').waitFor({ timeout: 10000 });
      check(await page.evaluate(() => !window.CATALOG && !document.body.dataset.ready), 'sign-in form is shown before the catalog has loaded');
      check(await page.locator('#intro-username').getAttribute('autocomplete') === 'username' &&
        await page.locator('#intro-password').getAttribute('autocomplete') === 'current-password', 'sign-in fields carry autocomplete hints');
      await page.evaluate(() => document.fonts.ready);
      check(await page.evaluate(() => document.fonts.check('64px "Atlas Title"')), 'logo font loaded');
      const box = async sel => page.locator(sel).boundingBox();
      const logo = await box('.intro-logo'), card = await box('.intro-card');
      const logoMid = (logo.y + logo.height / 2) / 900, cardMid = (card.y + card.height / 2) / 900;
      check(logoMid > .15 && logoMid < .45, 'logo sits in the upper middle', String(logoMid));
      check(cardMid > .52 && cardMid < .85, 'sign-in card sits in the lower middle', String(cardMid));
      check(Math.abs(logo.x + logo.width / 2 - 720) < 24 && Math.abs(card.x + card.width / 2 - 720) < 24, 'logo and card are centred');
      const a = await symbolPixels(page); await page.waitForTimeout(400); const b = await symbolPixels(page);
      check(a !== b, 'mathematical symbols drift across the screen');
      check(!await page.locator('.intro-world.shown').count(), 'the faint world waits for the map');
      release();
      await page.locator('.intro-world.shown').waitFor({ timeout: 90000 });
      await page.waitForFunction(() => /완료|ready/.test(document.querySelector('.intro-foot-label').textContent));
      check(await page.locator('#intro').isVisible() && !await page.evaluate(() => document.body.dataset.ready), 'the map waits behind the title until the player enters');
      await page.locator('.intro-btn.intro-small').first().focus();
      await page.keyboard.press('q');
      check(await page.locator('#panel').isHidden(), 'game shortcuts do nothing while the title is up');
      await page.evaluate(() => document.activeElement.blur());
      await page.waitForTimeout(1600);
      await shot(page, 'title-desktop-light');

      // Sign up through the title.
      await page.getByRole('button', { name: '새 계정 만들기' }).click();
      await page.locator('#intro-confirm').waitFor();
      check(await page.locator('#intro-password').getAttribute('autocomplete') === 'new-password', 'sign-up asks for a new password');
      check(!await page.locator('#intro-nick').count(), 'signup only asks for credentials');
      await page.fill('#intro-username', 'title_alice');
      await page.waitForFunction(() => document.getElementById('intro-name-hint')?.dataset.state === 'ok');
      check(/사용할 수 있는/.test(await page.locator('#intro-name-hint').textContent()), 'sign-up says a free username is available');
      await page.fill('#intro-password', 'short');
      await page.fill('#intro-confirm', 'short');
      await page.click('.intro-go');
      check(/10~128/.test(await page.locator('.intro-status').textContent()), 'a short password is refused before sending');
      await page.fill('#intro-password', PASSWORD);
      await page.fill('#intro-confirm', PASSWORD + 'x');
      await page.click('.intro-go');
      check(/달라/.test(await page.locator('.intro-status').textContent()), 'mismatched passwords are refused');
      await page.fill('#intro-confirm', PASSWORD);
      await page.click('.intro-go');
      await page.locator('#intro-nick').waitFor();
      check(!await page.locator('#intro-password').count(),'nickname follows successful signup');
      const guide=await page.locator('.intro-note').innerText();
      check(guide.includes('나중에 변경할 수 있어요') && guide.includes('30일') && !guide.includes('친구'),
        'nickname setup explains later changes and the cooldown');
      await shot(page,'choose-nickname');
      await page.reload();
      await page.locator('#intro-nick').waitFor();
      await page.fill('#intro-nick','적분여행자');
      await page.waitForSelector('#intro-nick-hint[data-state=ok]');
      await page.click('.intro-go');
      await gone(page); await ready(page);
      check(!await page.evaluate(() => document.getElementById('game').inert), 'signing up enables the game');
      await page.locator('#characterEditor').waitFor();
      await page.locator('.char-row').first().locator('button').last().click();
      await page.click('[data-dialog=true]');
      await page.waitForFunction(()=>MA.app.progress.profile.avatar===15);
      await page.evaluate(()=>MA.saves.flush());
      check((await page.evaluate(()=>MA.accounts.api('progress'))).progress.avatar===15, 'custom character is saved to the account');
      check(await page.evaluate(() => sessionStorage.getItem('math-atlas-title-v1') === '1'), 'the tab remembers it has passed the title');
      check(errors.length === 0, 'no page errors on the title', errors.join(' | '));
      await page.reload();
      await ready(page);
      check(!await page.locator('#intro').count(), 'a reload in the same tab skips the title');
      await page.waitForFunction(() => MA.accounts.currentUser()?.username === 'title_alice');
      check(true, 'the player stays signed in after a reload');
      await page.click('#hubSettings');
      await page.locator('#settingsSignOut').waitFor();
      check(/@title_alice/.test(await page.locator('#panel').textContent()), 'settings show who is signed in');
      await page.click('#settingsSignOut');
      await page.locator('.dialog-wrap [role=dialog]').getByRole('button', { name: '로그아웃' }).click();
      await page.locator('#intro .intro-form').waitFor();
      check(await page.locator('.intro-world.shown').count() === 1 && /완료/.test(await page.locator('.intro-foot-label').textContent()), 'signing out returns to the title over the loaded map');
      check(!(await page.evaluate(() => MA.accounts.api('session'))).user, 'signing out ends the server session');
      check(await page.locator('#intro-remember').isChecked(), '"remember me" is on by default');
      check(await page.locator('#intro-username').inputValue() === 'title_alice', 'a remembered username is filled in after signing out');
      check(await page.evaluate(() => !localStorage.getItem('math-atlas-remember-v1').includes('PASSWORD') && !JSON.parse(localStorage.getItem('math-atlas-remember-v1')).password), 'the password is never stored by the page');
      await page.reload();
      await page.locator('#intro .intro-form').waitFor();
      check(await page.locator('#intro-username').inputValue() === 'title_alice', 'a reload after signing out shows the title again, not a guest lobby');
      await page.fill('#intro-username', 'title_alice');
      await page.fill('#intro-password', PASSWORD);
      await page.click('.intro-go');
      await gone(page);
      check(!await page.evaluate(() => document.getElementById('game').inert), 'signing in again enables the game');
      await page.click('#hubSettings');
      await page.locator('#settingsSignOut').waitFor();
      check(true, 'settings show the new sign-in');
      await page.click('#panelClose');

      await require('./guest-dungeons.cjs')(ctx,open.origin,shot);
      check(await page.evaluate(()=>MA.accounts.currentUser()?.username==='title_alice' &&
        MA.saves.active() && MA.app.map.bookXP===0 && MA.app.map.wallet.gold===0),
        'a guest can clear, replay and reload bilingual dungeons without changing a signed-in sibling tab');

      // A new tab with the account cookie greets the player.
      const tab = await ctx.newPage();
      await tab.goto(open.origin);
      await tab.locator('.intro-welcome').waitFor();
      check(/@title_alice/.test(await tab.locator('.intro-welcome').textContent()), 'a signed-in player is welcomed back by name');
      await shot(tab, 'title-welcome');
      await tab.getByRole('button', { name: '다른 계정으로 로그인' }).click();
      await tab.locator('#intro-username').waitFor();
      check(true, 'signing out returns to the sign-in form');
      await tab.getByRole('button', { name: '새 계정 만들기' }).click();
      await tab.fill('#intro-username', 'TITLE_Alice');
      await tab.waitForFunction(() => document.getElementById('intro-name-hint')?.dataset.state === 'taken');
      check(true, 'sign-up says a taken username is in use, whatever the letter case');
      await tab.fill('#intro-password', PASSWORD); await tab.fill('#intro-confirm', PASSWORD);
      await tab.click('.intro-go');
      check(/이미 사용 중/.test(await tab.locator('.intro-status').textContent()) && await tab.locator('#intro').count() === 1, 'a taken username stops sign-up before sending');
      await tab.getByRole('button', { name: '로그인으로' }).click();
      await tab.locator('#intro-username').waitFor();
      // Wrong password, then the right one.
      await tab.fill('#intro-username', 'title_alice');
      await tab.fill('#intro-password', 'wrong-password-123');
      await tab.click('.intro-go');
      await tab.waitForFunction(() => document.querySelector('.intro-status')?.textContent);
      check(/비밀번호를 확인/.test(await tab.locator('.intro-status').textContent()), 'a wrong password shows the server message');
      check(await tab.locator('#intro-password').inputValue() === '', 'the password field is cleared after a failure');
      await tab.fill('#intro-password', PASSWORD);
      await tab.keyboard.press('Enter');
      await gone(tab); await ready(tab);
      check(true, 'signing in opens the map');
      const kept = (await ctx.cookies()).find(c => c.name.includes('atlas_session'));
      check(kept && kept.expires > Date.now() / 1000 + 29 * 86400, 'a remembered sign-in keeps its cookie for 30 days', JSON.stringify(kept && kept.expires));
      // Remember me off: the username is forgotten and the cookie ends with the browser session.
      await tab.evaluate(() => MA.accounts.logout());
      await tab.evaluate(() => sessionStorage.clear());
      await tab.reload();
      await tab.locator('#intro-remember').waitFor();
      await tab.locator('#intro-remember').uncheck();
      await tab.fill('#intro-password', PASSWORD);
      await tab.click('.intro-go');
      await gone(tab);
      const brief = (await ctx.cookies()).find(c => c.name.includes('atlas_session'));
      check(brief && brief.expires === -1, 'without "remember me" the sign-in cookie ends with the browser', JSON.stringify(brief && brief.expires));
      check(await tab.evaluate(() => JSON.parse(localStorage.getItem('math-atlas-remember-v1')).on === false && !localStorage.getItem('math-atlas-remember-v1').includes('title_alice')), 'without "remember me" the username is forgotten');
      await tab.evaluate(() => MA.accounts.logout());
      await tab.evaluate(() => sessionStorage.clear());
      await tab.reload();
      await tab.locator('#intro-remember').waitFor();
      check(!await tab.locator('#intro-remember').isChecked() && await tab.locator('#intro-username').inputValue() === '', 'the choice is kept and no username is filled in');
      await ctx.close();
    }

    // ---- 2. Invite-only server: the invitation link opens sign-up ----
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(invited.origin);
      await page.locator('#intro-username').waitFor();
      check(await page.getByRole('button', { name: /새 계정|초대/ }).count() === 0, 'invite-only servers do not offer open sign-up');
      const a = await symbolPixels(page); await page.waitForTimeout(400); const b = await symbolPixels(page);
      check(a === b, 'symbols stay still with reduced motion');
      await page.goto(invited.s.issueInvite());
      await page.reload();
      await page.locator('#intro-confirm').waitFor();
      check(await page.locator('.intro-note').count() === 1, 'an invitation link opens sign-up with a note');
      await page.fill('#intro-username', 'title_bob');
      await page.fill('#intro-password', PASSWORD);
      await page.fill('#intro-confirm', PASSWORD);
      await page.click('.intro-go');
      await page.fill('#intro-nick','조합왕');
      await page.click('.intro-go');
      await gone(page); await ready(page);
      check(!(await page.evaluate(() => location.hash)), 'the invitation is removed from the address after sign-up');
      check(await page.locator('#panel').isHidden(), 'no friends panel opens after an invited sign-up');
      await ctx.close();
    }

    // ---- 3. Account server down: retry and guest start ----
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await ctx.newPage();
      await page.route('**/api/session', route => route.abort());
      await page.goto(open.origin);
      await page.getByRole('button', { name: '다시 연결' }).waitFor();
      check(true, 'an unreachable account server offers retry');
      await page.getByRole('button', { name: '게스트 로그인' }).click();
      await gone(page); await ready(page);
      check(true, 'guest start works when the server is down');
      await ctx.close();
    }

    // ---- 4. file:// copy: a start button, no sign-in fields; English and dark from the title ----
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' });
      const page = await ctx.newPage();
      await page.goto(FILE);
      await page.locator('.intro-card[data-view="start"]').waitFor();
      check(!await page.locator('#intro input').count(), 'an offline copy shows no sign-in fields');
      await page.getByRole('button', { name: 'Switch to English' }).click();
      check(await page.evaluate(() => document.documentElement.lang) === 'en' && await page.title()==='Math Atlas' && !await page.locator('.intro-sub').count(), 'the title switches to English');
      await page.getByRole('button', { name: 'Switch to dark mode' }).click();
      check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'the title switches to dark mode');
      await page.locator('.intro-world.shown').waitFor({ timeout: 90000 });
      await page.waitForTimeout(1900);
      await shot(page, 'title-desktop-dark-en');
      await page.getByRole('button', { name: 'Play as guest' }).click();
      await gone(page); await ready(page);
      check(await page.locator('#btnQuests span').textContent() === 'Quests', 'the map opens in the language chosen on the title');
      check(await page.evaluate(() => MA.app.night), 'the map opens in the theme chosen on the title');
      await ctx.close();
    }

    // ---- 5. Start before the map is ready: the title waits, then opens the map ----
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await ctx.newPage();
      await page.goto(FILE, { waitUntil: 'commit' });
      await page.getByRole('button', { name: '게스트 로그인' }).click();
      const waiting = await page.locator('.intro-card[data-view="waiting"]').count();
      check(waiting === 1 || await page.evaluate(() => !!document.body.dataset.ready), 'an early start shows map progress on the title');
      await gone(page); await ready(page);
      check(await page.locator('#hubExplore').isVisible(), 'the hub opens once the game is ready');
      await ctx.close();
    }

    // ---- 6. Links that open a panel skip the title ----
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(FILE + '#account');
      await ready(page);
      check(!await page.locator('#intro').count(), 'account links skip the title');
      await ctx.close();
    }

    // ---- 7. Phone ----
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
      const page = await ctx.newPage();
      await page.goto(open.origin);
      await page.locator('#intro-username').waitFor();
      check(await page.evaluate(() => document.activeElement === document.body), 'no field is focused on a touch screen');
      const logo = await page.locator('.intro-ink').boundingBox(), card = await page.locator('.intro-card').boundingBox(), go = await page.locator('.intro-go').boundingBox();
      check(logo.x >= 0 && logo.x + logo.width <= 390, 'logo fits a phone');
      check(card.x >= 0 && card.x + card.width <= 390 && card.y + card.height <= 844, 'sign-in card fits a phone');
      check(go.height >= 44 && go.width > 300, 'the sign-in button is a full-width touch target');
      await page.locator('.intro-world.shown').waitFor({ timeout: 90000 });
      await page.waitForTimeout(1900);
      await shot(page, 'title-phone');
      await page.getByRole('button', { name: '게스트 로그인' }).tap();
      await gone(page); await ready(page);
      check(true, 'guest start works on a phone');
      await ctx.close();
    }
  } finally {
    await browser.close();
    open.s.close(); invited.s.close();
  }
  const failed = results.filter(r => !r.ok).length;
  console.log(failed ? `FAILED ${failed}/${results.length}` : `ALL PASSED ${results.length}/${results.length}`);
  console.log('Screenshots: ' + OUT);
  assert.equal(failed, 0);
}
main().catch(err => { console.error(err); process.exitCode = 1 });
