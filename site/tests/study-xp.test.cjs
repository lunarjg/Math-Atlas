// Study XP stays consistent with the local study log across reset, backup import, reload and
// further study (review item MA-03). Synthetic progress and a synthetic study log only.
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const skipTitle = require('./skip-title.cjs');

const results = [];
function check(ok, name, detail = '') {
  results.push(ok);
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail && !ok ? ' — ' + detail : ''));
  if (!ok) process.exitCode = 1;
}

(async () => {
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await skipTitle(ctx);
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const ready = async () => { await page.locator('body[data-ready]').waitFor({ timeout: 90000 }); await page.locator('#loading').waitFor({ state: 'hidden' }) };
    const reload = async () => { await page.reload(); await ready() };
    const xp = () => page.evaluate(() => MA.app.map.studyXP);
    // Adds study time to the local log the way the timer does (days only grow).
    const study = minutes => page.evaluate(m => {
      const log = MA.study.log(), day = MA.study.dayKey(Date.now());
      log.days[day] = (log.days[day] || 0) + m * 60000;
      localStorage.setItem(MA.study.LOG_KEY, JSON.stringify(log));
    }, minutes);
    // Opens the library, reads its study-XP line, and leaves again.
    const libraryLine = async () => {
      await page.evaluate(() => MA.app.study('pugh', 1));
      await page.locator('#library [data-lib=study-xp]').waitFor();
      await page.waitForTimeout(1200);
      const line = await page.locator('#library [data-lib=study-xp]').textContent();
      await page.click('[data-lib=finish]');
      await page.locator('.dialog-wrap .px-btn.primary').click();
      await page.locator('#library').waitFor({ state: 'detached' });
      return line;
    };
    const confirm = async label => { const d = page.locator('.dialog-wrap [role=dialog]'); await d.getByRole('button', { name: label }).click() };

    await page.goto(pathToFileURL(path.resolve(__dirname, '../index.html')).href);
    await ready();
    await page.evaluate(() => {
      const log = MA.study.log(), day = MA.study.dayKey(Date.now());
      log.days = { [day]: 13 * 3600000, '2020-01-02': 31 * 60000 };
      localStorage.setItem(MA.study.LOG_KEY, JSON.stringify(log));
    });
    await reload();
    check(await xp() === 125, 'a log from before is credited once on load (13 h → 120 XP, 31 min → 5 XP)', String(await xp()));
    await reload();
    check(await xp() === 125, 'a reload does not credit the same time twice');

    // Reset: the log stays (it drives the library totals) but its time does not come back.
    page.evaluate(() => MA.app.resetProgress());
    await confirm('모두 지우기');
    check(await xp() === 0, 'a reset clears study XP');
    await reload();
    check(await xp() === 0, 'after a reset, a reload does not restore study XP from the log', String(await xp()));
    check(await page.evaluate(() => Object.values(MA.study.log().days).reduce((a, b) => a + b, 0)) > 0, 'the study log itself is kept');
    const resetLine = await libraryLine();
    check(resetLine.includes('0/120') && !resetLine.includes('한도에 도달'), 'after a reset the library shows today\u2019s credited study XP, not the 13-hour log (MA-08)', resetLine);

    // New study after a reset counts from zero.
    await study(12);
    await page.evaluate(() => MA.app.creditStudy());
    check(await xp() === 2, 'study after a reset adds only the new time (12 min → 2 XP)', String(await xp()));
    await reload();
    check(await xp() === 2, 'and survives a reload unchanged', String(await xp()));

    // Import a backup from another device with more study time today than this log.
    const backup = await page.evaluate(() => {
      const p = structuredClone(MA.app.progress), day = MA.study.dayKey(Date.now());
      p.study = { [day]: 600, '2020-01-02': 31 };
      return JSON.stringify(p);
    });
    page.evaluate(text => MA.app.importText(text), backup);
    await confirm('덮어쓰기');
    await page.waitForFunction(() => MA.app.map.studyXP === 105);
    check(true, 'an imported backup brings its own study XP (600 min → 100 XP, 31 min → 5 XP)');
    await reload();
    check(await xp() === 105, 'the local log is not added on top of an imported backup', String(await xp()));

    // Further study on this device adds to the imported day.
    await study(12);
    await page.evaluate(() => MA.app.creditStudy());
    check(await xp() === 107, 'study after an import adds to the imported day (600 + 12 min → 102 XP)', String(await xp()));
    await reload();
    const importLine = await libraryLine();
    check(importLine.includes('102/120') && !importLine.includes('한도에 도달'), 'after an import the library shows the imported day plus new study (MA-08)', importLine);
    check(await xp() === 107 && await page.evaluate(() => Object.values(MA.app.progress.study).every(m => m <= 720)), 'and survives a reload, within 12 hours a day');
    check(errors.length === 0, 'no page errors', errors.join(' | '));
  } finally { await browser.close() }
  console.log(process.exitCode ? 'FAILED' : 'ALL PASSED ' + results.length + '/' + results.length);
})().catch(e => { console.error(e); process.exitCode = 1 });
