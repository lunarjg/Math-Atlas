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
    // Evaluate independent save snapshots without changing the guest's battle or rewards.
    const routes=await page.evaluate(()=>{
      const {cat,progress}=MA.app;
      const first=MA.game.clearStage(progress,cat.byId.get('openstax-c1'),1);
      const choices=p=>MA.bestiary.encounters({cat,progress:p,map:MA.game.summarize(cat,p)},'calculus')
        .map(c=>[c.enemy.seed,c.book.id,c.stage.n,c.replay]);
      const both=MA.game.start(first,cat.byId.get('openstax-c2'));
      const gap=MA.game.clearStage(first,cat.byId.get('openstax-c1'),3);
      const three=MA.game.clearStage(gap,cat.byId.get('openstax-c1'),2);
      return {first:choices(first),otherField:choices(MA.game.start(first,cat.byId.get('leon'))),
        last:choices(both),gap:choices(gap),three:choices(three),
        nextBook:MA.game.summarize(cat,three).region('calculus').suggestions[0]};
    });
    const continued=[2,3,4,5].map((n,seed)=>[seed,'openstax-c1',n,false]);
    assert.deepEqual(routes.first[0],[0,'openstax-c1',2,false],'after Vol. 1 chapter 1, default to chapter 2');
    assert.deepEqual(routes.first,continued);
    assert.deepEqual(routes.otherField,continued,'other started books outrank suggestions when last is elsewhere');
    assert.deepEqual(routes.last,continued,'catalog order wins even if Vol. 2 was started last');
    assert.deepEqual(routes.gap,[2,4,5,6].map((n,seed)=>[seed,'openstax-c1',n,false]));
    assert.deepEqual(routes.three,[[0,'openstax-c1',4,false],[1,'openstax-c1',5,false],
      [2,'openstax-c1',6,false],[3,routes.nextBook,1,false]],'only the last slot may switch books');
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
    assert.match(await page.innerText('[data-hunt-mode=elite]'),/무기 10%/);
    assert.match(await page.innerText('[data-hunt-mode=normal]'),/무기 5%/);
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
    await page.evaluate(()=>{
      const A=MA.app;
      A.setProgress({...A.progress,weapons:['chapter.calculus']});
      MA.ui.openHunt(A,'calculus');
    });
    assert.equal(await page.textContent('[data-hunt-mode=elite] span:last-child'),'보유 중');
    assert.equal(await page.textContent('[data-hunt-mode=normal] span:last-child'),'보유 중');
    await shot('owned');
    // Reset this isolated guest only. Win six real battles without picking a species.
    await page.evaluate(()=>MA.app.setProgress(MA.game.empty()));
    const played=[];
    for(let n=1;n<=6;n++) {
      const selected=page.locator('[data-hunt][aria-pressed=true]');
      const enemy=await selected.getAttribute('data-hunt');
      assert.equal(enemy,'monster.tutorial.0');
      assert.match(await page.innerText('.hunt-detail .px-link'),/Calculus Volume 1/);
      const chapter=parseInt(await page.innerText('.hunt-detail>strong'),10);
      if(n===2) {
        assert.equal(chapter,2,'chapter 2 is selected immediately after the first win');
        await shot('second-chapter');
      }
      assert.equal(chapter,n);
      await tap('[data-hunt-mode=normal]');
      await page.locator('.quiz').waitFor();
      assert.equal(await page.getAttribute('.dungeon','data-enemy'),enemy,'battle uses the selected map species');
      if(n===2) await shot('second-battle');
      for(let i=0;i<5;i++){ await answer(page); await next() }
      played.push(await page.evaluate(()=>{
        const p=MA.app.progress;
        return [p.last,Object.keys(p.cleared[p.last]).map(Number)];
      }));
    }
    assert.deepEqual(played,[1,2,3,4,5,6].map(n=>['openstax-c1',Array.from({length:n},(_,i)=>i+1)]),
      'six consecutive default fights clear Vol. 1 chapters 1–6 in order');
    assert.deepEqual(errors,[]);
    console.log('PASS map hunt, elite retry, ownership, terrain, catalog order and six default Vol. 1 fights');
  }catch(e){await shot('encounter-failure');throw e}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
