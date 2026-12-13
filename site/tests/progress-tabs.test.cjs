// Two same-origin Chromium tabs, no account or real profile.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const context=await browser.newContext({viewport:{width:360,height:640},isMobile:true,hasTouch:true});
    await require('./skip-title.cjs')(context);
    const url=process.env.ATLAS_TEST_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    const errors=[];
    async function open() {
      const page=await context.newPage();
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(url);
      await page.waitForSelector('body[data-ready]',{timeout:90000});
      await page.locator('#loading').waitFor({state:'hidden'});
      return page;
    }
    const first=await open(), second=await open();
    await first.evaluate(()=>{
      const A=MA.app;
      const p=MA.game.clearStage(A.progress,A.cat.byId.get('stewart'),1);
      A.setProgress(MA.bosses.buy(A.cat,{...p,bossWins:['field.combinatorics'],
        weapons:['chapter.combinatorics']},'induction'));
    });
    await second.waitForFunction(()=>MA.app.progress.purchases?.includes('induction'));
    await second.evaluate(()=>{
      const A=MA.app;
      const paint=MA.art.paintDynamic;
      MA.art.paintDynamic=()=>{throw Error('unnecessary map paint')};
      A.setProgress({...A.progress,cloak:'lake',armor:'induction'});
      MA.art.paintDynamic=paint;
    });
    await first.waitForFunction(()=>MA.app.progress.cloak==='lake');
    assert.deepEqual(await first.evaluate(()=>{
      const p=MA.game.load();
      return [p.weapons,p.bossWins,p.armor,p.purchases,p.cleared.stewart[1]];
    }),[['chapter.combinatorics'],['field.combinatorics'],'induction',['induction'],15]);
    await first.evaluate(()=>{MA.app.toggleStage('stewart',1,false)});
    await first.click('[data-dialog=false]');
    assert.equal(await first.evaluate(()=>MA.app.progress.cleared.stewart[1]),15);
    await first.evaluate(()=>{
      const A=MA.app;
      const raw=MA.game.load();
      MA.game.save({...raw,cloak:'ember'});
      A.setProgress({...A.progress,cloak:'violet'});
    });
    assert.equal(await first.evaluate(()=>MA.game.load().cloak),'ember');
    await second.waitForFunction(()=>MA.app.progress.cloak==='ember');
    await second.evaluate(()=>{
      const set=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){
        if(k===MA.game.STORE_KEY)throw new DOMException('full','QuotaExceededError');
        set.call(this,k,v);
      };
      MA.app.setProgress({...MA.app.progress,cloak:'lake'});
      Storage.prototype.setItem=set;
    });
    assert.match(await second.innerText('#toasts'),/저장 실패/);
    assert.equal(await second.evaluate(()=>MA.game.load().cloak),'ember');
    assert.equal(await second.evaluate(()=>MA.app.progress.cloak),'lake');
    await first.evaluate(()=>MA.app.openField('calculus'));
    await first.click('[data-field-tab=boss]');
    await first.click('[data-boss="field.calculus"] > summary');
    await first.click('[data-boss="field.calculus"] > button');
    await first.click('#dialogWrap [data-dialog=true]');
    await first.locator('.quiz').waitFor();
    const submit=await first.locator('#dialogWrap [data-dialog=true]').boundingBox();
    assert.ok(submit && submit.y>=0 && submit.y+submit.height<=640);
    assert.deepEqual(errors,[]);
    console.log('PASS cross-tab rewards, stale write guard, cosmetic update, undo cancellation and storage failure');
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1});
