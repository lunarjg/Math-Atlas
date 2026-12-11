// NODE_PATH=$(npm root -g) node site/tests/settings.test.cjs
'use strict';
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { chromium } = require('playwright');
const skipTitle = require('./skip-title.cjs');
const fixture = require('./fixture-progress.json');

async function checkSettings(browser, origin, phone) {
  const ctx = await browser.newContext({
    viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    isMobile: phone, hasTouch: phone, locale: 'ko-KR', colorScheme: 'dark', reducedMotion: 'reduce'
  });
  await skipTitle(ctx);
  try {
    const key = 'math-atlas-progress-v1';
    await ctx.addInitScript(({ key, fixture, origin }) => {
      if (location.origin === origin && !sessionStorage.getItem('settings-fixture-seeded')) {
        localStorage.setItem(key, JSON.stringify(fixture));
        sessionStorage.setItem('settings-fixture-seeded', '1');
      }
    }, { key, fixture, origin });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const ready = () => page.locator('body[data-ready]').waitFor({ timeout: 90000 });
    const progress = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    const settings = async () => {
      if (!await page.locator('#atlasLanguage').isVisible()) await page.click('#btnSettings');
    };
    async function assertTheme(mode) {
      await page.waitForFunction(expected => {
        const root = document.documentElement, dark = expected === 'dark';
        return root.dataset.theme === expected && MA.app.night === dark && MA.app.view.v.night === dark &&
          getComputedStyle(root).colorScheme === expected;
      }, mode);
    }
    async function changeOS(mode) {
      await page.emulateMedia({ colorScheme: mode });
      await page.waitForFunction(expected => matchMedia('(prefers-color-scheme: dark)').matches === (expected === 'dark'), mode);
      // Let the browser dispatch the media query event before checking a manually pinned palette.
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    }
    async function assertLanguage(lang) {
      await page.waitForFunction(expected => document.documentElement.lang === expected, lang);
      // Narrow screens use toolbar icons and keep the translated caption in the DOM.
      const quests = await page.locator('#btnQuests span').textContent();
      const caption = lang === 'en' ? /quest/i : /퀘스트/;
      assert.match(quests, caption);
      assert.match(await page.locator('#btnQuests').getAttribute('aria-label'), caption);
    }

    await page.goto(origin);
    await ready();
    const saved = await progress();
    assert.deepEqual(saved.cleared, fixture.cleared);
    const xp = await page.evaluate(() => MA.app.map.level.total);
    assert(xp > 0);
    await settings();
    await assertLanguage('ko');
    assert.equal(await page.locator('#atlasMathTerms').getAttribute('data-value'), 'ko');
    await page.locator('#atlasMathTerms > summary').click();
    await page.locator('#atlasMathTerms [data-choice="en"]').click();
    assert.equal(await page.evaluate(() => MA.lang.field({ko:'선형대수학',en:'Linear Algebra'})), 'Linear Algebra');
    assert.equal(await page.evaluate(() => MA.lang.math('벡터공간의 부분공간')), 'vector space의 subspace');
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'ko');
    assert.deepEqual(await progress(), saved);
    assert.equal(await page.locator('#atlasQuestionLanguage').getAttribute('data-value'), 'ko');
    await page.locator('#atlasQuestionLanguage > summary').click();
    await page.locator('#atlasQuestionLanguage [data-choice="en"]').click();
    assert.equal(await page.evaluate(() => MA.settings.prefs.questionLanguage), 'en');
    assert.equal(await page.evaluate(() => document.documentElement.lang), 'ko');
    assert.equal(await page.locator('#atlasTheme').getAttribute('data-value'), 'system');
    await assertTheme('dark');
    await changeOS('light');
    await assertTheme('light');

    await page.locator('#atlasTheme > summary').click(); await page.locator('#atlasTheme [data-choice="dark"]').click();
    await assertTheme('dark');
    await changeOS('dark');
    await changeOS('light');
    await assertTheme('dark');
    await settings();
    await page.locator('#atlasTheme > summary').click(); await page.locator('#atlasTheme [data-choice="light"]').click();
    await changeOS('dark');
    await assertTheme('light');
    await settings();
    await page.locator('#atlasLanguage > summary').click(); await page.locator('#atlasLanguage [data-choice="en"]').click();
    await assertLanguage('en');
    assert.deepEqual(await progress(), saved, 'Settings preserve the existing save');
    await page.reload();
    await ready();
    await assertTheme('light');
    await assertLanguage('en');
    await settings();
    assert.equal(await page.locator('#atlasLanguage').getAttribute('data-value'), 'en');
    assert.equal(await page.locator('#atlasMathTerms').getAttribute('data-value'), 'en');
    assert.equal(await page.locator('#atlasQuestionLanguage').getAttribute('data-value'), 'en');
    assert.equal(await page.locator('#atlasTheme').getAttribute('data-value'), 'light');

    await page.locator('#atlasTheme > summary').click(); await page.locator('#atlasTheme [data-choice="system"]').click();
    await assertTheme('dark');
    await changeOS('light');
    await assertTheme('light');
    await settings();
    await page.locator('#atlasLanguage > summary').click(); await page.locator('#atlasLanguage [data-choice="ko"]').click();
    await assertLanguage('ko');
    await page.reload();
    await ready();
    await settings();
    assert.equal(await page.locator('#atlasLanguage').getAttribute('data-value'), 'ko');
    assert.equal(await page.locator('#atlasTheme').getAttribute('data-value'), 'system');
    assert.deepEqual(await progress(), saved);
    assert.equal(await page.evaluate(() => MA.app.map.level.total), xp);
    await page.locator('#atlasMathTerms > summary').click();
    await page.locator('#atlasMathTerms [data-choice="ko"]').click();
    assert.equal(await page.evaluate(() => MA.lang.math('벡터공간')), '벡터공간');
    // On phones the open settings panel hides the toolbar; close it as a player would.
    await page.click('#panelClose');
    await page.locator('#btnQuests').waitFor({ state: 'visible' });
    await page.click('#btnQuests');
    const title = page.locator('#titleSelect');
    await title.locator('summary').click();
    const earned = await page.evaluate(() => MA.app.map.game.titles[0] || '');
    if (earned) {
      await title.locator('[data-choice]').evaluateAll((buttons, key) => buttons.find(b => b.dataset.choice === key).click(), earned);
      assert.equal(await page.evaluate(() => MA.app.progress.title), earned);
      await title.locator('summary').click();
    }
    await title.locator('[data-choice=""]').click();
    assert.equal(await page.evaluate(() => MA.app.progress.title), null);
    assert.deepEqual(errors, []);
    console.log('PASS', phone ? 'phone' : 'desktop', 'language, live system theme, manual overrides, persistence and XP');
  } finally {
    await ctx.close();
  }
}

async function main() {
  const { createAtlasServer } = await import('../../server/index.mjs');
  const port = Number(process.env.ATLAS_SETTINGS_TEST_PORT || 36339);
  const origin = 'http://127.0.0.1:' + port;
  const server = createAtlasServer({ database: ':memory:', origin });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    await checkSettings(browser, origin, false);
    await checkSettings(browser, origin, true);
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 });
