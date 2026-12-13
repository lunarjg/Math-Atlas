// Release gate: study-time XP is held back (MA-10), not the library timer.
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { createServer } = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const skipTitle = require('./skip-title.cjs');
const root = path.resolve(__dirname, '..');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml'};
const server = createServer((req,res) => {
  const name = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file = path.resolve(root, '.' + (name === '/' ? '/index.html' : name));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file,(err,buf)=>{if(err){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(buf);});
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
    const ctx=await browser.newContext({viewport:{width:1280,height:900}});
    await skipTitle(ctx);
    const a=await ctx.newPage(), b=await ctx.newPage();
    const errors=[]; for(const page of [a,b]) page.on('pageerror',e=>errors.push(e.message));
    const url='http://127.0.0.1:'+server.address().port+'/';
    const ready=async page=>{await page.locator('body[data-ready]').waitFor({timeout:90000});await page.locator('#loading').waitFor({state:'hidden'});};
    for(const page of [a,b]){await page.goto(url);await ready(page);}
    const stored=page=>page.evaluate(()=>localStorage.getItem(MA.game.STORE_KEY));
    const initial=await stored(b);
    await a.click('#hubLibrary:visible, #btnLibrary:visible');
    await a.locator('#library').waitFor();
    assert.equal(await a.evaluate(()=>MA.study.session.running && MA.study.session.book===null),true);
    assert.equal(await a.locator('[data-lib=study-xp]').count(),0);
    await b.evaluate(()=>{const p=MA.game.clearStage(MA.app.progress,MA.app.cat.byId.get('leon'),1,true);MA.app.setProgress(p);});
    const completed=await stored(b);
    assert.notEqual(completed,initial);
    assert.ok(JSON.parse(completed).cleared.leon['1']>0);
    await a.evaluate(()=>{const log=MA.study.log(),day=MA.study.dayKey(Date.now());log.days[day]=13*3600000;localStorage.setItem(MA.study.LOG_KEY,JSON.stringify(log));});
    await a.waitForTimeout(2500);
    assert.equal(await stored(b),completed,'timer must not overwrite newer chapter completion (MA-10)');
    assert.equal(await a.evaluate(()=>MA.app.map.studyXP),0);
    await a.click('[data-lib=finish]');
    await a.locator('.dialog-wrap .px-btn.primary').click();
    await a.locator('#library').waitFor({state:'detached'});
    assert.equal(await stored(b),completed,'finishing must not overwrite progress');
    await b.reload();await ready(b);
    assert.ok(await b.evaluate(()=>MA.app.progress.cleared.leon['1']>0));
    assert.equal(await b.evaluate(()=>MA.app.map.studyXP),0,'boot must not grant XP from logs');
    await b.evaluate(()=>MA.app.setProgress({...MA.app.progress,study:{'2020-01-01':600}}));
    await b.reload();await ready(b);
    assert.equal(await b.evaluate(()=>MA.app.map.studyXP),0,'preview backup must not grant study XP');
    assert.equal(await b.evaluate(()=>MA.app.progress.study['2020-01-01']),600,'preview backup metadata is retained');
    await b.evaluate(()=>{const {friends,showFriends,profile}=MA.app.progress;MA.app.setProgress(MA.friends.ensureProfile({...MA.game.empty(),friends,showFriends,profile}));});
    await b.reload();await ready(b);
    assert.equal(await b.evaluate(()=>MA.app.map.level.total),0);
    assert.ok(await b.evaluate(()=>Object.values(MA.study.log().days).some(ms=>ms>=13*3600000)));
    assert.deepEqual(errors,[]);
    console.log('PASS study XP deferred: HTTP two-tab timer, finish, reload, backup and reset');
  }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
