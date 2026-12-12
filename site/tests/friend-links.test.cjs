// NODE_PATH=$(npm root -g) node site/tests/friend-links.test.cjs
// The local static host mounts the site below /Math-Atlas/ just like project Pages.
'use strict';
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { readFile } = require('node:fs/promises');
const { createServer } = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const skipTitle = require('./skip-title.cjs');
const fixture = require('./fixture-progress.json');

const prefix = '/Math-Atlas/';
const site = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' };
const progressKey = 'math-atlas-progress-v1';

async function check() {
  const requests = [];
  const server = createServer(async (req, res) => {
    requests.push(req.url);
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const file = pathname.slice(prefix.length) || 'index.html';
    if (pathname.startsWith(prefix) && /^[\w./-]+$/.test(file) && !file.split('/').includes('..')) {
      try {
        const bytes = await readFile(path.join(site, file));
        res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
        res.end(bytes);
        return;
      } catch { /* Unavailable file on a static host. */ }
    }
    res.writeHead(404); res.end();
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port + prefix;
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    const sender = await browser.newContext({ locale: 'ko-KR', reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
    const receiver = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    await Promise.all([sender, receiver].map(skipTitle));
    const alice = await sender.newPage(), bob = await receiver.newPage();
    const errors = [];
    for (const page of [alice, bob]) page.on('pageerror', e => errors.push(e.message));
    const nick = '가상 수학 친구';
    const id = 'feedface12345678';
    await sender.addInitScript(({ fixture, key, id, nick }) => {
      if (location.protocol === 'http:' && !localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify({ ...fixture, profile: { id, nick, avatar: 0 } }));
      }
    }, { fixture, key: progressKey, id, nick });
    const ready = page => page.locator('body[data-ready]').waitFor({ timeout: 90000 });
    const savedFriends = page => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.friends || [], progressKey);
    await Promise.all([alice.goto(base), bob.goto(base)]);
    await Promise.all([ready(alice), ready(bob)]);
    const oldCode=await alice.evaluate(()=>MA.friends.encode(MA.friends.card(MA.app.cat,MA.app.map,MA.app.progress)));
    for (const fragment of [oldCode,'MA1.bad']) {
      await bob.goto(base+'?view=test#friend='+fragment);
      await ready(bob);
      await bob.waitForFunction(()=>!location.hash);
      assert.equal(new URL(bob.url()).search,'?view=test');
      await bob.click('#btnFriends');
      assert.equal(await bob.locator('#friendAdd,#friendCode,#shareBtn,#shareLink,#friendPreview').count(),0);
      assert.deepEqual(await savedFriends(bob),[]);
      await bob.reload(); await ready(bob);
      assert.deepEqual(await savedFriends(bob),[]);
    }
    assert.deepEqual(errors,[]);
    assert.ok(requests.every(url=>!url.includes('MA1.')&&!url.includes('/api/')));
    console.log('PASS valid legacy and malformed links cannot add friends or send card data.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
check().catch(err => { console.error(err); process.exitCode = 1 });
