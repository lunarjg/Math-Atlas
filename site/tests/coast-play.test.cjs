// Synthetic local profile. Enter practice through the field panel and grade the visible form.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const answer=require('./answer-turn.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await require('./skip-title.cjs')(p);
    await p.goto(process.env.ATLAS_TEST_URL||pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await p.locator('body[data-ready]').waitFor({timeout:90000});
    await p.locator('#loading').waitFor({state:'hidden'});
    const shot=async n=>{
      if(process.env.SHOTS) await p.screenshot({path:path.join(process.env.SHOTS,n+'.png')});
    };
    const next=()=>p.locator('#dialogWrap [data-dialog=true]').click();
    await p.evaluate(()=>{MA.app.skipTutorial(true);MA.app.openField('combinatorics')});
    assert.equal(await p.locator('[data-practice]').count(),0);
    await p.evaluate(()=>MA.app.setProgress({...MA.app.progress,bossWins:['field.discrete','field.calculus','field.intro-linear','field.proofs']}));
    await p.waitForFunction(()=>MA.app.world.books.has('stanley-ec1'));
    const progress=()=>p.evaluate(()=>JSON.stringify(MA.app.progress));
    const before=await progress();
    for(const key of ['combinatorics','general-algebra','diff-geom','point-set','basic-analysis']) {
      await p.evaluate(k=>{
        MA.settings.set('quizLanguage',k==='general-algebra'?'en':'ko');
        MA.app.openField(k);
      },key);
      const practice=p.locator('[data-practice="'+key+'"]');
      await practice.waitFor();
      if(key==='basic-analysis') {
        await p.click('[data-field-tab=boss]');
        assert.match(await p.locator('[data-boss="field.basic-analysis"] summary').first().innerText(),/도전 가능/);
        await p.click('[data-field-tab=guide]');
      }
      await practice.click();
      const formats=new Set(),topics=new Set();
      for (let i=0;i<5;i++) {
        const quiz=p.locator('.quiz');
        await quiz.waitFor();
        assert.equal(await quiz.locator('[role=timer]').count(),0);
        if(key==='general-algebra')assert.doesNotMatch(await quiz.locator('legend').innerText(),/[가-힣]/);
        const radios=await quiz.locator('input[type=radio]').count();
        const format=radios===0?'written':radios===2?'binary':'choice';
        if(!formats.has(format))await shot(key+'-'+format);
        formats.add(format);
        const q=await answer(p);
        assert(q.topic.startsWith('coast.'+key+'.'));
        topics.add(q.topic);
        if (i===4) assert.equal(await p.locator('.quiz-review').getAttribute('data-result'),'victory');
        await next();
      }
      assert.equal(formats.size,3);
      assert.equal(topics.size,5);
      assert.equal(await progress(),before);
      console.log('PASS practice',key);
    }
    await p.evaluate(()=>{MA.settings.set('quizScale','100');MA.app.openField('combinatorics')});
    await p.evaluate(()=>{
      const roll=MA.loot.roll;
      MA.loot.roll=(cat,p,source)=>roll(cat,p,source,()=>0);
    });
    await p.click('[data-field-tab=boss]');
    const card=p.locator('[data-boss="field.combinatorics"]');
    await card.locator('summary').first().click();
    const need=await p.evaluate(()=>Math.ceil(MA.combat.bossHP.field/MA.bosses.power(MA.app.cat,MA.app.progress,'field','combinatorics').attack));
    // Every hit deals the attack (more on a critical), so the fight lasts at most HP / attack answers.
    await card.locator('button').click();
    await next();
    await p.locator('.quiz [role=timer]').waitFor();
    await shot('comb-boss');
    const first=await answer(p);
    assert.equal(first.difficulty,3);
    let hard=1,turns=1;
    while(await p.locator('.quiz-review').getAttribute('data-result')==='active') {
      await next();
      const q=await answer(p);
      if (++turns<=15 && q.difficulty===3) hard++;
    }
    assert.equal(await p.locator('.quiz-review').getAttribute('data-result'),'victory');
    assert(turns<=need && turns>=Math.ceil(need/2.5));
    assert(hard>=Math.min(6,Math.floor(turns*0.4)));
    assert(await p.evaluate(()=>MA.app.progress.bossWins.includes('field.combinatorics')));
    assert.equal(await p.locator('.drop-items canvas').count(),1);
    assert.equal(await p.locator('.drop-light').evaluate(e=>e.getAnimations({subtree:true}).length),0);
    await shot('island-victory');
    assert.deepEqual(errors,[]);
    console.log('PASS timed hard island field boss victory');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
