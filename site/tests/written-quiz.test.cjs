// Real browser smoke for mixed written/choice questions, strict exact grading, retry, cancellation, set and vector inputs.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const skipTitle=require('./skip-title.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try{
    const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await skipTitle(ctx);
    const page=await ctx.newPage();
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.locator('body[data-ready]').waitFor({timeout:90000});
    // Real offline KaTeX, including accessible MathML, scripts, fonts and graceful fallback.
    const math=await page.evaluate(async()=>{
      const box=document.createElement('div');document.body.append(box);
      box.append(MA.mathText.render('한국어 \\(\\operatorname{Gal}(\\mathbb F_{p^n}/\\mathbb F_p)\\) \\[\\frac{1}{2}\\]'));
      const mathml=box.querySelectorAll('.katex-mathml math').length;
      const hasScripts=!!box.querySelector('msup,msub,msubsup');
      await document.fonts.ready;
      const fonts=await document.fonts.load('16px KaTeX_Main');
      const fallback=MA.mathText.render('\\(\\frac{1}{\\)').querySelector('.math-fallback')?.textContent;
      const forbidden=MA.mathText.render('\\(\\href{https://example.org}{x}\\)').querySelector('a');
      box.remove();
      return {version:katex.version,mathml,hasScripts,fontLoaded:fonts.some(f=>f.status==='loaded'),fallback,forbidden:!!forbidden};
    });
    assert.equal(math.version,'0.19.1');
    assert.equal(math.mathml,2);
    assert.ok(math.hasScripts&&math.fontLoaded);
    assert.equal(math.fallback,'\\(\\frac{1}{\\)');
    assert.equal(math.forbidden,false);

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
    const size=dialog.locator('#quizSize');
    assert.equal(await size.inputValue(),'150');
    const quizFont=()=>dialog.locator('legend').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    const mathFont=()=>dialog.locator('legend .katex').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    const before=await quizFont(), mathBefore=await mathFont();
    await size.selectOption('200');
    assert.ok(await quizFont()>before && await mathFont()>mathBefore);
    assert.equal(await written.inputValue(),'1/0','Changing size preserves typed answers');
    const rect=await dialog.boundingBox();
    assert.ok(rect.x>=0 && rect.x+rect.width<=391);
    assert.equal(await page.evaluate(()=>MA.settings.prefs.uiScale),'125');
    assert.ok(await grade.isDisabled());
    await choice.check();
    assert.ok(await grade.isEnabled());
    await grade.click();
    await dialog.getByRole('heading',{name:'채점 결과 · 해설'}).waitFor();
    assert.equal(await dialog.locator('#quizSize').inputValue(),'200');
    const reviewFont=()=>dialog.locator('.quiz-why').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    const large=await reviewFont();
    await dialog.locator('#quizSize').selectOption('150');
    assert.ok(await reviewFont()<large);
    const reviewText=await dialog.textContent();
    assert.equal(await dialog.locator('[data-raw-answer="1/6"]').count(),1);
    assert.ok(await dialog.locator('[data-raw-answer="1/6"] .katex-mathml mfrac').count()>0);
    assert.ok(reviewText.includes('내 답: 1/0')&&reviewText.includes('해설: '),'the review shows the answer given and the explanation');
    assert.equal(await dialog.locator('.quiz-result').count(),2,'every question is reviewed, right or wrong');
    await dialog.getByRole('button',{name:'다시 도전'}).click();
    await written.fill('2/12');
    await choice.check();
    await grade.click();
    await dialog.getByRole('heading',{name:'채점 결과 · 통과'}).waitFor();
    assert.equal(await dialog.locator('.quiz-result[data-correct=true]').count(),2,'a passed round still shows every explanation');
    await dialog.getByRole('button',{name:'확인'}).click();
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
    await dialog.getByRole('button',{name:'확인'}).click();
    await page.waitForFunction(()=>window.quizResult===true);
    // Exercise the reported Dummit & Foote chapter 14 cases, using real question IDs.
    await page.evaluate(()=>{
      const book=MA.app.cat.byId.get('df'),stage=book.stages.find(s=>s.n===14);
      const bank=MA.challenge.bank(book.id,stage.n);
      const questions=['field.galois.finite','field.galois.biquad','field.galois.degree'].map(id=>bank.find(q=>q.id===id));
      if(questions.some(q=>!q))throw Error('Missing Galois fixture question');
      MA.challenge.drawForPlayer=()=>questions;
      window.quizResult=null;
      MA.ui.chapterChallenge(book,stage).then(x=>window.quizResult=x);
    });
    const gal=dialog.locator('fieldset.quiz-question');
    assert.equal(await gal.count(),3);
    assert.equal(await gal.nth(0).locator('legend .katex-mathml msub').first().locator('mn').textContent(),'81');
    assert.equal(await gal.nth(0).locator('legend .katex-mathml msub').nth(1).locator('mn').textContent(),'3');
    assert.ok(await gal.nth(1).locator('label .katex-mathml msub').count()>0);
    assert.ok(await gal.nth(2).locator('legend .katex-mathml msup').count()>0);
    const originals=await page.evaluate(()=>MA.challenge.bank('df',14).map(q=>[q.prompt,q.answer]));
    for(const group of await gal.all()){
      const raw=await group.locator('legend').getAttribute('data-raw-prompt');
      const answer=originals.find(x=>x[0]===raw)[1];
      const radio=group.locator('input[type=radio]');
      const values=await radio.evaluateAll(els=>els.map(e=>e.value));
      await radio.nth(values.indexOf(answer)).check();
    }
    await grade.click();
    await dialog.getByRole('heading',{name:'채점 결과 · 통과'}).waitFor();
    assert.ok(await dialog.locator('.quiz-result .katex-mathml msub').count()>0);
    assert.ok(await dialog.locator('.quiz-result .katex-mathml msup').count()>0);
    await dialog.getByRole('button',{name:'확인'}).click();
    await page.waitForFunction(()=>window.quizResult===true);
    assert.deepEqual(errors,[]);
    console.log('PASS mixed quiz: required input, zero denominator rejected, exact equivalent fraction, retry and cancellation');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
