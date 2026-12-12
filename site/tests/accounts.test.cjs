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
    const online = page => page.locator('section[aria-label="온라인 친구"]');
    const expectText = (page, text) => online(page).getByText(text, { exact: true }).first().waitFor();
    async function open(page) {
      await page.goto(origin);
      await page.locator('body[data-ready]').waitFor();
      await page.click('#btnFriends');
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
    const send = async (byId=false) => {
      if (byId) await alice.locator('.online-add select').selectOption('username');
      await alice.getByLabel(byId?'친구의 계정 아이디':'친구의 닉네임').fill(byId?'test_bob':'수학밥');
      await btn(alice, '친구 요청 보내기').click();
      await expectText(alice, '보낸 요청 (1)');
    };
    const refresh = page => btn(page, '새로고침').click();
    await send(true);
    await btn(alice, '요청 취소').click();
    await expectText(alice, '보낸 요청 (0)');
    await send();
    await refresh(bob);
    await btn(bob, '거절').click();
    await expectText(bob, '받은 요청 (0)');
    await refresh(alice);
    await expectText(alice, '보낸 요청 (0)');
    await send();
    await refresh(bob);
    await btn(bob, '수락').click();
    await expectText(bob, '온라인 친구 목록 (1)');
    await expectText(bob, '공유한 학습 요약이 없어요.');
    assert.equal(requests.filter(r => r.url().endsWith('/api/profile')).length, 0);
    await expectText(bob, '레벨을 공개하지 않은 친구 1명은 순위에 없어요.');
    await refresh(alice);
    await alice.locator('#shareLevel').check();
    await expectText(alice, '친구에게 내 레벨을 공개했어요.');
    const shared = requests.find(r => r.method() === 'PUT' && r.url().endsWith('/api/profile')).postDataJSON();
    assert.deepEqual(Object.keys(shared).sort(), ['level', 'nick', 'share', 'title', 'totalXP']);
    assert.equal(shared.share, true, 'only the explicit choice creates the shared profile');
    await refresh(bob);
    await bob.locator('.online-person small', { hasText: '0 XP' }).waitFor();
    await online(bob).locator('.online-ranking .rank-row', { hasText: '@test_alice' }).waitFor();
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
    await alice.evaluate(()=>MA.app.setProgress(MA.game.clearStage(MA.app.progress,MA.app.cat.byId.get('stewart'),1)));
    const auto=await autoPromise;
    assert.equal(auto.request().postDataJSON().share,undefined);
    assert.equal(auto.request().postDataJSON().nick,'Synthetic Alice');
    await refresh(bob);
    await bob.locator('.online-person small',{hasText:'Synthetic Alice'}).waitFor();
    // The ranking for everyone lists only players who joined it.
    await btn(bob, '전체').click();
    await expectText(bob, '아직 전체 랭킹에 참여한 사람이 없어요.');
    await alice.locator('#joinRanking').check();
    await expectText(alice, '전체 랭킹에 참여했어요.');
    await online(alice).locator('.online-ranking .rank-row.me', { hasText: '@test_alice' }).waitFor();
    await expectText(alice, '순위의 레벨과 XP는 각 플레이어가 직접 보고한 값이며 서버가 검증하지 않아요.');
    await refresh(bob);
    await online(bob).locator('.online-ranking .rank-row', { hasText: '@test_alice' }).waitFor();
    await expectText(bob, '전체 랭킹에 참여하면 내 순위도 보여요. 참여 1명');
    await alice.locator('#joinRanking').uncheck();
    await expectText(alice, '전체 랭킹에서 빠졌어요.');
    assert.ok(await alice.locator('#shareLevel').isChecked(), 'leaving the ranking keeps sharing with friends');
    await alice.locator('#shareLevel').uncheck();
    await expectText(alice, '레벨 공개를 중단했어요.');
    await btn(bob, '친구').click();
    await refresh(bob);
    await expectText(bob, '공유한 학습 요약이 없어요.');
    await btn(alice, '로그아웃').click();
    await expectText(alice, '로그아웃했어요.');
    // "Remember me" in the panel: on by default after signing up, so the username is filled in.
    assert.equal(await alice.getByLabel('계정 아이디').inputValue(), 'test_alice', 'the panel fills in a remembered username');
    assert.ok(await alice.locator('#onlineRemember').isChecked());
    await alice.locator('#onlineRemember').uncheck();
    await alice.getByLabel('비밀번호').fill(password);
    const [loginRequest] = await Promise.all([
      alice.waitForRequest(r => r.url().endsWith('/api/login')),
      btn(alice, '로그인').click(),
    ]);
    assert.equal(loginRequest.postDataJSON().remember, false, 'the panel sends the choice');
    await expectText(alice, '온라인 친구 목록 (1)');
    const cookie = (await alice.context().cookies()).find(c => c.name.includes('atlas_session'));
    assert.equal(cookie.expires, -1, 'an unremembered panel sign-in ends with the browser');
    await open(alice);
    await expectText(alice, '온라인 친구 목록 (1)');
    const saved = await alice.evaluate(() => JSON.stringify(localStorage));
    assert.ok(!saved.includes(password) && !saved.includes('test_alice') && !saved.includes('test_bob'), 'no password, and no username once "remember me" is off');
    await btn(bob, '친구 삭제').click();
    await bob.locator('[role=dialog]').getByRole('button', { name: '삭제', exact: true }).click();
    await expectText(bob, '온라인 친구 목록 (0)');
    await refresh(alice);
    await expectText(alice, '온라인 친구 목록 (0)');
    await alice.route('**/api/session', route => route.abort());
    await refresh(alice);
    await expectText(alice, '계정 서버가 응답하지 않아요. 연결을 확인하고 다시 시도해 주세요.');
    await alice.locator('.code-friends > summary').click();
    assert.ok(await alice.locator('#friendCode').isVisible(), 'friend codes stay available behind their fold');
    console.log('PASS real signup/login, session reload, pending/rejected/accepted/removed friendships, username checks, opt-in level sharing that follows progress, friend and global rankings, and network failure in two Chromium sessions.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 });
