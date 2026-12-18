// Actual game, isolated user. Clear two chapters, then inspect all sprites and all drop tables.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const answer=require('./answer-turn.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await require('./skip-title.cjs')(page);
    const errors=[];
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    const shot=async name=>{
      if(!process.env.SHOTS)return;
      await page.waitForTimeout(600);
      await page.screenshot({path:path.join(process.env.SHOTS,name+'.png')});
    };
    await page.goto(process.env.ATLAS_TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.waitForSelector('body[data-ready]',{timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    const unique=await page.evaluate(()=>{
      const {cat}=MA.app;
      const enemies=MA.bestiary.list(cat),items=[...MA.loot.catalog(cat).values(),...MA.relics.sets(cat).flatMap(s=>s.rewards),...MA.bosses.offers];
      const seen=new Map(), repeats=[];
      for(const i of items) {
        const img=i.kind==='armor'?MA.sprites.armor(i):MA.sprites.weapon(i);
        const id=img.toDataURL();
        if(seen.has(id)) repeats.push([i.id,seen.get(id)]);
        seen.set(id,i.id);
      }
      return {equipment:seen.size,repeats,foes:new Set(enemies.map(e=>MA.bestiary.drawn(e).toDataURL())).size};
    });
    console.log('Image audit',unique);
    const next=()=>page.click('#dialogWrap [data-dialog=true]');
    await page.evaluate(()=>{
      const weapon=MA.loot.roll;
      MA.loot.roll=(cat,p,source)=>weapon(cat,p,source,()=>.99);
      const roll=MA.relics.roll;
      MA.relics.roll=(cat,p,field)=>roll(cat,p,field,()=>window.hit ? 0 : .99);
      MA.app.openBook('stewart');
    });
    for (const [n,replay] of [[1,false],[1,true],[2,false]]) {
      await page.evaluate(hit=>window.hit=hit,replay||n===2);
      await page.click('[data-'+(replay?'replay':'stage')+'="'+n+'"]');
      assert.equal(await page.getAttribute('.dungeon','data-enemy'),'monster.tutorial.'+(n-1));
      // A monster has one HP per required answer.
      for(;;) {
        await answer(page);
        if(await page.getAttribute('.quiz-review','data-result')==='victory') break;
        await next();
      }
      assert.equal(await page.locator('.drop-items canvas').count(),replay||n===2?1:0);
      if (replay || n===2) {
        await page.locator('.relic-prize').waitFor({state:'visible'});
        assert.match(await page.innerText('.relic-prize'),/지역 드롭/);
      }
      else assert.equal(await page.locator('.relic-prize').count(),0);
      assert.equal(await page.evaluate(()=>MA.app.map.wallet.gold),50*n);
      await next();
    }
    await page.click('#panelClose');
    await page.tap('#btnHub');
    await page.tap('#hubGear');
    await page.tap('[data-armor="armor.tutorial.0"]');
    await page.tap('[data-weapon="weapon.tutorial.0"]');
    await page.locator('#toasts .toast').last().waitFor({state:'hidden'});
    await page.tap('#gearGuide');
    await page.tap('[data-relic="weapon.tutorial.3"]');
    assert.match(await page.innerText('.relic-detail'),/10장/);
    // Verify the final canvases after each procedural placeholder is replaced.
    const icons = async (selector,count) => {
      await page.waitForFunction(({selector,count}) =>
        document.querySelectorAll(selector+'[data-pixel=true]').length===count, {selector,count});
      return page.locator(selector).evaluateAll(nodes=>nodes.map(canvas=>{
        const img=MA.pixelArt.gear(canvas.dataset.item);
        return {width:img.naturalWidth,height:img.naturalHeight,src:img.src};
      }));
    };
    const tutorial=await icons('.relic-cell canvas',8);
    const checkMask=async (selector,masked)=>{
      const colors=await page.locator(selector).evaluate(canvas=>{
        const px=canvas.getContext('2d').getImageData(0,0,24,24).data;
        const rgb=new Set();
        for(let i=0;i<px.length;i+=4) if(px[i+3]) rgb.add(px.slice(i,i+3).join(','));
        return [...rgb];
      });
      if(masked) assert.deepEqual(colors,['16,15,30']);
      else assert.ok(colors.length>1);
    };
    await checkMask('[data-relic="weapon.tutorial.3"] canvas',true);
    await checkMask('[data-relic="armor.tutorial.3"] canvas',true);
    await checkMask('[data-relic="weapon.tutorial.0"] canvas',false);
    assert.match(await page.getAttribute('[data-relic="weapon.tutorial.3"]','aria-label'),/^무기 \?\?\? · 전설 · 0.1%$/);
    await page.tap('[data-relic="weapon.tutorial.0"]');
    assert.match(await page.innerText('.relic-detail'),/새벽.*공격력 \+2/);
    assert.ok(await page.isVisible('.relic-detail .skill-help'));
    await page.tap('[data-relic="weapon.tutorial.3"]');
    await shot('guide');
    await page.tap('#folioDrops');
    for (const id of ['chapter.calculus','field.calculus']) {
      tutorial.push(...await icons('#folioBody canvas[data-item="'+id+'"]',1));
      await checkMask('#folioBody canvas[data-item="'+id+'"]',true);
    }
    assert.ok(tutorial.every(img=>img.width===24 && img.height===24));
    assert.equal(new Set(tutorial.map(img=>img.src)).size,10);
    await shot('calculus-gear');
    for (const key of await page.locator('#folioRegion option').evaluateAll(l=>l.map(o=>o.value))) {
      await page.selectOption('#folioRegion',key);
      await page.tap('#folioRewards');
      assert.equal(await page.locator('[data-relic]').count(),8);
      await page.tap('#folioDrops');
      assert.ok(await page.isVisible('[data-foe="continent.'+key+'"]'));
      assert.ok(await page.isVisible('[data-foe=final]'));
      if(key==='tutorial') {
        // Only the four chapter residents and six field guardians have tutorial PNGs.
        const selector='#folioBody .residents canvas, #folioBody [data-foe^="field."] canvas[data-enemy]';
        await page.waitForFunction(sel=>{
          const nodes=[...document.querySelectorAll(sel)];
          return nodes.length===10 && nodes.every(c=>c.dataset.pixel==='true');
        },selector);
        const portraits=await page.locator(selector).evaluateAll(nodes=>nodes.map(c=>{
          const id=c.dataset.enemy;
          const enemy=MA.bestiary.list(MA.app.cat).find(e=>e.id===id);
          return {id,width:c.width,height:c.height,src:MA.bestiary.art(enemy).src};
        }));
        assert.equal(new Set(portraits.map(p=>p.src)).size,10);
        for(const {id,width,height,src} of portraits) {
          const size=id.startsWith('field.')?48:32;
          assert.ok(src && width===size && height===size,id);
        }
        await shot('tutorial-enemies');
      }
      if(key==='combinatorics')await shot('drops');
    }
    await page.selectOption('#folioRegion','analysis');
    await page.tap('#folioRewards');
    await shot('analysis');
    await page.tap('#panelClose');
    await page.reload();
    await page.waitForSelector('#hubGear',{timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    assert.match(await page.innerText('.worn-weapon'),/새벽/);
    assert.match(await page.innerText('.worn-armor'),/새벽/);
    await shot('new-gear');
    await page.evaluate(()=>MA.app.openBook('stewart'));
    await page.click('[data-stage="3"]');
    // The battle opens once its questions have loaded.
    await page.getByRole('dialog').waitFor();
    await shot('bat');
    await page.keyboard.press('Escape');
    await page.evaluate(()=>MA.app.openField('calculus'));
    await page.click('[data-field-tab=boss]');
    await page.click('[data-boss="field.calculus"] > summary');
    await page.click('[data-boss="field.calculus"] > button');
    await next();
    await shot('spider');
    assert.equal(await page.getAttribute('.dungeon','data-enemy'),'field.calculus');
    assert.deepEqual(errors,[]);
    assert.equal(unique.foes,102);
    assert.deepEqual(unique.repeats,[]);
    assert.equal(unique.equipment,198);
    console.log('PASS missed gear, replay drops, gear persistence, all regions, monster and guardian battles');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
