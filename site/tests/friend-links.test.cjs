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
    async function incoming(page, href) {
      await page.goto(href);
      await ready(page);
      await page.locator('#friendDismiss').waitFor();
    }
    async function dismiss(page) {
      await page.click('#friendDismiss');
      await page.waitForFunction(() => !location.hash);
    }
    async function makeLink() {
      await alice.click('#btnFriends');
      await alice.click('#shareBtn');
      const encoded = await alice.locator('#shareCode').inputValue();
      const href = await alice.locator('#shareLink').inputValue();
      assert.ok(encoded.startsWith('MA2.'));
      const url = new URL(href);
      assert.equal(url.href.split('#')[0], base, 'the link retains the Pages base and drops sender query parameters');
      assert.equal(url.hash.slice(1), 'f=' + encoded);
      return href;
    }

    await Promise.all([alice.goto(base + '?private=fixture'), bob.goto(base)]);
    await Promise.all([ready(alice), ready(bob)]);
    assert.equal(await alice.locator('html').getAttribute('lang'), 'ko');
    await bob.click('#btnSettings');
    await bob.selectOption('#atlasLanguage', 'en');
    await bob.waitForFunction(() => document.documentElement.lang === 'en');
    const link = await makeLink();
    await alice.click('#copyFriendLink');
    assert.equal(await alice.evaluate(() => navigator.clipboard.readText()), link);
    const arrival = new URL(link);
    arrival.searchParams.set('view', 'test');

    // Opening and reloading a preview do not add anyone. A decline consumes the fragment.
    await incoming(bob, arrival.href);
    assert.ok((await bob.locator('#friendPreview').innerText()).includes(nick));
    assert.match(await bob.locator('#friendAdd').innerText(), /accept/i);
    assert.deepEqual(await savedFriends(bob), []);
    await bob.reload();
    await ready(bob);
    await bob.locator('#friendAdd').waitFor();
    assert.deepEqual(await savedFriends(bob), []);
    await dismiss(bob);
    assert.equal(new URL(bob.url()).search, '?view=test');
    await bob.reload();
    await ready(bob);
    assert.equal(await bob.locator('#friendAdd').count(), 0);
    assert.deepEqual(await savedFriends(bob), []);

    // Previously shared MA1 links still route to the same consent preview.
    const oldCode = await alice.evaluate(async () => {
      const card = MA.friends.card(MA.app.cat, MA.app.map, MA.app.progress);
      const bytes = new TextEncoder().encode(JSON.stringify(card));
      return 'MA1.j.' + btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    });
    await incoming(bob, base + '#friend=' + oldCode);
    assert.match(await bob.locator('#friendAdd').innerText(), /accept/i);
    assert.deepEqual(await savedFriends(bob), []);
    await dismiss(bob);

    // Accepting stores the card in just this receiver's browser. The accepted link is consumed.
    await incoming(bob, arrival.href);
    await bob.click('#friendAdd');
    await bob.waitForFunction(() => !location.hash);
    assert.equal(new URL(bob.url()).search, '?view=test');
    await bob.reload(); await ready(bob);
    const friends = await savedFriends(bob);
    assert.equal(friends.length, 1);
    assert.equal(friends[0].id, id);
    assert.equal(friends[0].nick, nick);
    assert.ok(friends[0].totalXP > 0);
    await bob.click('#btnFriends');
    await bob.locator('[data-compare="' + id + '"]').waitFor();
    assert.deepEqual(await savedFriends(alice), [], 'accepting a link on the phone did not add a friend on the sender');
    await incoming(bob, link);
    assert.equal(await bob.locator('#friendAdd').count(), 0, 'same card needs no further acceptance');
    await dismiss(bob);
    assert.deepEqual(await savedFriends(bob), friends);

    // A later link can update the same local card; an older link cannot replace it.
    await alice.click('#btnFriends');
    await alice.fill('#nickInput', '수정한 수학 친구');
    await alice.locator('#nickInput').blur();
    const newerLink = await makeLink();
    await incoming(bob, newerLink);
    assert.match(await bob.locator('#friendAdd').innerText(), /update/i);
    assert.deepEqual(await savedFriends(bob), friends, 'previewing a new card does not overwrite the saved card');
    await bob.click('#friendAdd');
    await bob.waitForFunction(() => !location.hash);
    const updated = await savedFriends(bob);
    assert.equal(updated.length, 1);
    assert.equal(updated[0].nick, '수정한 수학 친구');
    await incoming(bob, link);
    assert.equal(await bob.locator('#friendAdd').count(), 0);
    await dismiss(bob);
    assert.deepEqual(await savedFriends(bob), updated);

    // Own card and malformed link show a localized explanation without an add action.
    await incoming(alice, newerLink);
    assert.match(await alice.locator('#friendPreview').innerText(), /내 카드|자신|본인/);
    assert.equal(await alice.locator('#friendAdd').count(), 0);
    await dismiss(alice);
    assert.deepEqual(await savedFriends(alice), []);
    await incoming(bob, base + '#friend=MA1.bad');
    assert.equal(await bob.locator('#friendAdd').count(), 0);
    assert.match(await bob.locator('#friendPreview').innerText(), /invalid|damaged|unrecognized|unable|read|code|link/i);
    await dismiss(bob);
    assert.deepEqual(await savedFriends(bob), updated);
    assert.deepEqual(errors, []);
    assert.ok(requests.every(url => !url.includes('MA1.') && !url.includes('MA2.') && !url.includes('/api/')),
      'the static host gets neither card contents nor online-account calls');
    console.log('PASS project Pages friend link: copy, Korean/English, preview/reload, explicit decline/accept, local persistence, newer/older/duplicate, self and malformed links.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
check().catch(err => { console.error(err); process.exitCode = 1 });
