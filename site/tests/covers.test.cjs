// Book covers share one pixel grid: every shipped icon and every drawn cover is 32×44 cover pixels,
// shown at whole multiples only (map mini 16×22, list 32×44, detail 96×132). A real cover replacing
// a drawn one, or a drawn one standing in for a missing file, must not change any size.
// Run: NODE_PATH=$(npm root -g) node site/tests/covers.test.cjs
// The site is served over HTTP from a local server started here (so canvases can be read back),
// then opened once from file:// as an offline check. Screenshots go to $SHOTS.
'use strict';
const { chromium } = require('playwright');
const http = require('http'), path = require('path'), fs = require('fs'), os = require('os');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const OUT = process.env.SHOTS || path.join(os.tmpdir(), 'math-atlas-shots');
const FIXTURE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixture-progress.json'), 'utf8'));
const KEY = 'math-atlas-progress-v1';
const DESKTOP = { width: 1280, height: 860 }, PHONE = { width: 390, height: 844 };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
fs.mkdirSync(OUT, { recursive: true });

let failures = 0, passes = 0;
const errors = [];
function check(ok, name, detail = '') {
  if (ok) { passes++; console.log('PASS', name) } else { failures++; console.log('FAIL', name, detail) }
}
const wait = ms => new Promise(r => setTimeout(r, ms));

function serve() {
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(r => server.listen(0, '127.0.0.1', () => r(server)));
}

async function open(browser, url, { viewport = DESKTOP, scheme = 'light', phone = false, name, missing = false }) {
  const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
  await ctx.addInitScript(([key, json]) => { if (!localStorage.getItem('test-seeded')) { localStorage.setItem('test-seeded', '1'); localStorage.setItem(key, json) } }, [KEY, JSON.stringify(FIXTURE)]);
  const page = await ctx.newPage();
  page.on('console', m => {
    // The fallback check requests a cover that does not exist on purpose.
    if (m.type() === 'error' && !(missing && /Failed to load resource/.test(m.text()))) errors.push(name + ': ' + m.text());
  });
  page.on('pageerror', e => errors.push(name + ': ' + e.message));
  await page.goto(url);
  await page.waitForSelector('body[data-ready]', { timeout: 60000 });
  await wait(300);
  return { ctx, page };
}

// A gallery of real and drawn covers at both DOM sizes, laid over the page.
const gallery = page => page.evaluate(() => {
  const books = MA.app.cat.books, real = books.filter(b => b.cover && b.cover.image).slice(0, 10), made = books.filter(b => !(b.cover && b.cover.image)).slice(0, 6);
  const g = document.createElement('div'); g.id = 'gallery';
  g.style.cssText = 'position:fixed;inset:0;z-index:99;background:var(--paper,#f1e2b8);display:flex;flex-wrap:wrap;gap:12px;padding:14px;align-content:flex-start;overflow:auto';
  [...real, ...made].forEach((b, i) => {
    const cell = document.createElement('div'); cell.style.cssText = 'width:110px;font:11px Galmuri11;text-align:center;color:inherit;display:flex;flex-direction:column;align-items:center;gap:4px';
    cell.append(MA.covers.element(b, 'big', i % 5 === 0 ? 'cleared' : i % 5 === 1 ? 'in-progress' : null), MA.covers.element(b, 'list'));
    const t = document.createElement('div'); t.textContent = b.title.slice(0, 22) + (b.cover && b.cover.image ? '' : ' *'); cell.append(t); g.append(cell);
  });
  document.body.append(g);
});

(async () => {
  const server = await serve();
  const SITE = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

  {
    const { ctx, page } = await open(browser, SITE, { name: 'grid', missing: true });

    // Every shipped icon: 32×44, at most 20 colours, a one-pixel frame in the drawn covers' outline colour.
    const icons = await page.evaluate(async () => {
      const out = [];
      for (const b of MA.app.cat.books.filter(b => b.cover && b.cover.image)) {
        const img = new Image(); img.src = b.cover.image;
        try { await img.decode() } catch { out.push({ id: b.id, error: 'did not load' }); continue }
        const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
        const g = c.getContext('2d'); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data, colours = new Set(), edge = new Set();
        for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
          const i = (y * c.width + x) * 4, rgb = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2];
          colours.add(rgb); if (x === 0 || y === 0 || x === c.width - 1 || y === c.height - 1) edge.add(rgb);
        }
        out.push({ id: b.id, w: img.naturalWidth, h: img.naturalHeight, colours: colours.size, edge: [...edge], versioned: /\?v=[0-9a-f]{10}$/.test(b.cover.image) });
      }
      return out;
    });
    const off = icons.filter(x => x.error || x.w !== 32 || x.h !== 44);
    check(icons.length >= 100 && off.length === 0, `all ${icons.length} shipped covers are 32×44`, JSON.stringify(off.slice(0, 5)));
    const loud = icons.filter(x => !x.error && x.colours > 20);
    check(loud.length === 0, 'shipped covers use at most 20 colours', JSON.stringify(loud.slice(0, 5)));
    const unframed = icons.filter(x => !x.error && (x.edge.length !== 1 || x.edge[0] !== 0x1a140e));
    check(unframed.length === 0, 'shipped covers have the drawn covers\' one-pixel frame', JSON.stringify(unframed.slice(0, 5).map(x => x.id)));
    check(icons.every(x => x.versioned), 'cover URLs carry a content version for returning browsers');

    // Canvas, mini and DOM sizes are the same for a real and a drawn cover, before and after the image loads.
    const sizes = await page.evaluate(async () => {
      const books = MA.app.cat.books, real = books.find(b => b.cover && b.cover.image), made = books.find(b => !(b.cover && b.cover.image));
      const box = el => { document.body.append(el); const r = el.querySelector('img').getBoundingClientRect(); return [r.width, r.height] };
      const out = {};
      for (const [k, b] of [['real', real], ['made', made]]) {
        const list = MA.covers.element(b, 'list'), big = MA.covers.element(b, 'big');
        const before = { list: box(list), big: box(big), canvas: [MA.covers.cover(b).width, MA.covers.cover(b).height], mini: [MA.covers.mini(b.id).width, MA.covers.mini(b.id).height] };
        await Promise.all([list, big].map(w => w.querySelector('img').decode().catch(() => {})));
        await new Promise(r => setTimeout(r, 300));
        const after = { list: box(list), big: box(big), canvas: [MA.covers.cover(b).width, MA.covers.cover(b).height], mini: [MA.covers.mini(b.id).width, MA.covers.mini(b.id).height] };
        out[k] = { before, after, rendering: getComputedStyle(big.querySelector('img')).imageRendering, natural: [big.querySelector('img').naturalWidth, big.querySelector('img').naturalHeight] };
        list.remove(); big.remove();
      }
      return out;
    });
    const want = { list: [32, 44], big: [96, 132], canvas: [32, 44], mini: [16, 22] };
    for (const k of ['real', 'made']) for (const when of ['before', 'after']) {
      const got = sizes[k][when];
      check(Object.entries(want).every(([n, v]) => got[n][0] === v[0] && got[n][1] === v[1]), `${k === 'real' ? 'real' : 'drawn'} cover sizes ${when} loading: mini 16×22, list 32×44, detail 96×132`, JSON.stringify(got));
    }
    check(sizes.real.natural[0] === 32 && sizes.real.natural[1] === 44 && sizes.made.natural[0] === 32 && sizes.made.natural[1] === 44, 'both kinds have 32×44 source pixels (whole-number scaling)', JSON.stringify([sizes.real.natural, sizes.made.natural]));
    check(sizes.real.rendering === 'pixelated' && sizes.made.rendering === 'pixelated', 'covers are scaled with pixelated rendering');

    // A missing file falls back to the drawn cover in the same box.
    const fallback = await page.evaluate(async () => {
      const b = { ...MA.app.cat.books.find(b => b.cover && b.cover.image) }; b.cover = { ...b.cover, image: 'covers/does-not-exist.png' };
      const el = MA.covers.element(b, 'big'), img = el.querySelector('img'); document.body.append(el);
      const before = img.getBoundingClientRect();
      for (let i = 0; i < 40 && !img.src.startsWith('data:'); i++) await new Promise(r => setTimeout(r, 50));
      await img.decode().catch(() => {});
      const after = img.getBoundingClientRect(); el.remove();
      return { drawn: img.src.startsWith('data:'), natural: [img.naturalWidth, img.naturalHeight], before: [before.width, before.height], after: [after.width, after.height] };
    });
    check(fallback.drawn && fallback.natural.join() === '32,44', 'a missing cover file falls back to the drawn cover', JSON.stringify(fallback));
    check(fallback.before.join() === '96,132' && fallback.after.join() === '96,132', 'the fallback does not move the layout', JSON.stringify(fallback));

    // The book panel and map banners keep their sizes once real covers have loaded.
    const panel = await page.evaluate(async () => {
      const id = MA.app.cat.books.find(b => b.cover && b.cover.image && b.stages.length).id;
      MA.app.openBook(id); await new Promise(r => setTimeout(r, 400));
      const img = document.querySelector('#panel .book-head .cover img'), r = img.getBoundingClientRect();
      return { id, size: [r.width, r.height], src: img.getAttribute('src') };
    });
    check(panel.size.join() === '96,132' && /^covers\//.test(panel.src), 'book panel shows the real cover at 96×132', JSON.stringify(panel));
    await page.screenshot({ path: path.join(OUT, 'covers-panel-light.png') });
    await page.evaluate(() => MA.app.closePanel && MA.app.closePanel());
    await gallery(page); await wait(500);
    await page.screenshot({ path: path.join(OUT, 'covers-gallery-light.png') });
    await ctx.close();
  }

  // Dark theme and phone: same sizes, nothing clipped.
  {
    const { ctx, page } = await open(browser, SITE, { scheme: 'dark', name: 'dark' });
    await gallery(page); await wait(500);
    const sizes = await page.evaluate(() => [...document.querySelectorAll('#gallery .cover img')].map(i => i.getBoundingClientRect()).map(r => r.width + 'x' + r.height));
    check(sizes.length > 0 && sizes.every(s => s === '96x132' || s === '32x44'), 'dark theme gallery: whole-multiple sizes only', [...new Set(sizes)].join());
    await page.screenshot({ path: path.join(OUT, 'covers-gallery-dark.png') });
    await ctx.close();
  }
  {
    const { ctx, page } = await open(browser, SITE, { viewport: PHONE, phone: true, name: 'phone' });
    const r = await page.evaluate(async () => {
      MA.app.openBook(MA.app.cat.books.find(b => b.cover && b.cover.image && b.stages.length).id);
      await new Promise(r => setTimeout(r, 500));
      const img = document.querySelector('#panel .book-head .cover img'), b = img.getBoundingClientRect();
      return { size: [b.width, b.height], inside: b.left >= 0 && b.right <= innerWidth };
    });
    check(r.size.join() === '96,132' && r.inside, 'phone book panel: 96×132 cover inside the screen', JSON.stringify(r));
    await page.screenshot({ path: path.join(OUT, 'covers-phone-panel.png') });
    await ctx.close();
  }

  // Offline: opened from file://, real covers still load (no canvas read-back there).
  {
    const { ctx, page } = await open(browser, pathToFileURL(path.join(ROOT, 'index.html')).href, { name: 'file' });
    const r = await page.evaluate(async () => {
      const b = MA.app.cat.books.find(b => b.cover && b.cover.image), el = MA.covers.element(b, 'big'); document.body.append(el);
      const img = el.querySelector('img'); await img.decode().catch(() => {});
      const mini = MA.covers.mini(b.id); await new Promise(r => setTimeout(r, 300));
      return { natural: [img.naturalWidth, img.naturalHeight], real: !img.src.startsWith('data:'), mini: [MA.covers.mini(b.id).width, MA.covers.mini(b.id).height] };
    });
    check(r.real && r.natural.join() === '32,44' && r.mini.join() === '16,22', 'file:// loads the real covers on the same grid', JSON.stringify(r));
    await ctx.close();
  }

  await browser.close();
  server.close();
  check(errors.length === 0, 'no console errors', errors.join('\n'));
  console.log(`\n${passes} passed, ${failures} failed. Screenshots: ${OUT}`);
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
