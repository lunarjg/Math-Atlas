// Real browser smoke for mixed written/choice questions, strict exact grading, retry, cancellation, set and vector inputs.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.locator('body[data-ready]').waitFor({timeout:90000});
    await page.evaluate(()=>{
      const book=MA.app.cat.byId.get('conway'),stage=book.stages.find(s=>s.n===4);
      const bank=MA.challenge.bank(book.id,stage.n);
      const questions=['cx.cauchy.derivative','cx.cauchy.theorem'].map(id=>bank.find(q=>q.id===id));
      // Fix the draw in this UI test only; source rows and actual grading remain real.
      MA.challenge.drawForPlayer=()=>questions;
      window.quizResult=null;
      window.startWrittenQuiz=()=>{window.quizResult=null;MA.ui.chapterChallenge(book,stage).then(x=>window.quizResult=x)};
      window.startWrittenQuiz();
    });
    const dialog=page.getByRole('dialog');
    const written=dialog.locator('input[type=text]');
    const choice=dialog.locator('input[type=radio][value="0"]');
    const grade=dialog.locator('[data-dialog=true]');
    assert.equal(await written.count(),1);
    assert.equal(await dialog.getByRole('radio').count(),3);
    assert.ok(await grade.isDisabled());
    await written.fill('1/0');
    assert.ok(await grade.isDisabled());
    await choice.check();
    assert.ok(await grade.isEnabled());
    await grade.click();
    await dialog.getByRole('heading',{name:'오답 풀이'}).waitFor();
    assert.ok((await dialog.textContent()).includes('1/6'));
    await dialog.getByRole('button',{name:'다시 도전'}).click();
    await written.fill('2/12');
    await choice.check();
    await grade.click();
    await page.waitForFunction(()=>window.quizResult===true);
    await page.evaluate(()=>window.startWrittenQuiz());
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>window.quizResult===false);
    // Exercise the two new answer types in the real DOM, not only the pure grader.
    await page.evaluate(()=>{
      const book=MA.app.cat.byId.get('hatcher'),stage=book.stages.find(s=>s.n===3);
      const bank=MA.challenge.bank(book.id,stage.n);
      const questions=['at.cohomology.sphere','at.cohomology.torus'].map(id=>bank.find(q=>q.id===id));
      MA.challenge.drawForPlayer=()=>questions;
      window.quizResult=null;
      MA.ui.chapterChallenge(book,stage).then(x=>window.quizResult=x);
    });
    assert.equal(await written.count(),2);
    await written.nth(0).fill('{4,0,4}');
    assert.ok(await grade.isDisabled());
    await written.nth(1).fill('[1,2,1]');
    assert.ok(await grade.isEnabled());
    await grade.click();
    await page.waitForFunction(()=>window.quizResult===true);
    assert.deepEqual(errors,[]);
    console.log('PASS mixed quiz: required input, zero denominator rejected, exact equivalent fraction, retry and cancellation');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
