// Isolated guest. Drive the actual canvas hit boxes and grade real chapter questions.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const answer=require('./answer-turn.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const shot=async name=>{
    if(process.env.SHOTS) await page.screenshot({path:path.join(process.env.SHOTS,name+'.png')});
  };
  try {
    const errors=[];
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    await require('./skip-title.cjs')(page);
    await page.goto(process.env.ATLAS_TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    const ready=async()=>{
      await page.locator('body[data-ready]').waitFor({timeout:90000});
      await page.locator('#loading').waitFor({state:'hidden'});
      if(await page.isVisible('#hubExplore')) await page.tap('#hubExplore');
      await page.waitForFunction(()=>MA.app.view.v.labelHits.some(r=>r.hunt==='calculus'));
    };
    await ready();
    const tap=selector=>page.tap(selector);
    const next=()=>tap('#dialogWrap [data-dialog=true]');
    const wallet=()=>page.evaluate(()=>[MA.app.map.level.total,MA.app.map.wallet.gold]);
    const marker=await page.evaluate(()=>{
      const A=MA.app;
      if(A.view.v.labelHits.some(r=>r.hunt && A.map.unexploredLand(r.hunt))) throw Error('hidden target');
      if(MA.bestiary.encounters(A,'basic-analysis').length) throw Error('locked field');
      return A.view.v.labelHits.find(r=>r.hunt==='calculus');
    });
    await shot('map');
    await page.touchscreen.tap(marker.x+22,marker.y+22);
    const bat='monster.tutorial.2';
    await tap('[data-hunt="'+bat+'"]');
    assert.match(await page.innerText('.hunt-trait'),/급강하/);
    assert.match(await page.innerText('.hunt-loot'),/무기 \?\?\? · 고급/);
    assert.doesNotMatch(await page.innerText('.hunt-loot'),/마도서|공격력/);
    const reward=await page.evaluate(()=>{
      const c=MA.bestiary.encounters(MA.app,'calculus').find(x=>x.enemy.seed===2);
      return [c.stage.xp,MA.bosses.chapterGold];
    });
    await page.waitForTimeout(350);
    await shot('encounter');
    await tap('[data-hunt-mode=normal]');
    await page.locator('.quiz').waitFor();
    assert.equal(await page.getAttribute('.dungeon','data-enemy'),bat);
    assert.match(await page.innerText('[data-hp=player]'),/4$/);
    await page.keyboard.press('Escape');
    await tap('[data-hunt-mode=elite]');
    await page.locator('.quiz').waitFor();
    await page.locator('.dungeon[data-elite=true]').waitFor();
    await page.waitForTimeout(400);
    assert.match(await page.innerText('[data-hp=player]'),/2$/);
    assert.equal(await page.getAttribute('.dungeon','data-enemy'),bat);
    await shot('elite');
    await answer(page,false);await next();
    await answer(page,false);
    assert.equal(await page.getAttribute('.quiz-review','data-result'),'dead');
    assert.deepEqual(await wallet(),[0,0]);
    await next();
    assert.match(await page.innerText('[data-hp=player]'),/2$/);
    for(let i=0;i<5;i++){ await answer(page); await next() }
    assert.deepEqual(await wallet(),reward);
    await tap('#panelClose');
    // Simulate a saved boss victory, then let the normal chart rebuild complete.
    const terrain=()=>page.evaluate(()=>{
      const {world,view}=MA.app;
      const p=world.provinces.find(p=>p.key==='calculus');
      const {left,top,right,bottom}=p.bounds;
      const data=view.v.image.getContext('2d').getImageData(left,top,right-left,bottom-top).data;
      let green=0;
      for(let i=0;i<data.length;i+=4) if(data[i+1]>data[i]) green++;
      return green;
    });
    const before=await terrain();
    await page.evaluate(()=>MA.app.setProgress({...MA.app.progress,bossWins:['field.calculus']}));
    const settled=()=>page.waitForFunction(()=>MA.app.world.chartKey===MA.app.map.chartKey && MA.app.map.conquered.has('field.calculus'));
    await settled();
    const after=await terrain();
    assert.ok(after>before+500,'conquered field gains grass');
    await page.reload();
    await ready();
    await settled();
    assert.equal(await terrain(),after);
    await shot('restored');
    assert.deepEqual(errors,[]);
    console.log('PASS map hunt, normal retreat, elite loss, retry, first reward and restored terrain');
  }catch(e){await shot('encounter-failure');throw e}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
