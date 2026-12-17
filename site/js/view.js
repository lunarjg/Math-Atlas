// The map view: a full-screen canvas with a camera (zoom anchored at the pointer, pan by drag,
// pinch, wheel and keys), crisp nearest-neighbour scaling and level-of-detail labels.
'use strict';
MA.view = (() => {
  const { clamp } = MA.util;
  const t = (ko, en) => MA.lang ? MA.lang.t(ko, en) : ko;
  const fieldName = region => MA.lang ? MA.lang.field(region) : region.ko;
  const LOD = { far: 1, near: 2.5 }; // CSS px per art px: below far = continents; from near = book labels

  function create(canvas, minimap, hooks) {
    const ctx = canvas.getContext('2d'), mctx = minimap.getContext('2d');
    const v = { labelHits: [], blocked: [], insets: { top: 0, bottom: 0, left: 0, right: 0 }, world: null, map: null, image: null, mini: null, cam: { x: 0, y: 0, z: 2 }, target: null, dpr: 1, w: 0, h: 0, dirty: true, hover: null, selected: null, focusProvince: null, focusContinent: null, night: false, reduce: false, covers: null };
    const pointers = new Map();
    let drag = null, pinch = null, snapTimer = 0, pendingTap = null;

    function resize() {
      v.dpr = Math.max(1, Math.round(window.devicePixelRatio || 1));
      v.w = canvas.clientWidth; v.h = canvas.clientHeight;
      canvas.width = Math.round(v.w * v.dpr); canvas.height = Math.round(v.h * v.dpr);
      if (v.world && v.cam.z < minZoom()) v.cam.z = minZoom();
      clampCam(true); v.dirty = true;
    }
    // Fit inside the area the HUD and toolbars leave free.
    const fitZoom = () => v.world ? Math.min((v.w - v.insets.left - v.insets.right) / v.world.W, (v.h - v.insets.top - v.insets.bottom) / v.world.H) : 1;
    // Zooming out stops once the whole map fits; there is nothing more to see past that.
    const minZoom = () => fitZoom();
    const maxZoom = 8;
    function clampCam(framing = false) {
      if (!v.world) return;
      const c = v.cam, hw = v.w / (2 * c.z), hh = v.h / (2 * c.z);
      // Allow the coast to sit at the centre, including when a panel offsets a fly-to target.
      // A manual pan must keep at least a quarter of the viewport over the map on each axis.
      const margin = framing ? 1 : 0.5;
      c.x = clamp(c.x, -hw * margin, v.world.W + hw * margin);
      c.y = clamp(c.y, -hh * margin, v.world.H + hh * margin);
    }
    // Rendered scale: whole device pixels per art pixel once zoomed in, so pixels stay square.
    function scale() {
      const d = v.cam.z * v.dpr;
      if (pointers.size || v.target || v.live) return d;
      return d >= 1 ? Math.max(1, Math.round(d)) : d;
    }
    const toWorld = (sx, sy) => { const s = scale() / v.dpr; return [v.cam.x + (sx - v.w / 2) / s, v.cam.y + (sy - v.h / 2) / s] };
    const toScreen = (wx, wy) => { const s = scale() / v.dpr; return [(wx - v.cam.x) * s + v.w / 2, (wy - v.cam.y) * s + v.h / 2] };
    function reportExploration() {
      if (v.world && v.cam.z > fitZoom() * 1.05) hooks.onExploreAt?.(v.cam.x, v.cam.y);
    }
    function interruptMotion() {
      clearTimeout(snapTimer);
      v.target = null; v.live = false;
    }
    function zoomAt(z, sx, sy) {
      const target = clamp(z, minZoom(), maxZoom);
      if (target === v.cam.z) return;
      cancelTap();
      const [wx, wy] = toWorld(sx, sy);
      v.target = null; v.live = true; v.cam.z = target;
      v.cam.x = wx - (sx - v.w / 2) / target; v.cam.y = wy - (sy - v.h / 2) / target;
      clampCam(); v.dirty = true;
      // A held pinch is settled on release. A wheel gesture settles once input stops.
      clearTimeout(snapTimer);
      if (!pointers.size) snapTimer = setTimeout(() => settleZoom(sx, sy), 160);
    }
    function settleZoom(ax, ay) {
      const d = v.cam.z * v.dpr, z = d >= 1 ? Math.max(1, Math.round(d)) / v.dpr : v.cam.z;
      // At the zoom-out limit the whole map is centred in the free area.
      if (z <= minZoom()) animateTo({ ...fitView(), explore: true });
      else animateTo({ z, ax, ay, explore: true });
    }
    // Smooth moves: interpolate the camera; anchored zooms keep the anchor point fixed.
    // Only an explicitly user-initiated animation commits an exploration location.
    function animateTo(target) {
      cancelTap(); interruptMotion();
      const from = { ...v.cam };
      v.target = { ...target, from, start: performance.now(), dur: 260 };
      if (v.reduce || (from.x === (target.x ?? from.x) && from.y === (target.y ?? from.y) && from.z === (target.z ?? from.z))) {
        step(v.target.start + v.target.dur);
      }
      v.dirty = true;
    }
    function step(now) {
      const t = v.target; if (!t) return;
      const k = Math.min(1, (now - t.start) / t.dur), e = 1 - Math.pow(1 - k, 3);
      if (t.ax !== undefined) {
        const z = t.from.z + (t.z - t.from.z) * e, s0 = t.from.z;
        const wx = t.from.x + (t.ax - v.w / 2) / s0, wy = t.from.y + (t.ay - v.h / 2) / s0;
        v.cam.z = z; v.cam.x = wx - (t.ax - v.w / 2) / z; v.cam.y = wy - (t.ay - v.h / 2) / z;
      } else {
        if (t.z !== undefined) v.cam.z = t.from.z + (t.z - t.from.z) * e;
        if (t.x !== undefined) { v.cam.x = t.from.x + (t.x - t.from.x) * e; v.cam.y = t.from.y + (t.y - t.from.y) * e }
      }
      clampCam(!t.explore);
      if (k >= 1) {
        v.target = null;
        hooks.onCamera?.(v);
        if (t.explore) reportExploration();
        if (t.destination && !v.reduce) hooks.onArrival?.(...toScreen(...t.destination));
      }
      v.dirty = true;
    }

    // ---- drawing ----
    function font(px, bold) { return (bold ? '' : '') + (px * v.dpr) + 'px ' + (bold ? '"Galmuri11 Bold", Galmuri11' : 'Galmuri11') + ', sans-serif' }
    // Ink colours for labels, matching the parchment palette.
    const INK = () => v.night ? { paper: '#5a4028', light: '#6c4e32', ink: '#f0dcb0', soft: '#c8a878', faint: '#8a6e4a', red: '#e0644a', halo: '#3e2a18', fold: '#4a3420' }
      : { paper: '#e8d3a2', light: '#f4e6c0', ink: '#3b2412', soft: '#6e4a2a', faint: '#a8875a', red: '#a8321e', halo: '#f1e0b6', fold: '#d2b680' };
    // Labels: 'ribbon' (a banner with forked tails), 'halo' (ink text with a paper halo) or
    // 'title' (big Korean with spaced English capitals). Labels that collide are skipped.
    const crown = ['.....k.....','....kgk....','k..kwggk..k','kgkkgggkkgk','kwgggrgggwk','.kgggggggk.','.kkkkkkkkk.','.kwwgggggk.','.kkkkkkkkk.'];
    const enamel = {k:'#37192b',g:'#ffc133',w:'#fffbd0',r:'#ae2544'};
    // A label that would overlap another moves a little up or down before it gives up its place.
    function nudged(text, x, y, opt, step = 14) {
      for (const k of [0, -1, 1, -2, 2]) if (plaque(text, x, y + k * step, opt)) return true;
      return false;
    }
    function plaque(text, x, y, opt = {}) {
      const scope = opt.hit?.fieldLabel ? 'field.'+opt.hit.fieldLabel :
        opt.hit?.continentLabel ? 'continent.'+opt.hit.continentLabel : null;
      const locked=opt.hit?.fieldLabel ? v.map.unexploredLand(opt.hit.fieldLabel) :
        opt.hit?.continentLabel && v.world.conts.find(c=>c.key===opt.hit.continentLabel)?.provinces.every(p=>v.map.unexploredLand(p.key));
      const crowned = !locked && !!scope && v.map.conquered.has(scope);
      const d = v.dpr, size = opt.size || 11, style = opt.style || 'ribbon', C = INK();
      const lines = Array.isArray(text) ? text : [text], sizes = lines.map((t, i) => i === 0 ? size : opt.sub || 11);
      const widths = lines.map((t, i) => { ctx.font = font(sizes[i], i === 0 && opt.bold); return Math.ceil(ctx.measureText(t).width) });
      const lhs = sizes.map(z => Math.round(z * 1.3) * d), tail = style === 'ribbon' ? 7 * d : 0;
      const unit = Math.max(1,Math.round(d * (size>=15 ? 2 : 1)));
      const badge = locked || crowned ? 11 * unit + 4 * d : 0;
      const w = Math.max(widths[0]+badge,...widths) + 10 * d, h = lhs.reduce((a, b) => a + b, 0) + 4 * d;
      const px = Math.round(x * d - w / 2), py = Math.round(y * d);
      const box = { x: (px - tail) / d - 2, y: py / d - 1, w: (w + 2 * tail) / d + 4, h: h / d + 4 };
      const hits = r => box.x < r.x + r.w && r.x < box.x + box.w && box.y < r.y + r.h && r.y < box.y + box.h;
      if (taken.some(hits) || (!opt.force && v.blocked.some(hits))) return null;
      taken.push(box);
      if (opt.hit && box.x < v.w && box.y < v.h && box.x + box.w > 0 && box.y + box.h > 0) {
        v.labelHits.push({ ...box, ...opt.hit, crowned });
      }
      const fg = opt.fg || C.ink, bg = opt.bg || C.light, edge = opt.edge || C.ink;
      if (style === 'ribbon') {
        // Tails: folded ends behind the band, with a V notch cut into the outer end.
        for (const side of [-1, 1]) {
          const ty = py + 3 * d;
          for (let j = -d; j < h + d; j += d) {
            const notch = Math.max(0, 4 * d - Math.abs(j - Math.round(h / 2 / d) * d)), len = tail - notch, x0 = side < 0 ? px - tail + notch : px + w, rim = j < 0 || j >= h;
            ctx.fillStyle = rim ? edge : opt.fold || C.fold; ctx.fillRect(x0, ty + j, len, d);
            if (!rim) { ctx.fillStyle = edge; ctx.fillRect(side < 0 ? x0 - d : x0 + len, ty + j, d, d) }
          }
        }
        ctx.fillStyle = edge; ctx.fillRect(px, py - d, w, h + 2 * d);
        ctx.fillStyle = bg; ctx.fillRect(px, py, w, h);
        ctx.fillStyle = edge; ctx.fillRect(px - d, py, d, h);  ctx.fillRect(px + w, py, d, h);
      }
      if (locked) {
        const left=Math.round(x*d-(widths[0]+badge)/2), top=Math.round(py+2*d+(lhs[0]-10*unit)/2);
        ['...####...','..#....#..','..#....#..','..#....#..','.########.','.#++++++#.','.#++##++#.','.#++##++#.','.#++++++#.','.########.']
          .forEach((row,j)=>[...row].forEach((pixel,i)=>{
            if(pixel==='.')return;
            ctx.fillStyle=pixel==='#'?'#392538':'#f6bd58';
            ctx.fillRect(left+i*unit,top+j*unit,unit,unit);
          }));
      }
      if (crowned) {
        const left=Math.round(x*d-(widths[0]+badge)/2), top=Math.round(py+2*d+(lhs[0]-9*unit)/2);
        crown.forEach((row,j)=>[...row].forEach((pixel,i)=>{
          if (pixel==='.') return;
          ctx.fillStyle=enamel[pixel];
          ctx.fillRect(left+i*unit,top+j*unit,unit,unit);
        }));
      }
      ctx.textBaseline = 'top';
      let ly = py + 2 * d + d;
      lines.forEach((t, i) => {
        ctx.font = font(sizes[i], i === 0 && opt.bold);
        const tx = Math.round(x * d + ((i===0 ? badge : 0) - widths[i]) / 2);
        if (style !== 'ribbon') { ctx.fillStyle = opt.halo || C.halo; for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]) ctx.fillText(t, tx + ox * d, ly + oy * d) }
        ctx.fillStyle = i === 0 ? fg : opt.subFg || (style === 'ribbon' ? C.soft : fg); ctx.fillText(t, tx, ly); ly += lhs[i];
      });
      return box;
    }
    const spaced = t => t.toUpperCase().split('').join(' ');
    const shortAuthor = b => (b.author || '').split(/[,&]/)[0].trim();
    let taken = [];
    function fitText(t, px, maxW) { ctx.font = font(px); if (ctx.measureText(t).width <= maxW * v.dpr) return t; while (t.length > 1 && ctx.measureText(t + "…").width > maxW * v.dpr) t = t.slice(0, -1); return t + '…' }
    // A book owns the points closest to its settlement after subtracting its squared radius.
    // Intersect those half-planes one scanline at a time, then clip to the field's actual land.
    // Cache only the selected book's tint so idle frames and the world overview stay cheap.
    let territory = null;
    function selectedTerritory() {
      const world = v.world, site = world.books.get(v.selected);
      if (territory && territory.site === site) return territory;
      const pi = world.provinces.findIndex(p => p.key === site.province);
      const province = world.provinces[pi], { left, right, top, bottom } = province.bounds;
      const tile = document.createElement('canvas');
      tile.width = right - left + 1; tile.height = bottom - top + 1;
      const g = tile.getContext('2d'), img = g.createImageData(tile.width, tile.height);
      const planes = province.books.filter(id => id !== site.id).map(id => {
        const other = world.books.get(id), dx = other.x - site.x, dy = other.y - site.y;
        return { dx, dy, offset: (dx * dx + dy * dy + site.radius ** 2 - other.radius ** 2) / 2 };
      });
      for (let y = top; y <= bottom; y++) {
        let lo = left, hi = right;
        for (const p of planes) {
          const d = p.offset - p.dy * (y - site.y);
          if (p.dx > 0) hi = Math.min(hi, site.x + Math.floor(d / p.dx));
          else if (p.dx < 0) lo = Math.max(lo, site.x + Math.ceil(d / p.dx));
          else if (d < 0) { hi = lo - 1; break }
        }
        for (let x = lo; x <= hi; x++) {
          const i = y * world.W + x;
          if (world.prov[i] !== pi + 1 || world.isWater(world.cls[i])) continue;
          const j = ((y - top) * tile.width + x - left) * 4;
          img.data[j] = 204; img.data[j + 1] = 117; img.data[j + 2] = 47; img.data[j + 3] = 58;
        }
      }
      g.putImageData(img, 0, 0);
      territory = { site, tile, left, top };
      return territory;
    }
    // Anchor a selectable resident to a visible field label. Keep the close-up
    // view free for book covers, and never claim a label's touch target.
    const requested=new Set();
    function drawEncounters(z,d) {
      if (z<0.38 || z>=LOD.near || lifting) return;
      for (const label of v.labelHits.filter(r=>r.fieldLabel)) {
        const key=label.fieldLabel;
        if(v.map.unexploredLand(key)) continue;
        const choice=MA.bestiary.encounters(MA.app,key)[0];
        if(!choice) continue;
        const {enemy}=choice;
        const x=Math.round(label.x+label.w/2)-22;
        const positions=[label.y-46,label.y+label.h+2];
        if(z>=LOD.far) positions.reverse();
        const y=positions.find(top=>{
          if(x<0 || x+44>v.w || top<0 || top+44>v.h) return false;
          const overlaps=r=>x<r.x+r.w && x+44>r.x && top<r.y+r.h && top+44>r.y;
          return !taken.some(overlaps) && !v.blocked.some(overlaps);
        });
        if(y===undefined) continue;
        const box={x,y,w:44,h:44,hunt:key};
        taken.push(box); v.labelHits.push(box);
        if(!requested.has(enemy.id)) {
          requested.add(enemy.id);
          MA.pixelArt.enemy(enemy.id,()=>{v.dirty=true});
        }
        const img=MA.bestiary.art(enemy);
        const size=MA.bestiary.pixel(img)?32:40;
        const high=Math.round(size*img.height/img.width);
        ctx.fillStyle='rgba(51,28,31,.45)';
        ctx.fillRect((x+9)*d,(y+35)*d,26*d,4*d);
        ctx.drawImage(img,(x+22-size/2)*d,(y+37-high)*d,size*d,high*d);
      }
    }
    function draw() {
      if (!v.world || !v.image) return;
      const d = v.dpr, s = scale(), W = canvas.width, H = canvas.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = v.night ? '#120b06' : '#2a1d12'; ctx.fillRect(0, 0, W, H);
      const tx = Math.round(W / 2 - v.cam.x * s), ty = Math.round(H / 2 - v.cam.y * s);
      ctx.imageSmoothingEnabled = false;
      ctx.setTransform(s, 0, 0, s, tx, ty);
      // The sea chart continues past the map edge, so every zoom fills the screen.
      if (v.seaTile) {
        if (v.patternOf !== v.seaTile) { v.pattern = ctx.createPattern(v.seaTile, 'repeat'); v.patternOf = v.seaTile }
        ctx.fillStyle = v.pattern; ctx.fillRect(Math.floor(-tx / s) - 2, Math.floor(-ty / s) - 2, Math.ceil(W / s) + 4, Math.ceil(H / s) + 4);
      }
      ctx.drawImage(v.image, 0, 0);
      if (lifting) drawLift();
      if (v.selected && v.world.books.has(v.selected) && s / d >= LOD.far) {
        const t = selectedTerritory();
        ctx.drawImage(t.tile, t.left, t.top);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const z = s / d, map = v.map, world = v.world; taken = []; v.labelHits = [];
      const at = (wx, wy) => [(wx * s + tx) / d, (wy * s + ty) / d];
      const inView = (x, y, m = 80) => x > -m && y > -m && x < v.w + m && y < v.h + m;
      // Mini covers as settlement banners when close.
      if (z >= LOD.near && v.covers) for (const st of world.books.values()) {
        if (map.unexploredLand(st.province)) continue;
        const [x, y] = at(st.x, st.y); if (!inView(x, y)) continue;
        const c = v.covers.mini(st.id); if (!c) continue;
        // A small banner beside the settlement: 1 CSS px per cover pixel, more only when very close.
        const sc = Math.max(1, Math.floor(z / 4)) * d, bw = c.width * sc, bh = c.height * sc;
        const bx = Math.round(x * d + 9 * s), by = Math.round(y * d - 6 * s - bh);
        ctx.fillStyle = INK().ink; ctx.fillRect(bx - d, by - d, bw + 2 * d, bh + 2 * d); ctx.fillRect(bx - d, by + bh, d, 6 * s);
        ctx.drawImage(c, bx, by, bw, bh);
      }
      // Level of detail: continents far out, field names in the middle, book labels close in.
      if (z < LOD.far) {
        const compact = v.w <= 700 && z < 0.55, overview = z <= fitZoom() * 1.6;
        const focused = world.conts.find(c => c.key === v.focusContinent);
        if (focused) {
          // Give the fields of the continent being explored first claim on label space.
          // Use the centres of the painted territory, since its shores can extend past the grid.
          for (const p of focused.provinces) {
            const [x, y] = at((p.bounds.left + p.bounds.right) / 2, (p.bounds.top + p.bounds.bottom) / 2);
            if (!inView(x, y, 0)) continue;
            const short = compact && { 'intro-linear':'Linear Algebra I', 'prob-intro':'Probability',
              'proofs':'Proofs', 'discrete':'Discrete Math', 'ode':'ODEs' }[p.key];
            const name=fieldName(map.region(p.key));
            const text=short ? t(name,short) : name;
            ctx.font = font(11, true);
            const half = ctx.measureText(text).width / (2 * d) + (map.conquered.has('field.'+p.key) ? 18 : 8);
            const cx = clamp(x, half, v.w - half);
            for (const offset of [0, -24, 24, -48, 48, -72, 72]) {
              if (plaque(text, cx, y - 8 + offset, { size: 11, bold: true, style: 'halo', hit: { fieldLabel: p.key } })) break;
            }
          }
        }
        if (!compact || overview) for (const c of world.conts) {
          const [x, y] = compact ? at(c.x + c.w / 2, c.y + c.h / 2) : at(c.label.x, c.label.y);
          if (compact) {
            const text = fieldName(c), size = v.w < 360 ? 11 : 12;
            ctx.font = font(size, true);
            const half = ctx.measureText(text).width / (2 * d) + 15;
            const labelX = z <= fitZoom() * 1.05 ? clamp(x, half, v.w - half) : x;
            for (const shift of [0, -24, 24, -48, 48, -72, 72]) {
              if (plaque(text, labelX, y - 7 + shift, { size, bold: true, force: true, style: 'halo', hit: { continentLabel: c.key } })) break;
            }
          } else {
            const name = fieldName(c), upcoming=c.provinces.every(p=>map.game.fields.get(p.key).soon);
            const lines = upcoming?[name,t('준비 중','Coming soon')]:name === c.en ? [name] : [name, spaced(c.en)];
            plaque(lines, x, Math.max(4, y - 22), { size: 22, sub: 11, bold: true, force: true, style: 'title', subFg: INK().soft, hit: { continentLabel: c.key } });
          }
        }
        if (!compact || !overview) for (const p of world.provinces) { const [x, y] = at(p.x + p.w / 2, p.y + 8); if (p.area !== v.focusContinent && inView(x, y)) nudged(fieldName(map.region(p.key)), x, y, { size: 11, style: 'halo', fg: map.unexploredLand(p.key) ? '#45392e' : undefined, halo: map.unexploredLand(p.key) ? '#fff' : undefined, hit: { fieldLabel: p.key } }) }
      } else {
        for (const p of world.provinces) {
          const r = map.region(p.key), hidden = map.unexploredLand(p.key), [x, y] = at(p.x + p.w / 2, p.y + 4);
          if (!inView(x, y, 300)) continue;
          const level=hidden ? null : MA.loot.catalog(MA.app.cat).get('chapter.'+p.key)?.level;
          const label = (level ? 'Lv '+level+' · ' : '')+fieldName(r);
          const name = hidden ? [label, map.game.fields.get(p.key).soon?t('준비 중','Coming soon'):t('항로 잠김','Route locked')]
            : z >= 1.6 && fieldName(r) !== r.en ? [label, spaced(r.en)] : [label];
          nudged(name, x, y, { bold: true, size:map.conquered.has('field.'+p.key)?15:11, sub: 11, fg: hidden ? INK().soft : undefined, hit: { fieldLabel: p.key } }, 18);
          if (!hidden && !p.books.length && z >= 1.2) { const [cx, cy] = at(p.x + p.w / 2, p.y + p.h / 2 + 14); plaque(t('곧 도착', 'Coming soon'), cx, cy, { size: 11, style: 'halo', fg: INK().red }) }
          if (hidden && z >= 1.4 && !map.game.fields.get(p.key).soon) {
            const [lx, ly] = at(p.x + p.w / 2, p.y + p.h / 2 + 12), req = map.game.fields.get(p.key).requirement;
            plaque([t('도전 조건', 'Requirements'), ...req.text.split(' · ')], lx, ly + 6, { size: 11, bg: INK().red, fg: INK().light, subFg: INK().light, edge: INK().ink, fold: v.night ? '#8a3a28' : '#7a2414' });
          }
        }
        if (z >= LOD.near) for (const st of world.books.values()) {
        if (map.unexploredLand(st.province)) continue;
          const [x, y] = at(st.x, st.y); if (!inView(x, y)) continue;
          const b = map.books.get(st.id), who = shortAuthor(b);
          const maxW = Math.max(60, world.layout.cellW * z - 10), lines = (who ? [who, b.title] : [b.title]).map(t => fitText(t, 11, maxW));
          plaque(lines, x, y + 4 * z, { size: 11, style: 'halo', fg: b.status === 'unexplored' ? INK().soft : INK().ink, subFg: b.status === 'unexplored' ? INK().soft : INK().ink });
        }
      }
      // In-progress markers bob gently (still when reduced motion is on).
      const bob = v.reduce ? 0 : Math.round(Math.sin(performance.now() / 260) * 2);
      for (const st of world.books.values()) {
        if (map.unexploredLand(st.province)) continue;
        const b = map.books.get(st.id); if (b.status !== 'in-progress') continue;
        const [x, y] = at(st.x, st.y - (st.tier >= 2 ? 18 : 12)); if (!inView(x, y)) continue;
        const m = Math.max(2, Math.round(z * 1.5)) * d, px = Math.round(x * d), py = Math.round(y * d - 3 * m + bob * d);
        // A red ink map pin.
        const C = INK();
        ctx.fillStyle = C.ink; ctx.fillRect(px - m - d, py - m - d, 2 * m + 2 * d, 2 * m + 2 * d); ctx.fillRect(px - d, py + m, 2 * d, m * 2);
        ctx.fillStyle = C.red; ctx.fillRect(px - m, py - m, 2 * m, 2 * m);
        ctx.fillStyle = C.light; ctx.fillRect(px - m + d, py - m + d, d * 2, d * 2);
      }
      // Friends' marks: a pennant with their initial on books they cleared, footprints where they read.
      if (v.friendMarks && v.friendMarks.size && z >= 1.2) {
        const C = INK();
        for (const st of world.books.values()) {
        if (map.unexploredLand(st.province)) continue;
          const m = v.friendMarks.get(st.id); if (!m) continue;
          const [x, y] = at(st.x - 14, st.y); if (!inView(x, y)) continue;
          let px = Math.round(x * d), py = Math.round(y * d);
          if (m.cleared.length) {
            const f = m.cleared[0], fw = 13 * d, fh = 11 * d, pole = 22 * d;
            ctx.fillStyle = C.ink; ctx.fillRect(px - d, py - pole, 2 * d, pole); ctx.fillRect(px + d, py - pole - d, fw + d, fh + 2 * d);
            ctx.fillStyle = f.color; ctx.fillRect(px + d, py - pole, fw, fh);
            ctx.fillStyle = '#f4e6c0'; ctx.font = font(9).replace('Galmuri11', 'Galmuri9'); ctx.textBaseline = 'top'; ctx.fillText(f.initial, px + 3 * d, py - pole + d);
            if (m.cleared.length > 1) { ctx.font = font(9).replace('Galmuri11', 'Galmuri9'); const t = '+' + (m.cleared.length - 1), tw = ctx.measureText(t).width; ctx.fillStyle = C.ink; ctx.fillRect(px + fw + 2 * d, py - pole, tw + 4 * d, 11 * d); ctx.fillStyle = C.light; ctx.fillText(t, px + fw + 4 * d, py - pole + d) }
            px -= 4 * d;
          }
          if (m.reading.length) {
            const f = m.reading[0];
            for (const [ox, oy] of [[-6, 2], [-2, -3]]) { ctx.fillStyle = C.ink; ctx.fillRect(px + ox * d - d, py + oy * d - d, 4 * d, 6 * d); ctx.fillStyle = f.color; ctx.fillRect(px + ox * d, py + oy * d, 2 * d, 4 * d) }
            if (m.reading.length > 1) { ctx.font = font(9).replace('Galmuri11', 'Galmuri9'); ctx.fillStyle = C.ink; ctx.textBaseline = 'top'; ctx.fillText('×' + m.reading.length, px - 16 * d, py + 4 * d) }
          }
        }
      }
      // Worn sheet edge at the screen border.
      { const C = v.night ? [18, 11, 6] : [74, 44, 20];
        for (let k = 0; k < 6; k++) { ctx.fillStyle = 'rgba(' + C + ',' + (0.32 - k * 0.05) + ')'; const b = k * 3 * d; ctx.fillRect(b, b, W - 2 * b, 3 * d); ctx.fillRect(b, H - b - 3 * d, W - 2 * b, 3 * d); ctx.fillRect(b, b + 3 * d, 3 * d, H - 2 * b - 6 * d); ctx.fillRect(W - b - 3 * d, b + 3 * d, 3 * d, H - 2 * b - 6 * d) } }
      // Selection: pixel corner brackets.
      if (v.selected && world.books.has(v.selected)) {
        const st = world.books.get(v.selected), [x, y] = at(st.x, st.y - 6), r = Math.max(10, 14 * z) * d, px = Math.round(x * d), py = Math.round(y * d), k = 4 * d;
        ctx.fillStyle = (v.night ? '#e0644a' : '#a8321e');
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.fillRect(px + sx * r - (sx > 0 ? k : 0), py + sy * r - (sy > 0 ? d * 2 : 0), k, 2 * d); ctx.fillRect(px + sx * r - (sx > 0 ? 2 * d : 0), py + sy * r - (sy > 0 ? k : 0), 2 * d, k) }
      }
      if (v.focusProvince) {
        const p = world.provinces.find(q => q.key === v.focusProvince);
        if (p) {
          // A compass cross marks the selected field without boxing in its coastline.
          const [cx, cy] = at((p.bounds.left + p.bounds.right) / 2, (p.bounds.top + p.bounds.bottom) / 2);
          const x = Math.round(cx * d), y = Math.round(cy * d), r = 14 * d;
          ctx.strokeStyle = INK().red; ctx.lineWidth = 2 * d;
          ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
          for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            ctx.moveTo(x + dx * (r - 3 * d), y + dy * (r - 3 * d));
            ctx.lineTo(x + dx * (r + 4 * d), y + dy * (r + 4 * d));
          }
          ctx.stroke();
        }
      }
      drawEncounters(z,d);
      drawMini();
    }
    function drawMini() {
      if (!v.mini) return;
      const mw = minimap.width, mh = minimap.height;
      mctx.imageSmoothingEnabled = false; mctx.drawImage(v.mini, 0, 0, mw, mh);
      const k = mw / v.world.W, s = scale() / v.dpr, hw = v.w / s, hh = v.h / s;
      mctx.strokeStyle = (v.night ? '#e0644a' : '#a8321e'); mctx.lineWidth = 2;
      mctx.strokeRect(Math.round((v.cam.x - hw / 2) * k) + 1, Math.round((v.cam.y - hh / 2) * k) + 1, Math.round(hw * k), Math.round(hh * k));
    }
    function loop(now) {
      step(now);
      const bobbing = !v.reduce && v.map && [...v.map.books.values()].some(b => b.status === 'in-progress');
      if (v.dirty || bobbing) { v.dirty = false; draw() }
      requestAnimationFrame(loop);
    }

    // ---- input ----
    function pos(e) { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const DOUBLE_TAP_MS = 290;
    function cancelTap() {
      if (pendingTap) clearTimeout(pendingTap.timer);
      pendingTap = null;
    }
    function tapAt(p, pointerType, double) {
      if (double) {
        const z = v.cam.z * 2, deviceZoom = z * v.dpr;
        const next = clamp(deviceZoom >= 1 ? Math.round(deviceZoom) / v.dpr : z, minZoom(), maxZoom);
        if (next !== v.cam.z) animateTo({ z: next, ax: p[0], ay: p[1], explore: true });
        return;
      }
      const [hit, road] = hitAt(p);
      if (pointerType !== 'touch') { hooks.onTap?.(hit, road, p); return }
      const timer = setTimeout(() => { pendingTap = null; hooks.onTap?.(hit, road, p) }, DOUBLE_TAP_MS);
      pendingTap = { p, timer, time: performance.now() };
    }
    function hitAt(p) {
      // Use the rectangles from the last painted frame. A visible label takes precedence over
      // the settlement, road or water behind it, including labels shifted to avoid collisions.
      const [x, y] = p;
      const label = v.labelHits.find(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
      if (label) {
        if (label.hunt) return [{hunt:label.hunt},null];
        const hit = { book: null, province: null };
        if (label.fieldLabel) hit.fieldLabel = label.fieldLabel;
        else hit.continentLabel = label.continentLabel;
        return [hit, null];
      }
      const [wx, wy] = toWorld(x, y), hit = MA.world.hit(v.world, wx, wy);
      if (hit.province && v.map.unexploredLand(hit.province)) return [{book:null,province:hit.province},null];
      const road = !hit.book && v.cam.z >= LOD.far ? MA.world.nearRoad(v.world, wx, wy, 6 / Math.max(1, v.cam.z) + 2) : null;
      return [hit, road];
    }
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      const [x, y] = pos(e), k = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018));
      zoomAt(v.cam.z * k, x, y);
    }, { passive: false });
    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !v.world) return;
      const p = pos(e);
      const double = e.pointerType === 'touch' && pendingTap && performance.now() - pendingTap.time <= DOUBLE_TAP_MS
        && Math.hypot(p[0] - pendingTap.p[0], p[1] - pendingTap.p[1]) <= 26;
      cancelTap(); interruptMotion();
      pointers.set(e.pointerId, p);
      try { canvas.setPointerCapture(e.pointerId) } catch { }
      if (pointers.size === 1) drag = { start: p, cam: { ...v.cam }, moved: false, double };
      if (pointers.size === 2) {
        const [a, b] = pointers.values();
        pinch = { dist: Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])), z: v.cam.z };
        drag = null;
      }
    });
    canvas.addEventListener('pointermove', e => {
      if (!v.world) return;
      const p = pos(e);
      if (!pointers.has(e.pointerId)) {
        if (e.pointerType === 'mouse' && !pointers.size) {
          const [hit, road] = hitAt(p);
          canvas.style.cursor = hit.book || hit.hunt || hit.fieldLabel || hit.continentLabel || road ? 'pointer' : 'grab';
          hooks.onHover?.(hit, road, p);
        }
        return;
      }
      pointers.set(e.pointerId, p);
      if (pinch && pointers.size === 2) {
        const [a, b] = pointers.values(), dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
        pinch.anchor = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        zoomAt(pinch.z * dist / pinch.dist, ...pinch.anchor);
      } else if (drag) {
        const dx = p[0] - drag.start[0], dy = p[1] - drag.start[1];
        if (Math.hypot(dx, dy) > 4) drag.moved = true;
        if (drag.moved) {
          const s = scale() / v.dpr;
          v.cam.x = drag.cam.x - dx / s; v.cam.y = drag.cam.y - dy / s;
          clampCam(); v.dirty = true;
        }
      }
    });
    function endPointer(e) {
      if (!pointers.delete(e.pointerId)) return;
      if (e.type !== 'pointerup') {
        // Cancellation can release one finger of a pinch before the other.
        drag = null; pinch = null; interruptMotion(); v.dirty = true;
        return;
      }
      if (pointers.size) return;
      const p = pos(e), endedPinch = pinch, endedDrag = drag;
      pinch = null; drag = null;
      if (endedPinch?.anchor && v.live) settleZoom(...endedPinch.anchor);
      else if (endedDrag?.moved) reportExploration();
      else if (endedDrag && Math.hypot(p[0] - endedDrag.start[0], p[1] - endedDrag.start[1]) <= 4
        && p[0] >= 0 && p[1] >= 0 && p[0] < v.w && p[1] < v.h) {
        tapAt(p, e.pointerType, endedDrag.double);
      }
    }
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(event, endPointer);
    function key(e) {
      if (e.target.closest && e.target.closest('input,textarea,select')) return false;
      const step = 80 / v.cam.z;
      if (e.key === '+' || e.key === '=') zoomBy(1.5);
      else if (e.key === '-' || e.key === '_') zoomBy(1 / 1.5);
      else if (e.key === '0') fit();
      else if (e.key === 'ArrowLeft') panBy(-step, 0);
      else if (e.key === 'ArrowRight') panBy(step, 0);
      else if (e.key === 'ArrowUp') panBy(0, -step);
      else if (e.key === 'ArrowDown') panBy(0, step);
      else return false;
      e.preventDefault(); return true;
    }
    function zoomBy(k) {
      const z = v.cam.z * k, d = z * v.dpr, snapped = d >= 1 ? Math.max(1, Math.round(d)) / v.dpr : z;
      const target = clamp(snapped, minZoom(), maxZoom);
      if (target === minZoom()) animateTo({ ...fitView(), explore: true });
      else if (target !== v.cam.z) animateTo({ z: target, ax: v.w / 2, ay: v.h / 2, explore: true });
    }
    function panBy(dx, dy) { animateTo({ x: v.cam.x + dx, y: v.cam.y + dy, explore: true }) }
    function fitView() { const z = fitZoom(), I = v.insets; return { z, x: v.world.W / 2 - (I.left - I.right) / 2 / z, y: v.world.H / 2 - (I.top - I.bottom) / 2 / z } }
    function fit() { v.focusContinent = null; animateTo(fitView()) }
    function flyTo(x, y, z, destination) { animateTo({ x, y, destination, z: z === undefined ? v.cam.z : clamp(z, minZoom(), maxZoom) }) }
    function fitRect(x, y, w, h, pad = 40) { const z = Math.min((v.w - pad * 2) / w, (v.h - pad * 2) / h), d = z * v.dpr; flyTo(x + w / 2, y + h / 2, d >= 1 ? Math.floor(d) / v.dpr : z) }
    let miniPointer = null;
    function moveMini(e) {
      const r = minimap.getBoundingClientRect();
      v.cam.x = (e.clientX - r.left) * v.world.W / r.width;
      v.cam.y = (e.clientY - r.top) * v.world.H / r.height;
      clampCam(); v.dirty = true;
    }
    minimap.addEventListener('pointerdown', e => {
      if (e.button !== 0 || miniPointer !== null || !v.world) return;
      miniPointer = e.pointerId; cancelTap(); interruptMotion();
      try { minimap.setPointerCapture(e.pointerId) } catch { }
      moveMini(e);
    });
    minimap.addEventListener('pointermove', e => { if (e.pointerId === miniPointer) moveMini(e) });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      minimap.addEventListener(event, e => {
        if (e.pointerId !== miniPointer) return;
        miniPointer = null;
        if (e.type === 'pointerup') { moveMini(e); reportExploration() }
      });
    }

    // ---- content ----
    let lifting=null;
    function setWorld(world) {
      lifting=null;
      if (v.world && !v.reduce) {
        const revealed=new Set(world.provinces.filter(p=>!p.fog).map(p=>p.key));
        const banks=v.world.clouds?.filter(b=>revealed.has(b.key));
        if (banks?.length) lifting={banks,sprite:MA.art.cloudSprite()};
      }
      v.world = world;
      resize();
    }
    function drawLift() {
      if (v.reduce) { lifting=null; return }
      const now=performance.now();
      lifting.start ??= now;
      const elapsed=now-lifting.start;
      ctx.save();
      for (const {x,y,r} of lifting.banks) {
        const t=clamp((elapsed-(x+y)%240)/950,0,1);
        const size=(1-.38*t)*r/40;
        ctx.globalAlpha=1-t*t;
        const drift=Math.sin(x*.03)*28*t;
        ctx.drawImage(lifting.sprite,x+drift-84*size,y-68*t*t-46*size,168*size,112*size);
      }
      ctx.restore();
      if(elapsed>=1190) lifting=null;
      v.dirty=true;
    }
    function setImage(img, miniImg) {
      v.image = img; v.mini = miniImg;
      const k = Math.min(minimap.clientWidth / v.world.W, 1);
      minimap.width = Math.round(v.world.W * k); minimap.height = Math.round(v.world.H * k);
      v.dirty = true;
    }
    window.addEventListener('resize', resize);
    requestAnimationFrame(loop);
    return { v, fitView, fitZoom, resize, setWorld, setImage, zoomAt, zoomBy, panBy, fit, flyTo, fitRect, key, toWorld, toScreen, scale, LOD, redraw: () => { v.dirty = true } };
  }
  return { create, LOD };
})();
