// Exercise the normal title-to-lodge path with a temporary player and no personal data.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const shot=async n=>{
      if (process.env.SHOTS) await page.screenshot({path:path.join(process.env.SHOTS,n+'.png')});
    };
    await page.goto(process.env.ATLAS_TEST_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.getByRole('button',{name:/게스트 로그인/}).click();
    await page.waitForSelector('#hubExplore',{timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    await page.locator('#intro').waitFor({state:'detached'});
    assert.ok(await page.isHidden('#map'));
    await page.locator('#characterEditor').waitFor();
    // Saved avatar numbers from earlier versions survive, though they are no longer drawn.
    assert.equal(await page.evaluate(()=>{
      for(let id=0;id<252;id++) if(MA.friends.profileOf({profile:{avatar:id}}).avatar!==id) return id;
      return MA.friends.profileOf({profile:{avatar:252}}).avatar;
    }),0);
    assert.equal(await page.evaluate(()=>['custom','sprite','portrait','encode','decode'].filter(k=>k in MA.character).length),0);
    // The old hair/skin/outfit builder is gone: the picker offers the sixteen pixel characters.
    assert.equal(await page.locator('.char-row').count(),0);
    assert.equal(await page.locator('.look-choice').count(),16);
    const choose=id=>page.locator('.look-choice[data-look="'+id+'"]').tap();
    await choose('curve-diver');
    assert.equal(await page.locator('.look-choice[aria-pressed=true]').getAttribute('data-look'),'curve-diver');
    await page.waitForFunction(()=>document.querySelector('.char-preview img')?.src.endsWith('pixel/players/curve-diver.png'));
    await shot('character');
    await page.tap('[data-dialog=true]');
    await page.waitForFunction(()=>MA.app.progress.look==='curve-diver');
    assert.equal(await page.evaluate(()=>MA.app.progress.profile.avatar),0,'the earlier avatar number is kept');
    await page.tap('#hubCharacter');
    await choose('knot-ranger');
    await page.tap('[data-dialog=false]');
    assert.equal(await page.evaluate(()=>MA.app.progress.look),'curve-diver');
    const checkLayout=async()=> {
      const boxes=await page.evaluate(()=>['#hubNews','#hubFriends','#hubSettings','.hero-meta',
        '.hero-title','.hero-level','#hubGear','#hubExplore','#hubLibrary'].map(sel=>{
          const r=document.querySelector(sel).getBoundingClientRect();
          return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};
        }));
      const wraps=await page.locator('.hub-side span,.hub-nav span').evaluateAll(els=>
        els.filter(el=>el.clientHeight>parseFloat(getComputedStyle(el).lineHeight)+1).map(el=>el.textContent));
      assert.deepEqual(wraps,[]);
      const {width,height}=page.viewportSize();
      const [news,friends,settings,rack,title,level,gear,explore,library]=boxes;
      const rank=await page.locator('#hubRanking').boundingBox();
      const logo=await page.locator('.hub-inner h1').evaluate(el=>{
        const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect().left;
      });
      assert.ok(rank.x>=0 && rank.x<width*.05 && rank.y===news.y && rank.height>=44);
      assert.ok(rank.x+rank.width<=logo && rank.y+rank.height<rack.y);
      assert.ok(news.bottom<=friends.y && friends.bottom<=settings.y && settings.bottom<height*.37);
      assert.ok(friends.x>width*.75 && rack.x<width*.04 && title.right<friends.x);
      assert.ok(gear.x<width*.04 && library.right>width*.96 && explore.y>=level.bottom);
      assert.ok(Math.abs((explore.right+explore.x)/2-width/2)<1);
      for(const r of boxes)assert.ok(r.bottom<=height && r.x>=0 && r.right<=width);
    };
    await checkLayout();
    await shot('hub');
    await page.click('#hubRanking');
    await page.locator('.level-board .rank-player').waitFor();
    assert.equal(await page.locator('#panel .online-add').count(),0);
    await page.click('#panelClose');
    const news=page.locator('#hubNews');
    assert.equal(await news.getAttribute('data-unread'),'true');
    await news.tap();
    await page.waitForSelector('.news-entry');
    assert.equal(await page.locator('.news-entry').count(),5);
    await shot('notes');
    await page.click('.news-entry button');
    await page.waitForSelector('#folioRegion');
    await page.click('#panelBack');
    await page.waitForSelector('.news-entry');
    await page.click('#panelClose');
    assert.equal(await news.getAttribute('data-unread'),null);
    await page.tap('.hero-title');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'titleSelect');
    await page.click('#panelClose');
    await page.tap('.worn-weapon');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'gearGuide');
    await page.click('#panelClose');
    await page.click('#hubGear');
    // Cloaks are gone: the pixel characters do not wear them.
    assert.equal(await page.locator('[data-cloak]').count(),0);
    await page.waitForTimeout(200);
    await shot('gear');
    await page.click('#panelClose');
    assert.equal(await page.locator('.worn-cloak').count(),0);
    await page.click('#hubFriends');
    await page.waitForSelector('#panel');
    await page.keyboard.press('Escape');
    await page.click('#hubLibrary');
    await page.waitForSelector('#library');
    await page.click('[data-lib=exit]');
    await page.locator('#library').waitFor({state:'detached'});
    await page.click('#hubSettings');
    await page.selectOption('#atlasLanguage','en');
    await page.selectOption('#atlasTheme','dark');
    await page.click('#panelClose');
    assert.equal(await page.textContent('#hubExplore'),'Explore');
    await page.setViewportSize({width:320,height:640});
    await page.waitForTimeout(400);
    await checkLayout();
    await shot('compact');
    await page.setViewportSize({width:390,height:844});
    await page.click('#hubExplore');
    await page.waitForSelector('#map');
    await page.evaluate(()=>MA.app.openBook('stewart'));
    await page.click('[data-stage="1"]');
    await page.waitForTimeout(600);
    assert.equal(await page.getAttribute('.dungeon','data-look'),'curve-diver');
    await shot('look-dungeon');
    await page.keyboard.press('Escape');
    await page.click('#panelClose');
    await page.click('#btnHub');
    await page.setViewportSize({width:1240,height:820});
    await page.reload();
    await page.waitForSelector('#hubGear',{timeout:90000});
    await page.locator('#loading').waitFor({state:'hidden'});
    await checkLayout();
    assert.equal(await page.evaluate(()=>MA.app.progress.look),'curve-diver');
    assert.equal(await page.locator('#characterEditor').count(),0);
    await shot('hub-dark');
    assert.equal(await news.getAttribute('data-unread'),null);
    await news.focus();
    await page.keyboard.press('Enter');
    await page.locator('.news-entry').first().waitFor();
    assert.match(await page.innerText('#panel'),/Update notes/);
    await shot('news-dark');
    assert.deepEqual(errors,[]);
    console.log('PASS hub, equipment, friends, library, settings, explore, dungeon, return and reload');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
