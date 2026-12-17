import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { DatabaseSync } from 'node:sqlite';
import { once } from 'node:events';
import { request } from 'node:http';
import { createAtlasServer } from './index.mjs';

const origin = 'https://atlas.example.test';
const canonicalHost = new URL(origin).host;
const password = '테스트 전용 합성 비밀번호 12';
const profile = { nick:'합성 탐험가', title:'수학 입문', level:3, totalXP:250 };
// A save that clears the first `n` chapters of Stewart (15, 20, 22, 22, 22, 18, 22, 18 XP in the catalog).
// The XP numbers inside the save are deliberately wrong: the server uses the catalog's.
const stewart = (n, extra={}) => ({format:'math-atlas-progress',version:1,started:{},avatar:0,
  cleared:{stewart:Object.fromEntries(Array.from({length:n},(_,i)=>[i+1,99999]))},...extra});

async function fixture(t, database=':memory:', registrationMode, options={}) {
  const server = createAtlasServer({ database, origin, registrationMode, ...options });
  server.listen(0, '127.0.0.1');
  await once(server,'listening');
  const stop = () => new Promise(resolve => server.close(resolve));
  t.after(async () => { if (server.listening) await stop(); });
  async function send(method,path,data,cookie='',headers={}) {
    const text=data===undefined?'':JSON.stringify(data);
    const result=await new Promise((resolve,reject) => {
      const req=request({host:'127.0.0.1',port:server.address().port,path,method,headers:{
        host:canonicalHost,origin,'Content-Type':'application/json','Content-Length':Buffer.byteLength(text),Cookie:cookie,...headers
      }}, res=>{
        const chunks=[];
        res.on('data',chunk=>chunks.push(chunk));
        res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,raw:Buffer.concat(chunks).toString()}));
        res.on('error',reject);
      });
      req.on('error',reject); req.end(text);
    });
    return {...result, data:result.headers['content-type']?.startsWith('application/json') ? JSON.parse(result.raw) : null,
      cookie:result.headers['set-cookie']?.[0]?.split(';')[0]};
  }
  const invite = () => new URL(server.issueInvite()).hash.slice('#invite='.length);
  async function signup(username,nick=username) {
    const result=await send('POST','/api/signup',{username,password,invite:invite()});
    assert.equal(result.status,201,result.raw);
    const claim=await send('PUT','/api/nickname',{nick,previous:null},result.cookie);
    assert.equal(claim.status,200,claim.raw);
    return result;
  }
  return {send,signup,stop,invite};
}

test('accounts persist across restart; session rotation, logout and credential storage',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'atlas-server-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const database=join(dir,'users.sqlite');
  let f=await fixture(t,database);
  assert.deepEqual((await f.send('GET','/api/session')).data,{user:null,profile:null,registrationMode:'public'});
  const s=await f.signup('Atlas_123');
  assert.deepEqual(s.data,{user:{username:'atlas_123',nick:null,nextChange:0},profile:null});
  const header=s.headers['set-cookie'][0];
  for(const attribute of ['__Host-atlas_session=','Secure','HttpOnly','SameSite=Lax','Path=/']) assert.ok(header.includes(attribute));
  assert.equal((await f.send('POST','/api/signup',{username:'ATLAS_123',password,invite:f.invite()})).status,409);
  assert.equal((await f.send('POST','/api/login',{username:'atlas_123',password:'incorrect password'})).status,401);
  await f.stop();
  const db=new DatabaseSync(database);
  const stored=db.prepare('SELECT * FROM users').get();
  assert.equal(stored.salt.length,16);
  assert.equal(stored.password_hash.length,32);
  assert.notEqual(Buffer.from(stored.password_hash).toString(),password);
  assert.notEqual(db.prepare('SELECT digest FROM sessions').get().digest,s.cookie.split('=')[1]);
  db.close();
  f=await fixture(t,database);
  assert.equal((await f.send('GET','/api/session',undefined,s.cookie)).data.user.username,'atlas_123');
  const login=await f.send('POST','/api/login',{username:'atlas_123',password},s.cookie);
  assert.equal(login.status,200);
  assert.notEqual(login.cookie,s.cookie);
  assert.equal((await f.send('GET','/api/session',undefined,s.cookie)).data.user,null);
  assert.equal((await f.send('POST','/api/logout',{},login.cookie)).status,200);
  assert.equal((await f.send('GET','/api/session',undefined,login.cookie)).data.user,null);
  // Remember me: only an explicit `remember: true` gets the 30-day cookie; leaving it out or false
  // makes a browser-session cookie that the server also drops after a day.
  assert.ok(!/Max-Age/.test(login.headers['set-cookie'][0]),'a sign-in without a choice is not remembered');
  const kept=await f.send('POST','/api/login',{username:'atlas_123',password,remember:true});
  assert.match(kept.headers['set-cookie'][0],/Max-Age=2592000/);
  const once=await f.send('POST','/api/login',{username:'atlas_123',password,remember:false});
  assert.equal(once.status,200);
  assert.ok(!/Max-Age/.test(once.headers['set-cookie'][0]),'an unremembered session cookie ends with the browser');
  assert.equal((await f.send('GET','/api/session',undefined,once.cookie)).data.user.username,'atlas_123');
  assert.equal((await f.send('POST','/api/login',{username:'atlas_123',password,remember:'yes'})).status,400);
  await f.stop();
  const check=new DatabaseSync(database);
  const expires=check.prepare('SELECT expires FROM sessions').all().map(r=>r.expires-Date.now());
  check.close();
  assert.ok(expires.some(ms=>ms>0&&ms<=24*3600000+60000),'the unremembered session expires within a day');
});

test('friend actions are scoped to sender/recipient and profile sharing needs consent',async t=>{
  const {send,signup}=await fixture(t);
  const {cookie:a}=await signup('aaa',profile.nick), {cookie:b}=await signup('bbb'), {cookie:c}=await signup('ccc');
  const peers=async (cookie)=>(await send('GET','/api/friends',undefined,cookie)).data;
  const to=(verb,path,username,cookie)=>send(verb,'/api/friends'+path,{username},cookie);
  const request=nick=>send('POST','/api/friends/by-nickname',{nick},a);
  assert.equal((await to('POST','/requests','bbb',a)).status,404);
  assert.equal((await send('GET','/api/friends')).status,401);
  assert.equal((await request(profile.nick)).status,400);
  assert.equal((await request('unknownname')).status,404);
  assert.equal((await request('bbb')).status,200);
  assert.equal((await request('bbb')).data.outgoing.length,1);
  assert.deepEqual((await peers(b)).incoming,[{username:'aaa',nick:profile.nick}]);
  assert.equal((await to('POST','/accept','bbb',a)).status,409);
  assert.equal((await to('POST','/accept','aaa',c)).status,409);
  assert.deepEqual(await peers(c),{friends:[],incoming:[],outgoing:[]});
  assert.equal((await to('POST','/accept','aaa',b)).status,200);
  assert.deepEqual((await peers(b)).friends,[{username:'aaa',nick:profile.nick,avatar:0,profile:null}]);
  assert.equal((await send('PUT','/api/profile',{...profile,cleared:{private:true}},a)).status,400);
  // Every player's summary is shown to friends: the first update creates it, with no choice to make.
  // The server computes it from the saved progress; the level, XP and title the page sends are ignored.
  const fresh={nick:profile.nick,title:'',level:1,totalXP:0};
  assert.equal((await send('PUT','/api/profile',profile,a)).status,200);
  assert.deepEqual((await peers(b)).friends,[{username:'aaa',nick:profile.nick,avatar:0,profile:fresh}]);
  // Older pages still send `share: true`; it is accepted and changes nothing.
  assert.equal((await send('PUT','/api/profile',{...profile,share:'yes'},a)).status,400);
  assert.equal((await send('PUT','/api/profile',{...profile,share:true,level:9,totalXP:999},a)).status,200);
  assert.deepEqual((await peers(b)).friends[0].profile,fresh);
  // Saving progress updates the summary at once. A title counts only once its quest is done.
  const save=(revision,progress)=>send('PUT','/api/progress',{username:'aaa',revision,progress},a);
  assert.equal((await save(0,stewart(2,{title:'견습 탐험가'}))).status,200);
  assert.deepEqual((await peers(b)).friends[0].profile,{...fresh,level:2,totalXP:35});
  assert.equal((await save(1,stewart(6,{title:'견습 탐험가'}))).status,200);
  assert.deepEqual((await peers(b)).friends[0].profile,{...fresh,title:'견습 탐험가',level:5,totalXP:119});
  assert.equal((await send('PUT','/api/profile',{...profile,level:9,totalXP:999},a)).data.profile.totalXP,119);
  assert.equal((await send('POST','/api/logout',{},c)).data.user,null);
  // The level cannot be hidden again.
  assert.equal((await send('DELETE','/api/profile',{},a)).status,410);
  assert.equal((await peers(b)).friends[0].profile.level,5);
  assert.equal((await to('DELETE','','bbb',a)).status,200);
  assert.deepEqual((await peers(b)).friends,[]);
  await request('bbb');
  assert.equal((await to('POST','/reject','aaa',b)).status,200);
  assert.deepEqual((await peers(a)).outgoing,[]);
  await request('bbb');
  assert.equal((await to('DELETE','/requests','bbb',a)).status,200);
  assert.deepEqual((await peers(b)).incoming,[]);
});

test('two simultaneous signups or friend requests create at most one row',async t=>{
  const {send,signup,invite}=await fixture(t);
  const signupBoth=await Promise.all([1,2].map(()=>send('POST','/api/signup',{username:'runner',password,invite:invite()})));
  assert.deepEqual(signupBoth.map(r=>r.status).sort(),[201,409]);
  const a=signupBoth.find(r=>r.status===201).cookie, b=(await signup('sender')).cookie;
  assert.equal((await send('PUT','/api/nickname',{nick:'달리기'},a)).status,200);
  const requests=await Promise.all([
    send('POST','/api/friends/by-nickname',{nick:'달리기'},b),
    send('POST','/api/friends/by-nickname',{nick:'sender'},a)
  ]);
  assert.deepEqual(requests.map(r=>r.status).sort(),[200,409]);
});

test('public site serves only release assets and enforces origin, format, size and auth quotas',async t=>{
  const {send,signup,invite}=await fixture(t);
  assert.equal((await send('GET','/api/health')).data.ok,true);
  const page=await send('GET','/');
  assert.match(page.raw,/Math Atlas/);
  assert.match(page.raw,/<html data-host="server" lang="ko">/,'the account server marks the page it serves');
  assert.equal(Number(page.headers['content-length']),Buffer.byteLength(page.raw));
  assert.equal((await send('GET','/server/storage.mjs')).status,404);
  assert.equal((await send('GET','/tests/fixture-progress.json')).status,404);
  const data={username:'sample',password,invite:invite()};
  assert.equal((await send('POST','/api/signup',data,'',{origin:'https://other.example'})).status,403);
  assert.equal((await send('POST','/api/signup',data,'',{host:'elsewhere.example'})).status,400);
  assert.equal((await send('POST','/api/signup',data,'',{'content-type':'text/plain'})).status,415);
  assert.equal((await send('POST','/api/signup',{...data,password:'x'.repeat(5000)})).status,413);
  assert.equal((await send('POST','/api/signup',{...data,password:'too short'})).status,400);
  const account=await signup('sample');
  for(let n=0;n<9;n++) assert.equal((await send('POST','/api/signup',data)).status,409);
  assert.equal((await send('POST','/api/signup',{username:'second',password,invite:invite()})).status,429);
  assert.equal((await send('GET','/api/session',undefined,account.cookie)).data.user.username,'sample');
});

test('public origins use HTTPS and databases live outside site assets',()=>{
  assert.throws(()=>createAtlasServer({database:':memory:',origin:'http://atlas.example.test'}),/HTTPS/);
  assert.throws(()=>createAtlasServer({database:new URL('../site/private.sqlite',import.meta.url).pathname,origin}),/outside/);
});

test('signup needs a live one-use invite, including during concurrent claims', async t => {
  const {send,signup,invite} = await fixture(t,':memory:','invite');
  const register = (username, token) => send('POST','/api/signup',{username,password,invite:token});
  assert.equal((await register('uninvited', undefined)).status, 400);
  assert.equal((await register('uninvited', '0'.repeat(64))).status, 403);
  await signup('taken');
  const token = invite();
  assert.equal((await register('taken', token)).status, 409);
  const results = await Promise.all(['new_alice','new_bob'].map(name => register(name, token)));
  assert.deepEqual(results.map(r => r.status).sort(), [201,403]);
  assert.equal((await register('reuse', token)).status, 403);
});

test('invites persist as digests and expire before redemption', async t => {
  const dir = await mkdtemp(join(tmpdir(),'atlas-invite-'));
  t.after(() => rm(dir,{recursive:true,force:true}));
  const path = join(dir,'users.sqlite');
  let f = await fixture(t,path);
  const stale = f.invite();
  await f.stop();
  const db = new DatabaseSync(path);
  assert.notEqual(db.prepare('SELECT digest FROM signup_invites').get().digest, stale);
  db.exec('UPDATE signup_invites SET expires=0');
  db.close();
  f = await fixture(t,path);
  const valid = f.invite();
  await f.stop();
  f = await fixture(t,path);
  assert.equal((await f.send('POST','/api/signup',{username:'expired',password,invite:stale})).status,403);
  assert.equal((await f.send('POST','/api/signup',{username:'invited',password,invite:valid})).status,201);
});

test('operators can open and close registration on the same database', async t => {
  const dir = await mkdtemp(join(tmpdir(),'atlas-registration-'));
  t.after(() => rm(dir,{recursive:true,force:true}));
  const path = join(dir,'accounts.sqlite');
  let f = await fixture(t,path);
  const credentials = {username:'walk_in',password};
  assert.equal((await f.send('GET','/api/session')).data.registrationMode,'public');
  assert.equal((await f.send('POST','/api/signup',credentials)).status,201);
  assert.equal((await f.send('POST','/api/signup',credentials)).status,409);
  await f.stop();
  f = await fixture(t,path,'invite');
  assert.equal((await f.send('POST','/api/signup',{username:'late',password})).status,400);
  assert.equal((await f.send('POST','/api/login',credentials)).status,200);
  assert.throws(() => createAtlasServer({database:':memory:',origin,registrationMode:'typo'}), /ATLAS_REGISTRATION/);
});

test('sign-up can check whether a username is free, case-insensitively and rate-limited',async t=>{
  const f=await fixture(t);
  assert.deepEqual((await f.send('POST','/api/username',{username:'Free_Name'})).data,{available:true});
  await f.signup('taken_name');
  assert.deepEqual((await f.send('POST','/api/username',{username:'TAKEN_name'})).data,{available:false});
  assert.equal((await f.send('POST','/api/username',{username:'no'})).status,400);
  assert.equal((await f.send('POST','/api/username',{username:'x_y_z',extra:1})).status,400);
  assert.equal((await f.send('POST','/api/username',{username:'cross_site'},'',{origin:'https://elsewhere.example'})).status,403);
  let limited;
  for (let i=0;i<130 && !limited;i++) if ((await f.send('POST','/api/username',{username:'probe_'+i})).status===429) limited=i;
  assert.ok(limited>=110,'name checks are limited per address, after '+limited);
});

test('the level ranking lists every player with a level, in XP order, with the caller\'s place',async t=>{
  const f=await fixture(t);
  const players={};
  // Levels come from each player's save. `ranked` from older pages is accepted and ignored.
  for (const [name,chapters,ranked] of [['rank_a',2,true],['rank_b',3,true],['rank_c',6,false],['rank_d',2,true],['rank_e',1,undefined]]) {
    players[name]=(await f.signup(name)).cookie;
    assert.equal((await f.send('PUT','/api/progress',{username:name,revision:0,progress:stewart(chapters)},players[name])).status,200);
    const data={nick:name.toUpperCase(),title:'',level:99,totalXP:99999,...(ranked===undefined?{}:{ranked})};
    assert.equal((await f.send('PUT','/api/profile',data,players[name])).status,200);
  }
  const quiet=(await f.signup('rank_f')).cookie;
  assert.equal((await f.send('GET','/api/ranking')).status,401);
  const view=(await f.send('GET','/api/ranking',undefined,players.rank_d)).data;
  assert.deepEqual(view.top.map(r=>[r.rank,r.username,r.level,r.totalXP]),
    [[1,'rank_c',5,119],[2,'rank_b',3,57],[3,'rank_a',2,35],[4,'rank_d',2,35],[5,'rank_e',1,15]]);
  assert.equal(view.total,5);
  assert.deepEqual([view.me.rank,view.me.username],[4,'rank_d']);
  assert.equal((await f.send('GET','/api/ranking',undefined,quiet)).data.me,null,'a player whose page has not sent a level yet has no place');
  await f.send('PUT','/api/profile',{nick:'A',title:'',level:10,totalXP:5000,ranked:false},players.rank_e);
  assert.equal((await f.send('GET','/api/ranking',undefined,players.rank_e)).data.me.rank,5,'numbers a page sends do not move it');
  await f.send('PUT','/api/progress',{username:'rank_a',revision:1,progress:stewart(8)},players.rank_a);
  assert.deepEqual((await f.send('GET','/api/ranking',undefined,players.rank_a)).data.me,{rank:1,username:'rank_a',nick:'rank_a',title:'',level:6,totalXP:159});
  assert.deepEqual(Object.keys((await f.send('GET','/api/session',undefined,players.rank_a)).data.profile).sort(),['level','nick','title','totalXP']);
  assert.equal((await f.send('PUT','/api/profile',{nick:'A',title:'',level:1,totalXP:0,ranked:'yes'},players.rank_a)).status,400);
  assert.equal((await f.send('DELETE','/api/profile',{},players.rank_b)).status,410);
  assert.equal((await f.send('GET','/api/ranking',undefined,players.rank_d)).data.total,5);
});

test('databases made before the ranking gain its column and rank their existing profiles',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'atlas-migrate-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const database=join(dir,'old.sqlite');
  const old=new DatabaseSync(database);
  old.exec(`CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, salt BLOB NOT NULL, password_hash BLOB NOT NULL) STRICT;
    CREATE TABLE profiles (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      nick TEXT NOT NULL, title TEXT NOT NULL, level INTEGER NOT NULL, total_xp INTEGER NOT NULL) STRICT;
    INSERT INTO users VALUES (1,'old_user',x'00',x'00'); INSERT INTO profiles VALUES (1,'Old','',4,400);`);
  old.close();
  const f=await fixture(t,database);
  const s=await f.signup('new_user');
  const view=(await f.send('GET','/api/ranking',undefined,s.cookie)).data;
  assert.deepEqual([view.top.map(r=>r.username),view.total,view.me],[['old_user'],1,null]);
  // A level stored before the server computed levels is recomputed from the save (here: none).
  assert.deepEqual([view.top[0].nick,view.top[0].level,view.top[0].totalXP],['Old',1,0]);
});

test('unique nicknames, pending requests survive a rename, profile writes cannot bypass 30 days',async t=>{
  const {send,signup,invite}=await fixture(t);
  const a=await signup('red1','수학 Alpha');
  assert.equal((await send('PUT','/api/nickname',{nick:'테스트'})).status,401);
  for(const nick of ['  ','\u200b','가'.repeat(21)]) assert.equal((await send('POST','/api/nickname',{nick})).status,400);
  const alias='  수학   ＡLPHA '.normalize('NFD');
  assert.equal((await send('POST','/api/nickname',{nick:alias})).data.available,false);
  const token=invite();
  const b=await send('POST','/api/signup',{username:'blue1',invite:token,password});
  assert.equal(b.status,201);
  assert.equal(b.data.user.nick,null);
  const claim=nick=>send('PUT','/api/nickname',{nick,previous:null},b.cookie);
  const duplicate=await claim(alias);
  assert.equal(duplicate.status,409);
  assert.match(duplicate.data.error,/사용할 수 없습니다/);
  assert.equal((await claim('파랑')).status,200);
  assert.equal((await claim('중복 탭')).status,409);
  const request=nick=>send('POST','/api/friends/by-nickname',{nick},b.cookie);
  assert.equal((await request('파랑')).status,400);
  assert.equal((await request('red1')).status,404);
  assert.equal((await request(alias)).data.outgoing[0].username,'red1');
  const change=nick=>send('PUT','/api/nickname',{nick},a.cookie);
  assert.equal((await change('파랑')).status,409);
  const start=Date.now();
  const rename=await change('빨강');
  assert.equal(rename.status,200);
  assert.ok(rename.data.user.nextChange>=start+30*86400000);
  assert.equal((await change('빨강')).data.user.nextChange,rename.data.user.nextChange);
  assert.equal((await change('다른 이름')).status,409);
  assert.equal((await send('POST','/api/friends/accept',{username:'blue1'},a.cookie)).status,200);
  await send('PUT','/api/profile',{...profile,share:true,ranked:true},a.cookie);
  assert.equal((await send('GET','/api/ranking',undefined,b.cookie)).data.top[0].nick,'빨강');
  const game={format:'math-atlas-progress',version:1,started:{},cleared:{},avatar:7};
  assert.equal((await send('PUT','/api/progress',{username:'red1',revision:0,progress:game},a.cookie)).status,200);
  const friend=(await send('GET','/api/friends',undefined,b.cookie)).data.friends[0];
  assert.equal(friend.avatar,7);
  assert.deepEqual(Object.keys(friend).sort(),['avatar','nick','profile','username']);
  // A chosen pixel character travels to friends; a malformed one is refused.
  assert.equal((await send('PUT','/api/progress',{username:'red1',revision:1,progress:{...game,look:'../x.png'}},a.cookie)).status,400);
  assert.equal((await send('PUT','/api/progress',{username:'red1',revision:1,progress:{...game,look:'curve-diver'}},a.cookie)).status,200);
  assert.equal((await send('GET','/api/friends',undefined,b.cookie)).data.friends[0].look,'curve-diver');
  assert.equal(friend.nick,'빨강');
  assert.equal(friend.profile.nick,'빨강');
  assert.equal((await send('DELETE','/api/profile',{},a.cookie)).status,410);
  assert.equal((await change('우회')).status,409);
  const pair=await Promise.all(['race1','race2'].map(async username=>{
    const {cookie}=await send('POST','/api/signup',{username,password});
    return send('PUT','/api/nickname',{nick:'단 하나',previous:null},cookie);
  }));
  assert.deepEqual(pair.map(r=>r.status).sort(),[200,409]);
});

test('nickname cooldown persists after restart and ends exactly at the stored deadline',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'atlas-nickname-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const database=join(dir,'users.sqlite');
  const first=await fixture(t,database);
  const {cookie}=await first.signup('persistent','첫 이름');
  const renamed=await first.send('PUT','/api/nickname',{nick:'두 번째'},cookie);
  assert.equal(renamed.status,200);
  await first.stop();

  // Bring the deadline into the lifetime of this synthetic session.
  const deadline=Date.now()+60000;
  const db=new DatabaseSync(database);
  try {
    assert.equal(db.prepare('SELECT next_change FROM account_names').get().next_change,renamed.data.user.nextChange);
    db.prepare('UPDATE account_names SET next_change=?').run(deadline);
  } finally { db.close(); }
  const second=await fixture(t,database);
  let now=deadline-1;
  t.mock.method(Date,'now',()=>now);
  const change=()=>second.send('PUT','/api/nickname',{nick:'세 번째',previous:'두 번째'},cookie);
  assert.equal((await change()).status,409);
  now=deadline;
  const result=await change();
  assert.equal(result.status,200);
  assert.equal(result.data.user.nextChange,deadline+30*86400000);
});

test('private saves survive restart, reject stale revisions, mixed accounts and invalid ledgers',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'atlas-save-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const database=join(dir,'users.sqlite');
  let f=await fixture(t,database);
  const a=await f.signup('save_a'), b=await f.signup('save_b');
  const read=c=>f.send('GET','/api/progress',undefined,c);
  const put=(data,c=a.cookie)=>f.send('PUT','/api/progress',data,c);
  const progress={format:'math-atlas-progress',version:1,started:{leon:true},cleared:{leon:{1:35}},
    bossWins:['field.calc'],relics:['armor.tutorial.0'],avatar:1,weapon:'chapter.calc',weapons:['chapter.calc']};
  const data={username:'save_a',revision:0,progress};
  assert.equal((await put({...data,progress:{...progress,relics:[42]}})).status,400);
  assert.equal((await read()).status,401);
  assert.equal((await put(data,b.cookie)).status,403);
  assert.equal((await put({...data,progress:{...progress,friends:[]}})).status,400);
  assert.equal((await put({...data,progress:{...progress,cleared:{leon:{1:-1}}}})).status,400);
  // Recently seen question IDs are optional, strings only and at most 1000.
  assert.equal((await put({...data,progress:{...progress,seen:[1]}})).status,400);
  assert.equal((await put({...data,progress:{...progress,seen:Array.from({length:1001},(_,i)=>'q'+i)}})).status,400);
  // Library study time is optional: days and books in ms, within bounds.
  for (const studyTime of [[],{days:{'2026-1-1':5}},{days:{'2026-12-01':-1}},{days:{'2026-12-01':86400001}},
    {books:{'Bad Book':5}},{weeks:{}},{days:Object.fromEntries(Array.from({length:401},(_,i)=>['2025-'+String(1+i%12).padStart(2,'0')+'-'+String(1+Math.floor(i/12)).padStart(2,'0'),1]))}])
    assert.equal((await put({...data,progress:{...progress,studyTime}})).status,400,JSON.stringify(studyTime).slice(0,80));
  assert.equal((await put(data)).data.revision,1);
  assert.equal((await put(data)).data.revision,1);
  assert.equal((await read(b.cookie)).data.progress,null);
  const update=avatar=>put({...data,revision:1,progress:{...progress,avatar}});
  assert.deepEqual((await Promise.all([update(2),update(3)])).map(r=>r.status).sort(),[200,409]);
  const saved=(await read(a.cookie)).data;
  assert.equal(saved.revision,2);
  assert.equal((await put(data)).status,409);
  assert.equal((await put({...data,progress:{...progress,title:'x'.repeat(524288)}})).status,413);
  // A long-running save (hundreds of cleared chapters) is far above the 4 KB limit of other requests.
  // A save with 900 cleared books and the full 1000 recently seen question IDs.
  const big={...progress,cleared:Object.fromEntries(Array.from({length:900},(_,i)=>['book'+i,{1:20,2:20}])),
    seen:Array.from({length:1000},(_,i)=>'calc.limits.question-'+i),
    studyTime:{days:{'2026-12-01':3600000},books:Object.fromEntries(Array.from({length:2000},(_,i)=>['book-'+i,60000]))}};
  assert.ok(JSON.stringify(big).length>16384);
  const large=await put({...data,revision:2,progress:big});
  assert.equal(large.status,200);
  assert.equal(large.data.revision,3);
  const savedLarge=(await read(a.cookie)).data;
  assert.deepEqual(savedLarge.progress.cleared,big.cleared);
  assert.deepEqual(savedLarge.progress.seen,big.seen);
  assert.deepEqual(savedLarge.progress.studyTime,big.studyTime);
  assert.ok(saved.revision<savedLarge.revision);
  await f.stop();
  f=await fixture(t,database);
  assert.deepEqual((await read(a.cookie)).data,savedLarge);
});

test('failed sign-ins from one address cannot lock the owner out from another',async t=>{
  const f=await fixture(t,':memory:',undefined,{trustedProxy:'127.0.0.1'});
  await f.signup('victim_name');
  const from=ip=>({'x-real-ip':ip});
  let limited=0;
  for (let i=0;i<25 && !limited;i++) {
    const r=await f.send('POST','/api/login',{username:'victim_name',password:'wrong password '+i},'',from('203.0.113.5'));
    if (r.status===429) limited=i; else assert.equal(r.status,401,r.raw);
  }
  assert.equal(limited,20,'guesses from one address are limited');
  const owner=await f.send('POST','/api/login',{username:'victim_name',password},'',from('198.51.100.7'));
  assert.ok(owner.status>=200 && owner.status<300 && owner.cookie,owner.raw);
});

test('nicknames that only look alike cannot be reserved twice',async t=>{
  const {send,signup,invite}=await fixture(t);
  await signup('look_a','ace');
  const b=await send('POST','/api/signup',{username:'look_b',invite:invite(),password});
  const claim=nick=>send('PUT','/api/nickname',{nick,previous:null},b.cookie);
  // Latin mixed with a Cyrillic "а" is refused outright.
  assert.equal((await send('POST','/api/nickname',{nick:'аdmin'})).status,400);
  assert.equal((await claim('аdmin')).status,400);
  // An all-Cyrillic "асе" reads as the Latin "ace" already taken.
  assert.equal((await send('POST','/api/nickname',{nick:'асе'})).data.available,false);
  assert.equal((await claim('асе')).status,409);
  // Other Greek letters and Hangul mixes stay allowed.
  assert.equal((await send('POST','/api/nickname',{nick:'πfan'})).data.available,true);
  assert.equal((await claim('수학 ACE 2')).status,200);
});

test('static files carry content tags so returning browsers get 304 instead of the whole file',async t=>{
  const {send}=await fixture(t);
  for (const path of ['/js/main.js','/','/style.css']) {
    const first=await send('GET',path);
    assert.equal(first.status,200);
    const tag=first.headers.etag;
    assert.match(tag,/^"[\w-]{27}"$/,path);
    assert.equal(first.headers['cache-control'],'no-cache');
    const again=await send('GET',path,undefined,'',{'if-none-match':tag});
    assert.equal(again.status,304,path);
    assert.equal(again.raw,'');
    assert.equal(again.headers.etag,tag);
    // A compressing proxy may forward a weakened or suffixed tag.
    assert.equal((await send('GET',path,undefined,'',{'if-none-match':'W/'+tag.slice(0,-1)+'-gzip"'})).status,304);
    assert.equal((await send('HEAD',path,undefined,'',{'if-none-match':tag})).status,304);
    assert.equal((await send('GET',path,undefined,'',{'if-none-match':'"stale"'})).status,200);
  }
  const page=await send('GET','/');
  assert.match(page.raw,/data-host="server"/);
  assert.notEqual(page.headers.etag,(await send('GET','/js/main.js')).headers.etag);
});

test('question banks are built in memory, and hashed or versioned files are kept by the browser',async t=>{
  const {send}=await fixture(t);
  const page=(await send('GET','/')).raw;
  // Every script and style is named with its content version.
  const manifestUrl=/src="(banks\/manifest\.js\?v=[\w-]{12})"/.exec(page)?.[1];
  assert.ok(manifestUrl,'the page names the bank manifest with a version');
  assert.match(page,/src="js\/main\.js\?v=[\w-]{12}"/);
  assert.match(page,/href="style\.css\?v=[\w-]{12}"/);
  const manifest=await send('GET','/'+manifestUrl);
  assert.equal(manifest.status,200);
  assert.equal(manifest.headers['cache-control'],'public, max-age=31536000, immutable');
  assert.match(manifest.headers['content-type'],/javascript/);
  // Without its version the manifest is revalidated like any other file.
  const plain=await send('GET','/banks/manifest.js');
  assert.equal(plain.headers['cache-control'],'no-cache');
  assert.equal((await send('GET','/banks/manifest.js',undefined,'',{'if-none-match':plain.headers.etag})).status,304);
  const chunk=/"(ko\/[\w-]+\.[0-9a-f]{10}\.js)"/.exec(manifest.raw)[1];
  const ko=await send('GET','/banks/'+chunk);
  assert.equal(ko.status,200);
  assert.equal(ko.headers['cache-control'],'public, max-age=31536000, immutable');
  assert.match(ko.raw,/^'use strict';MA\.banks\.chunk\(/);
  const script=await send('GET','/js/main.js?v='+/js\/main\.js\?v=([\w-]{12})/.exec(page)[1]);
  assert.equal(script.headers['cache-control'],'public, max-age=31536000, immutable');
  // A stale version gets the current file, revalidated.
  assert.equal((await send('GET','/js/main.js?v=000000000000')).headers['cache-control'],'no-cache');
  for (const path of ['/banks/ko/missing.0123456789.js','/banks/x/manifest.js','/questions/calculus.js','/banks/ko/'+chunk.slice(3).toUpperCase()])
    assert.equal((await send('GET',path)).status,404,path);
  assert.equal((await send('POST','/banks/manifest.js')).status,404);
});

test('the installable app: worker, app manifest and icons are served and never kept as immutable',async t=>{
  const {send}=await fixture(t);
  const page=(await send('GET','/')).raw;
  assert.match(page,/<link rel="manifest" href="app\.webmanifest">/);
  for (const [path,type] of [['/sw.js',/^application\/javascript/],['/app.webmanifest',/^application\/manifest\+json/],
    ['/icons/icon-192.png',/^image\/png$/],['/icons/icon-512.png',/^image\/png$/],['/icons/icon-maskable-512.png',/^image\/png$/],['/icons/apple-touch-icon.png',/^image\/png$/]]) {
    const response=await send('GET',path);
    assert.equal(response.status,200,path);
    assert.match(response.headers['content-type'],type,path);
    assert.equal(response.headers['cache-control'],'no-cache',path);
  }
  assert.equal(JSON.parse((await send('GET','/app.webmanifest')).raw).start_url,'./');
  // The book notes arrive after the map, from a prefetched file named with its version.
  const details=/href="(catalog-details\.js\?v=[\w-]{12})" id="catalogDetails"/.exec(page)?.[1];
  assert.ok(details,'the page prefetches the catalog details with a version');
  const got=await send('GET','/'+details);
  assert.equal(got.headers['cache-control'],'public, max-age=31536000, immutable');
  assert.match(got.raw,/^window\.CATALOG_DETAILS=\{"books":/);
  for (const path of ['/icons/missing.png','/icons/../sw.js.png','/sw.json']) assert.equal((await send('GET',path)).status,404,path);
});

test('deleting an account needs the password and removes every trace of it',async t=>{
  const {send,signup}=await fixture(t);
  const {cookie:a}=await signup('leaver','떠나는 탐험가'), {cookie:b}=await signup('stayer');
  const peers=async cookie=>(await send('GET','/api/friends',undefined,cookie)).data;
  assert.equal((await send('POST','/api/friends/by-nickname',{nick:'stayer'},a)).status,200);
  assert.equal((await send('POST','/api/friends/accept',{username:'leaver'},b)).status,200);
  assert.equal((await send('PUT','/api/profile',{...profile,nick:'떠나는 탐험가',share:true,ranked:true},a)).status,200);
  assert.equal((await send('PUT','/api/progress',{username:'leaver',revision:0,progress:{format:'math-atlas-progress',version:1,cleared:{stewart:{1:25}},started:{},avatar:0}},a)).status,200);
  assert.equal((await peers(b)).friends.length,1);
  // Not signed in, wrong password, or another site: nothing is deleted.
  assert.equal((await send('POST','/api/account/delete',{password})).status,401);
  assert.equal((await send('POST','/api/account/delete',{password:'wrong password 123'},a)).status,403);
  assert.equal((await send('POST','/api/account/delete',{password},a,{origin:'https://other.example'})).status,403);
  assert.equal((await send('GET','/api/session',undefined,a)).data.user.username,'leaver');
  const gone=await send('POST','/api/account/delete',{password},a);
  assert.equal(gone.status,200,gone.raw);
  assert.equal(gone.data.user,null);
  assert.match(gone.headers['set-cookie'][0],/Max-Age=0|Expires=Thu, 01 Jan 1970/i);
  assert.equal((await send('GET','/api/session',undefined,a)).data.user,null,'the old session no longer works');
  assert.equal((await send('GET','/api/progress',undefined,a)).status,401);
  assert.equal((await send('POST','/api/login',{username:'leaver',password})).status,401);
  assert.deepEqual(await peers(b),{friends:[],incoming:[],outgoing:[]},'friendships are removed');
  assert.equal((await send('GET','/api/ranking',undefined,b)).data.top.some(r=>r.nick==='떠나는 탐험가'),false);
  assert.deepEqual((await send('POST','/api/username',{username:'leaver'})).data,{available:true});
  assert.deepEqual((await send('POST','/api/nickname',{nick:'떠나는 탐험가'})).data,{available:true});
});
