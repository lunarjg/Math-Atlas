// Study timer and the local study log. Time is recorded while a library session is open and not
// paused. It records a session, not verified focus. It grants no XP in this release.
// Keep preview credit metadata for compatibility; the release app never consumes it.
//
// The open session is checkpointed to storage, so a refresh or a reconnect resumes it. A gap
// between checkpoints longer than GAP (a closed tab, a sleeping laptop) is not counted.
'use strict';
(() => {
  const SESSION_KEY = 'math-atlas-study-session-v1', LOG_KEY = 'math-atlas-study-log-v1';
  const GAP = 90000, STALE = 12 * 3600000, SAVE_EVERY = 10000, MAX_DAYS = 400, MAX_SESSIONS = 60;
  const BOOK = /^[a-z0-9][a-z0-9-]{0,63}$/;
  const validBook = book => book === null || (typeof book === 'string' && BOOK.test(book));
  const num = v => Number.isFinite(v) && v >= 0 ? v : 0;
  const pad = n => String(n).padStart(2, '0');
  const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
  function clock(ms) {
    const s = Math.floor(num(ms) / 1000);
    return Math.floor(s / 3600) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
  }

  function create(storage, now = () => Date.now()) {
    const read = key => { try { return JSON.parse(storage.getItem(key)) } catch { return null } };
    const write = (key, value) => { try { value === null ? storage.removeItem(key) : storage.setItem(key, JSON.stringify(value)) } catch { } };

    // `credited` (ms per day) is how much of each day the app has already folded into progress as
    // study XP, so a reset or an import does not bring old time back (see uncredited / markCredited).
    function readLog() {
      const raw = read(LOG_KEY), log = { v: 1, days: {}, books: {}, sessions: [], credited: {} };
      if (!raw || raw.v !== 1) return log;
      for (const [k, v] of Object.entries(raw.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) log.days[k] = num(v);
      for (const [k, v] of Object.entries(raw.credited || {})) if (k in log.days) log.credited[k] = Math.min(num(v), log.days[k]);
      for (const [k, v] of Object.entries(raw.books || {})) if (BOOK.test(k)) log.books[k] = num(v);
      if (Array.isArray(raw.sessions)) log.sessions = raw.sessions.filter(s => s && validBook(s.book) && Number.isFinite(s.start))
        .map(s => ({ book: s.book, chapter: Number.isInteger(s.chapter) ? s.chapter : null, start: s.start, ms: num(s.ms) })).slice(-MAX_SESSIONS);
      return log;
    }
    function credit(book, ms, t) {
      if (!(ms > 0) || !validBook(book)) return;
      const log = readLog(), day = dayKey(t);
      log.days[day] = (log.days[day] || 0) + ms;
      // Free study contributes to today's time without inventing a book ID.
      if (book !== null) log.books[book] = (log.books[book] || 0) + ms;
      const keys = Object.keys(log.days).sort();
      for (const k of keys.slice(0, Math.max(0, keys.length - MAX_DAYS))) { delete log.days[k]; delete log.credited[k] }
      write(LOG_KEY, log);
    }
    // Study time not yet folded into progress, per day.
    function uncredited() {
      const log = readLog(), out = {};
      for (const [k, ms] of Object.entries(log.days)) { const d = ms - (log.credited[k] || 0); if (d > 0) out[k] = d }
      return out;
    }
    function markCredited(used) {
      const log = readLog();
      for (const [k, ms] of Object.entries(used || {})) if (k in log.days && ms > 0) log.credited[k] = Math.min(log.days[k], (log.credited[k] || 0) + ms);
      write(LOG_KEY, log);
    }
    // Everything recorded so far counts as credited: after a reset or an import, only new time adds.
    function creditAll() { const log = readLog(); log.credited = { ...log.days }; write(LOG_KEY, log) }
    // Day and book totals travel with an account save, so another device shows the same time.
    // Joining keeps the larger value per day and per book: time studied on two devices on the
    // same day counts once, the larger of the two, but a repeated sync never adds time twice.
    function totalsSnapshot() { const log = readLog(); return { days: { ...log.days }, books: { ...log.books } } }
    function mergeTotals(remote) {
      if (!remote || typeof remote !== 'object') return;
      const log = readLog();
      let changed = false;
      for (const [part, valid] of [['days', k => /^\d{4}-\d\d-\d\d$/.test(k)], ['books', k => BOOK.test(k)]])
        for (const [k, v] of Object.entries(remote[part] || {}))
          if (valid(k) && num(v) > (log[part][k] || 0)) {
            // Time studied elsewhere was credited there; it never counts as new time here.
            if (part === 'days') log.credited[k] = (log.credited[k] || 0) + num(v) - (log.days[k] || 0);
            log[part][k] = num(v); changed = true;
          }
      if (!changed) return;
      const keys = Object.keys(log.days).sort();
      for (const k of keys.slice(0, Math.max(0, keys.length - MAX_DAYS))) { delete log.days[k]; delete log.credited[k] }
      write(LOG_KEY, log);
    }

    // Each page owns the open session it is timing. If another window of the same browser takes
    // it over (by recovering it), this page stops timing so no time is counted twice.
    const page = Math.random().toString(36).slice(2, 12);
    let s = null, lastSave = 0;
    const owner = () => read(SESSION_KEY)?.owner;
    function owns() { if (s && owner() !== page) s = null; return Boolean(s) }
    function valid(raw) {
      return raw && raw.v === 1 && validBook(raw.book) && (raw.chapter === null || Number.isInteger(raw.chapter)) &&
        ['shared', 'solo'].includes(raw.mode) && Number.isFinite(raw.started) && Number.isFinite(raw.mark) &&
        typeof raw.running === 'boolean' && Number.isInteger(raw.seat) ? raw : null;
    }
    // Adds the time since the last checkpoint; long gaps are dropped rather than guessed.
    function advance(t) {
      if (!s) return;
      if (s.running) {
        const d = t - s.mark;
        if (d > 0 && d <= GAP) { s.acc += d; s.pending += d }
      }
      s.mark = t;
    }
    function save(t, force) {
      if (!s || (!force && t - lastSave < SAVE_EVERY)) return;
      credit(s.book, s.pending, t);
      s.pending = 0; lastSave = t;
      write(SESSION_KEY, { v: 1, owner: page, book: s.book, chapter: s.chapter, mode: s.mode, seat: s.seat, direct: Boolean(s.direct), started: s.started, acc: s.acc, mark: s.mark, running: s.running });
    }
    const api = {
      get session() { return s },
      // Starts a new session; an unfinished earlier one is closed and kept in the log first.
      start(book, chapter, mode, seat, direct = false) {
        if (s) api.finish();
        const t = now();
        s = { book, chapter, mode, seat, direct, started: t, acc: 0, pending: 0, mark: t, running: true };
        save(t, true);
        return s;
      },
      // The saved session, if it is recent enough to continue.
      recover() {
        if (s) return s;
        const raw = valid(read(SESSION_KEY));
        if (!raw) { write(SESSION_KEY, null); return null }
        const t = now();
        s = { ...raw, acc: num(raw.acc), pending: 0 };
        if (t - raw.mark > STALE || t < raw.started) { write(SESSION_KEY, { ...raw, owner: page }); api.finish(); return null }
        advance(t);
        save(t, true);
        return s;
      },
      peek() { return valid(read(SESSION_KEY)) },
      tick() {
        if (!owns()) return 0
        const t = now(); advance(t); save(t, false); return s ? s.acc : 0;
      },
      // Lets go of the session without ending it, for the window that takes it over.
      release() { if (s && owner() === page) { api.flush() } s = null },
      flush() { if (!owns()) return; const t = now(); advance(t); save(t, true) },
      pause() { if (!owns() || !s.running) return; api.flush(); s.running = false; save(now(), true) },
      resume() { if (!owns() || s.running) return; const t = now(); s.mark = t; s.running = true; save(t, true) },
      setChapter(book, chapter) {
        if (!owns()) return;
        api.flush();
        s.book = book; s.chapter = book ? chapter : null;
        save(now(), true);
      },
      setMode(mode, seat) { if (!owns()) return; s.mode = mode; s.seat = seat; save(now(), true) },
      // Ends the session and returns its summary.
      finish() {
        if (!owns()) return null;
        const t = now();
        advance(t); save(t, true);
        const done = { book: s.book, chapter: s.chapter, start: s.started, ms: s.acc };
        const log = readLog();
        if (done.ms > 0 || done.book) log.sessions = [...log.sessions, done].slice(-MAX_SESSIONS);
        write(LOG_KEY, log);
        write(SESSION_KEY, null);
        s = null;
        const totals = api.totals(done.book);
        return { ...done, today: totals.today, bookTotal: totals.book };
      },
      uncredited, markCredited, creditAll, totalsSnapshot, mergeTotals,
      totals(book) { const log = readLog(); return { today: log.days[dayKey(now())] || 0, book: book ? log.books[book] || 0 : 0 } },
      log: readLog,
    };
    return api;
  }

  let storage;
  try { storage = window.localStorage } catch { storage = null }
  const memory = new Map();
  const fallback = { getItem: k => memory.has(k) ? memory.get(k) : null, setItem: (k, v) => memory.set(k, String(v)), removeItem: k => memory.delete(k) };
  const MA = window.MA = window.MA || {};
  MA.study = Object.assign(create(storage || fallback), { create, clock, dayKey, SESSION_KEY, LOG_KEY, GAP });
})();
