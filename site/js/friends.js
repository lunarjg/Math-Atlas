// Friends without a server: a local profile, friend cards exchanged as share codes, and the
// comparisons, map marks and social quests built from them. The data model (profile, card,
// friends list) is separate from the transport (share codes today, maybe a backend later).
'use strict';
MA.friends = (() => {
  const t = (ko, en) => MA.lang.t(ko, en);
  const { strHash } = MA.util;
  const PREFIX = 'MA1.', MAX_CODE = 16 * 1024, MAX_JSON = 96 * 1024;
  const COLORS = ['#a8321e', '#2f5d7a', '#4f6f2a', '#8a5a1e', '#6a3f7a', '#1f6f6a', '#9a4a6a', '#5a5a2a'];

  // ---- avatars: 12×14 sprites in ink with a few faded tints ----
  const FACE = ['...kffffk...', '..kfkffkfk..', '..kffffffk..', '...kfrrfk...', '....kkkk....', '..kkooookk..', '.kooooooook.', 'koooooooooo k'.replace(' ', ''), 'kkkkkkkkkkkk'];
  const HATS = [
    ['scribe', '필경사', ['....kkkk....', '...kooook...', '..koooooook.', '..kook..ook.', '..ko......k.'], 0x8a6a4a],
    ['knight', '기사', ['.....kk.....', '...kkbbkk...', '..kbbbbbbk..', '..kbkkkkbk..', '..kb....bk..'], 0x6a7a80],
    ['monk', '수도사', ['............', '....kkkk....', '...kffffk...', '..kooffook..', '..ko....ok..'], 0x7a5a3a],
    ['cartographer', '지도 제작자', ['............', '....kkkk....', '...kgggok...', 'kkkkkkkkkkkk', '...k....k...'], 0x4f6f2a],
    ['astronomer', '천문학자', ['.....kk.....', '....kgbk....', '...kbbgbk...', '..kbgbbbbk..', '..kkkkkkkk..'], 0x2f4f7a],
    ['alchemist', '연금술사', ['....kkkk....', '...kooook...', '..kwwkkwwk..', '..kwwkkwwk..', '..k......k..'], 0x5a3f6a],
    ['sailor', '항해사', ['............', '.kk......kk.', '.kokkkkkkok.', '..kooooook..', '...kkkkkk...'], 0x2f5d7a],
    ['merchant', '상인', ['....kkkk....', '..kkggggkk..', '.kgggrrgggk.', '..kkggggkk..', '...k....k...'], 0x9a6a2a],
    ['scholar', '학자', ['............', 'kkkkkkkkkkkk', '.kkkkkkkkkr.', '...kkkkkk.r.', '...k....k...'], 0x3b2412],
    ['bard', '음유시인', ['.........r..', '....kkkkrr..', '..kkoooook..', '.kooooooook.', '..kkkkkkkk..'], 0x8a3a4a],
    ['queen', '여왕', ['............', '..g..g..g...', '..gkggkggk..', '..gggrgggg..', '..kkkkkkkk..'], 0xa8321e],
    ['wizard', '마법사', ['......k.....', '.....kok....', '....koook...', '...kgoooook.', 'kkkkkkkkkkkk'], 0x3a3a6a],
  ];
  const AVATARS = HATS.map(([key, ko]) => ({ key, ko, en: key[0].toUpperCase() + key.slice(1) }));
  const avatarCache = new Map();
  function avatarURL(i, scale = 3) {
    const k = i + ':' + scale; if (avatarCache.has(k)) return avatarCache.get(k);
    if(MA.character?.custom(i)) {
      const url=MA.character.portrait(i,scale);
      avatarCache.set(k,url);
      return url;
    }
    const [, , hat, robe] = HATS[((i % HATS.length) + HATS.length) % HATS.length];
    const colors = { k: 0x3b2412, f: 0xf0d8b0, r: 0xa8321e, o: robe, g: 0xc89a3a, b: 0x8a9aa0, w: 0xf4e6c0 };
    const url = MA.art.spriteURL([...hat, ...FACE], colors, scale); avatarCache.set(k, url); return url;
  }
  const colorOf = id => COLORS[strHash(String(id)) % COLORS.length];

  // ---- profile ----
  function newId() {
    const b = new Uint8Array(8); (crypto && crypto.getRandomValues ? crypto.getRandomValues(b) : b.forEach((_, i) => { b[i] = Math.random() * 256 }));
    return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  const cleanText = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁦-⁩]/g, '').trim().slice(0, max);
  function profileOf(p) {
    const pr = p.profile && typeof p.profile === 'object' ? p.profile : {};
    return { id: typeof pr.id === 'string' && /^[0-9a-f]{16}$/.test(pr.id) ? pr.id : null, nick: cleanText(pr.nick, 20), avatar: Number.isInteger(pr.avatar) && pr.avatar >= 0 && (pr.avatar < HATS.length || MA.character?.custom(pr.avatar)) ? pr.avatar : 0 };
  }
  function ensureProfile(p) {
    const pr = profileOf(p);
    if (pr.id) return p.profile && pr.nick === p.profile.nick ? p : { ...p, profile: pr };
    return { ...p, profile: { ...pr, id: newId(), nick: pr.nick || t('탐험가', 'Explorer') } };
  }

  // ---- card: exactly what is shared ----
  function card(cat, map, p) {
    const pr = profileOf(p), fieldXP = {};
    for (const r of map.regions) if (r.xp > 0) fieldXP[r.key] = r.xp;
    const books = [...map.books.values()];
    return {
      v: 1, id: pr.id, nick: pr.nick || t('탐험가', 'Explorer'), avatar: pr.avatar,
      title: map.game.titles.includes(p.title) ? p.title : '', level: map.level.level, totalXP: map.level.total, fieldXP,
      cleared: books.filter(b => b.status === 'cleared').map(b => b.id),
      reading: books.filter(b => b.status === 'in-progress').map(b => [b.id, b.done, b.chapters]),
      quests: map.game.quests.filter(q => q.done && !q.social).map(q => q.id),
      updatedAt: new Date().toISOString(), books: cat.books.length,
    };
  }
  // Strict validation of a card from someone else: types, sizes and known ids only.
  function sanitize(raw, cat) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.v !== 1) return null;
    if (typeof raw.id !== 'string' || !/^[0-9a-f]{16}$/.test(raw.id)) return null;
    const int = (v, lo, hi) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : lo;
    const updatedAt = Date.parse(raw.updatedAt); if (!Number.isFinite(updatedAt)) return null;
    const known = id => typeof id === 'string' && cat.byId.has(id);
    const quests = new Set(cat.quests.map(q => q && q.id).filter(x => typeof x === 'string'));
    const fieldXP = {};
    if (raw.fieldXP && typeof raw.fieldXP === 'object' && !Array.isArray(raw.fieldXP)) for (const [k, v] of Object.entries(raw.fieldXP)) if (cat.catByKey.has(k)) { const x = int(v, 0, 1e6); if (x > 0) fieldXP[k] = x }
    const arr = v => Array.isArray(v) ? v.slice(0, 3000) : [];
    const cleared = [...new Set(arr(raw.cleared).filter(known))];
    const reading = [], seen = new Set(cleared);
    for (const r of arr(raw.reading)) if (Array.isArray(r) && known(r[0]) && !seen.has(r[0])) { seen.add(r[0]); const total = cat.byId.get(r[0]).stages.length; reading.push([r[0], int(r[1], 0, total), total]) }
    return {
      v: 1, id: raw.id, nick: cleanText(raw.nick, 20) || t('이름 없음', 'Unnamed'), avatar: MA.character?.custom(raw.avatar) ? raw.avatar : int(raw.avatar, 0, HATS.length - 1), title: cleanText(raw.title, 30),
      level: int(raw.level, 1, 999), totalXP: int(raw.totalXP, 0, 1e7), fieldXP, cleared, reading,
      quests: [...new Set(arr(raw.quests).filter(q => typeof q === 'string' && quests.has(q)))],
      updatedAt: new Date(Math.min(updatedAt, Date.now() + 864e5)).toISOString(), books: int(raw.books, 0, 1e5),
    };
  }

  // ---- transport: share codes (JSON → deflate-raw → base64url) ----
  const b64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') };
  const unb64 = s => { if (!/^[A-Za-z0-9_-]*$/.test(s)) throw new Error('bad'); const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)); const out = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out };
  const canZip = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
  async function pipe(bytes, stream, cap) {
    const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader(), parts = []; let n = 0;
    for (;;) { const { done, value } = await reader.read(); if (done) break; n += value.length; if (n > cap) { reader.cancel(); throw new Error('too big') } parts.push(value) }
    const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length } return out;
  }
  async function encode(c) {
    const json = new TextEncoder().encode(JSON.stringify(c));
    if (canZip) return PREFIX + 'z.' + b64(await pipe(json, new CompressionStream('deflate-raw'), MAX_JSON));
    return PREFIX + 'j.' + b64(json);
  }
  function linkFor(code, href = location.href) {
    const url = new URL(href);
    if (!['https:', 'http:'].includes(url.protocol) || code.length > MAX_CODE) return null;
    url.username = ''; url.password = ''; url.search = '';
    url.hash = 'friend=' + code;
    return url.href;
  }
  // → { card } or { error } (never throws).
  async function decode(code, cat) {
    try {
      code = String(code || '').trim();
      if (code.startsWith('#friend=') || /^https?:\/\//i.test(code)) {
        const hash = code.startsWith('#') ? code : new URL(code).hash;
        if (!hash.startsWith('#friend=')) return { error: t('친구 카드 링크가 아닙니다.', 'This link does not contain a friend card.') };
        const encoded = hash.slice('#friend='.length);
        if (encoded.length > MAX_CODE * 3) return { error: t('코드가 너무 깁니다.', 'The friend code is too long.') };
        code = decodeURIComponent(encoded);
      }
      if (code.length > MAX_CODE) return { error: t('코드가 너무 깁니다.', 'The friend code is too long.') };
      if (!code.startsWith(PREFIX)) return { error: t('Math Atlas 친구 코드가 아닙니다.', 'Enter a Math Atlas friend code.') };
      const [kind, data] = [code.slice(PREFIX.length, PREFIX.length + 1), code.slice(PREFIX.length + 2)];
      if (code[PREFIX.length + 1] !== '.' || !data) return { error: t('코드 형식이 올바르지 않습니다.', 'The friend code has an invalid format.') };
      let bytes = unb64(data);
      if (kind === 'z') { if (!canZip) return { error: t('이 브라우저는 압축된 코드를 읽을 수 없습니다.', 'This browser cannot read compressed friend codes.') }; bytes = await pipe(bytes, new DecompressionStream('deflate-raw'), MAX_JSON) }
      else if (kind !== 'j') return { error: t('코드 형식이 올바르지 않습니다.', 'The friend code has an invalid format.') };
      if (bytes.length > MAX_JSON) return { error: t('코드가 너무 깁니다.', 'The friend code is too long.') };
      const c = sanitize(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)), cat);
      return c ? { card: c } : { error: t('카드 내용이 올바르지 않습니다.', 'The friend card contains invalid data.') };
    } catch { return { error: t('코드를 읽을 수 없습니다. 잘렸거나 바뀐 코드일 수 있습니다.', 'Could not read the code. Copy the complete friend code and try again.') } }
  }

  // ---- friends list in progress ----
  const list = p => Array.isArray(p.friends) ? p.friends : [];
  // → { progress, result: 'added' | 'updated' | 'older' | 'same' | 'self' }
  function statusOf(p, c) {
    if (c.id === profileOf(p).id) return 'self';
    const old = list(p).find(f => f.id === c.id);
    if (!old) return 'added';
    const previous = Date.parse(old.updatedAt), incoming = Date.parse(c.updatedAt);
    if (incoming < previous) return 'older';
    return incoming === previous ? 'same' : 'updated';
  }
  function add(p, c) {
    const result = statusOf(p, c);
    if (result === 'added') return { progress: { ...p, friends: [...list(p), c], showFriends: { ...(p.showFriends || {}), [c.id]: true } }, result };
    if (result === 'updated') return { progress: { ...p, friends: list(p).map(f => f.id === c.id ? c : f) }, result };
    return { progress: p, result };
  }
  function remove(p, id) { const show = { ...(p.showFriends || {}) }; delete show[id]; return { ...p, friends: list(p).filter(f => f.id !== id), showFriends: show } }
  const shown = (p, id) => !!(p.showFriends && p.showFriends[id]);
  function normalize(p, cat) {
    const friends = list(p).map(f => sanitize(f, cat)).filter(Boolean), show = {};
    for (const f of friends) if (p.showFriends && p.showFriends[f.id] === true) show[f.id] = true;
    const pr = profileOf(p);
    return { ...p, friends, showFriends: show, profile: pr.id ? pr : p.profile ? pr : undefined };
  }

  // Marks for the map: per book, friends (shown on the map) who cleared it or are reading it.
  function marks(p) {
    const out = new Map(), at = id => { if (!out.has(id)) out.set(id, { cleared: [], reading: [] }); return out.get(id) };
    for (const f of list(p)) {
      if (!shown(p, f.id)) continue;
      const who = { id: f.id, initial: [...f.nick][0] || '?', color: colorOf(f.id), nick: f.nick };
      for (const id of f.cleared) at(id).cleared.push(who);
      for (const [id] of f.reading) at(id).reading.push(who);
    }
    return out;
  }
  function onBook(p, id) {
    return list(p).flatMap(f => f.cleared.includes(id) ? [{ f, status: 'cleared' }] : f.reading.some(r => r[0] === id) ? [{ f, status: 'reading', r: f.reading.find(r => r[0] === id) }] : []);
  }

  // Social quests: depend only on local friend data.
  function social(p, map) {
    const fs = list(p), mine = new Set([...map.books.values()].filter(b => b.status === 'in-progress').map(b => b.id));
    const shared = fs.reduce((n, f) => n + f.reading.filter(r => mine.has(r[0])).length, 0);
    const q = (id, name, title, why, have, need, label) => {
      const met = have >= need, atom = { atom: { kind: 'social' }, have, need, met, label, remaining: met ? 0 : 1 - have / need, text: label + ' (' + Math.min(have, need) + '/' + need + ')' };
      return { id, kind: 'quest', social: true, name, title, why, requirement: { groups: [[atom]], met, remaining: atom.remaining, text: met ? '' : atom.text }, done: met, step: null, field: null, level: null };
    };
    return [
      q('social-first-friend', t('첫 동료', 'First Companion'), '첫 동료', t('친구를 한 명 추가한다.', 'Add a friend.'), fs.length, 1, t('친구 1명', '1 friend')),
      q('social-party', t('원정대', 'Expedition Party'), '원정대장', t('친구 셋과 함께 지도를 걷는다.', 'Explore the map with three friends.'), fs.length, 3, t('친구 3명', '3 friends')),
      q('social-same-road', t('같은 길을 걷는 자', 'Fellow Traveler'), '같은 길을 걷는 자', t('친구와 같은 책을 함께 읽는다.', 'Read the same book as a friend.'), shared, 1, t('같이 읽는 책 1권', '1 book in common')),
    ];
  }

  return { PREFIX, MAX_CODE, AVATARS, avatarURL, colorOf, newId, profileOf, ensureProfile, card, sanitize, encode, decode, linkFor, list, statusOf, add, remove, shown, normalize, marks, onBook, social, cleanText };
})();
