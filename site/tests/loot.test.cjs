// Real grading, deterministic reward roll. The production RNG is unchanged.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {watch, forfeit} = require('./forfeit.cjs');
const {chromium}=require('playwright');
const answer=require('./answer-turn.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await require('./skip-title.cjs')(page);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const shot=async name=>{
      if (!process.env.SHOTS) return;
      await page.waitForTimeout(350);
      await page.screenshot({path:path.join(process.env.SHOTS,name+'.png')});
    };
    const next=()=>page.locator('#dialogWrap [data-dialog=true]').click();
    await page.goto(process.env.ATLAS_TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.waitForSelector('body[data-ready]',{timeout:90000});
    await watch(page);
    await page.locator('#loading').waitFor({state:'hidden'});
    await page.evaluate(()=>{
      const roll=MA.loot.roll;
      MA.loot.roll=(cat,p,source)=>roll(cat,p,source,()=>0);
      const regional=MA.relics.roll;
      MA.relics.roll=(cat,p,field)=>regional(cat,p,field,()=>0);
      MA.app.openBook('stewart');
    });
    await page.click('[data-stage="1"]');
    // The battle opens once its questions have loaded.
    await page.getByRole('dialog').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(()=>MA.app.progress.weapons),undefined);
    for (let i=0;i<2;i++) {
      await page.click(i?'[data-replay="1"]':'[data-stage="1"]');
      for(;;) {
        await answer(page);
        if(await page.getAttribute('.quiz-review','data-result')==='victory') break;
        await next();
      }
      assert.equal(await page.locator('.drop-items canvas').count(),i?0:2);
      if(!i) {
        assert.match(await page.innerText('.drop-light'),/아이템 획득!/);
        await page.waitForTimeout(520);
        await shot('drop');
        await page.locator('.loot-drop').waitFor({state:'visible'});
        await shot('acquired');
        assert.match(await page.innerText('.discovery-count'),/2\//);
        for(const id of ['chapter.calculus','armor.tutorial.0']) await page.tap('[data-equip-drop="'+id+'"]');
        assert.deepEqual(await page.evaluate(()=>[MA.app.progress.weapon,MA.app.progress.armor]),
          ['chapter.calculus','armor.tutorial.0']);
      } else {
        assert.equal(await page.locator('[data-equip-drop],.discovery-count').count(),0);
      }
      assert.match(await page.innerText('.loot-drop'),i?/이미 보유/:/무기 획득/);
      await next();
      assert.equal(await page.evaluate(()=>MA.app.map.level.total),15);
      assert.deepEqual(await page.evaluate(()=>MA.app.progress.weapons),['chapter.calculus']);
    }
    await page.click('#panelClose');
    await page.click('#btnHub');
    await page.click('#hubGear');
    assert.equal(await page.getAttribute('[data-weapon="chapter.calculus"]','aria-pressed'),'true');
    await page.click('[data-weapon="chapter.calculus"]');
    assert.equal(await page.getAttribute('[data-weapon="chapter.calculus"]','aria-pressed'),'false');
    await page.click('[data-weapon="chapter.calculus"]');
    // Use the same first-stage notice even on a slow machine where the original has expired.
    await page.evaluate(()=>{
      document.getElementById('toasts').replaceChildren();
      MA.ui.toast("튜토리얼 완료: 첫 스테이지 — 칭호 '새내기'");
    });
    const notice=page.locator('#toasts .toast');
    const bounds=await notice.boundingBox();
    assert.ok(bounds.width>=360 && bounds.width<=390 && bounds.height<100);
    assert.ok(bounds.y+bounds.height<(await page.locator('#panel h2').boundingBox()).y);
    await shot('equipped');
    await page.click('#panelClose');
    await page.reload();
    await page.waitForSelector('#hubExplore',{timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    assert.match(await page.innerText('.worn-weapon'),/미적분학.*\+3/);
    assert.equal(await page.evaluate(()=>MA.app.progress.armor),'armor.tutorial.0');
    await shot('lobby-phone');
    await page.setViewportSize({width:1440,height:850});
    await shot('lobby');
    await page.click('#hubExplore');
    await page.evaluate(()=>MA.app.openField('calculus'));
    await page.click('[data-field-tab=boss]');
    await page.click('[data-boss="field.calculus"] > summary');
    await page.click('[data-boss="field.calculus"] > button');
    const stats=await page.evaluate(()=>MA.bosses.power(MA.app.cat,MA.app.progress,'field','calculus'));
    await next();
    await answer(page);
    const left=Number((await page.innerText('[data-hp=enemy]')).replace(/\D+/g,''));
    assert.ok([stats.attack,Math.round(stats.attack*stats.critMultiplier)].map(d=>300-d).includes(left),'boss took '+(300-left)+' with attack '+stats.attack);
    assert.ok(stats.weapon>0,'the equipped weapon adds to boss attack');
    await forfeit(page);
    assert.deepEqual(errors,[]);
    console.log('PASS forced loot, replay XP, equip, reload, lobby and real boss damage');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
