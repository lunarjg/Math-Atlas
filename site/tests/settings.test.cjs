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
    assert.equal(await page.inputValue('#atlasUiScale'), '125');
    assert.equal(await page.inputValue('#atlasQuizScale'), '150');
    const uiFont = () => page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    const baseline = await uiFont();
    assert.ok(baseline >= 13);
    await page.selectOption('#atlasUiScale', '200');
    assert.ok(await uiFont() > baseline);
    assert.equal(await page.inputValue('#atlasQuizScale'), '150', 'Interface size is independent of quiz size');
    await page.selectOption('#atlasQuizScale', '175');
    assert.equal(await page.evaluate(()=>MA.settings.prefs.quizScale),'175');
    const bounds=await page.locator('#panel').boundingBox();
    assert.ok(bounds.x>=0 && bounds.x+bounds.width<= (phone?390:1440)+1);
    await page.selectOption('#atlasUiScale','150');
    // Real question and KaTeX in both desktop and phone viewports.
    await page.evaluate(async()=>{
      const book=MA.app.cat.byId.get('conway'), stage=book.stages.find(s=>s.n===4);
      await MA.banks.chapter(book.id,stage.n);
      const question=MA.challenge.bank(book.id,stage.n).find(q=>q.id==='cx.cauchy.derivative');
      const original=MA.challenge.drawForPlayer;
      // The battle draws after its banks load: deal this round once, then restore the real draw.
      MA.challenge.drawForPlayer=()=>{MA.challenge.drawForPlayer=original;return [question,...MA.challenge.bank(book.id,stage.n).filter(q=>q!==question).slice(0,4)]};
      MA.ui.chapterChallenge(book,stage);
    });
    const quiz=page.getByRole('dialog');
    await quiz.waitFor();
    assert.equal(await quiz.locator('#quizSize').inputValue(),'175');
    const sizeOf=selector=>quiz.locator(selector).first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    const oldText=await sizeOf('legend'), oldMath=await sizeOf('legend .katex');
    const initialBounds=await quiz.boundingBox();
    await quiz.locator('input[type=text]').fill('1/6');
    await quiz.locator('#quizSize').selectOption('200');
    assert.ok(await sizeOf('legend')>oldText && await sizeOf('legend .katex')>oldMath);
    const bigBounds=await quiz.boundingBox();
    assert.ok(bigBounds.x>=0 && bigBounds.x+bigBounds.width<=(phone?390:1440)+1);
    if(!phone)assert.ok(bigBounds.width>initialBounds.width);
    assert.equal(await quiz.locator('input[type=text]').inputValue(),'1/6');
    await quiz.locator('#quizSize').selectOption('175');
    await quiz.locator('[data-dialog=false]').click();
    await quiz.waitFor({state:'hidden'});
    await settings();
    // The open settings panel need not be rebuilt during the modal interaction;
    // its selected value agrees here after restoring 175%.
    assert.equal(await page.inputValue('#atlasQuizScale'),'175');
    assert.equal(await page.inputValue('#atlasQuizLanguage'), 'auto');
    await page.selectOption('#atlasQuizLanguage', 'en');
    assert.equal(await page.evaluate(() => MA.quizEnglish.mode()),true);
    assert.equal(await page.evaluate(() => MA.settings.prefs.language),'ko');
    assert.equal(await page.inputValue('#atlasTheme'), 'system');
    await assertTheme('dark');
    await changeOS('light');
    await assertTheme('light');

    await page.selectOption('#atlasTheme', 'dark');
    await assertTheme('dark');
    await changeOS('dark');
    await changeOS('light');
    await assertTheme('dark');
    await settings();
    await page.selectOption('#atlasTheme', 'light');
    await changeOS('dark');
    await assertTheme('light');
    await settings();
    await page.selectOption('#atlasLanguage', 'en');
    await assertLanguage('en');
    assert.deepEqual(await progress(), saved, 'Settings preserve the existing save');
    await page.reload();
    await ready();
    await assertTheme('light');
    await assertLanguage('en');
    await settings();
    assert.equal(await page.inputValue('#atlasLanguage'), 'en');
    assert.equal(await page.inputValue('#atlasUiScale'), '150');
    assert.equal(await page.inputValue('#atlasQuizScale'), '175');
    assert.equal(await page.inputValue('#atlasQuizLanguage'), 'en');
    await page.selectOption('#atlasQuizLanguage', 'ko');
    assert.equal(await page.evaluate(() => MA.quizEnglish.mode()),false);
    assert.equal(await page.inputValue('#atlasTheme'), 'light');

    await page.selectOption('#atlasTheme', 'system');
    await assertTheme('dark');
    await changeOS('light');
    await assertTheme('light');
    await settings();
    await page.selectOption('#atlasLanguage', 'ko');
    await assertLanguage('ko');
    await page.reload();
    await ready();
    await settings();
    assert.equal(await page.inputValue('#atlasLanguage'), 'ko');
    assert.equal(await page.inputValue('#atlasQuizLanguage'), 'ko');
    assert.equal(await page.inputValue('#atlasTheme'), 'system');
    assert.equal(await page.inputValue('#atlasUiScale'), '150');
    assert.equal(await page.inputValue('#atlasQuizScale'), '175');
    assert.deepEqual(await progress(), saved);
    assert.equal(await page.evaluate(() => MA.app.map.level.total), xp);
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
