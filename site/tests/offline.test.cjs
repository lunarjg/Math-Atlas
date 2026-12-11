// Exercise the actual file:// entry point without a server or external network.
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    const errors = [], external = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/^https?:\/\//, route => { external.push(route.request().url()); return route.abort(); });
    await page.goto(pathToFileURL(path.resolve(__dirname, '../index.html')).href);
    await page.waitForSelector('body[data-ready]', { timeout: 60000 });
    assert.ok(await page.evaluate(() => MA.app.world && MA.app.view && MA.app.cat.books.length > 0));
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    console.log('PASS offline file:// game startup with external network blocked');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
