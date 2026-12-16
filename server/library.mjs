// Shared study library: server-authoritative seats in SQLite and live presence over
// Server-Sent Events. Clients act with ordinary same-origin POST requests, so the account
// cookie, Origin check, body limits and rate limits of the account API apply unchanged.
//
// A seat is a lease. Joining assigns a random vacant seat inside one IMMEDIATE transaction;
// UNIQUE(user_id) and PRIMARY KEY(room, seat) make a double assignment impossible even if two
// processes shared the database. Heartbeats and an open event stream extend the lease; a closed
// stream shortens it to a grace period so a page refresh can reclaim the same seat. A sweep
// releases expired seats and tells everyone in the room.
import { randomBytes, randomInt } from 'node:crypto';
import { HttpError } from './storage.mjs';

// One room for now. Later rooms (friends-only, per field, study groups) add entries here and,
// if needed, an access rule checked in join().
export const ROOMS = Object.freeze({ main: Object.freeze({ capacity: 24 }) });

const NICK_BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/u;
const BOOK = /^[a-z0-9][a-z0-9-]{0,63}$/;
const CONN = /^[0-9a-f]{32}$/;
const LOOK = /^[a-z0-9-]{1,40}$/;
const PROFILE_KEYS = ['nick', 'avatar', 'level', 'book', 'chapter', 'friendRequests', 'paused', 'title'];

function check(ok, message = '도서관 요청 값을 확인하세요.') {
  if (!ok) throw new HttpError(400, message);
}
// Validates the presence card a player chose to show. Anything not shared arrives as null.
function card(data, partial) {
  const out = {};
  const has = key => Object.hasOwn(data, key);
  if (!partial || has('nick')) {
    const nick = data.nick;
    check(typeof nick === 'string' && !NICK_BAD.test(nick) && [...nick.trim()].length >= 1 && [...nick].length <= 20,
      '닉네임은 1~20자로 입력하세요.');
    out.nick = nick.trim();
  }
  if (!partial || has('title')) {
    const title = data.title ?? null;
    check(title === null || (typeof title === 'string' && !NICK_BAD.test(title) && [...title].length <= 80));
    out.title = title;
  }
  if (!partial || has('avatar')) { check(Number.isInteger(data.avatar) && data.avatar >= 0 && data.avatar < 256); out.avatar = data.avatar; }
  if (!partial || has('level')) {
    check(data.level === null || (Number.isInteger(data.level) && data.level >= 1 && data.level <= 1000000));
    out.level = data.level;
  }
  if (!partial || has('book')) { check(data.book === null || (typeof data.book === 'string' && BOOK.test(data.book))); out.book = data.book; }
  if (!partial || has('chapter')) {
    check(data.chapter === null || (Number.isInteger(data.chapter) && data.chapter >= 0 && data.chapter <= 999));
    out.chapter = data.chapter;
  }
  if ('book' in out && out.book === null && 'chapter' in out) out.chapter = null;
  for (const key of ['friendRequests', 'paused']) {
    if (!partial || has(key)) { check(typeof data[key] === 'boolean'); out[key] = data[key]; }
  }
  return out;
}

export function openLibrary(store, options = {}) {
  const rooms = options.rooms || ROOMS;
  if (options.capacity !== undefined && !(Number.isInteger(options.capacity) && options.capacity >= 1 && options.capacity <= 200)) {
    throw Error('ATLAS_LIBRARY_SEATS must be a whole number from 1 to 200.');
  }
  const capacityOf = room => options.capacity ?? rooms[room].capacity;
  const LEASE = options.lease ?? 45000;     // without a heartbeat or stream for this long, a seat is freed
  const GRACE = options.grace ?? 30000;     // after the event stream closes (refresh, lost network)
  const PING = options.ping ?? 15000;       // keeps proxies from closing idle streams
  const SWEEP = options.sweep ?? 5000;
  const { db, stmt, transaction, limit } = store;
  db.exec(`
    CREATE TABLE IF NOT EXISTS library_seats (
      room TEXT NOT NULL, seat INTEGER NOT NULL,
      user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
      pid TEXT NOT NULL UNIQUE, conn TEXT NOT NULL,
      nick TEXT NOT NULL, avatar INTEGER NOT NULL, level INTEGER, book TEXT, chapter INTEGER,
      friend_requests INTEGER NOT NULL CHECK (friend_requests IN (0,1)),
      joined INTEGER NOT NULL, studied_ms INTEGER NOT NULL, active_since INTEGER, lease INTEGER NOT NULL,
      PRIMARY KEY (room, seat)
    ) STRICT;
    CREATE INDEX IF NOT EXISTS library_seats_lease ON library_seats(lease);
  `);
  if (!stmt('PRAGMA table_info(library_seats)').all().some(c => c.name === 'title'))
    db.exec('ALTER TABLE library_seats ADD COLUMN title TEXT');
  // Seats left by a previous process get one grace period for their players to reconnect.
  stmt('UPDATE library_seats SET lease=MIN(lease, ?)').run(Date.now() + GRACE);

  const streams = new Map(); // user id → { res, conn, room, pid }
  let closed = false;
  const dirty = new Set();
  let flushing = null;

  const roomOf = value => {
    check(typeof value === 'string' && Object.hasOwn(rooms, value), '열람실을 찾을 수 없어요.');
    return value;
  };
  function send(res, event, data) {
    if (!res.writableEnded) res.write('event: ' + event + '\ndata: ' + JSON.stringify(data) + '\n\n');
  }
  function endStream(userId, event, data) {
    const s = streams.get(userId);
    if (!s) return;
    streams.delete(userId);
    if (event) send(s.res, event, data || {});
    s.res.end();
  }
  // Public view of a room: only what each player chose to show, never account names or ids.
  function snapshot(room) {
    const now = Date.now();
    // The pixel character comes from the player's own save, so a seat cannot claim another one.
    const seats = stmt(`SELECT s.seat,s.pid,s.nick,s.avatar,s.level,s.book,s.chapter,s.title,s.friend_requests,s.studied_ms,s.active_since,
      json_extract(g.progress,'$.look') AS look
      FROM library_seats s LEFT JOIN game_saves g ON g.user_id=s.user_id WHERE s.room=? AND s.lease>? ORDER BY s.seat`).all(room, now).map(r => ({
      seat: r.seat, pid: r.pid, nick: r.nick, avatar: r.avatar, ...(typeof r.look === 'string' && LOOK.test(r.look) ? { look: r.look } : {}),
      level: r.level, book: r.book, chapter: r.chapter, title: r.title,
      friendRequests: r.friend_requests === 1, running: r.active_since !== null,
      ms: r.studied_ms + (r.active_since === null ? 0 : Math.max(0, now - r.active_since)),
    }));
    return { room, capacity: capacityOf(room), online: seats.length, at: now, seats };
  }
  // An SSE request can outlive its session cookie. Revalidate before broadcasting and on sweeps.
  function revokeInvalidStreams() {
    for (const [uid, s] of streams) if (!s.authorized()) {
      const gone = stmt('DELETE FROM library_seats WHERE user_id=? AND conn=? RETURNING room').get(uid, s.conn);
      endStream(uid, 'signed-out');
      if (gone) changed(gone.room);
    }
  }
  function flush() {
    flushing = null;
    if (closed) return;
    revokeInvalidStreams();
    for (const room of dirty) {
      const snap = snapshot(room);
      for (const s of streams.values()) if (s.room === room) send(s.res, 'state', { ...snap, you: s.pid });
    }
    dirty.clear();
  }
  function changed(room) {
    dirty.add(room);
    flushing ??= setImmediate(flush);
  }
  function expire() {
    revokeInvalidStreams();
    const gone = stmt('DELETE FROM library_seats WHERE lease<=? RETURNING user_id, room, conn').all(Date.now());
    for (const g of gone) {
      const s = streams.get(g.user_id);
      if (s && s.conn === g.conn) endStream(g.user_id, 'expired');
      changed(g.room);
    }
  }
  const sweeper = setInterval(expire, SWEEP);
  sweeper.unref();
  const pinger = setInterval(() => { for (const s of streams.values()) if (!s.res.writableEnded) s.res.write(': ping\n\n'); }, PING);
  pinger.unref();

  function mine(userId, conn) {
    check(typeof conn === 'string' && CONN.test(conn));
    const row = stmt('SELECT room,conn,pid,active_since FROM library_seats WHERE user_id=? AND lease>?').get(userId, Date.now());
    if (!row) throw new HttpError(404, '도서관 자리가 해제됐어요. 다시 입장하세요.');
    if (row.conn !== conn) throw new HttpError(409, '다른 창에서 도서관을 열었어요.');
    return row;
  }
  function timing(row, paused, now) {
    // Returns the SQL assignments for pausing or resuming the seat's session timer.
    if (paused && row.active_since !== null) return { studied: now - row.active_since, active: null };
    if (!paused && row.active_since === null) return { studied: 0, active: now };
    return { studied: 0, active: row.active_since };
  }

  function rename(id, nick) {
    const row = stmt('UPDATE library_seats SET nick=? WHERE user_id=? RETURNING room').get(nick,id);
    if (row) changed(row.room);
  }
  function join(user, data) {
    const room = roomOf(data.room);
    const c = card(data, false);
    if (!user.nick) throw new HttpError(409, '닉네임을 설정해 주세요.');
    c.nick = user.nick;
    limit('library-join:' + user.id, 120, 10 * 60000);
    expire();
    const now = Date.now(), conn = randomBytes(16).toString('hex');
    const result = transaction(() => {
      const old = stmt('SELECT room,seat,pid,studied_ms,active_since FROM library_seats WHERE user_id=?').get(user.id);
      if (old && old.room === room) {
        // Same player again (refresh, reconnect or another tab): keep the seat and its timer.
        const t = timing(old, c.paused, now);
        stmt(`UPDATE library_seats SET conn=?,nick=?,avatar=?,level=?,book=?,chapter=?,title=?,friend_requests=?,
          studied_ms=studied_ms+?,active_since=?,lease=? WHERE user_id=?`)
          .run(conn, c.nick, c.avatar, c.level, c.book, c.chapter, c.title, c.friendRequests ? 1 : 0, t.studied, t.active, now + LEASE, user.id);
        return { seat: old.seat, pid: old.pid, resumed: true,
          ms: old.studied_ms + t.studied + (t.active === null ? 0 : now - t.active) };
      }
      if (old) { stmt('DELETE FROM library_seats WHERE user_id=?').run(user.id); changed(old.room); }
      const taken = new Set(stmt('SELECT seat FROM library_seats WHERE room=?').all(room).map(r => r.seat));
      const free = [];
      for (let i = 0; i < capacityOf(room); i++) if (!taken.has(i)) free.push(i);
      if (!free.length) throw new HttpError(409, '도서관이 가득 찼어요. 잠시 후 다시 시도하세요.');
      const seat = free[randomInt(free.length)], pid = randomBytes(8).toString('hex');
      stmt(`INSERT INTO library_seats(room,seat,user_id,pid,conn,nick,avatar,level,book,chapter,title,friend_requests,joined,studied_ms,active_since,lease)
        VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,0,?,?)`)
        .run(room, seat, user.id, pid, conn, c.nick, c.avatar, c.level, c.book, c.chapter, c.title, c.friendRequests ? 1 : 0, now, c.paused ? null : now, now + LEASE);
      return { seat, pid, resumed: false, ms: 0 };
    });
    const previous = streams.get(user.id);
    if (previous) endStream(user.id, 'replaced');
    changed(room);
    return { room, conn, seat: result.seat, you: result.pid, resumed: result.resumed, heartbeat: Math.floor(LEASE / 3),
      ms: result.ms, ...snapshotFor(room, result.pid) };
  }
  function snapshotFor(room, pid) {
    const { capacity, online, at, seats } = snapshot(room);
    return { capacity, online, at, seats, you: pid };
  }

  function heartbeat(user, data) {
    const row = mine(user.id, data.conn);
    stmt('UPDATE library_seats SET lease=? WHERE user_id=?').run(Date.now() + LEASE, user.id);
    return { ok: true, online: snapshot(row.room).online };
  }
  function update(user, data) {
    const row = mine(user.id, data.conn);
    // Every update is pushed to the whole room, so a client cannot make the room busy for others.
    limit('library-update:' + user.id, 120, 60000);
    const c = card(data, true);
    if ('nick' in c) c.nick = user.nick;
    const now = Date.now();
    const sets = [], args = [];
    for (const [key, column] of [['nick', 'nick'], ['avatar', 'avatar'], ['level', 'level'], ['book', 'book'], ['chapter', 'chapter'], ['title', 'title']]) {
      if (key in c) { sets.push(column + '=?'); args.push(c[key]); }
    }
    if ('friendRequests' in c) { sets.push('friend_requests=?'); args.push(c.friendRequests ? 1 : 0); }
    if ('paused' in c) {
      const t = timing(row, c.paused, now);
      sets.push('studied_ms=studied_ms+?', 'active_since=?'); args.push(t.studied, t.active);
    }
    sets.push('lease=?'); args.push(now + LEASE);
    stmt('UPDATE library_seats SET ' + sets.join(',') + ' WHERE user_id=? AND conn=?').run(...args, user.id, data.conn);
    changed(row.room);
    return snapshotFor(row.room, row.pid);
  }
  function chat(user, { conn, text }) {
    const row = mine(user.id, conn);
    check(typeof text === 'string' && text.isWellFormed() && !NICK_BAD.test(text) &&
      text.trim().length > 0 && [...text].length <= 200, '채팅은 한 줄에 1~200자로 입력하세요.');
    limit('library-chat:' + user.id, 6, 10000);
    const at = Date.now();
    const message = { pid: row.pid, nick: user.nick, text: text.trim(), at };
    // Live only. A stream can outlive its seat or account session between sweeps.
    const seats = stmt('SELECT user_id,conn FROM library_seats WHERE room=? AND lease>?').all(row.room, at);
    for (const seat of seats) {
      const s = streams.get(seat.user_id);
      if (s && s.room === row.room && s.conn === seat.conn && s.authorized()) send(s.res, 'chat', message);
    }
    return { ok: true };
  }
  function leave(user, data) {
    check(typeof data.conn === 'string' && CONN.test(data.conn));
    const gone = stmt('DELETE FROM library_seats WHERE user_id=? AND conn=? RETURNING room,studied_ms,active_since').get(user.id, data.conn);
    const s = streams.get(user.id);
    if (s && s.conn === data.conn) endStream(user.id);
    if (!gone) return { left: false };
    changed(gone.room);
    return { left: true, ms: gone.studied_ms + (gone.active_since === null ? 0 : Date.now() - gone.active_since) };
  }
  // GET /api/library/events?conn=…: the live room for the player holding that connection.
  function events(req, res, user, url, authorized) {
    const conn = url.searchParams.get('conn');
    if (typeof conn !== 'string' || !CONN.test(conn)) throw new HttpError(400, '도서관 요청 값을 확인하세요.');
    const row = mine(user.id, conn);
    stmt('UPDATE library_seats SET lease=? WHERE user_id=?').run(Date.now() + LEASE, user.id);
    const old = streams.get(user.id);
    if (old) { streams.delete(user.id); old.res.end(); }
    res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store',
      'X-Accel-Buffering': 'no', Connection: 'keep-alive' });
    res.write('retry: 3000\n\n');
    const entry = { res, conn, room: row.room, pid: row.pid, authorized };
    streams.set(user.id, entry);
    send(res, 'state', { ...snapshot(row.room), you: row.pid });
    req.socket.setKeepAlive(true, 10000);
    res.on('close', () => {
      // A superseded stream with the same conn must not shorten its replacement's lease.
      const current = streams.get(user.id);
      if (current && current !== entry) return;
      if (current === entry) streams.delete(user.id);
      if (closed) return;
      // Lost stream: keep the seat only for the grace period unless the player reconnects.
      stmt('UPDATE library_seats SET lease=MIN(lease, ?) WHERE user_id=? AND conn=?').run(Date.now() + GRACE, user.id, conn);
    });
  }

  function closeAll() {
    for (const id of [...streams.keys()]) endStream(id, 'closing');
  }
  store.onClose(() => { closed = true; clearInterval(sweeper); clearInterval(pinger); if (flushing) clearImmediate(flushing); closeAll(); });
  return { rename, join, heartbeat, update, chat, leave, events, snapshot, expire, closeAll, revokeInvalidStreams,
    streams: () => streams.size, rooms: Object.keys(rooms), KEYS: PROFILE_KEYS };
}
