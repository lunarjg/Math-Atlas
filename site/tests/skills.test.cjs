// v0.3: a throwaway profile, with deterministic loot only for the reveal checks.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const answer=require('./answer-turn.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await require('./skip-title.cjs')(page);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.env.ATLAS_TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.locator('body[data-ready]').waitFor({timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    const tap=selector=>page.tap(selector), next=()=>tap('#dialogWrap [data-dialog=true]');
    const hp=()=>page.textContent('[data-hp=player]');
    const shot=async name=>{
      if(process.env.SHOTS) await page.screenshot({path:path.join(process.env.SHOTS,name+'.png')});
    };
    await tap('#btnHub');
    assert.match(await page.innerText('.skill-next'),/Lv.2.*회복/);
    await tap('.skill-next');
    assert.equal(await page.locator('.skill-entry').count(),3);
    await shot('skills');
    await tap('#panelClose');
    await tap('#hubGear');
    await tap('#gearGuide');
    await tap('[data-relic="weapon.tutorial.3"]');
    assert.match(await page.innerText('.relic-detail'),/전설 · 0.1%/);
    assert.doesNotMatch(await page.innerText('.relic-detail'),/승부수|공격력/);
    assert.equal(await page.locator('.relic-detail .mystery[data-tier="4"]').count(),1);
    await tap('[data-source="weapon.tutorial.3"]');
    assert.equal(await page.evaluate(()=>document.activeElement.hasAttribute('data-stage')),true);
    await tap('#panelClose');
    await tap('#btnHub');
    await tap('#hubGear');
    await tap('#gearGuide');
    await tap('#folioDrops');
    await tap('[data-source="field.calculus"]');
    assert.ok(await page.locator('[data-boss="field.calculus"][open] > button').isVisible());
    await tap('[data-field-tab=guide]');
    const groups=page.locator('.field-collection details');
    assert.deepEqual(await groups.locator('summary strong').allTextContents(),['0/2','0/4','0/4']);
    await groups.nth(1).locator('summary').click();
    await tap('.field-collection button[data-item="weapon.tutorial.3"]');
    assert.match(await groups.nth(1).innerText(),/전설.*0\.1%/);
    assert.equal(await groups.nth(1).locator('.skill-help').count(),0);
    await page.evaluate(()=>{
      const A=MA.app;
      A.setProgress({...A.progress,weapons:['chapter.calculus'],weapon:'chapter.calculus'});
      A.openBook('stewart');
    });
    await tap('[data-stage="3"]');
    await answer(page);
    await next();
    await page.locator('.skill-bar[data-danger=true]').waitFor();
    await tap('[data-skill=brace]');
    await tap('[data-skill=brace]');
    assert.equal(await page.locator('[data-skill][aria-pressed=true]').count(),0);
    await tap('[data-skill=ward]');
    await shot('danger');
    await answer(page,false);
    assert.match(await hp(),/4/);
    assert.match(await page.innerText('.hit-reasons'),/결계.*급강하/);
    await next();
    assert.equal(await page.locator('[data-skill]').count(),0);
    await page.keyboard.press('Escape');
    await page.evaluate(()=>{
      const A=MA.app;
      A.setProgress({...A.progress,bossWins:['field.calculus']});
      A.openBook('stewart');
      MA.loot.roll=(cat,p)=>({progress:p});
      MA.relics.roll=(cat,p)=>({progress:p});
    });
    await tap('[data-stage="1"]');
    await answer(page,false);
    await next();
    await tap('[data-skill=mend]');
    await answer(page);
    assert.equal(await hp(),'나 HP 4');
    assert.match(await page.innerText('.hit-reasons'),/회복.*HP \+1/);
    for(let i=0;i<4;i++){await next();await answer(page)}
    assert.equal(await page.locator('.drop-light').count(),0);
    await next();
    // Exercise the top tier in the existing two-slot reward UI without granting gear.
    await page.evaluate(()=>{
      MA.relics.roll=(cat,p)=>({progress:p,item:MA.relics.sets(cat).find(s=>s.area.key==='tutorial').rewards.at(-1)});
    });
    await tap('[data-replay="1"]');
    for(;;) {
      await answer(page);
      if(await page.locator('[data-result=victory]').count())break;
      await next();
    }
    assert.match(await page.innerText('.drop-light[data-grade="4"]'),/전설/);
    assert.equal(await page.locator('.drop-light').evaluate(el=>el.getAnimations({subtree:true}).length),0);
    await shot('legendary');
    assert.deepEqual(errors,[]);
    console.log('PASS source links, level, threat, skill selection, no drop and reduced-motion legendary reveal');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
