// Verify the camera against actual land pixels, independently of the camera's target coordinates.
'use strict';
const assert = require('node:assert/strict');

async function framed(page, key, isField = false) {
  const result = await page.evaluate(({ key, isField }) => {
    const { view, world } = MA.app;
    const fields = isField ? [world.provinces.find(p => p.key === key)]
      : world.conts.find(c => c.key === key).provinces;
    const bounds = fields.map(p => p.bounds);
    const [x0, y0] = view.toScreen(Math.min(...bounds.map(b => b.left)), Math.min(...bounds.map(b => b.top)));
    const [x1, y1] = view.toScreen(Math.max(...bounds.map(b => b.right)), Math.max(...bounds.map(b => b.bottom)));
    const { w, h, insets } = view.v;
    return { x0, y0, x1, y1, left: insets.left, top: insets.top, right: w - insets.right, bottom: h - insets.bottom };
  }, { key, isField });
  const { x0, y0, x1, y1, left, top, right, bottom } = result;
  const label = key + ' ' + JSON.stringify(result);
  assert(x0 >= left - 1 && y0 >= top - 1 && x1 <= right + 1 && y1 <= bottom + 1, 'Coast is visible: ' + label);
  assert(Math.abs(x0 + x1 - left - right) < 6 && Math.abs(y0 + y1 - top - bottom) < 6,
    'The framed land is centered in the free viewport: ' + label);
}

async function tapLabel(page, phone, area, isField) {
  const point = await page.evaluate(({ area, isField }) => {
    const { v } = MA.app.view;
    const fields = MA.app.world.conts.find(c => c.key === area).provinces.map(p => p.key);
    const canvas = document.querySelector('#map');
    for (const label of v.labelHits) {
      if (isField ? !fields.includes(label.fieldLabel) : label.continentLabel !== area) continue;
      const x = label.x + label.w / 2, y = label.y + label.h / 2;
      if (document.elementFromPoint(x, y) === canvas) return { x, y, key: label.fieldLabel || label.continentLabel };
    }
    return null;
  }, { area, isField });
  assert(point, 'Visible ' + (isField ? 'field' : 'continent') + ' label for ' + area);
  if (phone) await page.touchscreen.tap(point.x, point.y);
  else await page.mouse.click(point.x, point.y);
  // Wait past gesture snapping and the flight. An interrupted flight must still fail the geographic check.
  await page.waitForTimeout(500);
  await page.waitForFunction(() => !MA.app.view.v.target);
  assert(await page.locator('#panel').isHidden(), 'Tapping a map label keeps the map visible');
  await framed(page, point.key, isField);
}

async function doubleTapBook(page) {
  const point = await page.evaluate(() => {
    const { world, view } = MA.app;
    const canvas = document.querySelector('#map');
    const { w, h, labelHits } = view.v;
    const candidates = [];
    for (const site of world.books.values()) {
      const wx = site.x, wy = site.y - 5;
      const [x, y] = view.toScreen(wx, wy).map(Math.round);
      if (document.elementFromPoint(x, y) !== canvas) continue;
      if (labelHits.some(r => x >= r.x && y >= r.y && x <= r.x + r.w && y <= r.y + r.h)) continue;
      const [ax, ay] = view.toWorld(x, y);
      if (MA.world.hit(world, ax, ay).book !== site.id) continue;
      candidates.push({ x, y, ax, ay, zoom: view.v.cam.z, title: MA.app.map.books.get(site.id).title,
        distance: Math.hypot(x - w / 2, y - h / 2) });
    }
    return candidates.sort((a, b) => a.distance - b.distance)[0];
  });
  assert(point, 'A visible book is available for a double tap');
  await page.touchscreen.tap(point.x, point.y);
  await page.touchscreen.tap(point.x, point.y);
  await page.waitForTimeout(650);
  const after = await page.evaluate(({ ax, ay }) => {
    const view = MA.app.view;
    return { zoom: view.v.cam.z, at: view.toScreen(ax, ay) };
  }, point);
  assert(after.zoom > point.zoom, 'A touch double tap increases the map scale');
  assert(Math.hypot(after.at[0] - point.x, after.at[1] - point.y) <= 2, 'The double tap keeps the book at the tapped point');
  assert(await page.locator('#panel').isHidden(), 'A touch double tap on a book does not open the book');
  await page.touchscreen.tap(point.x, point.y);
  await page.locator('#panel').waitFor();
  assert.equal(await page.locator('#panelBody h2').innerText(), point.title, 'One subsequent tap opens the same book');
  await page.click('#panelClose');
}

async function checkIntroLabels(page) {
  const firstFields = await page.evaluate(async () => {
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    const canvas = document.querySelector('#map');
    return MA.app.view.v.labelHits
      .filter(r => r.fieldLabel && document.elementFromPoint(r.x + r.w / 2, r.y + r.h / 2) === canvas)
      .map(r => r.fieldLabel);
  });
  for (const key of ['calculus', 'discrete']) assert(firstFields.includes(key), key + ' is visible and tappable on the initial tutorial map');
}

async function explore(page, phone) {
  await framed(page, 'tutorial');
  await checkIntroLabels(page);
  if (phone) {
    await page.click('#btnSettings');
    await page.selectOption('#atlasLanguage', 'en');
    await page.click('#panelClose');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    await checkIntroLabels(page);
  }
  await page.click('#zoomFit');
  await page.waitForFunction(() => !MA.app.view.v.target);
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  const continent = 'tutorial';
  await tapLabel(page, phone, continent, false);
  await tapLabel(page, phone, continent, true);
  if (phone) await doubleTapBook(page);
  assert.equal(await page.evaluate(() => MA.app.map.level.total), 0);
  await page.reload();
  await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
  await framed(page, continent);
  assert.equal(await page.evaluate(() => MA.app.map.level.total), 0);
  if (!phone) {
    await page.evaluate(()=>MA.app.setProgress({...MA.app.progress,bossWins:['field.calculus']}));
    await page.waitForFunction(()=>MA.app.world.books.has('abbott'));
    const destination = await page.evaluate(() => {
      const { world } = MA.app;
      const r = document.querySelector('#minimap').getBoundingClientRect();
      const book = world.books.get('abbott');
      return { x: r.x + r.width * book.x / world.W, y: r.y + r.height * book.y / world.H };
    });
    await page.mouse.click(destination.x, destination.y);
    await page.waitForFunction(() => MA.app.view.v.focusContinent === 'analysis');
    await page.reload();
    await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
    await framed(page, 'analysis');
    assert.equal(await page.evaluate(() => MA.app.map.level.total), 100);
  }
}

module.exports = { explore, framed };
