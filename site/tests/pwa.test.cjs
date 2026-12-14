// Install and offline play against the real local server: the app manifest and icons, the service
// worker, downloading every question chunk, a battle with the network off, the update notice, and
// the setting that turns the background download off. Browser tests get no worker unless they ask.
// NODE_PATH=$(npm root -g) node site/tests/pwa.test.cjs
'use strict';
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { chromium } = require('playwright');
const skipTitle = require('./skip-title.cjs');

const pngSize = buffer => {
  assert.equal(buffer.subarray(1, 4).toString(), 'PNG');
  return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
};

async function main() {
  const { createAtlasServer } = await import('../../server/index.mjs');
  const port = Number(process.env.ATLAS_PWA_TEST_PORT || 36341);
  const origin = 'http://127.0.0.1:' + port;
  const server = createAtlasServer({ database: ':memory:', origin });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

    // The app manifest names icons that exist at the sizes it says.
    const manifestResponse = await fetch(origin + '/app.webmanifest');
    assert.match(manifestResponse.headers.get('content-type'), /^application\/manifest\+json/);
    const app = await manifestResponse.json();
    assert.equal(app.display, 'standalone');
    assert.equal(app.start_url, './');
    assert.ok(app.icons.some(i => i.purpose === 'maskable'), 'a maskable icon');
    for (const icon of app.icons) {
      const response = await fetch(new URL(icon.src, origin + '/').href);
      assert.equal(response.status, 200, icon.src);
      assert.equal(pngSize(Buffer.from(await response.arrayBuffer())).join('x'), icon.sizes, icon.src);
    }
    const sw = await fetch(origin + '/sw.js');
    assert.equal(sw.status, 200);
    assert.match(sw.headers.get('content-type'), /javascript/);
    assert.equal(sw.headers.get('cache-control'), 'no-cache');
    const html = await (await fetch(origin + '/')).text();
    assert.match(html, /<link rel="manifest" href="app\.webmanifest">/);
    assert.match(html, /<script src="js\/offline\.js\?v=[\w-]+"><\/script>/);

    // Without asking, a browser test runs with no worker and downloads nothing.
    {
      const ctx = await browser.newContext();
      await skipTitle(ctx);
      const page = await ctx.newPage();
      await page.goto(origin);
      await page.locator('body[data-ready]').waitFor();
      await page.waitForTimeout(500);
      assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length), 0, 'no worker by default in tests');
      assert.equal(await page.evaluate(() => MA.offline.state().running), false);
      await ctx.close();
    }

    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await skipTitle(ctx);
    await ctx.addInitScript(() => localStorage.setItem('math-atlas-test-offline', '1'));
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(origin);
    await page.locator('body[data-ready]').waitFor();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30000 });
    const shell = await page.evaluate(async () => {
      const keys = (await (await caches.open('math-atlas-shell-v1')).keys()).map(r => new URL(r.url));
      return { page: keys.some(u => u.pathname === '/index.html'), versioned: keys.filter(u => u.searchParams.has('v')).length,
        fonts: keys.filter(u => u.pathname.endsWith('.woff2')).length };
    });
    assert.ok(shell.page && shell.versioned >= 30 && shell.fonts > 0, 'the worker keeps the page, its scripts and fonts: ' + JSON.stringify(shell));

    // The background download fills the banks cache; the settings panel reports it.
    const done = await page.evaluate(async () => {
      await MA.offline.download();
      return MA.offline.status();
    });
    assert.ok(done.total > 150 && done.have === done.total && done.bytes > 1e6, 'every Korean chunk is on the device: ' + JSON.stringify(done));
    await page.click('#btnSettings');
    await page.locator('#offlineStatus').getByText('인터넷 없이 전투할 수 있어요', { exact: false }).waitFor();
    assert.equal(await page.locator('#offlineDownload').isHidden(), true);
    await page.keyboard.press('Escape');

    // With the network off the game reloads from the device and a battle opens.
    await ctx.setOffline(true);
    await page.reload();
    await page.locator('body[data-ready]').waitFor();
    await page.locator('#loading').waitFor({ state: 'hidden' });
    const battle = await page.evaluate(async () => {
      const b = MA.app.cat.byId.get('stewart'), s = b.stages.find(x => MA.challenge.ready(b.id, x.n));
      MA.ui.chapterChallenge(b, s);
      const deadline = Date.now() + 15000;
      while (!document.querySelector('#dialogWrap .quiz') && Date.now() < deadline) await new Promise(r => setTimeout(r, 50));
      return { open: !!document.querySelector('#dialogWrap .quiz'), loaded: MA.banks.loaded() };
    });
    assert.ok(battle.open && battle.loaded > 0, 'a battle opens offline: ' + JSON.stringify(battle));
    await page.keyboard.press('Escape');
    const leave = page.getByRole('dialog').getByRole('button', { name: '나가기' });
    if (await leave.count()) await leave.click();
    await page.locator('#dialogWrap').waitFor({ state: 'detached' });
    assert.equal(await page.evaluate(() => MA.offline.checkUpdate(true)), false, 'offline, no update is claimed');
    await ctx.setOffline(false);

    // Back online, a page running an older version than the server's offers a reload.
    await page.waitForFunction(() => fetch('banks/manifest.js', { cache: 'no-store' }).then(r => r.ok, () => false), null, { polling: 250, timeout: 15000 });
    assert.equal(await page.evaluate(() => MA.offline.checkUpdate(true)), false, 'the same version is not an update');
    const older = await page.evaluate(() => {
      const first = MA.bankManifest.chunks[0];
      first[1] = first[1].replace(/\.[0-9a-f]{10}\.js$/, '.0123456789.js');
      return MA.offline.checkUpdate(true);
    });
    assert.equal(older, true, 'a page with an older manifest sees the update');
    await page.locator('#updateReady').getByRole('button', { name: '새로고침' }).waitFor();
    assert.deepEqual(errors, []);

    // Turned off in Settings, nothing downloads in the background.
    const quiet = await browser.newContext();
    await skipTitle(quiet);
    await quiet.addInitScript(() => {
      localStorage.setItem('math-atlas-test-offline', '1');
      localStorage.setItem('math-atlas-settings-v1', JSON.stringify({ offline: 'off' }));
    });
    const off = await quiet.newPage();
    await off.goto(origin);
    await off.locator('body[data-ready]').waitFor();
    await off.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30000 });
    await off.waitForTimeout(4500);
    const idle = await off.evaluate(async () => ({ pref: MA.settings.prefs.offline, state: MA.offline.state(),
      kept: (await (await caches.open(MA.offline.BANKS)).keys()).length }));
    assert.deepEqual([idle.pref, idle.state.total, idle.kept], ['off', 0, 0], JSON.stringify(idle));
    await quiet.close();
    await ctx.close();
    console.log('pwa test passed', JSON.stringify({ shell, chunks: done.total, MB: +(done.bytes / 1048576).toFixed(1) }));
  } finally {
    await browser?.close();
    server.close();
  }
}

main().catch(error => { console.error(error); process.exit(1) });
