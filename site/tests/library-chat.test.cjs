// Two real browser contexts, a local account server and an in-memory database.
'use strict';
const assert = require('node:assert/strict');
const { once } = require('node:events');
const path = require('node:path');
const { chromium } = require('playwright');
const skipTitle = require('./skip-title.cjs');

async function main() {
  const { createAtlasServer } = await import('../../server/index.mjs');
  const port = Number(process.env.ATLAS_CHAT_TEST_PORT || 36341);
  const origin = 'http://127.0.0.1:' + port;
  const server = createAtlasServer({ database: ':memory:', origin });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  const errors = [];
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    async function reader(username, nick, phone) {
      const ctx = await browser.newContext(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
      await skipTitle(ctx);
      if (!phone) await ctx.addInitScript(() => localStorage.setItem('math-atlas-settings-v1', '{"language":"en"}'));
      const page = await ctx.newPage();
      page.on('pageerror', err => errors.push(err.message));
      await page.goto(origin);
      await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
      await page.evaluate(async ({ username, nick }) => {
        await MA.accounts.api('signup', 'POST', { username, password: 'synthetic-Library-Chat-738' });
        await MA.accounts.api('nickname', 'PUT', { nick });
        MA.app.study(null, null);
      }, { username, nick });
      await page.locator('.dialog-wrap .px-btn.primary').click();
      await page.locator('[data-lib=chat]:enabled').waitFor();
      const toggle = page.locator('[data-lib=chat]');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      assert.equal(await toggle.innerText(), phone ? '채팅 열기' : 'Open chat');
      await toggle.click();
      const input = page.locator('#libChat input'), log = page.locator('#libChat [role=log]');
      const send = page.locator('#libChat button');
      await input.waitFor();
      return { page, toggle, input, send, log };
    }

    const [a, b] = await Promise.all([reader('chat_alice','앨리스', false), reader('chat_bob','보람', true)]);
    await a.input.fill('   ');
    assert(await a.send.isDisabled());
    await a.input.fill('가'.repeat(201));
    assert(await a.send.isDisabled());
    await a.input.fill('가'.repeat(200));
    assert(await a.send.isEnabled());
    const message = '같이 미적분 1장 공부할래요?';
    await a.input.fill(message);
    await a.input.press('Enter');
    await Promise.all([a, b].map(async reader => {
      await reader.log.getByText(message, { exact: true }).waitFor();
      assert.equal(await reader.log.locator('em').count(), 0);
      assert.match(await reader.log.innerText(), /앨리스/);
      assert.equal(await reader.log.locator('p').count(), 1);
    }));
    await b.input.fill('좋아요! 오늘은 극한부터 해요.');
    await b.send.click();
    await a.log.getByText('좋아요! 오늘은 극한부터 해요.').waitFor();
    assert.match(await a.log.innerText(), /보람/);
    await b.log.getByText('좋아요! 오늘은 극한부터 해요.').waitFor();
    const bounds = await b.send.boundingBox();
    assert(bounds.x >= 0 && bounds.x + bounds.width <= 390 && bounds.y + bounds.height <= 844);
    for (const { page } of [a,b]) {
      assert(await page.locator('.lib-desk').evaluate(el => el.scrollWidth <= el.clientWidth));
    }
    if (process.env.ATLAS_TEST_OUTPUT) {
      await b.page.waitForFunction(() => MA.library.state().session.acc >= 1000);
      await b.page.screenshot({ path: path.join(process.env.ATLAS_TEST_OUTPUT, 'library-chat-mobile.png') });
      await a.page.screenshot({ path: path.join(process.env.ATLAS_TEST_OUTPUT, 'library-chat-desktop.png') });
    }
    const markup = '<em>수학</em> & x < 3';
    await a.input.fill(markup);
    await a.input.press('Enter');
    await b.log.getByText(markup, { exact: true }).waitFor();
    assert.equal(await b.log.locator('em').count(), 0);
    await b.input.press('Escape');
    assert.equal(await b.toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(await b.log.innerText(), '');
    assert(await b.page.evaluate(() => MA.library.state().session.running));
    await a.input.fill('Study time');
    await a.send.click();
    await a.log.getByText('Study time').waitFor();
    await b.page.waitForFunction(() => MA.library.state().session.acc >= 1000);
    await b.toggle.click();
    assert.equal(await b.log.locator('p').count(), 0, 'no closed-chat backlog');
    await b.toggle.click();
    assert(await b.input.isHidden());
    await a.input.fill('discard draft');
    await a.page.locator('.lib-actions .px-btn').click();
    await a.page.locator('#library[data-mode=solo]').waitFor();
    assert(await a.toggle.isDisabled());
    assert(await a.input.isHidden());
    assert.equal(await a.input.inputValue(), '');
    assert.equal(await a.log.locator('p').count(), 0);
    assert.match(await a.page.locator('#libChatHint').innerText(), /shared room/);
    await b.page.locator('[data-lib=exit]').click();
    await b.page.locator('#library').waitFor({ state:'detached' });
    assert.deepEqual(errors, []);
    console.log('PASS shared library chat: mobile + desktop, KO/EN, live delivery, text safety, visibility, leave, timer');
  } finally {
    await browser?.close();
    server.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 });
