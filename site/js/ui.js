// The pixel interface around the map: 9-slice frames and icons drawn at start-up, a tiny DOM
// helper, toasts, the tooltip and the panel contents (book, field, quests, shelf, list, data).
'use strict';
MA.ui = (() => {
  const tr = (ko, en) => MA.lang.t(ko, en);
  // ---- pixel chrome: 12×12 frames (slice 4) and 12×12 icons, drawn at 2× ----
  const FRAME = ['.kkkkkkkkkk.', 'kllllllllllk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'kssssssssssk', '.kkkkkkkkkk.'];
  const BTN = ['.kkkkkkkkkk.', 'kllllllllllk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'kssssssssssk', 'kssssssssssk', '.kkkkkkkkkk.'];
  const BTN_DOWN = ['.kkkkkkkkkk.', 'kssssssssssk', 'kssssssssssk', 'kspppppppplk', 'kspppppppplk', 'kspppppppplk', 'kspppppppplk', 'kspppppppplk', 'kspppppppplk', 'kspppppppplk', 'kllllllllllk', '.kkkkkkkkkk.'];
  // Wax seal: a red button with a rough, darker rim.
  const SEAL = ['..kkkkkkkk..', '.kllllllllk.', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'klppppppppsk', 'kspppppppssk', '.kssssssssk.', '..kkkkkkkk..'];
  const ICONS = {
    trophy: ['..kkkkkkkk..','..kgwwgggk..','kkkgwggggkkk','kpkgwggggkpk','kpkggrrggkpk','.kkkggggkkk.','....kggk....','.....kk.....','....kggk....','...kkkkkk...','..krggggrk..','..kkkkkkkk..'],
    blade: ['.........kk.','........kwk.','.......kwbk.','......kwbk..','.....kwbk...','..k.kwbk....','..kkwbk.....','...kgk......','..krkkk.....','.krk..k.....','.kk.........','............'],
    vest: ['............','..kk....kk..','.kwwkkkkwwk.','kwwbwwwwbwwk','kkkbwbbwbkkk','..kbwbbwbk..','..kbwbbwbk..','..kwwwwwwk..','..kkkggkkk..','..kbbbbbbk..','..kkkkkkkk..','............'],
    mail: ['............','............','kkkkkkkkkkkk','kwwwwwwwwwwk','kkwwwwwwwwkk','kskwwwwwwksk','ksskrrrrkssk','kskkrrrrkksk','kkssskkssskk','kkkkkkkkkkkk','............','............'],
    settings: ['.....kk.....', '..kk.kk.kk..', '.kkkkkkkkkk.', '..kkkppkkk..', '..kkp..pkk..', 'kkkp....pkkk', 'kkkp....pkkk', '..kkp..pkk..', '..kkkppkkk..', '.kkkkkkkkkk.', '..kk.kk.kk..', '.....kk.....'],
    quest: ['.kkkkkkkkk..', 'kpppppppppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kppppppppk.', '.kpppkkpppk.', '.kpppkkpppk.', 'kpppppppppk.', '.kkkkkkkkk..'],
    shelf: ['.kkk........', '.krk.kkk....', '.krk.kbk..kk', '.kgk.kbk.kgk', '.krk.kbk.kgk', '.krk.kwk.kgk', '.krk.kbk.kgk', '.kgk.kbk.kgk', '.krk.kbk.kgk', '.krk.kbk.kgk', 'kkkkkkkkkkkk', 'ks........sk'],
    list: ['............', 'kk.kkkkkkkk.', 'kk.kkkkkkkk.', '............', 'kk.kkkkkk...', 'kk.kkkkkk...', '............', 'kk.kkkkkkkk.', 'kk.kkkkkkkk.', '............', 'kk.kkkkk....', 'kk.kkkkk....'],
    plus: ['............', '.....kk.....', '.....kk.....', '.....kk.....', '.....kk.....', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.....kk.....', '.....kk.....', '.....kk.....', '.....kk.....', '............'],
    minus: ['............', '............', '............', '............', '............', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '............', '............', '............', '............', '............'],
    fit: ['kkkk....kkkk', 'k..........k', 'k..........k', 'k..........k', '............', '....kkkk....', '....kkkk....', '............', 'k..........k', 'k..........k', 'k..........k', 'kkkk....kkkk'],
    friends: ['............', '..kkk...kkk.', '.kpppk.kpppk', '.kpppk.kpppk', '.kpppk.kpppk', '..kkk...kkk.', '...k.....k..', '.kkkkk.kkkkk', 'krrrrrkbbbbk', 'krrrrrkbbbbk', 'krrrrrkbbbbk', 'kkkkkkkkkkkk'],
    compass: ['....kkkk....','..kkwwwwkk..','.kwwwwwwkrk.','.kwwwwwkrrk.','kwwwwwkrrkwk','kwwwwkggkwwk','kwwwkggkwwwk','kwwkbbkwwwwk','.kkbbkwwwwk.','.kbkkwwwwwk.','..kkwwwwkk..','....kkkk....'],
    cloak: ['....kkkk....','...krrrrk...','..krkkkkrk..','..krkggkrk..','.krrkkkkrrk.','.krrrbbrrrk.','.krrkrrkrrk.','krrrkrrkrrrk','krrkrrrrkrrk','krggrrrrggrk','kkrrkkkkrrkk','..kk....kk..'],
    close: ['............', '.kk......kk.', '.kkk....kkk.', '..kkk..kkk..', '...kkkkkk...', '....kkkk....', '....kkkk....', '...kkkkkk...', '..kkk..kkk..', '.kkk....kkk.', '.kk......kk.', '............'],
  };
  const CHECK = ['kkkkkkkk', 'kggggggk', 'kgggggkk', 'kggggkgk', 'kkggkggk', 'kgkkgggk', 'kggggggk', 'kkkkkkkk'];
  const RIBBON = ['kkkk', 'krrk', 'krrk', 'krrk', 'krrk', 'krrk', 'krrk', 'krrk', 'k..k'];
  const PALETTE = {
    day: { k: '#3b2412', l: '#f8ecd0', p: '#efdfb6', s: '#b8935a', b: '#e2c994', r: '#a8321e', g: '#c89a3a', w: '#f4e6c0' },
    night: { k: '#d8b46a', l: '#6c4e32', p: '#4a3420', s: '#1e130a', b: '#3c2a18', r: '#e0644a', g: '#e8c060', w: '#4a3420' },
  };
  let styleEl = null;
  function chrome(night) {
    const P = PALETTE[night ? 'night' : 'day'], url = (rows, cols) => 'url(' + MA.art.spriteURL(rows, cols, 2) + ')';
    const btn = { ...P, p: night ? '#3c2a18' : '#e6d0a0' };
    const icon = { k: night ? '#f0dcb0' : '#3b2412', p: P.p, r: P.r, g: P.g, b: night ? '#9aa8a8' : '#6a7a80', w: night ? '#f0dcb0' : '#f4e6c0', s: P.s };
    const vars = {
      '--panel-img': url(FRAME, P), '--btn-img': url(BTN, btn), '--btn-down-img': url(BTN_DOWN, btn),
      '--btn-primary-img': url(SEAL, { k: '#4a140a', l: '#d0563c', p: '#a8321e', s: '#6e1c10' }),
      '--toast-img': url(FRAME, { k: '#c89a3a', l: '#6a4428', p: '#3b2412', s: '#1e1208' }),
      '--check-img': url(CHECK, { k: '#3b2412', g: '#c89a3a' }), '--ribbon-img': url(RIBBON, { k: '#3b2412', r: '#a8321e' }),
    };
    let css = ':root{' + Object.entries(vars).map(([k, v]) => k + ':' + v).join(';') + '}';
    for (const [name, rows] of Object.entries(ICONS)) css += '.ic-' + name + '{background-image:' + url(rows, icon) + '}';
    css += '#hubRanking .ic-trophy{background-image:' + url(ICONS.trophy, PALETTE.day) + '}';
    css += '#hubExplore .ic-compass{background-image:' + url(ICONS.compass, PALETTE.day) + '}';
    css += '.px-btn.primary .ic{filter:invert(1)}';
    if (!styleEl) { styleEl = document.createElement('style'); document.head.append(styleEl) }
    styleEl.textContent = css;
  }

  // ---- DOM helper: h('div', {class: 'x', onclick}, child, 'text', [more]) ----
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k in el && typeof v !== 'string') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid !== null && kid !== undefined && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
    return el;
  }
  const bar = (have, need, label) => h('div', { class: 'bar', role: 'progressbar', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': String(need), 'aria-valuenow': String(Math.min(have, need)) },
    h('span', { style: 'width:' + Math.round(100 * Math.min(1, need ? have / need : 1)) + '%' }));

  // ---- toasts and tooltip ----
  function toast(text, sub, ms = 4200) {
    const el = h('div', { class: 'toast', role: 'status' }, text, sub ? h('small', null, sub) : null);
    document.getElementById('toasts').append(el);
    setTimeout(() => el.remove(), ms);
    return el;
  }
  function tip(nodes, x, y) {
    const t = document.getElementById('tip');
    t.replaceChildren(...nodes); t.hidden = false;
    const r = t.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    t.style.left = Math.round(Math.min(W - r.width - 6, x + 14)) + 'px';
    t.style.top = Math.round(y + 16 + r.height > H ? y - r.height - 8 : y + 16) + 'px';
  }
  const hideTip = () => { document.getElementById('tip').hidden = true };
  // In-page pixel dialog (the artifact host blocks confirm/alert). Resolves with the button value,
  // or null on Escape.
  function dialog(title, body, buttons, mounted) {
    return new Promise(resolve => {
      const prev = document.activeElement;
      const close = value => { if (!wrap.isConnected) return; wrap.remove(); if (prev && prev.focus) prev.focus(); resolve(value) };
      const quiz = body.classList?.contains('quiz') || body.classList?.contains('quiz-review');
      const sizeControl = quiz && !body.classList.contains('tactic-choice') ? h('select', {id:'quizSize', onchange: e => MA.settings.set('quizScale', e.target.value)},
        MA.settings.scales.map(size => h('option', {value:size}, size + '%'))) : null;
      if (sizeControl) sizeControl.value = MA.settings.prefs.quizScale;
      const box = h('div', { class: 'px-panel dialog' + (quiz ? ' quiz-dialog' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        h('h2', null, title), sizeControl ? h('label', {class:'quiz-size-control'}, tr('문제 크기', 'Question size'), sizeControl) : null, body,
        h('div', { class: 'row' }, buttons.map(b => h('button', { class: 'px-btn' + (b.primary ? ' primary' : ''), type: 'button', 'data-dialog': String(b.value), onclick: () => close(b.value) }, b.label))));
      const wrap = h('div', { id: 'dialogWrap', class: 'dialog-wrap', onkeydown: e => {
        if (quiz && e.repeat && ['Enter', ' '].includes(e.key)) { e.preventDefault(); return }
        if (e.key === 'Escape') { e.stopPropagation(); close(null) }
        if (e.key === 'Tab') { const f = [...box.querySelectorAll('button:enabled,input:enabled,textarea:enabled,select:enabled')]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() } }
      } }, box);
      document.body.append(wrap);
      (box.querySelector('.px-btn.primary') || box.querySelector('button')).focus();
      mounted?.(box, close);
    });
  }
  const confirmBox = (title, text, ok = tr('확인', 'Confirm')) => dialog(title, h('p', null, text), [{ label: tr('취소', 'Cancel'), value: false }, { label: ok, value: true, primary: true }]);

  const chapterChallenge = (...args) => MA.battleUI.chapter(...args);

  // ---- shared bits ----
  const KIND = {
    get prereq() { return tr('선수', 'Prerequisite') },
    get next() { return tr('다음 단계', 'Next step') },
    get bridge() { return tr('연결', 'Related') }
  };
  const STATUS = {
    get cleared() { return tr('완주', 'Cleared') },
    get 'in-progress'() { return tr('진행 중', 'In progress') },
    get unexplored() { return tr('미탐험', 'Unexplored') }
  };
  const STATE = {
    get open() { return tr('처음부터 열린 지역', 'Open from the start') },
    get unlocked() { return tr('개방된 지역', 'Unlocked') },
    get locked() { return tr('잠긴 지역', 'Locked') }
  };
  const author = b => (b.author || '').trim();
  function coverOf(A, id, size = 'list') { const s = A.map.books.get(id); return MA.covers.element(A.cat.byId.get(id), size, s.status === 'unexplored' ? null : s.status) }
  function bookLine(A, id, sub) {
    const b = A.map.books.get(id);
    return h('button', { class: 'line', type: 'button', onclick: () => A.openBook(id, { push: true, fly: true }) },
      coverOf(A, id), h('div', null, h('span', null, b.title), h('small', null, [author(b), b.edition, sub].filter(Boolean).join(' · '))));
  }
  const entryLabel = s => tr(`${s.label || s.n}장 입장`, `Enter chapter ${s.label || s.n}`);
  function recommendation(A,id,label) {
    const stage=A.map.books.get(id).playable;
    return stage ? bookLine(A,id,label+' · '+entryLabel(stage)) : null;
  }
  function requirement(A, req) {
    return req.groups.map((g, gi) => h('div', { class: 'req-group' }, gi ? h('small', null, tr('그리고', 'and')) : null,
      g.map((x, i) => h('div', { class: 'req' + (x.met ? ' met' : '') },
        i ? h('small', null, tr('또는', 'or')) : null,
        h('div', { class: 'row' }, x.atom.kind === 'book' && A.map.books.has(x.atom.book) ? h('button', { class: 'cover-btn', type: 'button', 'aria-label': x.label, onclick: () => A.openBook(x.atom.book, { push: true, fly: true }) }, coverOf(A, x.atom.book)) : null,
          h('span', null, (x.met ? '✓ ' : '') + x.text)),
        bar(x.have, x.need, x.label)))));
  }
  const heading = (text, sub) => h('h2', { tabindex: '-1' }, text, sub ? h('small', { style: 'display:block;font:11px/1.4 var(--font)' }, sub) : null);

  // ---- panels ----
  function book(A, id) {
    const b = A.map.books.get(id), cat = A.cat.byId.get(id), got = A.progress.cleared[id] || {}, field = b.primary, game = A.map.game;
    if (!A.map.canRead(id)) return gate(A,field);
    const replayHits = b.done ? MA.challenge.replayHits(MA.bosses.power(A.cat,A.progress,'field',field).attack) : 0;
    const ins = A.map.roads.filter(r => r.to === id), outs = A.map.roads.filter(r => r.from === id);
    const roadLine = (r, other) => bookLine(A, other, KIND[r.kind] + (r.ahead ? tr(' · 앞길', ' · Up next') : '') + (r.why ? ' — ' + r.why : ''));
    return [
      heading(b.title),
      h('div', { class: 'book-head' }, coverOf(A, id, 'big'),
        h('div', null,
          h('p', null, [author(b), b.edition].filter(Boolean).join(' · ')),
          h('div', { class: 'chips' }, b.categories.map(k => h('button', { class: 'chip', type: 'button', onclick: () => A.openField(k, { push: true, fly: true }) }, fieldName(A, k)))),
          h('p', null, h('strong', null, STATUS[b.status]), b.scored ? ' · ' + b.done + '/' + b.chapters + tr('장 · ', ' chapters · ') + b.earnedXP + '/' + b.totalXP + ' XP' : tr(' · 장 정보 없음', ' · No chapters listed')),
          cat.scope ? h('small', null, tr('범위: ', 'Scope: ') + cat.scope) : null)),
      cat.stages.some(s=>MA.challenge.ready(id,s.n)) ? h('small',{class:'chapter-gold'},
        tr('던전 첫 클리어 · 장별 XP + ','First clear · chapter XP + ')+MA.bosses.chapterGold+tr(' 골드',' Gold')) : null,
      field ? h('p', {class:'drop-hint'}, MA.loot.hint(A.cat,'chapter.'+field,A.progress)) : null,
      h('div', { class: 'row' },
        b.status === 'unexplored' ? h('button', { class: 'px-btn primary', type: 'button', onclick: () => A.start(id) }, tr('시작하기', 'Start')) : null,
        b.playable ? h('button', { class: 'px-btn' + (b.status === 'unexplored' ? '' : ' primary'), type: 'button', 'data-action': 'clear-next', onclick: () => A.clearNext(id) }, entryLabel(b.playable) + ' +' + b.playable.xp + ' XP') : null,
        h('button', { class: 'px-btn', type: 'button', onclick: () => A.flyToBook(id) }, tr('지도에서 보기', 'Show on map'))),
      b.scored ? [h('h3', null, tr('단계 · Stages', 'Stages')),
        cat.stages.map(s => h('div', { class: 'stage' + (s.n in got ? ' done' : '') },
          s.n in got
            ? h('button', { type: 'button', class: 'chip', 'aria-label': tr(s.title + ' 완료 취소', 'Undo completion of ' + s.title), onclick: () => A.toggleStage(id, s.n, false) }, tr('완료 ✓', 'Cleared ✓'))
            : MA.challenge.ready(id, s.n)
              ? h('button', { type: 'button', class: 'chip', 'data-stage': String(s.n), 'aria-label': tr(s.title + ' 던전 입장', 'Enter dungeon: ' + s.title), onclick: () => A.toggleStage(id, s.n, true) }, tr('던전 입장', 'Enter dungeon'))
              : h('small', { class: 'pending-bank' }, tr('문제 준비 중', 'Questions coming soon')),
          h('span', { class: 'name' },
            s.n in got && MA.challenge.ready(id,s.n) ? h('button', {type:'button',class:'chip replay','data-replay':String(s.n),
              onclick:()=>A.toggleStage(id,s.n,true,true)},tr(`재도전 · 정답 ${replayHits}개 · `,`Replay · ${replayHits} correct · `)+MA.bosses.chapterPrize(0,false)) : null,
            (s.label || s.n) + '. ' + s.title, s.why ? h('small', { style: 'display:block;opacity:.75' }, s.why) : null),
          h('span', { class: 'xp' }, (s.n in got ? got[s.n] : s.xp) + ' XP')))] : null,
      ins.length ? [h('h3', null, tr('들어오는 길 · Roads in', 'Roads in')), ins.map(r => roadLine(r, r.from))] : null,
      outs.length ? [h('h3', null, tr('나가는 길 · Roads out', 'Roads out')), outs.map(r => roadLine(r, r.to))] : null,
      (() => { const on = MA.friends.onBook(A.progress, id); return on.length ? [h('h3', null, tr('동료 · Friends', 'Friends')), on.map(({ f, status, r }) => h('button', { class: 'line', type: 'button', onclick: () => A.openPanel(() => compare(A, f.id), true) },
        avatar(f, 2), h('div', null, h('span', null, f.nick), h('small', null, status === 'cleared' ? STATUS.cleared : tr(`읽는 중 · ${r[1]}/${r[2]}장`, `Reading · ${r[1]}/${r[2]} chapters`)))))] : null })(),
    ];
  }
  function gate(A,key) {
    const r=A.map.region(key), f=A.map.game.fields.get(key);
    return [heading(MA.lang.field(r)),h('section',{class:'route-gate','data-locked':key},
      h('div',{class:'gate-lock','aria-hidden':'true'}),
      h('h3',null,f.soon?tr('준비 중인 지역','Coming soon'):tr('항로 잠김','Route locked')),
      f.soon ? h('p',null,tr('다음 탐험을 준비 중이에요.','This region is in preparation.')) :
        [requirement(A,f.requirement),f.requirement.groups.flat().filter(x=>!x.met).map(x=>{
          const target=x.atom.field;
          if(A.map.unexploredLand(target))return null;
          return h('button',{class:'px-btn',type:'button',onclick:()=>A.openField(target,{push:true,fly:true})},
            MA.lang.field(A.map.region(target))+'  ›');
        })])];
  }
  // What to do here, in order: chapter dungeons, the field boss, then the region it opens.
  function fieldSteps(A, key, r) {
    const names = keys => keys.map(k => MA.lang.field(A.map.region(k))).join(', ');
    const books = r.settled.map(id => A.map.books.get(id)).filter(b => b.scored);
    const done = books.reduce((n, b) => n + b.done, 0), total = books.reduce((n, b) => n + b.chapters, 0);
    const boss = MA.bosses.inspect(A.cat, A.progress, 'field', key);
    const bossState = boss.won ? tr('처치 완료', 'Defeated') : boss.ready ? tr('도전 가능', 'Ready')
      : !boss.covered ? tr('준비 중', 'Coming soon') : tr('잠김', 'Locked');
    const routes = A.map.game.routes, intro = routes.find(x => x.intro === key && x.open && x.next.length);
    const opens = routes.filter(x => x.bosses.includes(key));
    const field = k => MA.lang.field(A.map.region(k));
    const unlocks = [
      intro ? tr('서로 다른 장 3개를 깨면 ' + names(intro.next) + ' 지역이 열려요. (' + Math.min(intro.clears, 3) + '/3)',
        'Clear 3 different chapters to open ' + names(intro.next) + '. (' + Math.min(intro.clears, 3) + '/3)') : null,
      ...opens.map(x => {
        const others = x.bosses.filter(k => k !== key);
        return tr('분야 보스를 이기면 ' + field(x.intro) + ' 지역이 열려요.' + (others.length ? ' (' + names(others) + ' 보스도 필요)' : ''),
          'Defeat the field boss to open ' + field(x.intro) + '.' + (others.length ? ' (' + names(others) + ' boss also required)' : ''));
      })].filter(Boolean);
    const unlocked = (!intro || intro.clears >= 3) && opens.every(x => x.open);
    const step = (n, title, text, status, extra) => h('li', { class: 'field-step', 'data-step': String(n) },
      h('div', { class: 'field-step-head' }, h('strong', null, title), status ? h('span', { class: 'field-step-status' }, status) : null),
      h('p', null, text), extra || null);
    const showBoss = () => {
      showFieldTab(key, 'boss');
      const card = document.querySelector('[data-boss="field.' + key + '"]'); if (card) card.open = true;
    };
    return h('section', { class: 'field-steps' },
      h('h3', null, tr('이 지역 공략 순서', 'How this region works')),
      h('ol', null,
        step(1, tr('책 던전', 'Book dungeons'),
          tr('한 장에서 5문제를 맞히세요. 오답만 다시 나와요.', 'Answer five questions correctly per chapter. Only misses return.'),
          tr('깬 장 ', 'Chapters ') + done + '/' + total,
          h('button', { type: 'button', class: 'px-link', onclick: () => showFieldTab(key, 'books') }, tr('책 고르기', 'Choose a book'))),
        step(2, tr('분야 보스', 'Field boss'),
          tr('몬스터를 많이 잡을수록 공격력이 올라요.', 'Defeating more monsters raises your attack.'),
          bossState + (boss.ready && !boss.won ? tr(' · 정답 약 ', ' · about ') + Math.ceil(MA.combat.bossHP.field / MA.bosses.power(A.cat, A.progress, 'field', key).attack) + tr('개', ' answers') : ''),
          h('button', { type: 'button', class: 'px-link', onclick: showBoss }, tr('보스 보기', 'View boss'))),
        step(3, tr('다음 지역', 'Next region'),
          unlocks.length ? unlocks.join(' ') : tr('분야 보스를 이기면 대륙 보스에 한 걸음 가까워져요.', 'Defeating the field boss brings you closer to the continent boss.'),
          unlocks.length && unlocked ? tr('열림 ✓', 'Opened ✓') : null)));
  }
  // The region panel is split into tabs so each view holds one kind of information.
  // The chosen tab survives re-renders of the same region (after a battle, for example).
  let fieldTab = { key: null, tab: 'guide' };
  const FIELD_TABS = [['guide', '공략', 'Guide'], ['boss', '보스', 'Bosses'], ['books', '책', 'Books'], ['info', '정보', 'About']];
  function showFieldTab(key, tab) {
    fieldTab = { key, tab };
    for (const button of document.querySelectorAll('[data-field-tab]')) {
      const on = button.dataset.fieldTab === tab;
      button.setAttribute('aria-selected', String(on)); button.tabIndex = on ? 0 : -1;
    }
    for (const view of document.querySelectorAll('[data-field-view]')) view.hidden = view.dataset.fieldView !== tab;
  }
  function openHunt(A,key,push=false) {
    if(!MA.bestiary.encounters(A,key).length) return;
    A.openPanel(()=>{
      const choices=MA.bestiary.encounters(A,key);
      if(!choices.length) return field(A,key);
      const detail=h('section',{class:'hunt-detail','aria-live':'polite'});
      const weapon=MA.loot.catalog(A.cat).get('chapter.'+key);
      const gear=MA.loot.preview(weapon,A.progress);
      const buttons=choices.map(({enemy},i)=>h('button',{type:'button',class:'relic-cell',
        'data-hunt':enemy.id,onclick:()=>pick(i)},MA.hub.portrait(enemy),h('small',null,MA.bestiary.name(enemy))));
      function pick(i) {
        const {book,stage,replay,enemy}=choices[i];
        buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
        const {playerHP,eliteHP}=MA.challenge.chapterRules;
        const hits=replay ? MA.challenge.replayHits(MA.bosses.power(A.cat,A.progress,'field',key).attack) : MA.challenge.roundSize;
        const start=elite=>h('button',{class:'px-btn'+(elite?' elite':' primary'),type:'button',
          'data-hunt-mode':elite?'elite':'normal',
          onclick:()=>A.toggleStage(book.id,stage.n,true,replay,elite,enemy)},
          h('strong',null,elite?tr('엘리트','Elite'):tr('일반','Normal')),
          h('span',null,tr('내 HP ','Your HP ')+(elite?eliteHP:playerHP)),
          h('span',null,gear.have ? tr('보유 중','Owned') : tr('무기 ','Weapon ')+MA.loot.chance(weapon,elite)+'%'));
        detail.replaceChildren(
          h('h3',null,MA.bestiary.name(enemy)),
          h('p',{class:'hunt-trait'},MA.battleUI.traitText(MA.combat.monsterTrait(enemy))),
          h('strong',null,stage.label+'. '+stage.title),
          h('button',{type:'button',class:'px-link',onclick:()=>A.openBook(book.id,{push:true})},book.title+' ›'),
          h('p',null,tr('정답 '+hits+'개','Get '+hits+' correct')+' · '+
            (replay?tr('재도전 · 장비만 획득 가능','Replay · Gear only'):MA.bosses.chapterPrize(stage.xp,true))),
          h('div',{class:'hunt-loot'},gear.icon(),gear.text+' · '+gear.rarity),
          h('div',{class:'hunt-modes'},start(false),start(true)));
      }
      // Encounters are already ordered by book and chapter, with replays last.
      pick(0);
      return [heading(MA.lang.field(A.map.region(key))),h('p',null,tr('상대를 선택하세요','Choose an opponent')),
        h('div',{class:'hunt-grid'},buttons),detail];
    },push);
  }
  function field(A, key) {
    if (A.map.unexploredLand(key)) return gate(A,key);
    const r = A.map.region(key), f = A.map.game.fields.get(key), era = r.era;
    const eraText = era && MA.fieldText.eras[era.key];
    const others = r.members.filter(id => !r.settled.includes(id) && A.map.canRead(id));
    const rank = fieldRanks(A, key);
    if (fieldTab.key !== key) fieldTab = { key, tab: 'guide' };
    const current = fieldTab.tab;
    const tabs = h('div', { class: 'field-tabs', role: 'tablist', 'aria-label': tr('지역 메뉴', 'Region menu') },
      FIELD_TABS.map(([id, ko, en], i) => h('button', { type: 'button', class: 'px-btn', role: 'tab', id: 'fieldTab-' + id,
        'data-field-tab': id, 'aria-selected': String(current === id), 'aria-controls': 'fieldView-' + id, tabindex: current === id ? '0' : '-1',
        onclick: () => showFieldTab(key, id),
        onkeydown: e => {
          const n = FIELD_TABS.length, idx = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[e.key];
          if (idx == null) return;
          e.preventDefault(); showFieldTab(key, FIELD_TABS[idx][0]); document.getElementById('fieldTab-' + FIELD_TABS[idx][0])?.focus();
        } }, tr(ko, en))));
    const view = (id, ...children) => h('section', { class: 'field-view', id: 'fieldView-' + id, role: 'tabpanel',
      'aria-labelledby': 'fieldTab-' + id, 'data-field-view': id, hidden: current !== id }, ...children);
    const rest = r.settled.filter(id => !r.suggestions.includes(id));
    return [
      heading(MA.lang.field(r), tr(r.en, null)),
      h('p', null, h('strong', { class: f.state === 'locked' ? 'ahead' : '' }, (f.state === 'locked' ? '🔒 ' : '') + STATE[f.state]),
        tr(' · 책 ' + r.settled.length + '권', ' · ' + r.settled.length + ' books')),
      f.state === 'locked' && f.requirement.groups.length ? [h('h3', null, tr('여는 조건', 'How to open')), requirement(A, f.requirement)] : null,
      tabs,
      view('guide',
        MA.bestiary.encounters(A,key).length ? h('button',{class:'px-btn',type:'button','data-hunt-field':key,
          onclick:()=>openHunt(A,key,true)},tr('몬스터 선택','Choose an opponent')) : null,
        MA.hub.fieldCollection(A,key),
        r.members.length ? fieldSteps(A, key, r) : h('p', { class: 'notice' }, tr('곧 도착: 이 분야의 책을 고르는 중입니다.', 'Books for this field are being selected.')),
        MA.coast.fields.has(key) ? h('button',{type:'button',class:'px-btn primary','data-practice':key,
          onclick:()=>MA.battleUI.practice(A,key)},tr('연습 전투 · 5문제 / ','Practice · 5 of ')+MA.coast.fields.get(key).size) : null),
      view('boss', MA.battleUI.panel(A, key)),
      view('books',
        h('p',{class:'drop-hint'}, tr('던전 몬스터 보상 · ', 'Dungeon monster loot · '), MA.loot.hint(A.cat,'chapter.'+key,A.progress)),
        r.suggestions.length ? [h('h4', null, r.suggestedByRoad ? tr('다음 추천', 'Recommended next') : tr('여기서 시작하세요', 'Start here')), r.suggestions.map(id => recommendation(A, id, tr('추천', 'Recommended')))] : null,
        rest.length ? [h('h4', null, (r.suggestions.length ? tr('다른 책 ', 'More books ') : tr('이 지역의 책 ', 'Books here ')) + rest.length), rest.map(id => bookLine(A, id, STATUS[A.map.books.get(id).status]))] : null,
        others.length ? [h('h4', null, tr('다른 지역에서 걸쳐 온 책', 'Books shared with other regions')), others.map(id => bookLine(A, id, STATUS[A.map.books.get(id).status]))] : null),
      view('info',
        era ? h('div', { class: 'era' }, h('strong', null, tr(era.ko + ' · ' + era.en, era.en)), h('small', null, tr(era.years, eraText?.years || era.years)), era.style ? h('small', null, tr(era.style, eraText?.style || era.style)) : null) : null,
        r.origin ? h('p', null, tr(r.origin, MA.fieldText.origins[key] || r.origin)) : null,
        f.why ? h('p', null, f.why) : null,
        h('h4', null, tr('진행', 'Progress')),
        h('p', null, tr(`완주 ${r.cleared}권 · 진행 ${r.inProgress}권`, `Cleared: ${r.cleared} · In progress: ${r.inProgress}`) + ' · ' + r.xp + ' XP'),
        h('div', { class: 'req' }, bar(Math.round(r.progress * 1000), 1000, tr('장 진행률', 'Chapter progress'))),
        rank ? [h('h4', null, tr('등급', 'Rank')), h('p', null, tr('현재 ', 'Current: ') + rank.label + ' (' + rank.got + '/' + rank.total + ')'),
          rank.next ? h('div', null, h('small', null, tr('다음 등급: ', 'Next rank: ') + rank.next.name), requirement(A, rank.next.requirement)) : null,
          rank.special ? h('p', null, tr("특별 칭호 '", "Special title '") + rank.special.displayTitle + "'" + (rank.special.done ? tr(' — 획득', ' — earned') : ' — ' + rank.special.requirement.text)) : null] : null,
        h('div', { class: 'row', style: 'margin-top:6px' }, h('button', { class: 'px-btn', type: 'button', onclick: () => A.flyToField(key) }, tr('지도에서 보기', 'Show on map')))),
    ];
  }
  const RANKS = [
    ['입문자', 'Novice'], ['순례자', 'Pilgrim'], ['학자', 'Scholar'], ['대가', 'Master'], ['정복자', 'Conqueror']
  ];
  const KIND_GROUP = {
    tutorial: ['튜토리얼', 'Tutorial'], quest: ['도전 과제', 'Quests'],
    rank: ['분야 등급', 'Field ranks'], field: ['분야 칭호', 'Field titles']
  };
  function titlePicker(A) {
    const g = A.map.game, chosen = g.titles.includes(A.progress.title) ? A.progress.title : '', seen = new Set();
    const groups = ['tutorial', 'quest', 'field', 'rank'].map(kind => {
      const ts = g.quests.filter(q => q.kind === kind && q.done && q.title && !seen.has(q.title) && seen.add(q.title)).map(q => q.title);
      return ts.length ? h('optgroup', { label: tr(...KIND_GROUP[kind]) }, ts.map(t => h('option', { value: t, selected: t === chosen }, g.titleLabel(t)))) : null;
    });
    return h('div', { class: 'row' }, h('label', { for: 'titleSelect' }, tr('칭호', 'Title')),
      chosen ? h('span', { class: 'atlas-medal', 'data-rarity': g.titleRarity(chosen) }, g.titleLabel(chosen)) : null,
      h('select', { id: 'titleSelect', onchange: e => A.setTitle(e.target.value || null) },
        h('option', { value: '' }, g.titles.length ? tr('칭호 없음', 'No title') : tr('아직 얻은 칭호가 없습니다', 'No titles earned yet')), groups));
  }
  function routeGuide(A,key) {
    const routes=A.map.game.routes.filter(r=>!key || r.bosses.includes(key) || r.intro===key);
    if (!routes.length) return null;
    return h('div',{class:'route-guide'},routes.map(route=>{
      const {intro,bosses,open,won,next,clears}=route;
      if (open && !next.length) return h('div',{class:'route-line'},'✓ ',
        h('button',{type:'button',class:'px-link',onclick:()=>A.openField(intro,{fly:true})},MA.lang.field(A.map.region(intro))),
        tr(' 개방',' unlocked'));
      const goals=open ? next : [intro], steps=open ? [intro] : bosses;
      return h('div',{class:'route-line'},
        h('span',null,steps.map(k=>h('button',{type:'button',class:'px-link',onclick:()=>A.openField(k,{fly:true})},
          (!open && won.includes(k)?'✓ ':'')+MA.lang.field(A.map.region(k)))),
          open?' '+Math.min(clears,3)+'/3':tr(' 보스',' boss')),
        ' → ',h('strong',null,goals.map(k=>MA.lang.field(A.map.region(k))).join(' · ')));
    }));
  }
  // Tutorial checklist: finished steps, the active step with its progress, later steps hidden.
  function tutorial(A, compact) {
    const t = A.map.game.tutorial; if (!t.steps.length) return null;
    const skipped = A.progress.tutorial === 'skipped';
    if (compact) {
      if (skipped || A.map.game.routes.every(r=>r.open && (!r.next.length || r.clears>=3))) return null;
      return [routeGuide(A),h('button',{class:'px-link',type:'button',onclick:()=>A.skipTutorial(true)},tr('안내 숨기기','Hide guide'))];
    }
    const items = t.steps.map((q, i) => q.done ? h('li', { class: 'tut done' }, '✓ ' + q.name)
      : q === t.active ? h('li', { class: 'tut active' }, h('strong', null, q.name), q.why ? h('small', null, q.why) : null, compact ? h('small', null, q.requirement.text) : requirement(A, q.requirement))
      : h('li', { class: 'tut later' }, '???'));
    return [
      routeGuide(A),
      h('button',{class:'px-link',type:'button',onclick:()=>A.skipTutorial(!skipped)},skipped?tr('항로 안내 보기','Show route guide'):tr('항로 안내 숨기기','Hide route guide')),
      h('h4',null,tr('선택 학습 목표','Optional study goals')),
      h('ol', { class: 'tutorial' }, items),
    ];
  }
  function fieldRanks(A, key) {
    const g = A.map.game, ranks = g.ranks(key), sp = g.special(key);
    if (!ranks.length && !sp) return null;
    const got = ranks.filter(q => q.done).length, next = ranks.find(q => !q.done);
    return { got, total: ranks.length, next, special: sp, label: got ? (RANKS[got - 1] ? tr(...RANKS[got - 1]) : ranks[got - 1].name) : tr('등급 없음', 'Unranked') };
  }
  function quests(A) {
    const g = A.map.game;
    const reason = { closest: tr('가장 가까운 잠긴 지역', 'Nearest locked region'), unlocked: tr('새로 열린 지역', 'Newly unlocked region'), open: tr('아직 발을 들이지 않은 지역', 'Unexplored region') };
    const main = g.quests.filter(q => q.kind === 'quest').sort((a, b) => a.done - b.done);
    return [
      heading(tr('퀘스트 · Quests', 'Quests')),
      titlePicker(A),
      g.tutorial.steps.length ? [h('h3', null, tr('튜토리얼 · Tutorial', 'Tutorial')), tutorial(A, false)] : null,
      h('h3', null, tr('다음 도전 · Next challenges', 'Next challenges')),
      g.challenges.slice(0, 5).map(c => h('div', { class: 'quest' },
        h('h4', null, h('button', { class: 'px-link', type: 'button', onclick: () => A.openField(c.field, { push: true, fly: true }) }, MA.lang.field(A.map.region(c.field))), ' · ', reason[c.reason]),
        c.reason === 'closest' ? requirement(A, g.fields.get(c.field).requirement) : null,
        c.starter ? recommendation(A, c.starter, tr('시작 추천', 'Suggested first book')) : null)),
      h('h3', null, tr('도전 과제 · Quests', 'Quests')),
      main.map(q => h('div', { class: 'quest' + (q.done ? ' done' : '') },
        h('h4', null, q.name), q.why ? h('p', null, q.why) : null, q.title ? h('small', null, tr("칭호 '", "Title '") + q.displayTitle + "'") : null,
        q.done ? null : requirement(A, q.requirement))),
      h('h3', null, tr('분야 등급과 칭호 · Field ranks', 'Field ranks and titles')),
      A.map.regions.map(r => {
        const fr = fieldRanks(A, r.key); if (!fr) return null;
        return h('details', { class: 'ranks' }, h('summary', null, MA.lang.field(r) + ' — ' + fr.label + ' (' + fr.got + '/' + fr.total + ')' + (fr.special && fr.special.done ? ' ★' : '')),
          g.ranks(r.key).map(q => h('div', { class: 'quest' + (q.done ? ' done' : '') }, h('h4', null, q.name), q.done ? null : requirement(A, q.requirement))),
          fr.special ? h('div', { class: 'quest' + (fr.special.done ? ' done' : '') }, h('h4', null, tr("특별 칭호 '", "Special title '") + fr.special.displayTitle + "'"), fr.special.why ? h('p', null, fr.special.why) : null, fr.special.done ? null : requirement(A, fr.special.requirement)) : null);
      }),
    ];
  }
  function shelf(A) {
    const books = [...A.map.books.values()], cleared = books.filter(b => b.status === 'cleared'), going = books.filter(b => b.status === 'in-progress');
    return [
      heading(tr('책장 · Bookshelf', 'Bookshelf'), tr(`완주 ${cleared.length}권 · 진행 중 ${going.length}권`, `Cleared: ${cleared.length} · In progress: ${going.length}`)),
      cleared.length ? h('div', { class: 'shelf' }, cleared.map(b => h('button', { class: 'cover-btn', type: 'button', title: b.title, 'aria-label': b.title, onclick: () => A.openBook(b.id, { push: true, fly: true }) }, coverOf(A, b.id))))
        : h('p', null, tr('아직 완주한 책이 없습니다. 한 권을 끝까지 클리어하면 이 책장에 꽂힙니다.', 'Clear every chapter of a book to add it to your shelf.')),
      going.length ? [h('h3', null, tr('진행 중 · In progress', 'In progress')), going.map(b => bookLine(A, b.id, b.done + '/' + b.chapters + tr('장 · ', ' chapters · ') + b.earnedXP + ' XP'))] : null,
    ];
  }
  function list(A) {
    const areas = MA.world.areasFor(A.cat).sort((a,b)=>Number(b.key==='tutorial')-Number(a.key==='tutorial'));
    const preview=A.cat.districts.filter(k=>k.preview).map(k=>k.key);
    const won = id => A.map.conquered.has(id);
    const conquest = id => won(id) ? h('strong',{class:'conquest','data-won':id},tr(' · 정복',' · Conquered')) : null;
    const fields = areas.flatMap(a=>a.fields);
    return [
      heading(tr('분야 목록 · Fields', 'Fields'), tr('지도 대신 목록으로 둘러보기', 'Browse the fields as a list')),
      h('p',{id:'conquestTotals'},tr('분야 ','Fields ')+fields.filter(k=>won('field.'+k)).length+'/'+fields.length+
        tr(' · 대륙과 섬 ',' · Continents and islands ')+areas.filter(a=>won('continent.'+a.key)).length+'/'+areas.length),
      areas.map(a => [h('h3', null, tr(a.ko + ' · ' + a.en, a.en), conquest('continent.'+a.key)),
        a.fields.concat(a.key==='combinatorics'?preview:[]).filter(k => A.map.region(k)).map(k => {
          const r = A.map.region(k), st = A.map.game.state(k);
          return h('button', { class: 'line', type: 'button', onclick: () => A.openField(k, { push: true, fly: true }) },
            h('div', null, h('span', null, (A.map.unexploredLand(k) ? '🔒 ' : '') + tr(r.ko + ' · ' + r.en, MA.lang.field(r)),conquest('field.'+k)),
              h('small', null, st==='locked' ? A.map.game.fields.get(k).requirement.text : STATE[st] + tr(` · 책 ${r.settled.length}권 · 완주 ${r.cleared}`, ` · Books: ${r.settled.length} · Cleared: ${r.cleared}`) + ' · ' + r.xp + ' XP · ' + Math.round(r.progress * 100) + '%')));
        })]),
    ];
  }
  // ---- friends ----
  // A person's pixel character (their look, or the first character when they have none).
  const avatar = (person, scale = 3) => {
    const img = MA.character.face(person);
    img.classList.add('avatar');
    img.width = img.height = 16 * scale;
    return img;
  };
  const fieldName = (A, k) => MA.lang.field(A.cat.catByKey.get(k)) || k;
  const when = iso => { const d = new Date(iso); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') };
  // A friend card; every friend-supplied string goes in as a text node.
  function friendCard(A, f, actions) {
    const top = Object.entries(f.fieldXP).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, x]) => fieldName(A, k) + ' ' + x);
    return h('div', { class: 'friend', style: 'border-left-color:' + MA.friends.colorOf(f.id) },
      avatar(f),
      h('div', { class: 'friend-body' },
        h('strong', { class: 'nick' }, f.nick), f.title ? h('span', { class: 'title' }, " '" + A.map.game.titleLabel(f.title) + "'") : null,
        h('small', null, 'Lv ' + f.level + ' · ' + f.totalXP + ' XP · ' + tr(`완주 ${f.cleared.length}권 · 갱신 `, `Cleared: ${f.cleared.length} · Updated `) + when(f.updatedAt)),
        top.length ? h('small', null, top.join(' · ')) : null,
        actions || null));
  }
  function friends(A) {
    const pr = MA.friends.profileOf(A.progress), fs = MA.friends.list(A.progress);
    return [
      heading(tr('친구', 'Friends')),
      MA.accounts.panel(A),
      h('h3', null, tr('내 프로필', 'My profile')),
      MA.accounts.access().kind === 'server' ? null : h('div', { class: 'row' }, avatar(A.progress),
        h('label', { for: 'nickInput' }, tr('기기 이름','Local display name')),
        h('input', { id: 'nickInput', type: 'text', maxlength: '20', value: pr.nick, autocomplete: 'off', onchange: e => A.setProfile({ nick: e.target.value }) })),
      fs.length ? h('h3', null, tr('기존 기기 친구','Saved local friends')) : null,
      fs.length ? fs.map(f => friendCard(A, f, h('div', { class: 'row' },
        h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: MA.friends.shown(A.progress, f.id), 'data-friend-toggle': f.id, onchange: e => A.showFriend(f.id, e.target.checked) }), tr('지도에 표시', 'Show on map')),
        h('button', { class: 'px-btn', type: 'button', 'data-compare': f.id, onclick: () => A.openPanel(() => compare(A, f.id), true) }, tr('비교', 'Compare')),
        h('button', { class: 'px-btn', type: 'button', 'data-remove': f.id, onclick: () => A.removeFriend(f.id) }, tr('삭제', 'Remove')))))
        : null,
    ];
  }
  function compare(A, id) {
    const f = MA.friends.list(A.progress).find(x => x.id === id); if (!f) return [heading(tr('친구를 찾을 수 없습니다', 'Friend not found'))];
    const pr = MA.friends.profileOf(A.progress), books = A.map.books, mineCleared = new Set([...books.values()].filter(b => b.status === 'cleared').map(b => b.id));
    const mineReading = new Set([...books.values()].filter(b => b.status === 'in-progress').map(b => b.id)), theirs = new Set(f.cleared), theirReading = new Set(f.reading.map(r => r[0]));
    const keys = [...new Set([...A.map.regions.filter(r => r.xp > 0).map(r => r.key), ...Object.keys(f.fieldXP)])];
    const max = Math.max(1, ...keys.map(k => Math.max(A.map.region(k)?.xp || 0, f.fieldXP[k] || 0)));
    keys.sort((a, b) => Math.max(A.map.region(b)?.xp || 0, f.fieldXP[b] || 0) - Math.max(A.map.region(a)?.xp || 0, f.fieldXP[a] || 0));
    const pair = (label, mine, their) => h('div', { class: 'cmp' }, h('small', null, label),
      h('div', { class: 'cmp-bar me' }, h('span', { style: 'width:' + Math.round(100 * mine / max) + '%' }), h('em', null, String(mine))),
      h('div', { class: 'cmp-bar them' }, h('span', { style: 'width:' + Math.round(100 * their / max) + '%;background:' + MA.friends.colorOf(f.id) }), h('em', null, String(their))));
    const theyNotMe = f.cleared.filter(x => !mineCleared.has(x)), meNotThey = [...mineCleared].filter(x => !theirs.has(x)), together = [...mineReading].filter(x => theirReading.has(x));
    return [
      heading(tr('비교 · ', 'Compare · ') + f.nick),
      h('div', { class: 'row vs' }, avatar(A.progress), h('strong', null, (pr.nick || tr('나', 'Me')) + ' Lv ' + A.map.level.level), h('span', null, ' vs '), avatar(f), h('strong', null, f.nick + ' Lv ' + f.level)),
      h('p', null, h('small', null, tr('위 막대: 나 · 아래 막대: ', 'Upper bar: me · Lower bar: ') + f.nick)),
      h('h3', null, tr('분야별 XP', 'XP by field')), keys.length ? keys.map(k => pair(fieldName(A, k), A.map.region(k)?.xp || 0, f.fieldXP[k] || 0)) : h('p', null, tr('아직 둘 다 XP가 없습니다.', 'Neither person has earned XP yet.')),
      h('h3', null, tr('같이 가는 길 · 둘 다 읽는 중', 'Books we are both reading')), together.length ? together.map(x => bookLine(A, x, tr('함께 읽는 중', 'Reading together'))) : h('p', null, tr('없음', 'None')),
      h('h3', null, tr(f.nick + '은(는) 완주, 나는 아직', 'Cleared only by ' + f.nick)), theyNotMe.length ? theyNotMe.map(x => bookLine(A, x, STATUS[books.get(x).status])) : h('p', null, tr('없음', 'None')),
      h('h3', null, tr('나는 완주, ' + f.nick + '은(는) 아직', 'Cleared only by me')), meNotThey.length ? meNotThey.map(x => bookLine(A, x, '')) : h('p', null, tr('없음', 'None')),
    ];
  }
  return { openHunt, showFieldTab, titlePicker, chapterChallenge, chrome, h, toast, tip, hideTip, dialog, confirmBox, avatar, friendCard, panels: { book, field, quests, shelf, list, friends, compare }, tutorial, KIND, STATUS, coverOf };
})();
