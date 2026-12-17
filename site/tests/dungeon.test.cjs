// Exercise the shipped dungeon and the first field boss and the analysis route.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {watch, forfeit} = require('./forfeit.cjs');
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
    await watch(page);
    await page.locator('#loading').waitFor({state:'hidden'});
    const shot = async name => {
      if (process.env.SHOTS) await page.screenshot({path:path.join(process.env.SHOTS, name+'.png')});
    };
    const total = () => page.evaluate(() => MA.app.map.level.total);
    const next = () => page.locator('#dialogWrap [data-dialog=true]').click();
    const dialog = page.getByRole('dialog');
    const hp = side => dialog.locator('[data-hp='+side+']').textContent();
    const power = (kind,key) => page.evaluate(([kind,key])=>MA.bosses.power(MA.app.cat,MA.app.progress,kind,key),[kind,key]);
    const enemyHP = async () => Number((await hp('enemy')).replace(/\D+/g,''));
    // A correct answer deals the attack, or attack × crit multiplier on a critical hit.
    const assertHit = (before,after,{attack,critMultiplier}) =>
      assert.ok([attack,Math.round(attack*critMultiplier)].some(d=>after===Math.max(0,before-d)),before+' → '+after+' with attack '+attack);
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
    assert.equal(await hp('player'),'나 HP 3');
    assert.equal(await dialog.locator('.dungeon').getAttribute('data-attack'),'enemy');
    await page.waitForTimeout(490);
    await shot('counter');
    await next();
    // Four new questions, then only the missed question.
    for (let i=0; i<5; i++) {
      const q = await answer(page);
      assert.equal(q.id === missed.id, i===4);
      assert.equal(await hp('enemy'),'몬스터 HP '+(4-i));
      assert.equal(await dialog.locator('.quiz-review').getAttribute('data-result'),i===4?'victory':'active');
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
    assert.match(await page.locator('.stage').first().innerText(),/문제 준비 중/);
    await page.evaluate(() => MA.app.openField('calculus'));
    await page.click('[data-field-tab=boss]');
    const balance = page.locator('.boss-balance');
    assert.ok((await balance.innerText()).startsWith(`총 ${xp} XP (보스 보상 0 XP 포함)`));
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
    await forfeit(page,'continue');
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
    await forfeit(page);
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
      // Each correct answer deals the attack this region's understanding gives.
      const stats = await power('field','calculus');
      const seen = new Set(), books = new Set();
      let left = 300, picked=false, boosted=0;
      for (let i=0; ; i++) {
        const book=await dialog.locator('.quiz').getAttribute('data-book');
        assert.ok(book);
        books.add(book);
        const q = await answer(page);
        assert.ok(!seen.has(q.prompt));
        seen.add(q.prompt);
        assert.equal(await dialog.locator('.goal.attack').textContent(),'공격력 '+stats.attack);
        assert.equal(await dialog.locator('.field-score').textContent(),'정답 '+(i+1));
        const now = await enemyHP();
        if (boosted>0) {
          const {attack,critMultiplier}=stats;
          assert.ok([1,critMultiplier].some(m=>now===Math.max(0,left-Math.round(attack*m*1.5))));
          boosted--;
        } else assertHit(left,now,stats);
        left = now;
        const won = now===0;
        assert.equal(await dialog.locator('.quiz-review').getAttribute('data-result'),won?'victory':!picked && left<=150?'choosing':'active');
        if (won) {
          assert.equal(await unlock.count(),0,'no region toast behind victory');
          if (firstField) assert.match(await dialog.locator('.mastery-gain').innerText(),/1\/6/);
          else assert.equal(await dialog.locator('.mastery-gain').count(),0);
          await page.waitForTimeout(860);
          await shot(id);
        }
        await next();
        if (won) break;
        if (!picked && left<=150) {
          await dialog.locator('.tactic-choice').waitFor();
          assert.equal(await dialog.locator('[role=timer]').count(),0);
          await page.waitForTimeout(400);
          await shot('tactics');
          const tactic=firstField?'guard':'strike';
          await dialog.locator('[data-dialog='+tactic+']').click();
          if (!firstField) boosted=3;
          assert.match(await dialog.locator('[role=timer]').textContent(),firstField?/^(119|120)초/:/^(59|60)초/);
          picked=true;
        }
      }
      assert.equal(await dialog.count(),0);
      if (firstField) {
        assert.equal(await unlock.count(),1);
        assert.match(await unlock.innerText(),/새 지역 개방.*기초 해석학/);
        await page.waitForTimeout(540);
        await shot('unlock-exit');
      } else assert.equal(await unlock.count(),0,'no repeat on rematch');
      firstField=false;
      assert.ok(picked);
      assert.ok(seen.size<=Math.ceil(300/stats.attack));
      assert.ok(books.size>1,'the boss draws from several books');
      assert.equal(await total(),xp+bonus);
      assert.ok((await balance.innerText()).startsWith(`총 ${xp+bonus} XP (보스 보상 ${bonus} XP 포함)`));
      assert.equal(await card(area).locator('button').count(),0);
      await page.waitForFunction(()=>MA.app.world.books.has('pugh'));
      assert.equal(await page.evaluate(()=>MA.app.world.books.has('df')),false);
      await shot('unlocked');
    }
    await page.reload();
    await page.locator('body[data-ready]').waitFor({timeout:90000});
    assert.equal(await total(),xp+100);
    assert.deepEqual(await page.evaluate(()=>MA.app.progress.bossWins),[field]);
    await page.evaluate(()=>{
      MA.settings.set('language','en');
      MA.app.openField('calculus');
    });
    await page.click('[data-field-tab=boss]');
    assert.ok((await balance.innerText()).startsWith(`${xp+100} XP total (including 100 XP from bosses)`));
    await page.evaluate(()=>MA.settings.set('language','ko'));
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(()=>MA.app.view.v.reduce);
    await page.evaluate(()=>MA.app.flyToField('calculus'));
    assert.equal(await glint.count(),0);
    await page.evaluate(()=>MA.app.openBook('spivak-com'));
    assert.match(await page.locator('[data-action=clear-next]').innerText(),/2장/);
    await page.click('[data-action=clear-next]');
    // The battle opens once its questions have loaded.
    await page.getByRole('dialog').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await glint.count(),0);
    assert.equal(await total(),xp+100);
    // Seed the other five victories on this disposable profile. The island boss
    // then needs HP / attack distinct correct answers.
    await page.evaluate(()=>{
      const A=MA.app;
      const fields=MA.world.areasFor(A.cat).find(a=>a.key==='tutorial').fields;
      A.setProgress({...A.progress,bossWins:fields.map(k=>'field.'+k)});
      A.openField('calculus');
    });
    await page.click('[data-field-tab=boss]');
    await enter(area);
    const island=await power('continent','tutorial');
    const islandPrompts=new Set();
    let islandHP=600, turns=0;
    while(islandHP>0) {
      islandPrompts.add((await answer(page)).prompt);
      turns++;
      const now=await enemyHP();
      assertHit(islandHP,now,island);
      islandHP=now;
      assert.equal(await dialog.locator('.quiz-review').getAttribute('data-result'),now===0?'victory':'active');
      await next();
    }
    assert.equal(islandPrompts.size,turns);
    assert.ok(turns<=Math.ceil(600/island.attack));
    assert.equal(await total(),xp+600+1000);
    assert.equal(await page.evaluate(()=>MA.app.map.bookXP),xp);
    assert.deepEqual(errors,[]);
    console.log('PASS mobile dungeon, requeue, study-only chapter, timeout, extended timer, attack-based boss HP, analysis, rematch, reload, island boss');
  } finally { await browser.close() }
})().catch(e=>{ console.error(e); process.exitCode=1 });
