import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const DAY = 86400000;
export const SESSION_DAYS = 30;
// A session the player chose not to remember: a browser-session cookie, kept on the server for a day.
export const SHORT_SESSION_HOURS = 24;
const dummySalt = randomBytes(16);
const dummyKey = randomBytes(32);
const hash = value => createHash('sha256').update(value).digest('hex');

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function username(value) {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9_]{3,32}$/.test(value)) {
    throw new HttpError(400, '아이디는 영문, 숫자, 밑줄 3~32자로 입력하세요.');
  }
  return value.toLowerCase();
}

// Account identity is independent of opt-in profile sharing and local save files.
const NICK_PERIOD = 30 * DAY;
// Cyrillic and Greek letters that read as Latin ones (after lowercasing). Two nicknames
// with the same skeleton look alike, so only the first one can be reserved.
const LOOKALIKE = new Map([...'аaвbеeкkмmнhоoрpсcтtуyхxіiјjѕsԁdһhӏlԛqԝwүyαaβbεeζzηhιiκkμmνvοoρpτtυyχx'.matchAll(/../gu)]
  .map(([pair]) => [...pair]));
const skeleton = key => [...key].map(c => LOOKALIKE.get(c) ?? c).join('');
function nickname(value) {
  const bad = () => new HttpError(400, '닉네임은 보이는 글자 1~20자로 입력하세요.');
  if (typeof value !== 'string' || /[\p{C}\p{Default_Ignorable_Code_Point}\p{Zl}\p{Zp}]/u.test(value)) throw bad();
  const nick = value.normalize('NFKC').trim().replace(/ +/g, ' ');
  if (![...nick].length || [...nick].length > 20 || !/[\p{L}\p{N}\p{S}]/u.test(nick)) throw bad();
  const key = nick.toLowerCase().normalize('NFKC');
  if (/\p{Script=Latin}/u.test(nick) && [...key].some(c => LOOKALIKE.has(c)))
    throw new HttpError(400, '라틴 문자와 비슷하게 생긴 키릴·그리스 문자는 함께 쓸 수 없어요.');
  return {nick, key};
}

// `summary` turns a saved progress JSON text (or null) into {level, totalXP, title}; see levels.mjs.
// The ranking and friends see only what it computes, never numbers a page sends.
export function openStore(filename, registrationMode = 'public', summary = () => ({ level: 1, totalXP: 0, title: '' })) {
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA busy_timeout=5000;
    PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, salt BLOB NOT NULL, password_hash BLOB NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS game_saves (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      revision INTEGER NOT NULL, progress TEXT NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS account_names (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      nick TEXT NOT NULL, name_key TEXT NOT NULL UNIQUE, next_change INTEGER NOT NULL DEFAULT 0
    ) STRICT;
    CREATE TABLE IF NOT EXISTS signup_invites (
      digest TEXT PRIMARY KEY, expires INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessions (
      digest TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires);
    CREATE TABLE IF NOT EXISTS profiles (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      nick TEXT NOT NULL, title TEXT NOT NULL, level INTEGER NOT NULL, total_xp INTEGER NOT NULL,
      ranked INTEGER NOT NULL DEFAULT 0 CHECK (ranked IN (0,1))
    ) STRICT;
    CREATE TABLE IF NOT EXISTS ties (
      a INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, b INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      sender INTEGER NOT NULL REFERENCES users(id), accepted INTEGER NOT NULL DEFAULT 0 CHECK (accepted IN (0,1)),
      PRIMARY KEY(a,b), CHECK (a<b AND sender IN(a,b))
    ) STRICT;
    CREATE INDEX IF NOT EXISTS ties_by_b ON ties(b);
    CREATE TABLE IF NOT EXISTS limits (
      key TEXT PRIMARY KEY, expires INTEGER NOT NULL, used INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS limits_expiry ON limits(expires);
  `);
  // Databases made before the level ranking get its column. It is no longer read: every profile is ranked.
  if (!db.prepare('PRAGMA table_info(profiles)').all().some(c => c.name === 'ranked')) {
    db.exec('ALTER TABLE profiles ADD COLUMN ranked INTEGER NOT NULL DEFAULT 0 CHECK (ranked IN (0,1))');
  }
  db.exec('CREATE INDEX IF NOT EXISTS profiles_ranking ON profiles(ranked, total_xp DESC, level DESC)');
  db.exec('CREATE INDEX IF NOT EXISTS profiles_by_xp ON profiles(total_xp DESC, level DESC)');
  const sql = new Map();
  function stmt(statement) {
    if (!sql.has(statement)) sql.set(statement, db.prepare(statement));
    return sql.get(statement);
  }
  function tidy() {
    const now = Date.now();
    stmt('DELETE FROM signup_invites WHERE expires<=?').run(now);
    stmt('DELETE FROM limits WHERE expires<=?').run(now);
    stmt('DELETE FROM sessions WHERE expires<=?').run(now);
  }
  tidy();
  const maintenance = setInterval(tidy, 15 * 60000);
  maintenance.unref();

  function limit(key, max, period) {
    const now = Date.now();
    const used = stmt(`INSERT INTO limits VALUES (?, ?, 1) ON CONFLICT(key) DO UPDATE SET
      used=CASE WHEN expires<=? THEN 1 ELSE used+1 END,
      expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END
      RETURNING used`).get(hash(key), now + period, now, now).used;
    if (used > max) throw new HttpError(429, '요청이 많아요. 잠시 후 다시 시도하세요.');
  }
  let checking = 0;
  async function passwordKey(value, salt) {
    if (checking >= 4) throw new HttpError(503, '로그인이 혼잡해요. 잠시 후 다시 시도하세요.');
    checking++;
    try {
      return await derive(value, salt, 32, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
    } finally { checking--; }
  }
  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE');
    try { const result = fn(); db.exec('COMMIT'); return result; }
    catch (error) { db.exec('ROLLBACK'); throw error; }
  }
  function issueSession(userId, remember = false) {
    const token = randomBytes(32).toString('hex');
    stmt('INSERT INTO sessions VALUES (?, ?, ?)').run(hash(token), userId, Date.now() + (remember ? SESSION_DAYS * DAY : SHORT_SESSION_HOURS * 3600000));
    return token;
  }
  function getUser(token) {
    if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
    return stmt(`SELECT users.id, users.username, n.nick FROM sessions JOIN users ON users.id=sessions.user_id
      LEFT JOIN account_names n ON n.user_id=users.id
      WHERE sessions.digest=? AND expires>?`).get(hash(token), Date.now()) || null;
  }
  function logout(token) {
    if (token) stmt('DELETE FROM sessions WHERE digest=?').run(hash(token));
  }
  function issueInvite() {
    const token = randomBytes(32).toString('hex');
    stmt('INSERT INTO signup_invites(digest,expires) VALUES (?,?)').run(hash(token), Date.now() + 7 * DAY);
    return token;
  }
  async function authenticate(action, name, password, ip, previous, invite, remember = false) {
    limit('auth-ip:' + ip, 60, 15 * 60000);
    name = username(name);
    if (typeof password !== 'string' || [...password].length < 10 || [...password].length > 128) {
      throw new HttpError(400, '비밀번호는 10~128자로 입력하세요.');
    }
    if (action === 'signup') {
      limit('signup-ip:' + ip, 10, 60 * 60000);
      const invalid = () => new HttpError(403, '사용할 수 없는 초대 링크예요. 운영자에게 새 링크를 요청해 주세요.');
      let digest;
      if (registrationMode !== 'public' || invite !== undefined) {
        if (typeof invite !== 'string' || !/^[0-9a-f]{64}$/.test(invite)) throw invalid();
        digest = hash(invite);
        if (!stmt('SELECT 1 FROM signup_invites WHERE digest=? AND expires>?').get(digest, Date.now())) throw invalid();
      }
      const salt = randomBytes(16), key = await passwordKey(password, salt);
      return transaction(() => {
        if (digest) {
          const consumed = stmt('DELETE FROM signup_invites WHERE digest=? AND expires>?').run(digest, Date.now());
          if (!consumed.changes) throw invalid();
        }
        const row = stmt('INSERT INTO users(username,salt,password_hash) VALUES(?,?,?) ON CONFLICT(username) DO NOTHING RETURNING id')
          .get(name, salt, key);
        if (!row) throw new HttpError(409, '이미 사용 중인 아이디예요.');
        logout(previous);
        return issueSession(row.id, remember);
      });
    }
    // Count guesses per name and address together. A per-name cap alone let anyone lock
    // another player out; scrypt cost and the per-address cap above bound spread-out guessing.
    limit('login:' + name + '|' + ip, 20, 15 * 60000);
    const row = stmt('SELECT id,salt,password_hash FROM users WHERE username=?').get(name);
    const supplied = await passwordKey(password, row?.salt || dummySalt);
    if (!timingSafeEqual(supplied, row?.password_hash || dummyKey) || !row) {
      throw new HttpError(401, '아이디 또는 비밀번호를 확인하세요.');
    }
    return transaction(() => { logout(previous); return issueSession(row.id, remember); });
  }
  // Deleting the user row removes saves, names, sessions, profile, friendships and
  // library seats through ON DELETE CASCADE. The password is checked again first.
  async function deleteAccount(user, password, ip) {
    limit('delete:' + user.id, 10, 15 * 60000);
    limit('auth-ip:' + ip, 60, 15 * 60000);
    if (typeof password !== 'string' || [...password].length > 128) throw new HttpError(400, '비밀번호를 입력하세요.');
    const row = stmt('SELECT salt,password_hash FROM users WHERE id=?').get(user.id);
    if (!row) throw new HttpError(401, '로그인해 주세요.');
    const supplied = await passwordKey(password, row.salt);
    if (!timingSafeEqual(supplied, row.password_hash)) throw new HttpError(403, '비밀번호가 맞지 않아요.');
    transaction(() => { stmt('DELETE FROM users WHERE id=?').run(user.id); });
  }
  function progress(user) {
    const row=stmt('SELECT revision,progress FROM game_saves WHERE user_id=?').get(user.id);
    return {username:user.username,revision:row?.revision ?? 0,progress:row ? JSON.parse(row.progress) : null};
  }
  function saveProgress(user,{username,revision,progress:p}) {
    // Cookies can change in another tab while a request is waiting to be sent.
    if (username!==user.username || !user.nick) throw new HttpError(403,'계정을 확인해 주세요.');
    limit('save:'+user.id,240,60000);
    const record=o=>o && typeof o==='object' && !Array.isArray(o);
    const strings=a=>Array.isArray(a) && a.every(s=>typeof s==='string' && s.length<=200);
    // Library study time in ms: at most 400 days (a day holds at most 24 hours) and 2000 books.
    const times=(o,key,most,cap)=>record(o) && Object.keys(o).length<=most &&
      Object.entries(o).every(([k,v])=>key.test(k) && Number.isFinite(v) && v>=0 && v<=cap);
    const studyTime=t=>record(t) && Object.keys(t).every(k=>k==='days'||k==='books') &&
      times(t.days??{},/^\d{4}-\d\d-\d\d$/,400,86400000) && times(t.books??{},/^[a-z0-9][a-z0-9-]{0,63}$/,2000,1e12);
    const allowed=['format','version','cleared','started','announced','warned','title','last','tutorial',
      'bossWins','relics','weapons','weapon','purchases','armor','cloak','look','avatar','seen','studyTime'];
    if (!Number.isSafeInteger(revision) || revision<0 || !record(p) ||
        Object.keys(p).some(k=>!allowed.includes(k)) || p.format!=='math-atlas-progress' || p.version!==1 ||
        !record(p.cleared) || !Object.values(p.cleared).every(chapters=>record(chapters) &&
          Object.entries(chapters).every(([n,xp])=>/^\d+$/.test(n) && Number.isInteger(xp) && xp>=0 && xp<=100000)) ||
        !record(p.started) || !Object.values(p.started).every(v=>typeof v==='boolean') ||
        ['announced','warned','bossWins','relics','weapons','purchases'].some(k=>p[k]!=null && !strings(p[k])) ||
        ['title','last','weapon','armor','cloak'].some(k=>p[k]!=null && typeof p[k]!=='string') ||
        // The chosen pixel character (site/js/pixel-art.js), by its art ID.
        (p.look!=null && (typeof p.look!=='string' || !/^[a-z0-9-]{1,40}$/.test(p.look))) ||
        (p.tutorial!=null && p.tutorial!=='skipped') || !Number.isInteger(p.avatar) || p.avatar<0 || p.avatar>255 ||
        // Recently seen question IDs, so another device avoids repeating them.
        (p.seen!=null && (!strings(p.seen) || p.seen.length>1000)) ||
        (p.studyTime!=null && !studyTime(p.studyTime))) {
      throw new HttpError(400,'진행 기록을 확인해 주세요.');
    }
    const encoded=JSON.stringify(p);
    return transaction(()=>{
      const current=stmt('SELECT revision,progress FROM game_saves WHERE user_id=?').get(user.id);
      // A lost acknowledgement can be replayed without making another revision.
      if (current?.progress===encoded) return {revision:current.revision};
      if ((current?.revision ?? 0)!==revision) throw new HttpError(409,'다른 기기에서 진행 기록이 바뀌었어요.');
      stmt(`INSERT INTO game_saves VALUES (?,?,?) ON CONFLICT(user_id) DO UPDATE SET
        revision=excluded.revision,progress=excluded.progress`).run(user.id,revision+1,encoded);
      refreshProfile(user.id);
      return {revision:revision+1};
    });
  }
  function nicknameFree(value, ip) {
    limit('nickname-check-ip:' + ip, 120, 15 * 60000);
    const {key} = nickname(value);
    return !stmt('SELECT 1 FROM account_names WHERE name_key=?').get(key) && !lookalikeTaken(key);
  }
  function lookalikeTaken(key, id = null) {
    const target = skeleton(key);
    if (target === key && !/\p{Script=Latin}/u.test(key)) return false;
    return stmt('SELECT user_id, name_key FROM account_names').all()
      .some(row => row.user_id !== id && skeleton(row.name_key) === target);
  }
  // The cooldown check and the unique reservation run in one write transaction.
  function reserve(id, chosen, next) {
    if (stmt('SELECT 1 FROM account_names WHERE name_key=? AND user_id<>?').get(chosen.key,id) || lookalikeTaken(chosen.key,id))
      throw new HttpError(409, '이 닉네임은 사용할 수 없습니다.');
    stmt(`INSERT INTO account_names(user_id,nick,name_key,next_change) VALUES(?,?,?,?)
      ON CONFLICT(user_id) DO UPDATE SET nick=excluded.nick,name_key=excluded.name_key,next_change=excluded.next_change`)
      .run(id,chosen.nick,chosen.key,next);
  }
  function changeNickname(id, value, previous) {
    limit('rename:' + id, 30, 15 * 60000);
    const chosen = nickname(value);
    return transaction(() => {
      const old = stmt('SELECT nick, next_change FROM account_names WHERE user_id=?').get(id);
      if (old?.nick === chosen.nick) return;
      if (previous !== undefined && previous !== (old?.nick ?? null))
        throw new HttpError(409, '다른 창에서 닉네임을 변경했어요. 새로고침해 주세요.');
      const now = Date.now();
      if (old?.next_change > now) throw new HttpError(409, '닉네임은 변경 후 30일이 지나야 다시 바꿀 수 있어요.');
      reserve(id,chosen,old ? now + NICK_PERIOD : 0);
      stmt('UPDATE profiles SET nick=? WHERE user_id=?').run(chosen.nick,id);
    });
  }
  function profile(id) {
    return stmt('SELECT nick,title,level,total_xp AS totalXP FROM profiles WHERE user_id=?').get(id) ?? null;
  }
  function session(user) {
    if (!user) return {user:null,profile:null};
    const row = stmt('SELECT nick, next_change AS nextChange FROM account_names WHERE user_id=?').get(user.id);
    return {user:{username:user.username,nick:row?.nick ?? null,nextChange:row?.nextChange ?? 0},profile:profile(user.id)};
  }
  // Every player's study summary (nickname, title, level, total XP) is visible to their friends and in
  // the ranking. The server computes it from the player's saved progress whenever the save changes;
  // the level, XP and title a page sends are checked for shape and otherwise ignored, as are `ranked`
  // and `share` from older pages. Book and chapter progress stay private.
  function refreshProfile(id) {
    // Accounts from before nicknames keep the name their summary already shows.
    const nick = stmt('SELECT nick FROM account_names WHERE user_id=?').get(id)?.nick ??
      stmt('SELECT nick FROM profiles WHERE user_id=?').get(id)?.nick;
    if (!nick) return;
    const save = stmt('SELECT progress FROM game_saves WHERE user_id=?').get(id)?.progress ?? null;
    let computed;
    // A fault in the rules must not cost the player their save; the old summary stays until the next one.
    try { computed = summary(save) } catch (error) { console.error('Level summary failed', error?.message); return }
    const { level, totalXP, title } = computed;
    stmt(`INSERT INTO profiles VALUES (?,?,?,?,?,1) ON CONFLICT(user_id) DO UPDATE SET
      nick=excluded.nick,title=excluded.title,level=excluded.level,total_xp=excluded.total_xp,ranked=1`)
      .run(id,nick,title,level,totalXP);
  }
  // Recomputes every summary, for summaries from before this check and after a catalog change.
  function refreshProfiles() {
    const ids = stmt(`SELECT user_id AS id FROM profiles UNION
      SELECT user_id FROM account_names WHERE user_id IN (SELECT user_id FROM game_saves)`).all();
    transaction(() => { for (const { id } of ids) refreshProfile(id) });
    return ids.length;
  }
  function saveProfile(id, data) {
    const { nick, title, level, totalXP, ranked, share } = data;
    const valid = (s,min,max) => typeof s === 'string' && [...s.trim()].length >= min &&
      [...s].length <= max && !/[\u0000-\u001f\u007f]/u.test(s);
    if (!valid(nick,1,20) || !valid(title,0,80) || !Number.isInteger(level) || level<1 || level>1000000 ||
        !Number.isInteger(totalXP) || totalXP<0 || totalXP>1e9 || (ranked !== undefined && typeof ranked !== 'boolean') ||
        (share !== undefined && share !== true)) {
      throw new HttpError(400, '공유할 프로필 값을 확인하세요.');
    }
    const accountNick = stmt('SELECT nick FROM account_names WHERE user_id=?').get(id)?.nick;
    if (!accountNick) throw new HttpError(409, '닉네임을 설정해 주세요.');
    limit('profile:' + id, 240, 60 * 60000);
    refreshProfile(id);
  }
  // Whether a username is free, for the sign-up form. Rate-limited per address, like sign-in.
  function usernameFree(name, ip) {
    limit('name-check-ip:' + ip, 120, 15 * 60000);
    return !stmt('SELECT 1 FROM users WHERE username=?').get(username(name));
  }
  // The level ranking holds every player with a study summary. Ties go to the higher level, then by username.
  const RANK_ORDER = 'p.total_xp DESC, p.level DESC, u.username';
  function ranking(id) {
    limit('ranking:' + id, 240, 15 * 60000);
    const top = stmt(`SELECT u.username,p.nick,p.title,p.level,p.total_xp AS totalXP FROM profiles p
      JOIN users u ON u.id=p.user_id ORDER BY ${RANK_ORDER} LIMIT 50`).all()
      .map((row, i) => ({ rank: i + 1, ...row }));
    const total = stmt('SELECT COUNT(*) AS n FROM profiles').get().n;
    const mine = stmt(`SELECT u.username,p.nick,p.title,p.level,p.total_xp AS totalXP FROM profiles p
      JOIN users u ON u.id=p.user_id WHERE p.user_id=?`).get(id);
    let me = null;
    if (mine) {
      const ahead = stmt(`SELECT COUNT(*) AS n FROM profiles p JOIN users u ON u.id=p.user_id WHERE
        (p.total_xp>? OR (p.total_xp=? AND p.level>?) OR (p.total_xp=? AND p.level=? AND u.username<?))`)
        .get(mine.totalXP, mine.totalXP, mine.level, mine.totalXP, mine.level, mine.username).n;
      me = { rank: ahead + 1, ...mine };
    }
    return { top, total, me };
  }
  function friends(id) {
    const out = { friends: [], incoming: [], outgoing: [] };
    for (const row of stmt(`SELECT u.username, n.nick AS accountNick,
      COALESCE(json_extract(g.progress,'$.avatar'),0) AS avatar, json_extract(g.progress,'$.look') AS look, t.accepted, t.sender, p.nick,p.title,p.level,p.total_xp AS totalXP
      FROM ties t JOIN users u ON u.id=CASE WHEN t.a=? THEN t.b ELSE t.a END
      LEFT JOIN account_names n ON u.id=n.user_id
      LEFT JOIN game_saves g ON t.accepted=1 AND g.user_id=u.id
      LEFT JOIN profiles p ON t.accepted=1 AND p.user_id=u.id
      WHERE t.a=? OR t.b=? ORDER BY u.username`).all(id,id,id)) {
      const {username,nick,title,level,totalXP} = row;
      const person = {username, nick:row.accountNick};
      // `look` is the friend's chosen pixel character, when they have picked one.
      if (row.accepted) out.friends.push({ ...person, avatar:row.avatar, ...(row.look ? {look:row.look} : {}), profile: nick===null ? null : {nick,title,level,totalXP} });
      else out[row.sender===id?'outgoing':'incoming'].push(person);
    }
    return out;
  }
  function changeTie(id, targetName, action) {
    const byNick = action === 'request';
    const name = byNick ? nickname(targetName).key : username(targetName);
    if (action === 'request') limit('friend-request:' + id, 40, 60 * 60000);
    return transaction(() => {
      const other = byNick ? stmt('SELECT user_id AS id FROM account_names WHERE name_key=?').get(name)
        : stmt('SELECT id FROM users WHERE username=?').get(name);
      if (!other && byNick) throw new HttpError(404, '해당 닉네임을 찾을 수 없어요.');
      if (!other) throw new HttpError(404, '해당 아이디를 찾을 수 없어요.');
      if (id === other.id) throw new HttpError(400, '다른 사용자의 닉네임을 입력하세요.');
      const a = Math.min(id,other.id), b = Math.max(id,other.id);
      const tie = stmt('SELECT accepted,sender FROM ties WHERE a=? AND b=?').get(a,b);
      switch (action) {
        case 'request':
          if (tie?.accepted || (tie && tie.sender!==id)) throw new HttpError(409, '친구 목록과 받은 요청을 확인하세요.');
          if (!tie) stmt('INSERT INTO ties(a,b,sender) VALUES(?,?,?)').run(a,b,id);
          break;
        case 'accept':
        case 'reject':
          if (!tie || tie.accepted || tie.sender===id) throw new HttpError(409, '받은 요청이 없어요.');
          if (action==='accept') stmt('UPDATE ties SET accepted=1 WHERE a=? AND b=?').run(a,b);
          else stmt('DELETE FROM ties WHERE a=? AND b=?').run(a,b);
          break;
        case 'cancel':
          if (!tie || tie.accepted || tie.sender!==id) throw new HttpError(409, '보낸 요청이 없어요.');
          stmt('DELETE FROM ties WHERE a=? AND b=?').run(a,b);
          break;
        case 'remove':
          if (!tie?.accepted) throw new HttpError(409, '친구 상태를 확인하세요.');
          stmt('DELETE FROM ties WHERE a=? AND b=?').run(a,b);
          break;
        default: throw new Error('Unknown friendship action');
      }
      return friends(id);
    });
  }
  const closing = [];
  return { deleteAccount, progress, saveProgress, issueInvite, authenticate, getUser, logout, session, saveProfile, refreshProfiles, friends, changeTie, usernameFree, nicknameFree, changeNickname, ranking,
    // Shared with server/library.mjs, which keeps its seats in the same database.
    db, stmt, transaction, limit, onClose: fn => closing.push(fn),
    close() { clearInterval(maintenance); for (const fn of closing) fn(); db.close(); } };
}
