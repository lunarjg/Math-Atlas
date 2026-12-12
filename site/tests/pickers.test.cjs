// Test an open picker, not just its stored value.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await require('./skip-title.cjs')(page);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.env.ATLAS_TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.waitForSelector('body[data-ready]',{timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    await page.evaluate(()=>{
      const A=MA.app;
      A.setProgress(MA.game.clearStage(A.progress,A.cat.byId.get('stewart'),1));
      document.getElementById('toasts').replaceChildren();
      A.showHub(true);
    });
    const open=async(id,name)=>{
      await page.tap(id);
      await page.waitForSelector(id+':open',{timeout:4000});
      assert.equal(await page.locator(id).evaluate(el=>getComputedStyle(el).appearance),'base-select');
      const selected=page.locator(id+' option:checked');
      const tick=await selected.evaluate(el=>getComputedStyle(el,'::before').backgroundImage);
      assert.match(tick,/^url\(/);
      if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,name+'.png')});
    };
    await page.click('#hubSettings');
    await open('#atlasLanguage','language');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    assert.equal(await page.inputValue('#atlasLanguage'),'en');
    await page.selectOption('#atlasTheme','dark');
    await open('#atlasLanguage','language-dark');
    await page.tap('#atlasLanguage option[value="ko"]');
    assert.equal(await page.inputValue('#atlasLanguage'),'ko');
    await page.selectOption('#atlasTheme','light');
    await page.click('#panelClose');
    await page.click('#hubGear');
    await open('#titleSelect','title');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    assert.ok(await page.evaluate(()=>MA.app.progress.title));
    await open('#titleSelect','title-on');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#titleSelect:open').count(),0);
    assert.ok(await page.isVisible('#panel'));
    await page.keyboard.press('Escape');
    assert.equal(await page.isVisible('#panel'),false);
    assert.deepEqual(errors,[]);
    console.log('PASS touch opens pixel pickers, keyboard selects language and title, Escape dismisses picker only');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
