// Shared library seats and presence against the real HTTP server and an in-memory database.
// Synthetic accounts only. Run: node --test server/library.test.mjs (Node 24)
import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { request } from 'node:http';
import { setTimeout as sleep } from 'node:timers/promises';
import { createAtlasServer } from './index.mjs';

const origin = 'https://atlas.example.test';
const host = new URL(origin).host;
const password = 'synthetic-library-pass-12';
const card = (over = {}) => ({ room: 'main', nick: '합성 독자', avatar: 2, level: 3, book: 'pugh', chapter: 4,
  friendRequests: false, paused: false, ...over });

async function fixture(t, library = {}) {
  const server = createAtlasServer({ database: ':memory:', origin, trustedProxy: '127.0.0.1', library: { sweep: 50, ...library } });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.listening ? server.close(resolve) : resolve()));
  const port = server.address().port;
  function send(method, path, data, cookie = '', headers = {}) {
    const text = data === undefined ? '' : JSON.stringify(data);
    return new Promise((resolve, reject) => {
      const req = request({ host: '127.0.0.1', port, path, method, headers: {
        host, origin, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(text), Cookie: cookie, ...headers,
      } }, res => {
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => {
          const raw = Buffer.concat(chunks).toString();
          resolve({ status: res.statusCode, raw, data: res.headers['content-type']?.startsWith('application/json') ? JSON.parse(raw) : null,
            cookie: res.headers['set-cookie']?.[0]?.split(';')[0] });
        });
      });
      req.on('error', reject);
      req.end(text);
    });
  }
  let address = 0;
  async function user(name) {
    // Each synthetic player signs up from its own documentation-range address (signup rate limit).
    const ip = '198.51.100.' + (++address % 250);
    const r = await send('POST', '/api/signup', { username: name, password }, '', { 'x-real-ip': ip });
    assert.equal(r.status, 201, r.raw);
    const cookie = r.cookie;
    assert.equal((await send('PUT','/api/nickname',{nick:'독자'+ip.split('.').at(-1)},cookie)).status,200);
    return {
      cookie,
      join: (over) => send('POST', '/api/library/join', card(over), cookie),
      post: (path, data) => send('POST', '/api/library/' + path, data, cookie),
      send: (method, path, data) => send(method, path, data, cookie),
    };
  }
  // A live event stream; collects parsed events and resolves waiters.
  function stream(cookie, conn, headers = {}) {
    const events = [];
    let waiters = [];
    const ready = new Promise((resolve, reject) => {
      const req = request({ host: '127.0.0.1', port, path: '/api/library/events?conn=' + conn, method: 'GET',
        headers: { host, Cookie: cookie, Accept: 'text/event-stream', ...headers } }, res => {
        let buffer = '';
        res.setEncoding('utf8');
        res.on('data', chunk => {
          buffer += chunk;
          let i;
          while ((i = buffer.indexOf('\n\n')) >= 0) {
            const block = buffer.slice(0, i); buffer = buffer.slice(i + 2);
            const ev = /^event: (.+)$/m.exec(block)?.[1], data = /^data: (.+)$/m.exec(block)?.[1];
            if (ev) { events.push({ event: ev, data: JSON.parse(data) }); waiters = waiters.filter(w => !w()); }
          }
        });
        res.on('end', () => { events.push({ event: 'end' }); waiters = waiters.filter(w => !w()); });
        resolve({ status: res.statusCode, res, req });
      });
      req.on('error', error => { if (error.code !== 'ECONNRESET') reject(error); });
      req.end();
    });
    const until = (test, ms = 3000) => new Promise((resolve, reject) => {
      const check = () => { const hit = events.findLast(test); if (hit) { resolve(hit); return true; } return false; };
      if (check()) return;
      waiters.push(check);
      setTimeout(() => reject(Error('Timed out; events: ' + JSON.stringify(events.map(e => e.event)))), ms);
    });
    return { ready, events, until, close: async () => (await ready).req.destroy() };
  }
  // Signup hashing admits four at a time, so accounts are made in small batches.
  async function users(names) {
    const out = [];
    for (let i = 0; i < names.length; i += 4) out.push(...await Promise.all(names.slice(i, i + 4).map(user)));
    return out;
  }
  return { server, send, user, users, stream };
}

test('every library route requires a signed-in account and a same-origin request', async t => {
  const f = await fixture(t);
  for (const path of ['join', 'heartbeat', 'update', 'chat', 'leave', 'friend']) {
    const r = await f.send('POST', '/api/library/' + path, { conn: '0'.repeat(32) });
    assert.equal(r.status, 401, path);
  }
  const events = await f.send('GET', '/api/library/events?conn=' + '0'.repeat(32));
  assert.equal(events.status, 401);
  const a = await f.user('lib_cross');
  const cross = await f.send('POST', '/api/library/join', card(), a.cookie, { origin: 'https://evil.example' });
  assert.equal(cross.status, 403);
  const joined = await a.join();
  const chat = await f.send('POST', '/api/library/chat', { conn: joined.data.conn, text: 'ping' }, a.cookie, { origin: 'https://evil.example' });
  assert.equal(chat.status, 403);
  const site = await f.send('GET', '/api/library/events?conn=' + joined.data.conn, undefined, a.cookie, { 'sec-fetch-site': 'cross-site' });
  assert.equal(site.status, 403);
  assert.equal((await f.send('GET', '/api/library/events?conn=' + 'f'.repeat(32), undefined, a.cookie)).status, 409);
});

test('simultaneous joins get distinct seats; a full room refuses; leaving frees a seat', async t => {
  const f = await fixture(t, { capacity: 3 });
  const users = await f.users(['lib_a', 'lib_b', 'lib_c', 'lib_d', 'lib_e']);
  const results = await Promise.all(users.map(u => u.join()));
  const ok = results.filter(r => r.status === 200), full = results.filter(r => r.status === 409);
  assert.equal(ok.length, 3);
  assert.equal(full.length, 2);
  for (const r of full) assert.equal(r.data.error, '도서관이 가득 찼어요. 잠시 후 다시 시도하세요.');
  const seats = ok.map(r => r.data.seat);
  assert.equal(new Set(seats).size, 3, 'no seat is given twice: ' + seats);
  for (const s of seats) assert.ok(s >= 0 && s < 3);
  const last = ok.at(-1).data;
  assert.equal(last.online, 3);
  assert.equal(last.capacity, 3);
  const leaver = users[results.indexOf(ok[0])];
  const left = await leaver.post('leave', { conn: ok[0].data.conn });
  assert.equal(left.data.left, true);
  const waiting = users[results.indexOf(full[0])];
  const retry = await waiting.join();
  assert.equal(retry.status, 200);
  assert.equal(retry.data.seat, ok[0].data.seat, 'the only vacant seat is reused');
});

test('many concurrent joins in a large room never share a seat', async t => {
  const f = await fixture(t, { capacity: 24 });
  const users = await f.users(Array.from({ length: 24 }, (_, i) => 'lib_many_' + i));
  const results = await Promise.all(users.map(u => u.join()));
  assert.ok(results.every(r => r.status === 200));
  assert.equal(new Set(results.map(r => r.data.seat)).size, 24);
  const extra = await f.user('lib_many_x');
  assert.equal((await extra.join()).status, 409);
});

test('presence shows only shared fields and is pushed to everyone in the room', async t => {
  const f = await fixture(t);
  const [a, b] = await f.users(['lib_alice', 'lib_bob']);
  // Alice's pixel character comes from her save; Bob has none and shows no look.
  assert.equal((await a.send('PUT', '/api/progress', { username: 'lib_alice', revision: 0,
    progress: { format: 'math-atlas-progress', version: 1, started: {}, cleared: {}, avatar: 0, look: 'curve-diver' } })).status, 200);
  const ja = (await a.join({ nick: '앨리스', level: null })).data;
  assert.equal(ja.seats.find(s => s.pid === ja.you).look, 'curve-diver');
  const sa = f.stream(a.cookie, ja.conn);
  assert.equal((await sa.ready).status, 200);
  await sa.until(e => e.event === 'state' && e.data.online === 1);
  const jb = (await b.join({ nick: '밥', book: null, chapter: 7, title: '대수 백과사전' })).data;
  const state = await sa.until(e => e.event === 'state' && e.data.online === 2);
  const raw = JSON.stringify(state.data);
  assert.ok(!raw.includes('lib_alice') && !raw.includes('lib_bob'), 'account names never appear');
  const bob = state.data.seats.find(s => s.pid === jb.you);
  assert.deepEqual(Object.keys(bob).sort(), ['avatar', 'book', 'chapter', 'friendRequests', 'level', 'ms', 'nick', 'pid', 'running', 'seat', 'title']);
  assert.equal(bob.title, '대수 백과사전');
  assert.equal(bob.book, null);
  assert.equal(bob.chapter, null, 'a chapter without its book is not shown');
  assert.equal(state.data.seats.find(s => s.pid === ja.you).level, null);
  assert.equal(state.data.you, ja.you);
  // A seat update cannot override the registered nickname.
  const upd = await b.post('update', { conn: jb.conn, book: 'kim-calc2', chapter: 2, nick: '밥2', avatar: 5, title: null });
  assert.equal(upd.status, 200, upd.raw);
  assert.equal(upd.data.seats.find(s => s.pid === jb.you).nick, bob.nick);
  assert.equal((await f.send('PUT','/api/nickname',{nick:'밥2'},b.cookie)).status,200);
  const changed = await sa.until(e => e.event === 'state' && e.data.seats.some(s => s.nick === '밥2'));
  const bob2 = changed.data.seats.find(s => s.pid === jb.you);
  assert.deepEqual([bob2.book, bob2.chapter, bob2.avatar], ['kim-calc2', 2, 5]);
  assert.equal(bob2.title, null);
  assert.equal((await b.post('update', { conn: jb.conn, title: 'x'.repeat(81) })).status, 400);
  await b.post('leave', { conn: jb.conn });
  await sa.until(e => e.event === 'state' && e.data.online === 1);
  await sa.close();
});

test('chat echoes plain text with the account nickname only to live seats in the same room', async t => {
  const f = await fixture(t, { rooms: { main: { capacity: 4 }, quiet: { capacity: 2 } } });
  const [a, b, c] = await f.users(['chat_a', 'chat_b', 'chat_c']);
  const ja = (await a.join({ nick: '별명', avatar: 255 })).data;
  assert.equal(ja.seats[0].avatar, 255);
  const jb = (await b.join()).data;
  const jc = (await c.join({ room: 'quiet' })).data;
  const sa = f.stream(a.cookie, ja.conn), sb = f.stream(b.cookie, jb.conn), sc = f.stream(c.cookie, jc.conn);
  await Promise.all([sa, sb, sc].map(s => s.until(e => e.event === 'state')));
  assert.equal((await f.send('PUT', '/api/nickname', { nick: '공부중' }, a.cookie)).status, 200);
  const text = '<b>φ: G → H</b> "준동형"';
  const start = Date.now();
  const r = await a.post('chat', { conn: ja.conn, text: '  ' + text + '  ' });
  assert.deepEqual(r.data, { ok: true });
  const [echo, received] = await Promise.all([sa, sb].map(s => s.until(e => e.event === 'chat')));
  assert.deepEqual(received.data, echo.data);
  const { at } = echo.data;
  assert.ok(Number.isInteger(at) && at >= start && at <= Date.now());
  assert.deepEqual(echo.data, { at, pid: ja.you, nick: '공부중', text });

  // Deliver a second event as a barrier, so the absence checks don't rely on network timing.
  await c.post('chat', { conn: jc.conn, text: 'quiet room' });
  await sc.until(e => e.event === 'chat' && e.data.text === 'quiet room');
  assert.deepEqual(sc.events.filter(e => e.event === 'chat').map(e => e.data.text), ['quiet room']);
  await sb.close();
  const resumed = f.stream(b.cookie, jb.conn);
  const state = await resumed.until(e => e.event === 'state');
  assert.ok(!JSON.stringify(state.data).includes('준동형'));
  const next = '📖'.repeat(200);
  assert.equal((await b.post('chat', { conn: jb.conn, text: next })).status, 200);
  for (const s of [sa, resumed]) await s.until(e => e.event === 'chat' && e.data.text === next);
  const messages = s => s.events.filter(e => e.event === 'chat').map(e => e.data.text);
  assert.deepEqual(messages(sa), [text, next]);
  assert.deepEqual(messages(resumed), [next], 'no replay after reconnect');
  await Promise.all([sa.close(), resumed.close(), sc.close()]);
});

test('chat rejects invalid messages, spoofed identities, stale seats and bursts', async t => {
  const f = await fixture(t);
  const [a, b] = await f.users(['chat_limit', 'chat_other']);
  const old = (await a.join({ avatar: 32 })).data;
  const { conn } = (await a.join()).data;
  const send = text => a.post('chat', { conn, text });
  for (const text of ['', '  ', null, 1, {}, [], '가'.repeat(201), 'line\nbreak', 'bad\u0000', 'bidi\u202e', '\ud800']) {
    assert.equal((await send(text)).status, 400, JSON.stringify(text));
  }
  for (const extra of [{ nick: '사칭' }, { room: 'main' }, { pid: old.you }, { at: 1 }]) {
    assert.equal((await a.post('chat', { conn, text: 'no', ...extra })).status, 400);
  }
  assert.equal((await a.post('chat', { conn: old.conn, text: 'stale' })).status, 409);
  assert.equal((await b.post('chat', { conn, text: 'no seat' })).status, 404);
  const other = (await b.join()).data;
  assert.equal((await b.post('chat', { conn, text: 'wrong seat' })).status, 409);
  for (let i = 0; i < 6; i++) assert.equal((await send('message ' + i)).status, 200);
  assert.equal((await send('slow down')).status, 429);
  assert.equal((await b.post('chat', { conn: other.conn, text: 'still here' })).status, 200);
  assert.equal((await a.post('heartbeat', { conn })).status, 200);
  const fresh = (await a.join()).data;
  assert.equal((await a.post('chat', { conn: fresh.conn, text: 'rejoined' })).status, 429);
  await a.post('leave', { conn: fresh.conn });
  assert.equal((await a.post('chat', { conn: fresh.conn, text: 'gone' })).status, 404);
});

test('expired seats cannot send or receive chat before the next sweep', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const f = await fixture(t, { lease: 30000, sweep: 60000 });
  const [a, b] = await f.users(['chat_expired', 'chat_active']);
  const ja = (await a.join()).data, jb = (await b.join()).data;
  const s = f.stream(a.cookie, ja.conn);
  await s.until(e => e.event === 'state');
  t.mock.timers.tick(20000);
  assert.equal((await b.post('heartbeat', { conn: jb.conn })).status, 200);
  t.mock.timers.tick(15000);
  assert.equal((await a.post('chat', { conn: ja.conn, text: 'expired' })).status, 404);
  assert.equal((await b.post('chat', { conn: jb.conn, text: 'active' })).status, 200);
  f.server.library.expire();
  await s.until(e => e.event === 'end');
  assert.ok(!s.events.some(e => e.event === 'chat'));
});

test('pause and resume stop and restart the shared session timer', async t => {
  const f = await fixture(t);
  const a = await f.user('lib_timer');
  const j = (await a.join()).data;
  await sleep(120);
  const paused = (await a.post('update', { conn: j.conn, paused: true })).data.seats[0];
  assert.equal(paused.running, false);
  assert.ok(paused.ms >= 100, 'time before the pause is kept: ' + paused.ms);
  await sleep(150);
  const still = (await a.post('update', { conn: j.conn, paused: true })).data.seats[0];
  assert.equal(still.ms, paused.ms, 'no time passes while paused');
  const resumed = (await a.post('update', { conn: j.conn, paused: false })).data.seats[0];
  assert.equal(resumed.running, true);
  await sleep(80);
  const later = (await a.post('update', { conn: j.conn, nick: '다시' })).data.seats[0];
  assert.ok(later.ms >= paused.ms + 60 && later.ms < paused.ms + 140, 'only resumed time is added: ' + later.ms);
});

test('refresh keeps the seat and timer; a second window replaces the first', async t => {
  const f = await fixture(t, { grace: 400, lease: 2000 });
  const a = await f.user('lib_twice');
  const first = (await a.join()).data;
  const s1 = f.stream(a.cookie, first.conn);
  await s1.until(e => e.event === 'state');
  await sleep(60);
  // Refresh: the stream drops, the page joins again within the grace period.
  await s1.close();
  await sleep(100);
  const again = (await a.join()).data;
  assert.equal(again.seat, first.seat);
  assert.equal(again.you, first.you);
  assert.equal(again.resumed, true);
  assert.ok(again.ms >= 50, 'session time carries over: ' + again.ms);
  assert.notEqual(again.conn, first.conn);
  const s2 = f.stream(a.cookie, again.conn);
  await s2.until(e => e.event === 'state');
  // The same account opens the library elsewhere: one seat, the newest window wins.
  const other = (await a.join()).data;
  assert.equal(other.seat, first.seat);
  assert.equal(other.online, 1);
  await s2.until(e => e.event === 'replaced');
  await s2.until(e => e.event === 'end');
  const stale = await a.post('heartbeat', { conn: again.conn });
  assert.equal(stale.status, 409);
  assert.equal(stale.data.error, '다른 창에서 도서관을 열었어요.');
  const staleLeave = await a.post('leave', { conn: again.conn });
  assert.equal(staleLeave.data.left, false, 'an old window cannot release the new window’s seat');
  assert.equal((await a.post('heartbeat', { conn: other.conn })).status, 200);
});

test('abnormal exits release the seat: closed stream after the grace period, silence after the lease', async t => {
  const f = await fixture(t, { grace: 200, lease: 600 });
  const [a, b, watcher] = await f.users(['lib_drop', 'lib_quiet', 'lib_watch']);
  const jw = (await watcher.join()).data;
  const sw = f.stream(watcher.cookie, jw.conn);
  const ja = (await a.join()).data;
  const sa = f.stream(a.cookie, ja.conn);
  await sa.until(e => e.event === 'state');
  await b.join();
  await sw.until(e => e.event === 'state' && e.data.online === 3);
  // a: the browser vanishes (stream torn down, no leave request).
  await sa.close();
  await sw.until(e => e.event === 'state' && e.data.online === 2 && !e.data.seats.some(s => s.pid === ja.you), 2000);
  // b: never opened a stream and stops sending heartbeats.
  await sw.until(e => e.event === 'state' && e.data.online === 1, 2000);
  const hb = await a.post('heartbeat', { conn: ja.conn });
  assert.equal(hb.status, 404);
  // The watcher keeps its seat with heartbeats.
  for (let i = 0; i < 4; i++) { await sleep(200); assert.equal((await watcher.post('heartbeat', { conn: jw.conn })).status, 200); }
  await sw.close();
});

test('malicious and malformed input is rejected or stored as plain text', async t => {
  const f = await fixture(t);
  const a = await f.user('lib_evil');
  const bad = [
    { nick: '' }, { nick: ' '.repeat(5) }, { nick: 'x'.repeat(21) }, { nick: 'a\u0000b' }, { nick: 'rtl‮evil' }, { nick: 5 },
    { avatar: -1 }, { avatar: 256 }, { avatar: 1.5 }, { avatar: '1' }, { level: 0 }, { level: '3' },
    { book: '../etc' }, { book: '<script>' }, { book: 'A' }, { book: 'x'.repeat(65) }, { chapter: -1 }, { chapter: 1000 },
    { friendRequests: 'yes' }, { paused: 1 }, { room: 'other' }, { room: '__proto__' }, { room: 'constructor' },
  ];
  for (const over of bad) {
    const r = await a.join(over);
    assert.equal(r.status, 400, JSON.stringify(over) + ' → ' + r.raw);
  }
  assert.equal((await f.send('POST', '/api/library/join', { ...card(), extra: 1 }, a.cookie)).status, 400);
  assert.equal((await f.send('POST', '/api/library/join', { ...card(), nick: 'x'.repeat(5000) }, a.cookie)).status, 413);
  const xss = '<img src=x onerror=alert(1)>';
  const tooLong = await a.join({ nick: xss });
  assert.equal(tooLong.status, 400, 'markup longer than 20 characters is refused');
  const short = '<b onclick=x>';
  const ok = await a.join({ nick: short });
  assert.equal(ok.status, 200);
  assert.notEqual(ok.data.seats[0].nick, short, 'a seat cannot override the account identity');
  const r = await f.send('POST', '/api/library/update', { conn: ok.data.conn, pid: 'x' }, a.cookie);
  assert.equal(r.status, 400, 'unknown update fields are refused');
});

test('library seat IDs can no longer create friendships, even with old preferences',async t=>{
  const f=await fixture(t);
  const [a,b]=await f.users(['lib_fa','lib_fb']);
  const ja=(await a.join()).data, jb=(await b.join({friendRequests:true})).data;
  assert.equal((await a.post('friend',{conn:ja.conn,pid:jb.you})).status,404);
  assert.deepEqual((await f.send('GET','/api/friends',undefined,b.cookie)).data.incoming,[]);
});

test('updates are rate limited because each one is pushed to the whole room', async t => {
  const f = await fixture(t);
  const a = await f.user('lib_spam');
  const j = (await a.join()).data;
  const statuses = [];
  for (let i = 0; i < 125; i++) statuses.push((await a.post('update', { conn: j.conn, chapter: i % 10 })).status);
  assert.equal(statuses.filter(s => s === 200).length, 120);
  assert.equal(statuses.at(-1), 429);
  assert.equal((await a.post('heartbeat', { conn: j.conn })).status, 200, 'heartbeats still keep the seat');
});

test('closing the server ends open event streams', async t => {
  const f = await fixture(t);
  const a = await f.user('lib_close');
  const j = (await a.join()).data;
  const s = f.stream(a.cookie, j.conn);
  await s.until(e => e.event === 'state');
  await new Promise(resolve => f.server.close(resolve));
  await s.until(e => e.event === 'end');
});

// Signing out must immediately revoke the existing SSE stream and release its seat.
test('logout revokes a live library stream and removes its seat', async t => {
  const f = await fixture(t);
  const a = await f.user('lib_logout');
  const joined = await a.join();
  assert.equal(joined.status, 200);
  const stream = f.stream(a.cookie, joined.data.conn);
  assert.equal((await stream.ready).status, 200);
  await stream.until(e => e.event === 'state');
  assert.equal((await f.send('POST', '/api/logout', {}, a.cookie)).status, 200);
  await stream.until(e => e.event === 'signed-out');
  await stream.until(e => e.event === 'end');
  assert.equal(f.server.library.snapshot('main').online, 0);
  assert.equal((await a.post('heartbeat', {conn:joined.data.conn})).status, 401);
});
