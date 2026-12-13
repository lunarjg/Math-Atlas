// Exercise the shipped dungeon and the first field boss and the analysis route.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const answer = require('./answer-turn.cjs');
const skipTitle = require('./skip-title.cjs');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await skipTitle(page);
    await page.addInitScript(()=>localStorage.setItem('math-atlas-settings-v1',JSON.stringify({bossSeconds:'120'})));
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.ATLAS_TEST_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.locator('body[data-ready]').waitFor({timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    const shot = async name => {
      if (process.env.SHOTS) await page.screenshot({path:path.join(process.env.SHOTS, name+'.png')});
    };
    const total = () => page.evaluate(() => MA.app.map.level.total);
    const next = () => page.locator('#dialogWrap [data-dialog=true]').click();
    const dialog = page.getByRole('dialog');
    const hp = side => dialog.locator('[data-hp='+side+']').textContent();
    await page.evaluate(() => MA.app.flyToField('calculus'));
    const glint = page.locator('#travel-glint');
    await page.waitForFunction(() => document.querySelector('[data-travel=arrival]'));
    assert.equal(await glint.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
    if (process.env.SHOTS) { await page.waitForTimeout(100); await shot('arrival') }
    await glint.waitFor({state:'detached'});
    await page.evaluate(() => MA.app.openBook('stewart'));
    await page.locator('[data-stage="1"]').click();
    assert.equal(await dialog.locator('[role=timer]').count(),0);
    if (process.env.SHOTS) { await page.waitForTimeout(100); await shot('entry') }
    await page.waitForTimeout(550);
    await shot('chapter');
    const missed = await answer(page,false);
    await page.keyboard.press('Enter');
    assert.equal(await dialog.locator('.quiz-review').count(),1);
    assert.equal(await hp('player'),'나 HP 2');
    assert.equal(await dialog.locator('.dungeon').getAttribute('data-attack'),'enemy');
    await page.waitForTimeout(490);
    await shot('counter');
    await next();
    for (let i=0; i<5; i++) {
      const q = await answer(page);
      assert.equal(q.id === missed.id, i===4);
      assert.equal(await hp('enemy'),'몬스터 HP '+(4-i));
      if (!i) { await page.waitForTimeout(300); await shot('magic') }
      await next();
    }
    const xp = await total();
    assert.equal(xp,15);
    assert.equal(await glint.getAttribute('data-travel'),'return');
    if (process.env.SHOTS) { await page.waitForTimeout(90); await shot('return') }
    await glint.waitFor({state:'detached'});
    await page.evaluate(() => MA.app.openBook('frankel-gp'));
    assert.equal(await page.locator('[data-stage="2"]').count(),0);
    await page.locator('[data-locked]').waitFor();
    await page.evaluate(() => MA.app.openBook('leon'));
    assert.equal(await page.locator('[data-study]').count(),0);
    assert.match(await page.locator('.stage').first().innerText(),/Update Soon/);
    await page.evaluate(() => MA.app.openField('calculus'));
    await page.click('[data-field-tab=boss]');
    const card = id => page.locator('[data-boss="'+id+'"]');
    const field = 'field.calculus', area = 'continent.tutorial';
    assert.equal(await card(area).locator('button').count(),0);
    assert.equal(await card('final').locator('button').count(),0);
    async function enter(id,extended=false) {
      const c = card(id);
      if (!await c.evaluate(d=>d.open)) await c.locator('summary').first().click();
      await c.locator('button').click();
      assert.equal(await dialog.locator('#bossExtraTime').isChecked(),false);
      if (extended) await dialog.locator('#bossExtraTime').check();
      await next();
    }
    await enter(field);
    await page.waitForTimeout(350);
    await shot('boss');
    assert.match(await dialog.locator('[role=timer]').textContent(),/^(59|60)초/);
    const firstQuestion = await dialog.locator('.quiz').getAttribute('data-question');
    await page.keyboard.press('Escape');
    await page.click('.retreat button:first-of-type');
    assert.equal(await dialog.locator('.quiz').getAttribute('data-question'),firstQuestion);
    // Advance the monotonic clock once. Reading the explanation costs no extra HP.
    await page.evaluate(() => {
      const initial = performance.now.bind(performance);
      performance.now = () => initial() + 65000;
    });
    await dialog.locator('.quiz-review').waitFor();
    assert.match(await dialog.innerText(),/시간 초과/);
    assert.equal(await hp('player'),'나 HP 80');
    await page.evaluate(() => { delete performance.now });
    await page.keyboard.press('Escape');
    await page.click('.retreat button:last-child');
    assert.equal(await total(),xp);
    await page.click('#panelClose');
    await page.click('#btnSettings');
    assert.equal(await page.locator('#atlasBossSeconds').count(),0);
    assert.equal(await page.evaluate(()=>{
      MA.settings.set('bossSeconds','120');
      return Object.hasOwn(MA.settings.prefs,'bossSeconds');
    }),false);
    await page.evaluate(() => MA.app.openField('calculus'));
    await page.click('[data-field-tab=boss]');
    const unlock=page.locator('#toasts .toast').filter({hasText:'새 지역 개방'});
    let firstField=true;
    for (const [id, bonus] of [[field,100],[field,100]]) {
      await enter(id,firstField);
      assert.match(await dialog.locator('[role=timer]').textContent(),firstField?/^(119|120)초/:/^(59|60)초/);
      // Advanced questions can revisit a book before all 13 seals appear.
      const seen = new Set(), books = new Set();
      for (let i=0; ; i++) {
        const book=await dialog.locator('.quiz').getAttribute('data-book');
        assert.ok(book);
        books.add(book);
        const won=i+1>=15 && books.size===13;
        const q = await answer(page);
        assert.ok(!seen.has(q.prompt));
        seen.add(q.prompt);
        assert.equal(await dialog.locator('.seals').textContent(),'인장 '+books.size+'/13');
        assert.equal(await dialog.locator('.field-score').textContent(),'정답 '+(i+1)+'/15');
        assert.equal(await dialog.locator('.quiz-review').getAttribute('data-result'),won?'victory':'active');
        assert.equal((await hp('enemy'))==='보스 HP 0',won);
        if (won) {
          assert.equal(await unlock.count(),0,'no region toast behind victory');
          if (firstField) assert.match(await dialog.locator('.mastery-gain').innerText(),/1\/6/);
          else assert.equal(await dialog.locator('.mastery-gain').count(),0);
          await page.waitForTimeout(860);
          await shot(id);
        }
        await next();
        if (won) break;
      }
      assert.equal(await dialog.count(),0);
      if (firstField) {
        assert.equal(await unlock.count(),1);
        assert.match(await unlock.innerText(),/새 지역 개방.*기초 해석학/);
        await page.waitForTimeout(540);
        await shot('unlock-exit');
      } else assert.equal(await unlock.count(),0,'no repeat on rematch');
      firstField=false;
      assert.ok(seen.size>=15);
      assert.equal(books.size,13);
      assert.equal(await total(),xp+bonus);
      assert.equal(await card(area).locator('button').count(),0);
      await page.waitForFunction(()=>MA.app.world.books.has('pugh'));
      assert.equal(await page.evaluate(()=>MA.app.world.books.has('df')),false);
      await shot('unlocked');
    }
    await page.reload();
    await page.locator('body[data-ready]').waitFor({timeout:90000});
    assert.equal(await total(),xp+100);
    assert.deepEqual(await page.evaluate(()=>MA.app.progress.bossWins),[field]);
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>MA.app.view.v.reduce);
    await page.evaluate(()=>MA.app.flyToField('calculus'));
    assert.equal(await glint.count(),0);
    await page.evaluate(()=>MA.app.openBook('stewart'));
    await page.locator('[data-stage="2"]').click();
    await page.keyboard.press('Escape');
    assert.equal(await glint.count(),0);
    assert.equal(await total(),xp+100);
    // Seed the other five victories on this disposable profile. The island
    // still requires its own distinct answer for each of the 39 resident books.
    await page.evaluate(()=>{
      const A=MA.app;
      const fields=MA.world.areasFor(A.cat).find(a=>a.key==='tutorial').fields;
      A.setProgress({...A.progress,bossWins:fields.map(k=>'field.'+k)});
      A.openField('calculus');
    });
    await page.click('[data-field-tab=boss]');
    await enter(area);
    const islandPrompts=new Set();
    for(let i=1;i<=39;i++) {
      islandPrompts.add((await answer(page)).prompt);
      assert.equal(await dialog.locator('.seals').textContent(),'인장 '+i+'/39');
      assert.equal((await hp('enemy'))==='보스 HP 0',i===39);
      if(i===38) {
        assert.equal(await hp('enemy'),'보스 HP 1');
        assert.match(await dialog.locator('.battle-guard').innerText(),/인장 1개/);
        await shot('seal-guard');
      }
      assert.equal(await dialog.locator('.quiz-review').getAttribute('data-result'),i===39?'victory':'active');
      await next();
    }
    assert.equal(islandPrompts.size,39);
    assert.equal(await total(),xp+600+1000);
    assert.equal(await page.evaluate(()=>MA.app.map.bookXP),xp);
    assert.deepEqual(errors,[]);
    console.log('PASS mobile dungeon, requeue, study-only chapter, timeout, extended timer, 15 answers, analysis, rematch, reload, 39 island seals');
  } finally { await browser.close() }
})().catch(e=>{ console.error(e); process.exitCode=1 });
