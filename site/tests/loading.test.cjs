// Run with CHROMIUM_PATH=/path/to/chromium NODE_PATH=$(npm root -g) node site/tests/loading.test.cjs
'use strict';
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { chromium } = require('playwright');
const skipTitle = require('./skip-title.cjs');

function recordLoading() {
  const trace = { changes: [], frames: [] };
  window.loadingTrace = trace;
  function record(list) {
    const fog = document.getElementById('loading');
    const bar = document.getElementById('loadingBar');
    const percent = document.getElementById('loadingPercent');
    if (!fog || !bar || !percent) return;
    const shown = percent.textContent.trim().match(/^(\d+)\s*%$/);
    if (!shown) return;
    const app = window.MA?.app;
    const game = document.getElementById('game');
    const controls = ['map', 'hud', 'lv', 'tools', 'btnSettings', 'zoom'].map(id => document.getElementById(id));
    const visibleControls = controls.filter(el => el && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
    const state = {
      value: Number(bar.value),
      percent: Number(shown[1]),
      visible: !fog.hidden && fog.getClientRects().length > 0,
      revealing: fog.classList.contains('revealing'),
      ready: document.body?.dataset.ready === '1',
      controlsSeen: controls.every(Boolean), visibleControls: visibleControls.length,
      interactive: !!(game && !game.inert && app?.world && app.view?.v.image && document.getElementById('btnSettings')?.onclick)
    };
    const last = list.at(-1);
    if (!last || Object.keys(state).some(k => state[k] !== last[k])) list.push(state);
  }
  const observer = new MutationObserver(() => record(trace.changes));
  observer.observe(document, { subtree: true, attributes: true, childList: true, characterData: true,
    attributeFilter: ['value', 'data-ready', 'hidden', 'class'] });
  function onFrame() {
    record(trace.frames);
    if (!document.getElementById('loading')?.hidden) requestAnimationFrame(onFrame);
  }
  requestAnimationFrame(onFrame);
}

async function run(browser, url, { phone = false, missingCatalog = false } = {}) {
  const context = await browser.newContext({
    viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    hasTouch: phone, isMobile: phone, reducedMotion: phone ? 'reduce' : 'no-preference'
  });
  try {
    await skipTitle(context);
    await context.addInitScript(recordLoading);
    let releaseCatalog;
    const held = new Promise(resolve => { releaseCatalog = resolve });
    await context.route('**/catalog.js*', async route => {
      await held;
      if (missingCatalog) await route.fulfill({ contentType: 'text/javascript', body: '' });
      else await route.continue();
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url, { waitUntil: 'commit' });
    const fog = page.locator('#loading');
    try {
      await page.locator('#game #btnSettings').waitFor({ state: 'attached' });
      await fog.waitFor({ state: 'visible' });
      assert.equal(await page.locator('#loadingBar').getAttribute('max'), '100');
      for (const id of ['#map', '#hud', '#lv', '#tools', '#btnSettings', '#zoom']) {
        assert(await page.locator(id).isHidden(), id + ' is hidden before catalog.js is released');
      }
      assert(await page.locator('#game').evaluate(el => el.inert), 'Map controls are inert from first paint');
    } finally { releaseCatalog(); }
    if (missingCatalog) {
      await page.waitForFunction(() => /catalog/i.test(document.querySelector('#loading')?.textContent || ''));
      assert(await fog.isVisible());
      assert.match(await fog.innerText(), /불러오지 못|불러올 수 없|실패|could not|failed|unable/i);
      const state = await page.evaluate(() => ({ ready: !!document.body.dataset.ready, changes: loadingTrace.changes }));
      assert(!state.ready);
      assert(await page.locator('#loadingBar').isHidden() && await page.locator('#loadingPercent').isHidden());
      assert(await page.locator('#hud').isHidden() && await page.locator('#btnSettings').isHidden());
      assert(state.changes.every(s => s.percent < 100 && !s.revealing));
      console.log('PASS missing catalog shows a loading error without reporting completion');
      return;
    }
    await page.waitForSelector('body[data-ready]', { state: 'attached', timeout: 90000 });
    await fog.waitFor({ state: 'hidden' });
    const { changes, frames } = await page.evaluate(() => window.loadingTrace);
    assert(changes.length > 0, 'Native progress and the percentage label were observed');
    assert(changes.every(s => s.value === s.percent && s.percent >= 0 && s.percent <= 100));
    assert(changes.every((s, i) => i === 0 || s.percent >= changes[i - 1].percent), 'Loading progress is monotonic');
    assert([...frames, ...changes].filter(s => s.percent < 100 && s.controlsSeen).every(s => s.visibleControls === 0),
      'HUD, level, settings, zoom controls and map stay invisible at every loading percentage');
    const partial = frames.filter(s => s.visible && s.percent > 0 && s.percent < 100);
    assert(new Set(partial.map(s => s.percent)).size >= 2, 'Intermediate percentages span multiple visible frames');
    const complete = changes.filter(s => s.percent === 100);
    assert(complete.length && complete.every(s => s.ready && s.interactive && s.visibleControls === 6), '100% requires a ready map and wired controls');
    if (phone) {
      assert(complete.every(s => !s.visible && !s.revealing), 'Reduced motion immediately uncovers the map');
    } else {
      assert(frames.some(s => s.visible && s.revealing && s.percent === 100), 'The completed map has a visible fog reveal');
      assert(!complete.at(-1).visible, 'The fog finishes and is hidden');
    }
    await page.click('#btnSettings');
    assert(await page.locator('#atlasTheme').isVisible(), 'The map toolbar works after loading');
    assert.deepEqual(errors, []);
    console.log('PASS', phone ? 'reduced-motion phone' : 'desktop fog reveal', 'with visible progress',
      [...new Set(partial.map(s => s.percent))].join(', '));
  } finally { await context.close(); }
}

async function main() {
  const { createAtlasServer } = await import('../../server/index.mjs');
  const port = Number(process.env.ATLAS_LOADING_TEST_PORT || 36342);
  const origin = 'http://127.0.0.1:' + port;
  const server = createAtlasServer({ database: ':memory:', origin });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    await run(browser, origin, { missingCatalog: true });
    await run(browser, origin);
    await run(browser, origin, { phone: true });
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 });
