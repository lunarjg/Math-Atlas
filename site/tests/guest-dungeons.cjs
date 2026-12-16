// Run with a signed-in sibling tab. Guest play must leave that account untouched.
'use strict';
const assert = require('node:assert/strict');
const answer = require('./answer-turn.cjs');
module.exports = async function guestDungeons(ctx,origin,shot) {
  const page = await ctx.newPage();
  await page.setViewportSize({width:390,height:844});
  const requests=[], errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{ if (r.url().includes('/api/')) requests.push(new URL(r.url()).pathname) });
  await page.goto(origin);
  await page.locator('.intro-welcome').waitFor();
  await page.click('.intro-guest');
  const ready = async()=>{
    await page.waitForSelector('body[data-ready]',{timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    assert.ok(await page.evaluate(()=>MA.accounts.isGuest() && !MA.accounts.currentUser() && !MA.saves.active()));
  };
  const balance = () => page.evaluate(()=>[MA.app.map.bookXP,MA.app.map.wallet.gold]);
  await ready();
  assert.equal(await page.textContent('.hero-name'),'게스트');
  await page.locator('#characterEditor').waitFor();
  await page.click('#dialogWrap [data-dialog=true]');
  await page.click('#hubExplore');
  assert.deepEqual(await balance(),[0,0]);
  for (const [id,n,language,expected,replay] of [
    ['leon',2,'ko',[20,100],false],['leon',2,'en',[20,100],true],['leon',3,'en',[50,150],false]
  ]) {
    await page.evaluate(([id,lang])=>{
      MA.settings.set('quizLanguage',lang);
      MA.app.openBook(id);
    },[id,language]);
    await page.click('[data-'+(replay?'replay':'stage')+'="'+n+'"]');
    const ids=new Set();
    for (let i=0,won=false;!won;i++) {
      const legend=page.locator('.quiz legend');
      await legend.waitFor();
      if (language==='en') assert.doesNotMatch(await legend.textContent(),/[가-힣]/);
      if (!i && !replay) { await page.waitForTimeout(650); await shot(page,id+'-battle') }
      const q=await answer(page);
      ids.add(q.id);
      won=await page.locator('.quiz-review').getAttribute('data-result')==='victory';
      if (won) {
        const review=page.locator('.quiz-review[data-result=victory]');
        assert.match(await review.innerText(),replay?/0 XP · 0 골드/:expected[1]===100?/\+100 골드/:/\+50 골드/);
        await page.waitForTimeout(500);
        await shot(page,replay?'replay':id+'-victory');
      }
      await page.click('#dialogWrap [data-dialog=true]');
    }
    assert.ok(ids.size>=5 && ids.size<=10);
    assert.deepEqual(await balance(),expected);
    await page.locator('#travel-glint').waitFor({state:'detached'});
  }
  await page.reload();
  await ready();
  // The account's first clear pays 50 more, once: a reload does not pay it again.
  assert.deepEqual(await balance(),[50,150]);
  assert.deepEqual(requests,['/api/session']);
  assert.deepEqual(errors,[]);
  await page.close();
};
