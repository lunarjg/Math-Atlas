// Two independent browser sessions against the real local API and an in-memory database.
// NODE_PATH=$(npm root -g) node math-book-atlas/site/tests/accounts.test.cjs
'use strict';
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { chromium } = require('playwright');
const skipTitle = require('./skip-title.cjs');

async function main() {
  const { createAtlasServer } = await import('../../server/index.mjs');
  const port = Number(process.env.ATLAS_ACCOUNT_TEST_PORT || 36338);
  const origin = 'http://127.0.0.1:' + port;
  const registrationMode = process.env.ATLAS_REGISTRATION;
  const server = createAtlasServer({ database: ':memory:', origin, registrationMode });
  server.listen(port, '127.0.0.1');
  await once(server, 'listening');
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    const alice = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const bob = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await Promise.all([alice, bob].map(skipTitle));
    const requests = [];
    alice.on('request', req => { if (req.url().includes('/api/')) requests.push(req) });
    const btn = (page, name) => page.getByRole('button', { name, exact: true });
    const online = page => page.locator('section.friend-panel,section.level-board');
    const expectText = (page, text) => online(page).getByText(text, { exact: true }).first().waitFor();
    async function open(page) {
      await page.goto(origin);
      await page.locator('body[data-ready]').waitFor();
      await page.click(await page.isVisible('#hubFriends')?'#hubFriends':'#btnFriends');
    }
    await Promise.all([open(alice), open(bob)]);
    await online(alice).locator('form').first().waitFor();
    assert.ok(requests.every(r => r.method() === 'GET' && r.url().endsWith('/api/session')), 'before signing in, only the session is checked');
    if (registrationMode === 'invite') {
      await expectText(alice,'새 계정은 운영자에게 받은 초대 링크에서 만들 수 있어요.');
      assert.equal(await btn(alice, '가입하기').count(),0);
    }
    const password = 'synthetic-Account-149';
    async function signup(page, user) {
      if (registrationMode !== 'invite') {
        await btn(page, '새 계정 만들기').click();
      } else {
        await page.goto(server.issueInvite());
        if (user === 'test_bob') await page.reload();
      }
      await page.getByLabel('계정 아이디').fill(user);
      await expectText(page, '사용할 수 있는 아이디예요.');
      assert.equal(await page.locator('.online-form [name=nick]').count(),0);
      await page.getByLabel('비밀번호').fill(password);
      await btn(page, '가입하기').click();
      await expectText(page, '가입했어요.');
      assert.match(await page.locator('#renameForm').innerText(),/나중에 변경할 수 있어요.*30일/);
      await page.locator('#renameForm input').fill(user==='test_alice'?'수학앨리스':'수학밥');
      await expectText(page,'사용할 수 있는 닉네임이에요.');
      await page.click('#renameForm button');
      await expectText(page,'닉네임을 저장했어요.');
      assert.equal(new URL(page.url()).hash, '');
    }
    await Promise.all([signup(alice, 'test_alice'), signup(bob, 'test_bob')]);
    // The username check sees the new accounts, whatever the letter case.
    const taken = await alice.evaluate(() => MA.accounts.checkName('TEST_BOB'));
    assert.equal(taken.available, false);
    const tab=async (page,key)=>{
      await page.locator('#tab-'+key).click();
      await page.locator('#tab-'+key+'[aria-selected=true]').waitFor();
    };
    await alice.focus('#tab-friends');
    await alice.keyboard.press('ArrowRight');
    assert.equal(await alice.locator('#tab-outgoing').getAttribute('aria-selected'),'true');
    const send = async () => {
      await tab(alice,'outgoing');
      assert.equal(await alice.locator('.online-add select').count(),0);
      await alice.getByLabel('친구의 닉네임').fill('수학밥');
      await btn(alice, '친구 요청 보내기').click();
      await expectText(alice, '보낸 요청 (1)');
    };
    const refresh = page => btn(page, '새로고침').click();
    await send();
    await btn(alice, '요청 취소').click();
    await expectText(alice, '보낸 요청 (0)');
    await send();
    await refresh(bob);
    await tab(bob,'incoming');
    await btn(bob, '거절').click();
    await expectText(bob, '받은 신청 (0)');
    await refresh(alice);
    await expectText(alice, '보낸 요청 (0)');
    await send();
    await refresh(bob);
    await tab(bob,'incoming');
    await btn(bob, '수락').click();
    await expectText(bob, '친구 (1)');
    // Every signed-in player's level is shown: the page sends the summary on its own, with no choice to make.
    const profilePut = () => requests.find(r => r.method() === 'PUT' && r.url().endsWith('/api/profile'));
    for (let i = 0; i < 100 && !profilePut(); i++) await alice.waitForTimeout(100);
    assert.ok(profilePut(), 'the summary is sent once the nickname is set');
    assert.deepEqual(Object.keys(profilePut().postDataJSON()).sort(), ['level', 'nick', 'title', 'totalXP']);
    const ranks=async page=>{
      assert.equal(await online(page).getByRole('button',{name:/레벨 랭킹|로그아웃/}).count(),0);
      await page.click('#panelClose');
      await page.evaluate(()=>MA.app.showHub(true));
      await page.click('#hubRanking');
      await page.locator('.level-board:not([aria-busy]) [data-board=all]').waitFor();
      assert.equal(await page.locator('.online-add').count(),0);
      assert.equal(await online(page).getByRole('button',{name:'새로고침'}).count(),0,'the ranking has no refresh button');
      assert.equal(await page.locator('.level-board h4, .rank-unverified').count(),0,'no level summary or disclaimer');
    };
    const back=async page=>{
      await page.click('#panelClose');
      await page.click('#hubFriends');
      await page.locator('.friend-panel .friends-heading').waitFor();
    };
    await ranks(bob); await ranks(alice);
    assert.equal(await alice.locator('#shareLevel, #joinRanking').count(), 0, 'no opt-in switches');
    await online(bob).getByRole('button',{name:'친구',exact:true}).click();
    await bob.locator('.level-board:not([aria-busy]) [data-board=friends][aria-pressed=true]').waitFor();
    await online(bob).locator('.online-ranking .rank-row', { hasText: '@test_alice' }).waitFor();
    assert.equal(await bob.locator('.rank-row + .rank-row').first().evaluate(row=>getComputedStyle(row,'::before').height),'2px');
    await back(bob); await back(alice);
    assert.equal(await bob.locator('.friend-portrait img').count(),1);
    await bob.locator('.online-person small', { hasText: '0 XP' }).waitFor();
    // The registered name is independent of the offline card and changes via a confirmed operation.
    await alice.click('#renameDetails summary');
    await alice.fill('#renameForm input','수학밥');
    await expectText(alice,'이 닉네임은 사용할 수 없습니다.');
    await alice.fill('#renameForm input','Synthetic Alice');
    await expectText(alice,'사용할 수 있는 닉네임이에요.');
    await alice.click('#renameForm button');
    await alice.click('#dialogWrap [data-dialog=true]');
    await alice.locator('#nextNickname').waitFor();
    await alice.evaluate(()=>MA.app.setProfile({nick:'기기 전용'}));
    await alice.locator('#nextNickname').waitFor();
    assert.equal(await alice.evaluate(()=>MA.accounts.currentUser().nick),'Synthetic Alice');
    const autoPromise=alice.waitForResponse(r=>r.url().endsWith('/api/profile') && r.request().method()==='PUT');
    // Drawing a round records the questions as seen, as a real battle does.
    // Ten minutes of library time on this device, recorded before the save.
    await alice.evaluate(()=>localStorage.setItem(MA.study.LOG_KEY,JSON.stringify({v:1,days:{'2026-12-01':600000},books:{stewart:600000},sessions:[],credited:{}})));
    await alice.evaluate(async()=>{await MA.banks.chapter('stewart',1);MA.challenge.drawForPlayer('stewart',1);MA.app.setProgress(MA.game.clearStage(MA.app.progress,MA.app.cat.byId.get('stewart'),1))});
    const auto=await autoPromise;
    assert.equal(auto.request().postDataJSON().share,undefined);
    assert.equal(auto.request().postDataJSON().nick,'Synthetic Alice');
    await refresh(bob);
    await bob.locator('.online-person strong',{hasText:'Synthetic Alice'}).waitFor();
    // The ranking for everyone lists every player with a level.
    await ranks(bob); await ranks(alice);
    await online(alice).locator('.online-ranking .rank-row.me', { hasText: '@test_alice' }).waitFor();
    await online(bob).locator('.online-ranking .rank-row', { hasText: '@test_alice' }).waitFor();
    await online(bob).locator('.online-ranking .rank-row.me', { hasText: '@test_bob' }).waitFor();
    // A page from before this change cannot hide the level again.
    assert.equal(await alice.evaluate(()=>MA.accounts.api('profile','DELETE',{}).then(()=>'ok',e=>e.status)),410);
    await back(bob); await back(alice);
    await refresh(bob);
    await bob.locator('.online-person small', { hasText: /^Lv\. \d+ · [\d,]+ XP$/ }).waitFor();
    if (registrationMode !== 'invite') {
      // A second device starts with the same account but no browser storage.
      await alice.evaluate(()=>MA.saves.flush());
      const read=page=>page.evaluate(()=>MA.accounts.api('progress'));
      const saved=await read(alice);
      assert.ok(saved.progress.cleared.stewart['1']>0);
      assert.ok(!('friends' in saved.progress || 'profile' in saved.progress || 'study' in saved.progress));
      assert.equal((await read(bob)).progress,null);
      const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
      await skipTitle(phone);
      await phone.context().addCookies(await alice.context().cookies());
      await phone.goto(origin);
      await phone.locator('body[data-ready]').waitFor({timeout:90000});
      assert.deepEqual(await phone.evaluate(()=>MA.app.progress.cleared),saved.progress.cleared);
      // Questions seen on the desktop count as recently seen on the phone too.
      assert.ok(saved.progress.seen.length>0);
      const phoneSeen=await phone.evaluate(()=>MA.challenge.history());
      assert.ok(saved.progress.seen.every(id=>phoneSeen.includes(id)),'question history follows the account');
      assert.equal(await phone.evaluate(()=>'seen' in MA.app.progress),false,'history stays out of game progress');
      // Library study time follows the account too, and stays out of game progress.
      assert.deepEqual(saved.progress.studyTime,{days:{'2026-12-01':600000},books:{stewart:600000}});
      assert.equal(await phone.evaluate(()=>MA.study.totals('stewart').book),600000,'study time follows the account');
      assert.equal(await phone.evaluate(()=>'studyTime' in MA.app.progress),false);
      const equip=async(page,cloak)=>page.evaluate(async cloak=>{
        MA.app.setProgress({...MA.app.progress,cloak});
        await MA.saves.flush();
      },cloak);
      await equip(alice,'iris');
      await equip(phone,'ember');
      await phone.click('#btnSettings');
      await phone.locator('[data-save-state="conflict"]').waitFor();
      assert.equal((await read(phone)).progress.cloak,'iris','stale phone did not overwrite the desktop');
      await phone.getByRole('button',{name:'기록 선택'}).click();
      await phone.getByRole('button',{name:/서버 ·/}).click();
      await phone.waitForFunction(()=>MA.app.progress.cloak==='iris');
      await phone.route('**/api/progress',r=>r.abort());
      await equip(phone,'lake');
      await phone.locator('[data-save-state="offline"]').waitFor();
      await phone.unroute('**/api/progress');
      await phone.reload();
      await phone.locator('body[data-ready]').waitFor({timeout:90000});
      await phone.evaluate(()=>MA.saves.flush());
      assert.equal((await read(phone)).progress.cloak,'lake','offline changes survive reload and retry');
      // Merging keeps a chapter cleared on the server and another cleared on this device.
      await alice.evaluate(async()=>{
        const r=await MA.accounts.api('progress');
        const cleared={...r.progress.cleared,stewart:{...r.progress.cleared.stewart,'2':7}};
        await MA.accounts.api('progress','PUT',{username:r.username,revision:r.revision,progress:{...r.progress,cleared}});
      });
      await phone.evaluate(async()=>{
        const p=MA.app.progress;
        MA.app.setProgress({...p,cleared:{...p.cleared,stewart:{...p.cleared.stewart,'3':9}}});
        await MA.saves.flush();
      });
      await phone.click('#btnSettings');
      await phone.locator('[data-save-state="conflict"]').waitFor();
      await phone.getByRole('button',{name:'기록 선택'}).click();
      await phone.getByRole('button',{name:/둘 다 합치기 ·/}).click();
      await phone.waitForFunction(()=>MA.app.progress.cleared.stewart['2']===7 && MA.app.progress.cleared.stewart['3']===9);
      await phone.evaluate(()=>MA.saves.flush());
      const merged=(await read(phone)).progress;
      assert.deepEqual([merged.cleared.stewart['2'],merged.cleared.stewart['3'],merged.cloak],[7,9,'lake'],'merge keeps both clears');
      // Merged history: questions seen only on the server come first (older), this device's last.
      assert.deepEqual(await phone.evaluate(()=>MA.saves.merge({cleared:{},seen:['b','c']},{cleared:{},seen:['a','b']}).seen),['a','b','c']);
      // Study time joins per day and per book, keeping the larger value, so a repeated sync adds nothing.
      assert.deepEqual(await phone.evaluate(()=>MA.saves.merge({cleared:{},studyTime:{days:{a:1},books:{x:5}}},{cleared:{},studyTime:{days:{a:3,b:2},books:{}}}).studyTime),
        {days:{a:3,b:2},books:{x:5}});
      await phone.close();
    }
    await alice.click('#panelClose');
    await alice.click('#hubSettings');
    await alice.locator('#settingsSignOut.primary').click();
    await alice.locator('#dialogWrap [data-dialog=true]').click();
    await alice.locator('#intro-username').waitFor();
    await btn(alice,'게스트 로그인').click();
    await alice.locator('#intro').waitFor({state:'detached'});
    await alice.locator('#characterEditor').waitFor();
    await alice.click('#dialogWrap [data-dialog=false]');
    await alice.click('#hubFriends');
    await alice.getByLabel('계정 아이디').waitFor();
    assert.equal(await alice.evaluate(()=>MA.app.map.level.total),0,'logout restores the untouched guest save');
    // "Remember me" in the panel: on by default after signing up, so the username is filled in.
    assert.equal(await alice.getByLabel('계정 아이디').inputValue(), 'test_alice', 'the panel fills in a remembered username');
    assert.ok(await alice.locator('#onlineRemember').isChecked());
    await alice.locator('#onlineRemember').uncheck();
    await online(alice).getByLabel('비밀번호').fill(password);
    const [loginRequest] = await Promise.all([
      alice.waitForRequest(r => r.url().endsWith('/api/login')),
      btn(alice, '로그인').click(),
    ]);
    assert.equal(loginRequest.postDataJSON().remember, false, 'the panel sends the choice');
    await expectText(alice, '친구 (1)');
    const cookie = (await alice.context().cookies()).find(c => c.name.includes('atlas_session'));
    assert.ok(await alice.evaluate(()=>MA.app.progress.cleared.stewart['1']>0));
    assert.equal(cookie.expires, -1, 'an unremembered panel sign-in ends with the browser');
    await open(alice);
    await expectText(alice, '친구 (1)');
    const saved = await alice.evaluate(() => JSON.stringify(localStorage));
    assert.ok(!saved.includes(password) && !saved.includes('test_alice') && !saved.includes('test_bob'), 'no password, and no username once "remember me" is off');
    await btn(bob, '친구 삭제').click();
    await bob.locator('[role=dialog]').getByRole('button', { name: '삭제', exact: true }).click();
    await expectText(bob, '친구 (0)');
    await refresh(alice);
    await expectText(alice, '친구 (0)');
    // Deleting an account asks for the password, then erases the account and this device's copy.
    await bob.click('#panelClose');
    await bob.click('#hubSettings');
    await bob.locator('#settingsDelete').click();
    await bob.locator('#deletePassword').fill('wrong password 123');
    await bob.locator('[role=dialog]').getByRole('button', { name: '탈퇴하기' }).click();
    await bob.locator('[role=dialog] [role=alert]', { hasText: '비밀번호가 맞지 않아요.' }).waitFor();
    await bob.locator('#deletePassword').fill(password);
    await bob.locator('[role=dialog]').getByRole('button', { name: '탈퇴하기' }).click();
    await bob.locator('#intro-username').waitFor();
    assert.deepEqual(await bob.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith(MA.game.STORE_KEY + '.'))), [], 'the account copy is removed from this device');
    const relogin = await bob.evaluate(async pw => (await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'test_bob', password: pw }) })).status, password);
    assert.equal(relogin, 401, 'the deleted account cannot sign in');
    await alice.route('**/api/session', route => route.abort());
    await refresh(alice);
    await expectText(alice, '계정 서버가 응답하지 않아요. 연결을 확인하고 다시 시도해 주세요.');
    assert.equal(await alice.locator('#friendCode,#shareBtn,.code-friends').count(),0);
    console.log('PASS real signup/login, session reload, pending/rejected/accepted/removed friendships, username checks, levels that follow progress, friend and global rankings without notices or a refresh button, and network failure in two Chromium sessions.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 });
