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
    await page.goto(process.env.ATLAS_TEST_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href);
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

    const answerTurn = require('./answer-turn.cjs');
    async function start(id,n,ids) {
      await page.evaluate(async({id,n,ids})=>{
        const book=MA.app.cat.byId.get(id),stage=book.stages.find(s=>s.n===n);
        await MA.banks.chapter(id,n);
        const bank=MA.challenge.bank(id,n);
        const questions=ids.map(key=>bank.find(q=>q.id===key)).concat(bank.filter(q=>!ids.includes(q.id))).slice(0,5);
        MA.challenge.drawForPlayer=()=>questions;
        window.quizResult=null;
        MA.ui.chapterChallenge(book,stage).then(x=>window.quizResult=x);
      },{id,n,ids});
    }
    const mixed=()=>start('conway',4,['cx.cauchy.derivative','cx.cauchy.theorem']);
    await mixed();
    const dialog=page.getByRole('dialog');
    const written=dialog.locator('input[type=text]');
    const grade=dialog.locator('[data-dialog=true]');
    assert.equal(await written.count(),1);
    assert.equal(await dialog.getByRole('radio').count(),0);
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
    assert.ok(await grade.isEnabled());
    await written.press('Enter');
    await dialog.locator('.quiz-review').waitFor();
    assert.equal(await dialog.locator('#quizSize').inputValue(),'200');
    const reviewFont=()=>dialog.locator('.quiz-why').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    const large=await reviewFont();
    await dialog.locator('#quizSize').selectOption('150');
    assert.ok(await reviewFont()<large);
    const reviewText=await dialog.textContent();
    assert.equal(await dialog.locator('[data-raw-answer="1/6"]').count(),1);
    assert.ok(await dialog.locator('[data-raw-answer="1/6"] .katex-mathml mfrac').count()>0);
    assert.ok(reviewText.includes('내 답: 1/0')&&reviewText.includes('해설: '),'the review shows the answer given and the explanation');
    await grade.click();
    assert.equal(await dialog.getByRole('radio').count(),3);
    // Four misses empty the player's 4 HP.
    await answerTurn(page,false); await grade.click();
    await answerTurn(page,false); await grade.click();
    await answerTurn(page,false);
    // The defeat screen offers a retry; the last question is folded away.
    await dialog.locator('.defeat-title').waitFor();
    assert.equal(await dialog.locator('.defeat-review .quiz-why').isVisible(),false);
    await dialog.locator('.defeat-review summary').click();
    assert.ok(await dialog.locator('.defeat-review .quiz-why').isVisible());
    await dialog.getByRole('button',{name:'다시 도전'}).click();
    async function finish(from) {
      for(let i=from;i<10;i++){await answerTurn(page);await grade.click()}
      await page.waitForFunction(()=>window.quizResult===true);
    }
    await answerTurn(page,true,'2/12');await grade.click();
    await finish(1);
    await mixed();
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>window.quizResult===false);
    await start('hatcher',3,['at.cohomology.sphere','at.cohomology.torus']);
    await answerTurn(page,true,'{4,0,4}');await grade.click();
    await answerTurn(page,true,'[1,2,1]');await grade.click();
    await finish(2);
    await start('df',14,['field.galois.finite','field.galois.biquad','field.galois.degree']);
    const gal=dialog.locator('fieldset.quiz-question');
    assert.equal(await gal.locator('legend .katex-mathml msub').first().locator('mn').textContent(),'81');
    assert.equal(await gal.locator('legend .katex-mathml msub').nth(1).locator('mn').textContent(),'3');
    await answerTurn(page);
    assert.ok(await dialog.locator('.quiz-result .katex-mathml msub').count()>0);
    await grade.click();
    assert.ok(await gal.locator('label .katex-mathml msub').count()>0);
    await answerTurn(page);await grade.click();
    assert.ok(await gal.locator('legend .katex-mathml msup').count()>0);
    await answerTurn(page);
    assert.ok(await dialog.locator('.quiz-result .katex-mathml msup').count()>0);
    await grade.click();
    await finish(3);
    assert.deepEqual(errors,[]);
    console.log('PASS mixed quiz: required input, zero denominator rejected, exact equivalent fraction, retry and cancellation');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
