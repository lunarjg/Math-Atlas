// The study library: a pixel-art reading room entered from the HUD or a chapter.
//
// Online (signed in on the account server) players sit in one shared room. The server assigns
// seats and pushes the room over Server-Sent Events (see server/library.mjs). Without an account
// or a server the same scene opens as a personal reading room with only the player in it: no
// other readers are invented. Study time is a local record of the session (MA.study); it is not
// verified focus and grants no XP.
'use strict';
MA.library = (() => {
  const t = (ko, en) => MA.lang.t(ko, en);
  const PREFS_KEY = 'math-atlas-library-v1', ROOM = 'main', SOLO_CAPACITY = 24;
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- preferences: what the player agreed to show in the shared room ----
  function readPrefs() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(PREFS_KEY)) } catch { }
    const flag = (v, d) => typeof v === 'boolean' ? v : d;
    return { consent: flag(raw?.consent, false), showBook: false, showLevel: false, friendRequests: flag(raw?.friendRequests, false) };
  }
  function savePrefs(p) { try { localStorage.setItem(PREFS_KEY, JSON.stringify({ v: 1, ...p })) } catch { } }

  // ---- room geometry (art pixels) ----
  function layout(capacity) {
    const cols = Math.min(6, capacity), rows = Math.ceil(capacity / cols), half = Math.ceil(cols / 2);
    const aisle = cols >= 4 ? 18 : 0, side = 26, wall = 60, gap = 16, pitchX = 46, pitchY = 46;
    const W = side * 2 + cols * pitchX + aisle, H = wall + gap + rows * pitchY + 12;
    const seats = Array.from({ length: capacity }, (_, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      return { i, cx: side + c * pitchX + pitchX / 2 + (c >= half ? aisle : 0), dy: wall + gap + r * pitchY + 20 };
    });
    return { W, H, cols, rows, aisle, side, wall, seats, aisleX: side + half * pitchX + aisle / 2 };
  }

  // ---- palettes ----
  const DAY = {
    wall: '#c9a77a', wallDark: '#a8865c', trim: '#6e4a2a', floorA: '#b88a56', floorB: '#ab7d4b', seam: '#7a5230', carpet: '#8a2e22', carpetEdge: '#c89a3a',
    wood: '#8a5a32', woodLight: '#b07a46', woodDark: '#5a3a1e', ink: '#3b2412', paper: '#f4e6c0', paperShade: '#d8c49a', sky: '#bfe0f0', sky2: '#a6d0e8',
    frame: '#5a3a1e', wax: '#f4e6c0', flame: '#ffd45a', flame2: '#ff8a2a', skin: '#f0d8b0', light: 'rgba(255,236,170,0.18)', glow: 'rgba(255,190,110,0.10)', shade: null, label: '#f4e6c0', labelInk: '#3b2412',
  };
  const NIGHT = {
    wall: '#4a3626', wallDark: '#3a2a1c', trim: '#24170e', floorA: '#4a3420', floorB: '#412d1b', seam: '#24170e', carpet: '#5a1e18', carpetEdge: '#a07a2a',
    wood: '#4f321b', woodLight: '#6a4426', woodDark: '#2a1a0e', ink: '#120b06', paper: '#e6d4a8', paperShade: '#b8a47a', sky: '#18203e', sky2: '#222c56',
    frame: '#24170e', wax: '#e6d4a8', flame: '#ffe07a', flame2: '#ff9a3a', skin: '#e0c8a0', light: 'rgba(160,180,255,0.07)', glow: 'rgba(255,170,80,0.16)', shade: 'rgba(8,6,16,0.28)', label: '#3c2a18', labelInk: '#f0dcb0',
  };
  const SPINES = ['#a8321e', '#2f5d7a', '#4f6f2a', '#8a5a1e', '#6a3f7a', '#1f6f6a', '#c89a3a', '#7a2a2a', '#3b4a6a'];
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296 } }
  function hashText(s) { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0 }

  // ---- static room: walls, shelves, windows, floor ----
  function paintRoom(L, P, night) {
    const c = document.createElement('canvas'); c.width = L.W; c.height = L.H;
    const g = c.getContext('2d'), R = rng(7);
    const rect = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h) };
    // floor: wooden planks in staggered rows
    for (let y = L.wall; y < L.H; y += 6) {
      rect(0, y, L.W, 6, ((y - L.wall) / 6) % 2 ? P.floorA : P.floorB);
      rect(0, y + 5, L.W, 1, P.seam);
      for (let x = ((y / 6) % 3) * 13; x < L.W; x += 38 + Math.floor(R() * 10)) rect(x, y, 1, 5, P.seam);
    }
    // carpet runner down the aisle
    if (L.aisle) {
      const x = L.aisleX - 8;
      rect(x, L.wall + 4, 16, L.H - L.wall - 4, P.carpet);
      rect(x, L.wall + 4, 1, L.H - L.wall - 4, P.carpetEdge); rect(x + 15, L.wall + 4, 1, L.H - L.wall - 4, P.carpetEdge);
      for (let y = L.wall + 10; y < L.H; y += 12) rect(x + 7, y, 2, 2, P.carpetEdge);
    }
    // back wall with crown moulding and skirting
    rect(0, 0, L.W, L.wall, P.wall);
    for (let y = 6; y < L.wall - 6; y += 9) rect(0, y, L.W, 1, P.wallDark);
    rect(0, 0, L.W, 4, P.trim); rect(0, 4, L.W, 1, P.woodLight);
    rect(0, L.wall - 4, L.W, 4, P.trim); rect(0, L.wall, L.W, 2, P.seam);
    // bookshelves and windows alternate along the back wall
    function shelf(x, w) {
      rect(x, 7, w, L.wall - 11, P.woodDark); rect(x + 1, 8, w - 2, L.wall - 13, P.wood);
      for (let sy = 10; sy < L.wall - 8; sy += 11) {
        let bx = x + 2;
        while (bx < x + w - 3) {
          const bw = 2 + Math.floor(R() * 2), bh = 6 + Math.floor(R() * 4), col = SPINES[Math.floor(R() * SPINES.length)];
          if (bx + bw > x + w - 2) break;
          if (R() < 0.08) { bx += 3; continue }
          rect(bx, sy + 9 - bh, bw, bh, col);
          rect(bx, sy + 9 - bh + 2, bw, 1, P.carpetEdge);
          bx += bw;
        }
        rect(x + 1, sy + 9, w - 2, 2, P.woodDark);
      }
    }
    function windowAt(x) {
      const w = 24, y = 9, h = 36;
      rect(x - 2, y - 2, w + 4, h + 4, P.frame);
      for (let j = 0; j < h; j++) rect(x, y + j, w, 1, j < h / 2 ? P.sky : P.sky2);
      // arched top
      rect(x - 2, y - 2, 4, 3, P.wall); rect(x + w - 2, y - 2, 4, 3, P.wall); rect(x, y, 2, 1, P.frame); rect(x + w - 2, y, 2, 1, P.frame);
      rect(x + w / 2 - 1, y, 2, h, P.frame); rect(x, y + h / 2 - 1, w, 2, P.frame);
      if (night) {
        const S = rng(x);
        for (let k = 0; k < 6; k++) rect(x + 1 + Math.floor(S() * (w - 2)), y + 1 + Math.floor(S() * (h - 2)), 1, 1, '#f0e0b0');
        if (x % 3 === 0) { rect(x + 4, y + 4, 4, 4, '#f4ecc8'); rect(x + 6, y + 4, 2, 2, P.sky) }
      } else {
        rect(x + 3, y + 5, 6, 2, '#ffffff'); rect(x + 14, y + 22, 5, 2, '#ffffff');
      }
      rect(x - 3, y + h + 2, w + 6, 2, P.woodLight);
      // light falling onto the floor
      g.fillStyle = P.light;
      g.beginPath(); g.moveTo(x, L.wall + 1); g.lineTo(x + w, L.wall + 1); g.lineTo(x + w + 18, L.wall + 44); g.lineTo(x + 10, L.wall + 44); g.closePath(); g.fill();
    }
    const units = Math.max(3, Math.round((L.W - 8) / 44)), step = (L.W - 8) / units;
    for (let k = 0; k < units; k++) {
      const x = Math.round(4 + k * step);
      if (k % 2 === 1) windowAt(x + Math.round((step - 24) / 2));
      else shelf(x + 2, Math.round(step) - 4);
    }
    // wall sconces between units
    for (let k = 1; k < units; k++) { const x = Math.round(4 + k * step); rect(x - 1, 18, 3, 5, P.woodDark); rect(x, 15, 1, 3, P.flame) }
    // side shelves seen from above
    for (const x of [0, L.W - 12]) {
      rect(x, L.wall, 12, L.H - L.wall, P.woodDark); rect(x + 1, L.wall + 1, 10, L.H - L.wall - 2, P.wood);
      for (let y = L.wall + 3; y < L.H - 4; y += 3) {
        if (R() < 0.15) continue;
        rect(x + 2, y, 3 + Math.floor(R() * 5), 2, SPINES[Math.floor(R() * SPINES.length)]);
      }
    }
    if (P.shade) { g.fillStyle = P.shade; g.fillRect(0, 0, L.W, L.H) }
    return c;
  }

  // ---- one desk with its chair, reader, book, notebook and candle ----
  const FLAMES = [['.f.', 'fFf', 'fFf'], ['..f', '.Ff', 'fFf'], ['f..', 'fF.', 'fFf']];
  function paintSeat(g, s, who, P, img, now, motion, mine) {
    const rect = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h) };
    const cx = Math.round(s.cx), dy = s.dy, phase = who ? hashText(who.pid) : s.i * 977;
    const anim = motion && who && who.running;
    // chair
    rect(cx - 8, dy - 15, 16, 2, P.woodDark); rect(cx - 8, dy - 15, 2, 15, P.woodDark); rect(cx + 6, dy - 15, 2, 15, P.woodDark);
    if (!who) { rect(cx - 7, dy - 6, 14, 6, P.wood); rect(cx - 7, dy - 6, 14, 1, P.woodLight) }
    // reader (12×14 avatar sprite), sitting behind the desk
    if (who && img && img.complete && img.naturalWidth) g.drawImage(img, cx - 6, dy - 13);
    if (who && mine) { rect(cx - 2, dy - 19, 4, 1, P.carpetEdge); rect(cx - 1, dy - 18, 2, 1, P.carpetEdge) }
    // desk
    rect(cx - 16, dy - 1, 32, 9, P.ink); rect(cx - 15, dy, 30, 7, P.woodLight); rect(cx - 15, dy + 6, 30, 1, P.wood);
    rect(cx - 16, dy + 8, 32, 4, P.woodDark); rect(cx - 15, dy + 12, 2, 4, P.woodDark); rect(cx + 13, dy + 12, 2, 4, P.woodDark);
    // candle and its light
    const flicker = motion ? Math.floor(now / 260 + phase) % 3 : 0;
    rect(cx - 13, dy - 1, 3, 4, P.wax); rect(cx - 14, dy + 3, 5, 1, P.carpetEdge);
    FLAMES[flicker].forEach((row, j) => { for (let i = 0; i < 3; i++) if (row[i] !== '.') rect(cx - 13 + i, dy - 4 + j, 1, 1, row[i] === 'F' ? P.flame : P.flame2) });
    if (who) {
      g.fillStyle = P.glow;
      for (const r of [10, 7, 4]) { g.beginPath(); g.arc(cx - 12, dy - 2, r, 0, Math.PI * 2); g.fill() }
    }
    if (!who) { rect(cx - 4, dy + 1, 8, 2, SPINES[s.i % SPINES.length]); rect(cx - 3, dy + 3, 7, 2, SPINES[(s.i + 3) % SPINES.length]); return }
    // open book: pages turn now and then
    const cycle = 9000 + (phase % 6000), at = (now + phase) % cycle, turning = anim && at < 700;
    rect(cx - 6, dy + 1, 12, 5, P.ink); rect(cx - 5, dy + 1, 5, 4, P.paper); rect(cx + 1, dy + 1, 4, 4, P.paper); rect(cx, dy + 1, 1, 5, P.paperShade);
    for (let k = 0; k < 3; k++) { rect(cx - 4, dy + 2 + k, 3, 1, P.paperShade); rect(cx + 2, dy + 2 + k, 2, 1, P.paperShade) }
    if (turning) {
      const f = Math.floor(at / 175);
      if (f === 0) rect(cx + 1, dy, 4, 2, P.paper);
      else if (f === 1) { rect(cx - 1, dy - 2, 2, 4, P.paper); rect(cx, dy - 3, 1, 1, P.ink) }
      else rect(cx - 5, dy, 4, 2, P.paper);
    }
    // notebook with a quill; the hand writes now and then
    rect(cx + 7, dy + 1, 6, 5, P.paper); rect(cx + 7, dy + 1, 1, 5, P.paperShade);
    for (let k = 0; k < 2; k++) rect(cx + 9, dy + 2 + k * 2, 3, 1, P.paperShade);
    const write = anim && (now + phase * 3) % 14000 < 2600;
    const hx = cx + 9 + (write ? Math.floor(now / 160) % 3 : 0);
    rect(hx, dy, 2, 2, P.skin); rect(hx + 2, dy - 3, 1, 3, P.ink);
    if (who && !who.running) { rect(cx - 9, dy + 2, 3, 3, P.paper); rect(cx - 6, dy + 3, 1, 1, P.paper) }
  }

  // ---- the scene: camera, drawing, input ----
  function scene(canvas, hooks) {
    const S = { L: null, bg: null, night: null, seats: new Map(), me: null, cam: { x: 0, y: 0, z: 2 }, art: document.createElement('canvas'), dirty: true, raf: 0, last: 0, insets: { right: 0, bottom: 0, top: 0 } };
    const ctx = canvas.getContext('2d'), imgs = new Map();
    function avatarImg(i) {
      if (!imgs.has(i)) { const im = new Image(); im.onload = () => { S.dirty = true }; im.src = MA.friends.avatarURL(i, 1); imgs.set(i, im) }
      return imgs.get(i);
    }
    function setCapacity(capacity) {
      if (S.L && S.L.seats.length === capacity) return;
      S.L = layout(capacity); S.art.width = S.L.W; S.art.height = S.L.H; S.bg = null; S.dirty = true;
    }
    function size() {
      const dpr = Math.min(3, devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); S.dirty = true }
      return { w, h, dpr };
    }
    function fitZoom() {
      const { w, h } = size(), aw = w - S.insets.right, ah = h - S.insets.bottom - S.insets.top;
      return Math.max(0.5, Math.min(aw / S.L.W, ah / S.L.H) * 0.96);
    }
    const zMin = () => Math.max(0.4, fitZoom() * 0.8), zMax = 9;
    function clamp() {
      const c = S.cam;
      c.z = Math.min(zMax, Math.max(zMin(), c.z));
      c.x = Math.min(S.L.W, Math.max(0, c.x)); c.y = Math.min(S.L.H, Math.max(0, c.y));
      S.dirty = true;
    }
    // Centre of the area not covered by the HUD and the desk panel.
    function viewCentre() { const { w, h } = size(); return [(w - S.insets.right) / 2, S.insets.top + (h - S.insets.bottom - S.insets.top) / 2] }
    function toScreen(x, y) { const [vx, vy] = viewCentre(); return [(x - S.cam.x) * S.cam.z + vx, (y - S.cam.y) * S.cam.z + vy] }
    function toWorld(sx, sy) { const [vx, vy] = viewCentre(); return [(sx - vx) / S.cam.z + S.cam.x, (sy - vy) / S.cam.z + S.cam.y] }
    function fit() { S.cam = { x: S.L.W / 2, y: S.L.H / 2, z: fitZoom() }; clamp() }
    function focusSeat(i) {
      const s = S.L.seats[i]; if (!s) return fit();
      const { w } = size(), z = w < 700 ? Math.max(fitZoom(), Math.min(3, fitZoom() * 2.2)) : fitZoom();
      S.cam = { x: w < 700 ? s.cx : S.L.W / 2, y: w < 700 ? s.dy - 6 : S.L.H / 2, z }; clamp();
    }
    function zoomAt(f, sx, sy) {
      const [wx, wy] = toWorld(sx, sy);
      S.cam.z = Math.min(zMax, Math.max(zMin(), S.cam.z * f));
      const [vx, vy] = viewCentre();
      S.cam.x = wx - (sx - vx) / S.cam.z; S.cam.y = wy - (sy - vy) / S.cam.z;
      clamp();
    }
    function seatAt(sx, sy) {
      const [wx, wy] = toWorld(sx, sy);
      for (const s of S.L.seats) if (wx >= s.cx - 17 && wx <= s.cx + 17 && wy >= s.dy - 22 && wy <= s.dy + 14 && S.seats.has(s.i)) return S.seats.get(s.i);
      return null;
    }
    function ellipsize(text, max) {
      if (ctx.measureText(text).width <= max) return text;
      let s = [...text];
      while (s.length > 1 && ctx.measureText(s.join('') + '…').width > max) s.pop();
      return s.join('') + '…';
    }
    function draw(now) {
      const { w, h, dpr } = size();
      const night = document.documentElement.dataset.theme === 'dark', P = night ? NIGHT : DAY;
      if (!S.bg || S.night !== night) { S.bg = paintRoom(S.L, P, night); S.night = night }
      const g = S.art.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.drawImage(S.bg, 0, 0);
      const motion = !still.matches;
      for (const s of S.L.seats) {
        const who = S.seats.get(s.i) || null;
        paintSeat(g, s, who, P, who ? avatarImg(who.avatar) : null, now, motion, who && who.pid === S.me);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = night ? '#120b06' : '#2a1d12';
      ctx.fillRect(0, 0, w, h);
      const [ox, oy] = toScreen(0, 0);
      ctx.drawImage(S.art, ox, oy, S.L.W * S.cam.z, S.L.H * S.cam.z);
      // name tags above each reader, in screen space so the pixel font stays sharp
      const z = S.cam.z, room = 46 * z - 6;
      for (const s of S.L.seats) {
        const who = S.seats.get(s.i); if (!who) continue;
        const [x, y] = toScreen(s.cx, s.dy - 16);
        if (x < -120 || x > w + 120 || y < -40 || y > h + 60) continue;
        const lines = [who.nick];
        lines.push(hooks.describe(who));
        ctx.font = '11px "Galmuri11 Bold", Galmuri11, sans-serif';
        const top = ellipsize(lines[0], Math.max(40, room));
        ctx.font = '11px Galmuri11, sans-serif';
        const sub = lines[1] ? ellipsize(lines[1], Math.max(40, Math.min(room, 220))) : null;
        ctx.font = '11px "Galmuri11 Bold", Galmuri11, sans-serif';
        let bw = ctx.measureText(top).width;
        ctx.font = '11px Galmuri11, sans-serif';
        if (sub) bw = Math.max(bw, ctx.measureText(sub).width);
        bw = Math.ceil(bw) + 10;
        const bh = sub ? 30 : 17, bx = Math.round(x - bw / 2), by = Math.round(y - bh - 2);
        const mine = who.pid === S.me;
        ctx.fillStyle = mine ? P.carpetEdge : P.labelInk; ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
        ctx.fillStyle = P.label; ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = P.labelInk; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.font = '11px "Galmuri11 Bold", Galmuri11, sans-serif'; ctx.fillText(top, x, by + 3);
        if (sub) {
          const rarity = hooks.rarity(who);
          const colors = {
            common: ['#344457','#a6c4d5','#ecf6ff'], rare: ['#154d7c','#63dfff','#fff'],
            epic: ['#50246f','#ebadff','#fff6ff'], legendary: ['#783d13','#ffe08b','#fff8d2'],
          }[rarity] || ['#344457','#a6c4d5','#ecf6ff'];
          const left = bx - 1, topY = by + 15, wide = bw + 2;
          ctx.fillStyle = colors[1]; ctx.fillRect(left, topY, wide, 15);
          const grad = ctx.createLinearGradient(0, topY, 0, topY + 15);
          grad.addColorStop(0, colors[0]); grad.addColorStop(.45, '#182035'); grad.addColorStop(1, colors[0]);
          ctx.fillStyle = grad; ctx.fillRect(left + 1, topY + 1, wide - 2, 13);
          if (rarity === 'epic' || rarity === 'legendary') {
            ctx.fillStyle = colors[1];
            for (const side of [left, left + wide]) {
              ctx.beginPath(); ctx.moveTo(side, topY + 2); ctx.lineTo(side + 4, topY + 7);
              ctx.lineTo(side, topY + 12); ctx.lineTo(side - 4, topY + 7); ctx.closePath(); ctx.fill();
            }
          }
          ctx.fillStyle = colors[2]; ctx.font = '11px Galmuri11, sans-serif'; ctx.fillText(sub, x, topY + 2);
        }
      }
      S.dirty = false;
    }
    function loop(now) {
      S.raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      // About eight frames a second is plenty for candles and pages; redraw at once on input.
      if (!S.dirty && (still.matches || now - S.last < 125)) return;
      S.last = now;
      draw(Date.now());
    }
    // pointer input: drag to pan, pinch or wheel to zoom, tap to open a reader's card
    const pointers = new Map();
    let moved = 0, pinch = null;
    canvas.addEventListener('pointerdown', e => {
      canvas.setPointerCapture?.(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0;
      if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: S.cam.z } }
    });
    canvas.addEventListener('pointermove', e => {
      const p = pointers.get(e.pointerId); if (!p) return;
      const r = canvas.getBoundingClientRect();
      if (pointers.size === 2 && pinch) {
        p.x = e.clientX; p.y = e.clientY;
        const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt(pinch.z * d / Math.max(1, pinch.d) / S.cam.z, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        moved += 10; return;
      }
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      S.cam.x -= dx / S.cam.z; S.cam.y -= dy / S.cam.z; clamp();
    });
    const up = e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
      if (e.type === 'pointerup' && moved < 8 && !pointers.size) {
        const r = canvas.getBoundingClientRect(), who = seatAt(e.clientX - r.left, e.clientY - r.top);
        if (who) hooks.open(who, e.clientX, e.clientY);
      }
    };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      const r = canvas.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    canvas.addEventListener('keydown', e => {
      const step = 40 / S.cam.z;
      const keys = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (keys[e.key]) { e.preventDefault(); S.cam.x += keys[e.key][0]; S.cam.y += keys[e.key][1]; clamp() }
      else if (e.key === '+' || e.key === '=') { const [x, y] = viewCentre(); zoomAt(1.25, x, y) }
      else if (e.key === '-') { const [x, y] = viewCentre(); zoomAt(0.8, x, y) }
      else if (e.key === '0') fit();
    });
    const resize = () => { size(); clamp() };
    addEventListener('resize', resize);
    S.raf = requestAnimationFrame(loop);
    return {
      S, fit, focusSeat, zoomAt, viewCentre, setCapacity,
      set(seats, me) { S.seats = new Map(seats.map(x => [x.seat, x])); S.me = me; S.dirty = true },
      setInsets(insets) { S.insets = insets; clamp() },
      redraw() { S.bg = null; S.dirty = true },
      seatPoint(i) { const s = S.L.seats[i]; const r = canvas.getBoundingClientRect(); const [x, y] = toScreen(s.cx, s.dy - 6); return { x: x + r.left, y: y + r.top } },
      destroy() { cancelAnimationFrame(S.raf); removeEventListener('resize', resize) },
    };
  }

  // ---- the library screen ----
  let active = null;
  const open = () => Boolean(active);

  function enter(A, bookId, chapter, opts = {}) {
    if (active) return active;
    const { h, dialog, avatar, toast } = MA.ui;
    let session = opts.recover ? MA.study.recover() : null;
    if (opts.recover && !session) return null;
    if (session) { bookId = session.book; chapter = session.chapter }
    const book = A.cat.byId.get(bookId);
    if (bookId != null && !book) { if (session) MA.study.finish(); return null }
    const direct = session?.direct ?? (bookId == null);
    if (!session) session = MA.study.start(bookId ?? null, chapter ?? null, 'solo', Math.floor(Math.random() * SOLO_CAPACITY), direct);

    const prefs = readPrefs();
    const L = {
      mode: 'solo', reason: 'starting', capacity: SOLO_CAPACITY, online: 0, seats: [], me: 'me', conn: null, es: null,
      heartbeat: 0, retry: 0, retryTimer: 0, recvAt: 0, timer: 0, closing: false, prefs, chooser: null,
    };
    const main = document.getElementById('game');
    main.inert = true;
    const status = h('p', { class: 'lib-status', role: 'status', 'aria-live': 'polite' });
    const actions = h('div', { class: 'row lib-actions' });
    const onlineEl = h('span', { class: 'lib-online' });
    const timeEl = h('span', { class: 'lib-time', role: 'timer', 'aria-label': t('내 공부 시간', 'My study time') });
    const canvas = h('canvas', { class: 'lib-canvas', tabindex: '0', 'aria-label': t('도서관 열람실. 끌어서 이동하고 두 손가락이나 휠로 확대합니다. 사람을 누르면 프로필이 열립니다.', 'Library reading room. Drag to move, pinch or scroll to zoom. Select a reader to see their card.') });
    const pauseBtn = h('button', { class: 'px-btn', type: 'button', 'data-lib': 'pause', onclick: () => setRunning(!MA.study.session?.running) });
    const finishBtn = h('button', { class: 'px-btn primary', type: 'button', 'data-lib': 'finish', onclick: () => finish(true) }, t('공부 마치기', 'Finish'));
    const totalsEl = h('small', { class: 'lib-totals' });
    const peopleEl = h('div', { class: 'lib-people' });
    const card = h('div', { class: 'px-panel lib-card', role: 'dialog', 'aria-modal': 'false', hidden: true });
    const chapterSel = h('select', { id: 'libChapter', onchange: e => setChapter(bookNow(), e.target.value === '' ? null : Number(e.target.value)) });
    const bookSel = h('select', { id: 'libBook', onchange: e => { const b = A.cat.byId.get(e.target.value); setChapter(b?.id ?? null, b ? nextChapter(b.id) : null) } });
    const coverBox = h('div', { class: 'lib-cover' });
    const desk = h('aside', { class: 'px-panel lib-desk', 'aria-label': t('공부 패널', 'Study panel') },
      h('div', { class: 'lib-book' }, coverBox, h('div', null,
        h('label', { class: 'lib-field' }, h('span', null, t('책', 'Book')), bookSel),
        h('label', { class: 'lib-field' }, h('span', null, t('장', 'Chapter')), chapterSel))),
      h('div', { class: 'row lib-controls' }, pauseBtn, finishBtn),
      totalsEl,
      h('small', { class: 'lib-note' }, t('공부 시간은 도서관에 머문 시간을 기록할 뿐, 실제 집중 여부를 확인하지 않아요. 경험치는 장 도전으로만 얻어요.', 'Study time records how long this session was open; it does not verify focus. XP still comes only from chapter challenges.')),
      status, actions,
      h('details', { class: 'lib-more' }, h('summary', null, t('열람실 사람들', 'Readers in this room')), peopleEl),
      sharingBox());
    const hud = h('header', { class: 'px-panel lib-hud', 'aria-label': t('도서관', 'Library') },
      h('strong', null, t('도서관', 'Library')), onlineEl, timeEl,
      h('button', { class: 'px-btn', type: 'button', 'data-lib': 'exit', onclick: () => finish(false) }, t('나가기', 'Exit')));
    const zoom = h('div', { class: 'px-panel lib-zoom' },
      h('button', { class: 'px-btn', type: 'button', 'aria-label': t('확대', 'Zoom in'), onclick: () => sc.zoomAt(1.4, ...sc.viewCentre()) }, h('i', { class: 'ic ic-plus' })),
      h('button', { class: 'px-btn', type: 'button', 'aria-label': t('축소', 'Zoom out'), onclick: () => sc.zoomAt(1 / 1.4, ...sc.viewCentre()) }, h('i', { class: 'ic ic-minus' })),
      h('button', { class: 'px-btn', type: 'button', 'aria-label': t('열람실 전체', 'Whole room'), onclick: () => sc.fit() }, h('i', { class: 'ic ic-fit' })));
    const root = h('section', { id: 'library', 'aria-label': t('도서관', 'Library'), 'data-mode': 'solo' }, canvas, hud, zoom, desk, card);
    document.body.append(root);
    const sc = scene(canvas, { describe, rarity, open: openCard });

    function bookNow() { return MA.study.session ? MA.study.session.book : bookId }
    function chapterNow() { return MA.study.session ? MA.study.session.chapter : chapter }
    function nextChapter(id) {
      const b = A.cat.byId.get(id), got = A.progress.cleared[id] || {};
      return (b.stages.find(s => !(s.n in got)) || b.stages[0])?.n ?? null;
    }
    function stageLabel(id, n) {
      const s = A.cat.byId.get(id)?.stages.find(x => x.n === n);
      return s ? (s.label || s.n) + '. ' + s.title : null;
    }
    function chapterShort(id, n) {
      const s = A.cat.byId.get(id)?.stages.find(x => x.n === n);
      return s ? t((s.label || s.n) + '장', 'Ch. ' + (s.label || s.n)) : null;
    }
    function describe(who) {
      return who.title && A.map.game.knownTitle(who.title) ? A.map.game.titleLabel(who.title) : t('칭호 없음', 'No title');
    }
    function rarity(who) { return A.map.game.titleRarity(who.title) }
    function medal(who) { return h('span', { class: 'atlas-medal', 'data-rarity': rarity(who) }, describe(who)) }
    function myCard() {
      const pr = MA.friends.profileOf(A.progress);
      return { nick: MA.accounts.currentUser()?.nick || pr.nick || t('탐험가', 'Explorer'), avatar: pr.avatar, level: null, title: A.map.game.titles.includes(A.progress.title) ? A.progress.title : null,
        book: null, chapter: null,
        friendRequests: L.prefs.friendRequests, paused: !MA.study.session?.running };
    }
    function soloSeats() {
      const c = myCard(), s = MA.study.session;
      return [{ seat: s ? s.seat % SOLO_CAPACITY : 0, pid: 'me', nick: c.nick, avatar: c.avatar, title: c.title, level: null, book: null, chapter: null, running: Boolean(s?.running), ms: s?.acc || 0, friendRequests: false }];
    }

    function fillSelectors() {
      const id = bookNow(), b = A.cat.byId.get(id);
      const ids = A.cat.books.filter(x => x.stages.length).map(x => x.id);
      bookSel.replaceChildren(h('option', { value: '' }, t('책 선택 안 함', 'No book selected')), ...ids.map(x => h('option', { value: x }, A.cat.byId.get(x).title)));
      bookSel.value = id ?? '';
      chapterSel.replaceChildren(h('option', { value: '' }, t('장 선택 안 함', 'No chapter')), ...(b?.stages || []).map(s => h('option', { value: String(s.n) }, stageLabel(id, s.n))));
      chapterSel.disabled = !b;
      chapterSel.value = chapterNow() === null ? '' : String(chapterNow());
      coverBox.replaceChildren(...(b ? [MA.covers.element(b, 'list', null)] : []));
    }
    function render() {
      const s = MA.study.session, running = Boolean(s?.running);
      pauseBtn.disabled = !bookNow();
      pauseBtn.textContent = running ? t('일시정지', 'Pause') : t('계속하기', 'Resume');
      pauseBtn.setAttribute('aria-pressed', String(!running));
      root.dataset.mode = L.mode;
      root.dataset.reason = L.reason;
      onlineEl.textContent = L.mode === 'shared'
        ? (L.reason === 'connected' ? t('온라인 ', 'Online ') + L.online + '/' + L.capacity : t('연결 끊김', 'Disconnected'))
        : t('개인 열람실', 'Personal room');
      const seats = L.mode === 'shared' && L.reason === 'connected' ? L.seats : soloSeats();
      sc.setCapacity(L.mode === 'shared' ? L.capacity : SOLO_CAPACITY);
      sc.set(seats, L.mode === 'shared' && L.reason === 'connected' ? L.me : 'me');
      peopleEl.replaceChildren(...seats.map(who => h('button', { type: 'button', class: 'line lib-person', onclick: e => openCard(who, e.clientX, e.clientY) },
        avatar(who.avatar, 2), h('div', null, h('span', null, who.nick + (who.pid === (L.mode === 'shared' ? L.me : 'me') ? t(' (나)', ' (me)') : '')), medal(who)))));
      tick();
    }
    function tick() {
      const ms = MA.study.tick();
      if (!MA.study.session) { if (!L.closing) elsewhere(); return }
      timeEl.textContent = MA.study.clock(ms);
      const tot = MA.study.totals(bookNow());
      totalsEl.textContent = t('오늘 ', 'Today ') + MA.study.clock(tot.today) + (bookNow() ? t(' · 이 책 ', ' · This book ') + MA.study.clock(tot.book) : '');
      if (!card.hidden && card.dataset.pid) {
        const who = currentSeats().find(x => x.pid === card.dataset.pid);
        const el = card.querySelector('[data-time]');
        if (who && el) el.textContent = MA.study.clock(seatMs(who));
      }
    }
    const currentSeats = () => L.mode === 'shared' && L.reason === 'connected' ? L.seats : soloSeats();
    const seatMs = who => who.pid === 'me' ? (MA.study.session?.acc || 0) : who.ms + (who.running ? Math.max(0, Date.now() - L.recvAt) : 0);

    function setStatus(reason, text, buttons = []) {
      L.reason = reason;
      status.textContent = text;
      actions.replaceChildren(...buttons.map(([label, fn]) => h('button', { class: 'px-btn', type: 'button', onclick: fn }, label)));
      render();
    }

    // ---- personal (solo) room ----
    function solo(reason) {
      stopShared();
      L.mode = 'solo';
      MA.study.setMode('solo', MA.study.session?.seat ?? 0);
      const retry = [t('공동 열람실 다시 시도', 'Try the shared room again'), () => goShared()];
      const texts = {
        file: [t('오프라인 개인 열람실이에요. 다른 사람은 보이지 않아요.', 'This is an offline personal room. No other readers are shown.')],
        pages: [t('이 주소에는 계정 서버가 없어 개인 열람실로 열었어요. 다른 사람은 보이지 않아요.', 'This address has no account server, so this is a personal room. No other readers are shown.')],
        'signed-out': [t('로그인하면 같은 시간에 공부하는 사람들과 공동 열람실에 앉을 수 있어요. 지금은 개인 열람실이에요.', 'Sign in under Friends to sit in the shared room with other readers. This is your personal room.'), retry],
        full: [t('공동 열람실이 가득 차서 개인 열람실에 앉았어요.', 'The shared room is full, so you are in a personal room.'), retry],
        unreachable: [t('계정 서버에 연결할 수 없어 개인 열람실로 열었어요. 공부 시간은 계속 기록돼요.', 'The account server could not be reached, so this is a personal room. Your study time is still recorded.'), retry],
        chosen: [t('혼자 공부하는 중이에요. 다른 사람은 보이지 않아요.', 'You are studying on your own. No other readers are shown.'), [t('공동 열람실로 옮기기', 'Move to the shared room'), () => goShared()]],
      };
      const [text, ...buttons] = texts[reason] || texts.file;
      setStatus(reason, text, buttons);
    }
    function serverAvailable() {
      if (document.documentElement.dataset.host === 'pages') return 'pages';
      if (!['https:', 'http:'].includes(location.protocol) || !window.isSecureContext) return 'file';
      return null;
    }
    // ---- shared room ----
    async function consent() {
      const box = (key, label) => h('label', { class: 'lib-check' }, h('input', { type: 'checkbox', checked: L.prefs[key], onchange: e => { L.prefs[key] = e.target.checked } }), label);
      const body = h('div', { class: 'lib-consent' },
        h('p', null, t('공동 열람실에서는 같은 방에 앉은 사람들에게 닉네임, 아바타, 장착한 칭호와 이번 자리의 공부 시간이 보여요. 읽는 책과 레벨은 공개하지 않아요.', 'In the shared room, readers see your nickname, avatar, equipped title and time seated. Your book and level are not shared.')),
        box('friendRequests', t('도서관에서 친구 요청 받기 (요청을 수락하거나 거절할 때까지 보낸 사람의 목록에 내 계정 아이디가 보여요)', 'Accept friend requests in the library (the sender sees my username in their sent requests)')),
        h('small', null, t('이메일, 계정 아이디, 메모, 진도 기록은 보이지 않아요. 나가면 자리 정보는 지워져요.', 'Your email, username, notes and progress history are never shown. Your seat details are removed when you leave.')));
      const ok = await dialog(t('공동 열람실에 앉기', 'Sit in the shared room'), body,
        [{ label: t('혼자 공부하기', 'Study alone'), value: false }, { label: t('공동 열람실 입장', 'Enter shared room'), value: true, primary: true }]);
      if (ok) { L.prefs.consent = true; savePrefs(L.prefs) }
      return Boolean(ok);
    }
    async function goShared() {
      const why = serverAvailable();
      if (why) return solo(why);
      setStatus('connecting', t('공동 열람실에 연결하는 중…', 'Connecting to the shared room…'));
      let me;
      try { me = await MA.accounts.api('session') } catch { return active && solo('unreachable') }
      if (!active) return;
      if (!me.user) return solo('signed-out');
      if (!L.prefs.consent && !await consent()) return active && solo('chosen');
      if (!active) return;
      return join();
    }
    async function join() {
      clearTimeout(L.retryTimer);
      let r;
      try { r = await MA.accounts.api('library/join', 'POST', { room: ROOM, ...myCard() }) }
      catch (err) {
        if (!active) return;
        if (err.status === 409) return solo('full');
        if (err.status === 401) return solo('signed-out');
        if (err.status) return solo('unreachable');
        if (L.mode === 'shared') return reconnectLater();
        return solo('unreachable');
      }
      if (!active) { MA.accounts.api('library/leave', 'POST', { conn: r.conn }).catch(() => { }); return }
      L.mode = 'shared'; L.conn = r.conn; L.me = r.you; L.capacity = r.capacity; L.online = r.online; L.seats = r.seats; L.recvAt = Date.now(); L.retry = 0;
      MA.study.setMode('shared', r.seat);
      setStatus('connected', t('공동 열람실이에요. 같은 방 사람들에게 닉네임과 공개를 고른 정보가 보여요.', 'You are in the shared room. Readers here see your nickname and what you chose to show.'),
        [[t('혼자 공부로 바꾸기', 'Switch to studying alone'), () => { leaveServer(); solo('chosen') }]]);
      if (!L.moved) { sc.focusSeat(r.seat); L.moved = true }
      listen();
      clearInterval(L.heartbeat);
      L.heartbeat = setInterval(beat, Math.max(2000, r.heartbeat || 15000));
    }
    function listen() {
      L.es?.close();
      const es = new EventSource('/api/library/events?conn=' + encodeURIComponent(L.conn));
      L.es = es;
      es.addEventListener('state', e => {
        if (!active || L.es !== es) return;
        let data; try { data = JSON.parse(e.data) } catch { return }
        if (!Array.isArray(data.seats)) return;
        L.seats = data.seats; L.online = data.online; L.capacity = data.capacity; L.recvAt = Date.now();
        if (L.reason !== 'connected') setStatus('connected', t('다시 연결됐어요.', 'Reconnected.'), [[t('혼자 공부로 바꾸기', 'Switch to studying alone'), () => { leaveServer(); solo('chosen') }]]);
        else render();
      });
      es.addEventListener('signed-out', () => { if (L.es === es) solo('signed-out') });
      es.addEventListener('replaced', () => { if (L.es === es) replaced() });
      es.addEventListener('expired', () => { if (L.es === es) { es.close(); join() } });
      es.addEventListener('closing', () => { if (L.es === es) { es.close(); reconnectLater() } });
      es.onerror = () => { if (es.readyState === EventSource.CLOSED && L.es === es) reconnectLater() };
    }
    async function beat() {
      if (!L.conn) return;
      try { await MA.accounts.api('library/heartbeat', 'POST', { conn: L.conn }) }
      catch (err) {
        if (!active) return;
        if (err.status === 409) return replaced();
        if (err.status === 404) return join();
        if (err.status === 401) return solo('signed-out');
        reconnectLater();
      }
    }
    function reconnectLater() {
      if (!active || L.mode !== 'shared') return;
      L.es?.close(); L.es = null;
      clearInterval(L.heartbeat); clearTimeout(L.retryTimer);
      if (L.reason !== 'reconnecting') setStatus('reconnecting', t('연결이 끊겼어요. 다시 연결하는 중… 공부 시간은 이 기기에 계속 기록돼요. 연결이 없는 동안 다른 사람은 보이지 않아요.', 'Connection lost. Reconnecting… Your study time is still recorded on this device. Other readers are hidden until you reconnect.'));
      const wait = Math.min(30000, 2000 * 2 ** Math.min(4, L.retry++));
      L.retryTimer = setTimeout(join, wait);
    }
    // Another window (or device) took over: this one stops timing and gives up the seat.
    function replaced() {
      stopShared();
      MA.study.release();
      setStatus('replaced', t('다른 창에서 도서관을 열어 이 창은 자리를 넘겼어요. 공부 시간은 그 창에서 기록돼요.', 'The library was opened in another window, so this window gave up its seat. Study time is recorded there.'),
        [[t('이 창에서 다시 앉기', 'Sit here again'), takeBack]]);
    }
    function elsewhere() {
      if (['replaced', 'elsewhere'].includes(L.reason)) return;
      stopShared();
      setStatus('elsewhere', t('다른 창에서 이 공부를 이어가고 있어요. 이 창의 타이머는 멈췄어요.', 'This session continues in another window. The timer here has stopped.'),
        [[t('이 창에서 다시 앉기', 'Sit here again'), takeBack]]);
    }
    function takeBack() {
      const s = MA.study.recover();
      if (!s) { L.closing = true; close(); if (bookId && !direct) A.openBook(bookId, { fly: true }); return }
      fillSelectors();
      if (s.mode === 'shared' || L.mode === 'shared') { L.mode = 'shared'; join() } else solo('chosen');
    }
    function stopShared() {
      L.es?.close(); L.es = null;
      clearInterval(L.heartbeat); clearTimeout(L.retryTimer);
      L.conn = null;
      L.seats = [];
    }
    function leaveServer() {
      if (L.conn) MA.accounts.api('library/leave', 'POST', { conn: L.conn }).catch(() => { });
      stopShared();
    }
    function push(fields) {
      if (L.mode === 'shared' && L.conn && L.reason === 'connected') {
        MA.accounts.api('library/update', 'POST', { conn: L.conn, ...fields }).then(r => {
          if (!active || !r.seats) return;
          L.seats = r.seats; L.online = r.online; L.recvAt = Date.now(); render();
        }).catch(err => { if (err.status === 409) replaced(); else if (err.status === 404) join() });
      }
    }

    // ---- controls ----
    function setRunning(run) {
      if (run && !bookNow()) return;
      if (run) MA.study.resume(); else MA.study.pause();
      push({ paused: !run });
      render();
    }
    function setChapter(id, n) {
      MA.study.setChapter(id, n);
      fillSelectors();
      push({ paused: !MA.study.session?.running });
      render();
    }
    function sharingBox() {
      const box = (key, label) => h('label', { class: 'lib-check' }, h('input', { type: 'checkbox', checked: readPrefs()[key], 'data-pref': key, onchange: e => {
        L.prefs[key] = e.target.checked; savePrefs(L.prefs);
        const c = myCard();
        push(key === 'showBook' ? { book: c.book, chapter: c.chapter } : key === 'showLevel' ? { level: c.level } : { friendRequests: c.friendRequests });
        render();
      } }), label);
      const nick = h('input', { type: 'text', maxlength: '20', readOnly:!!MA.accounts.currentUser()?.nick, value: MA.accounts.currentUser()?.nick || MA.friends.profileOf(A.progress).nick, 'aria-label': t('닉네임', 'Nickname'), onchange: e => {
        A.setProfile({ nick: MA.friends.cleanText(e.target.value, 20) });
        push({ nick: myCard().nick }); render();
      } });
      return h('details', { class: 'lib-more' }, h('summary', null, t('공개 설정', 'What others see')),
        h('label', { class: 'lib-field' }, h('span', null, t('닉네임', 'Nickname')), nick),
        h('div', { class: 'avatars', role: 'group', 'aria-label': t('아바타', 'Avatar') }, MA.friends.AVATARS.map((a, i) => h('button', { class: 'avatar-btn', type: 'button', 'aria-label': t(a.ko, a.en), onclick: e => {
          A.setProfile({ avatar: i });
          for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === e.currentTarget));
          push({ avatar: i }); render();
        }, 'aria-pressed': String(i === MA.friends.profileOf(A.progress).avatar) }, avatar(i, 2)))),
        h('label', { class: 'lib-field' }, h('span', null, t('장착 칭호', 'Equipped title')),
          h('select', { 'aria-label': t('장착 칭호', 'Equipped title'), onchange: e => { A.setTitle(e.target.value || null); push({ title: myCard().title }); render() } },
            h('option', { value: '', selected: !A.map.game.titles.includes(A.progress.title) }, t('칭호 없음', 'No title')), ...A.map.game.titles.map(value => h('option', { value, selected: value === A.progress.title }, A.map.game.titleLabel(value))))),
        box('friendRequests', t('도서관에서 친구 요청 받기', 'Accept friend requests here')),
        h('small', null, t('공동 열람실에서만 다른 사람에게 보여요.', 'Shown only to readers in the shared room.')));
    }

    // ---- profile card ----
    function openCard(who, x, y) {
      const meNow = who.pid === (L.mode === 'shared' ? L.me : 'me');
      const lines = [
        h('div', { class: 'row' }, avatar(who.avatar, 3), h('div', null, h('strong', { class: 'lib-nick' }, who.nick + (meNow ? t(' (나)', ' (me)') : '')),
          medal(who))),
        h('p', null, t('이번 자리 ', 'Seated for '), h('span', { 'data-time': '' }, MA.study.clock(seatMs(who))), who.running ? '' : t(' · 쉬는 중', ' · on a break')),
        h('small', null, t('앉아 있던 시간이며 집중 여부는 확인하지 않아요.', 'Time seated; focus is not verified.')),
      ];
      const note = h('p', { class: 'lib-card-status', role: 'status' });
      if (!meNow && L.mode === 'shared') {
        if (who.friendRequests) lines.push(h('button', { class: 'px-btn primary', type: 'button', 'data-lib': 'friend', onclick: async e => {
          e.currentTarget.disabled = true;
          try { await MA.accounts.api('library/friend', 'POST', { conn: L.conn, pid: who.pid }); note.textContent = t('친구 요청을 보냈어요. 동료 패널의 보낸 요청에서 확인할 수 있어요.', 'Friend request sent. See Sent requests under Friends.') }
          catch (err) { note.textContent = err.status === 409 ? t('이미 친구이거나 요청이 오가는 중이에요.', 'You are already friends or a request is pending.') : err.message; e.currentTarget.disabled = false }
        } }, t('친구 요청', 'Add friend')));
        else lines.push(h('small', null, t('이 사람은 도서관에서 친구 요청을 받지 않아요.', 'This reader does not accept friend requests here.')));
      }
      lines.push(note);
      card.replaceChildren(h('div', { class: 'panel-head' }, h('button', { class: 'px-btn close', type: 'button', 'aria-label': t('닫기', 'Close'), onclick: closeCard }, h('i', { class: 'ic ic-close' }))), ...lines);
      card.dataset.pid = who.pid;
      card.setAttribute('aria-label', t('프로필', 'Profile') + ': ' + who.nick);
      card.hidden = false;
      if (innerWidth > 700 && x !== undefined) {
        const r = card.getBoundingClientRect();
        card.style.left = Math.round(Math.max(8, Math.min(innerWidth - r.width - 8, x + 12))) + 'px';
        card.style.top = Math.round(Math.max(60, Math.min(innerHeight - r.height - 8, y - r.height / 2))) + 'px';
      } else { card.style.left = ''; card.style.top = '' }
      card.querySelector('button.close').focus();
    }
    function closeCard() { card.hidden = true; delete card.dataset.pid; canvas.focus() }
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('dialogWrap')) { e.stopPropagation(); if (!card.hidden) closeCard() } });

    // ---- leaving ----
    async function finish(summary) {
      if (L.closing) return;
      L.closing = true;
      const done = MA.study.finish();
      leaveServer();
      if (summary && done && done.book) {
        await dialog(t('공부 기록', 'Study record'), h('div', { class: 'lib-summary' },
          h('p', null, A.cat.byId.get(done.book)?.title, done.chapter !== null ? ' · ' + chapterShort(done.book, done.chapter) : ''),
          h('p', null, t('이번 공부 ', 'This session ') + MA.study.clock(done.ms)),
          h('p', null, t('오늘 합계 ', 'Today ') + MA.study.clock(done.today) + t(' · 이 책 합계 ', ' · This book ') + MA.study.clock(done.bookTotal)),
          h('small', null, t('도서관에 머문 시간을 기록했어요. 집중도를 확인한 기록은 아니며 경험치는 주지 않아요.', 'This records the time the session was open. It does not verify focus and gives no XP.'))),
          [{ label: direct ? (document.getElementById('hub').hidden ? t('지도로 돌아가기', 'Back to map') : t('메인으로 돌아가기', 'Back to home')) : t('책으로 돌아가기', 'Back to the book'), value: true, primary: true }]);
      } else if (done?.book) toast(t('공부 기록 ', 'Study recorded ') + MA.study.clock(done.ms), A.cat.byId.get(done.book)?.title, 2600);
      close();
      if (done?.book && !direct) A.openBook(done.book, { fly: true });
    }
    function close() {
      clearInterval(L.timer);
      stopShared();
      sc.destroy();
      removeEventListener('pagehide', persist);
      document.removeEventListener('visibilitychange', persist);
      removeEventListener('online', onOnline);
      root.remove();
      main.inert = false;
      active = null;
    }
    const persist = () => MA.study.flush();
    const onOnline = () => { if (L.mode === 'shared' && L.reason === 'reconnecting') join() };
    addEventListener('pagehide', persist);
    document.addEventListener('visibilitychange', persist);
    addEventListener('online', onOnline);

    // ---- start ----
    function placeInsets() {
      const d = desk.getBoundingClientRect(), hd = hud.getBoundingClientRect();
      sc.setInsets(innerWidth > 700 ? { right: innerWidth - d.left, bottom: 0, top: hd.bottom } : { right: 0, bottom: innerHeight - d.top, top: hd.bottom });
    }
    fillSelectors();
    sc.setCapacity(SOLO_CAPACITY);
    placeInsets();
    addEventListener('resize', placeInsets);
    sc.focusSeat(MA.study.session.seat % SOLO_CAPACITY);
    L.timer = setInterval(tick, 1000);
    active = { L, root, scene: sc, finish, render, join, describe, close: () => finish(false) };
    render();
    canvas.focus();
    const offline = serverAvailable();
    if (offline) solo(offline);
    else if (opts.recover && session.mode === 'solo') solo('chosen');
    else goShared();
    return active;
  }

  // Test and debugging view of the open library.
  function state() {
    if (!active) return null;
    const { L, scene: sc } = active;
    const seats = L.mode === 'shared' && L.reason === 'connected' ? L.seats : null;
    return { mode: L.mode, reason: L.reason, online: L.online, capacity: L.capacity, me: L.me, seats: seats ? seats.map(s => ({ ...s })) : null,
      drawn: sc.S.seats.size, camera: { ...sc.S.cam }, session: MA.study.session && { ...MA.study.session } };
  }
  return { enter, open, state, readPrefs, layout, seatPoint: i => active?.scene.seatPoint(i), get active() { return active } };
})();
