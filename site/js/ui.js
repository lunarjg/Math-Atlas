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
    settings: ['.....kk.....', '..kk.kk.kk..', '.kkkkkkkkkk.', '..kkkppkkk..', '..kkp..pkk..', 'kkkp....pkkk', 'kkkp....pkkk', '..kkp..pkk..', '..kkkppkkk..', '.kkkkkkkkkk.', '..kk.kk.kk..', '.....kk.....'],
    quest: ['.kkkkkkkkk..', 'kpppppppppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kpppkkpppk.', '.kppppppppk.', '.kpppkkpppk.', '.kpppkkpppk.', 'kpppppppppk.', '.kkkkkkkkk..'],
    shelf: ['.kkk........', '.krk.kkk....', '.krk.kbk..kk', '.kgk.kbk.kgk', '.krk.kbk.kgk', '.krk.kwk.kgk', '.krk.kbk.kgk', '.kgk.kbk.kgk', '.krk.kbk.kgk', '.krk.kbk.kgk', 'kkkkkkkkkkkk', 'ks........sk'],
    list: ['............', 'kk.kkkkkkkk.', 'kk.kkkkkkkk.', '............', 'kk.kkkkkk...', 'kk.kkkkkk...', '............', 'kk.kkkkkkkk.', 'kk.kkkkkkkk.', '............', 'kk.kkkkk....', 'kk.kkkkk....'],
    data: ['kkkkkkkkkkk.', 'kbkwwwwwkbkk', 'kbkwwwkwkbbk', 'kbkwwwkwkbbk', 'kbkkkkkkkbbk', 'kbbbbbbbbbbk', 'kbkkkkkkkkbk', 'kbkwwwwwwkbk', 'kbkwkkkkwkbk', 'kbkwwwwwwkbk', 'kbkwwwwwwkbk', 'kkkkkkkkkkkk'],
    plus: ['............', '.....kk.....', '.....kk.....', '.....kk.....', '.....kk.....', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '.....kk.....', '.....kk.....', '.....kk.....', '.....kk.....', '............'],
    minus: ['............', '............', '............', '............', '............', '.kkkkkkkkkk.', '.kkkkkkkkkk.', '............', '............', '............', '............', '............'],
    fit: ['kkkk....kkkk', 'k..........k', 'k..........k', 'k..........k', '............', '....kkkk....', '....kkkk....', '............', 'k..........k', 'k..........k', 'k..........k', 'kkkk....kkkk'],
    friends: ['............', '..kkk...kkk.', '.kpppk.kpppk', '.kpppk.kpppk', '.kpppk.kpppk', '..kkk...kkk.', '...k.....k..', '.kkkkk.kkkkk', 'krrrrrkbbbbk', 'krrrrrkbbbbk', 'krrrrrkbbbbk', 'kkkkkkkkkkkk'],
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
  function dialog(title, body, buttons) {
    return new Promise(resolve => {
      const prev = document.activeElement;
      const close = value => { wrap.remove(); if (prev && prev.focus) prev.focus(); resolve(value) };
      const box = h('div', { class: 'px-panel dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        h('h2', null, title), body,
        h('div', { class: 'row' }, buttons.map(b => h('button', { class: 'px-btn' + (b.primary ? ' primary' : ''), type: 'button', 'data-dialog': String(b.value), onclick: () => close(b.value) }, b.label))));
      const wrap = h('div', { id: 'dialogWrap', class: 'dialog-wrap', onkeydown: e => {
        if (e.key === 'Escape') { e.stopPropagation(); close(null) }
        if (e.key === 'Tab') { const f = [...box.querySelectorAll('button:enabled,input:enabled,textarea:enabled,select:enabled')]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus() } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus() } }
      } }, box);
      document.body.append(wrap);
      (box.querySelector('.px-btn.primary') || box.querySelector('button')).focus();
    });
  }
  // Use the existing bitmap chrome instead of a browser-native selection popup.
  function pixelChoice(id, label, value, groups, change) {
    const selected = groups.flatMap(g => g.options).find(([key]) => key === value);
    const summary = h('summary', { class: 'px-btn pixel-choice-trigger', 'aria-label': label + ': ' + (selected?.[1] ?? '') },
      h('span', null, selected?.[1] ?? ''), h('i', { class: 'pixel-choice-arrow', 'aria-hidden': 'true' }));
    const root = h('details', { id, class: 'pixel-choice', 'data-value': value, onkeydown: e => {
      if (e.key === 'Escape' && root.open) { e.stopPropagation(); e.preventDefault(); root.open = false; summary.focus() }
    } }, summary);
    const menu = h('div', { class: 'px-panel pixel-choice-menu' }, groups.map(g =>
      h('div', { class: 'pixel-choice-group', role: 'group', 'aria-label': g.label || label },
        g.label ? h('small', { class: 'pixel-choice-heading' }, g.label) : null,
        g.options.map(([key, text]) => h('button', { class: 'px-btn pixel-choice-option', type: 'button',
          'data-choice': key, 'aria-pressed': String(key === value), onclick: () => {
            root.open = false;
            change(key);
            document.getElementById(id)?.querySelector('summary')?.focus({ preventScroll: true });
          } }, h('i', { class: 'pixel-choice-mark', 'aria-hidden': 'true' }), h('span', null, text))))));
    root.append(menu);
    return root;
  }
  const confirmBox = (title, text, ok = tr('확인', 'Confirm')) => dialog(title, h('p', null, text), [{ label: tr('취소', 'Cancel'), value: false }, { label: ok, value: true, primary: true }]);

  async function chapterChallenge(book, stage) {
    const questions = MA.challenge.drawForPlayer(book.id, stage.n);
    if (!questions.length) return false;
    const title = stage.label + '. ' + MA.lang.math(stage.title);
    const display = questions.map(MA.lang.question);
    const groups = questions.map((q, i) => h('fieldset', { class: 'quiz-question' },
      h('legend', {lang: display[i].language}, (i + 1) + '. ' + display[i].prompt),
      q.written ? h('label', {class:'quiz-written'},
        h('span',null,q.written.type==='integer'?tr('정수로 입력','Enter an integer'):q.written.type==='integer-set'?tr('정수 집합을 {1,2} 또는 {} 형식으로 입력','Enter an integer set: {1,2} or {}'):q.written.type==='integer-vector'?tr('정수 벡터를 (1,2) 형식으로 입력','Enter an integer vector: (1,2)'):tr('정확한 분수 또는 유한소수로 입력','Enter an exact fraction or terminating decimal')),
        h('input',{type:'text',name:'answer-'+i,autocomplete:'off',spellcheck:false,maxlength:128,inputmode:'text',placeholder:({integer:'−3',rational:'−3/4','integer-set':'{1,2}','integer-vector':'(1,2)'})[q.written.type]})) :
      q.choices.map((choice, j) => h('label', null, h('input', { type: 'radio', name: 'answer-' + i, value: choice }), display[i].choices[j]))));
    const body = h('div', { class: 'quiz' },
      h('p', null, book.title + ' · ' + tr(`${questions.length}문제를 모두 맞히면 ${stage.xp} XP`, `Answer all ${questions.length} questions correctly to earn ${stage.xp} XP.`)), MA.settings.prefs.questionLanguage === 'en' && display.some(q => q.language !== 'en') ? h('p', {class:'setting-help'}, tr('일부 문제는 아직 영어 번역이 없어 원문으로 표시됩니다.', 'Some questions do not yet have English translations and are shown in the original language.')) : null, groups);
    const result = dialog(title, body, [{ label: tr('나가기', 'Leave'), value: false }, { label: tr('채점하기', 'Check answers'), value: true, primary: true }]);
    const submit = document.querySelector('#dialogWrap [data-dialog=true]');
    submit.disabled = true;
    const valueAt=i=>groups[i].querySelector(questions[i].written?'input[type=text]':'input:checked')?.value??'';
    const readiness=()=>{submit.disabled=questions.some((q,i)=>!valueAt(i).trim())};
    body.addEventListener('change',readiness);
    body.addEventListener('input',readiness);
    groups[0].querySelector('input').focus();
    if (!await result) return false;
    const graded = questions.map((q, i) => ({ q, given: valueAt(i), correct: MA.challenge.grade(q, valueAt(i)) }));
    const right = graded.filter(g => g.correct).length, passed = right === graded.length;
    // After submitting, every question shows the answer given, the correct answer and why.
    const review = h('div', { class: 'quiz-review' },
      h('p', null, right + ' / ' + graded.length + (passed ? tr(' 정답 · 장을 클리어했어요!', ' correct · chapter cleared!') : tr(' 정답 · 모두 맞히면 클리어돼요. 다시 도전할 수 있어요.', ' correct · answer all correctly to clear. You can try again.'))),
      graded.map((g, i) => h('section', { class: 'quiz-result', 'data-correct': String(g.correct) },
        h('h3', null, (g.correct ? '✓ ' : '✗ ') + (i + 1) + '. ' + display[i].prompt),
        g.correct ? null : h('p', null, tr('내 답: ', 'Your answer: '), h('span', null, (g.q.written ? g.given : display[i].choices[g.q.choices.indexOf(g.given)] ?? g.given).trim() || '—')),
        h('p', null, tr('정답: ', 'Answer: '), h('strong', null, display[i].answer)),
        h('p', { class: 'quiz-why' }, tr('해설: ', 'Why: ') + display[i].why))));
    if (passed) { await dialog(tr('채점 결과 · 통과', 'Results · passed'), review, [{ label: tr('확인', 'OK'), value: true, primary: true }]); return true }
    const retry = await dialog(tr('채점 결과 · 해설', 'Results and explanations'), review, [{ label: tr('책으로', 'Back to book'), value: false }, { label: tr('다시 도전', 'Try again'), value: true, primary: true }]);
    return retry ? chapterChallenge(book, stage) : false;
  }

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
    const locked = field && game.state(field) === 'locked';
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
      locked ? h('p', { class: 'notice' }, tr('잠긴 지역의 책입니다. 권장 선행: ', 'This book is in a locked region. Recommended prerequisite: ') + game.fields.get(field).requirement.text) : null,
      h('div', { class: 'row' },
        b.status === 'unexplored' ? h('button', { class: 'px-btn primary', type: 'button', onclick: () => A.start(id) }, tr('시작하기', 'Start')) : null,
        b.next && MA.challenge.bank(id, b.next.n) ? h('button', { class: 'px-btn' + (b.status === 'unexplored' ? '' : ' primary'), type: 'button', 'data-action': 'clear-next', onclick: () => A.clearNext(id) }, tr('다음 장 도전 +', 'Next chapter challenge +') + b.next.xp + ' XP') : null,
        h('button', { class: 'px-btn', type: 'button', onclick: () => A.flyToBook(id) }, tr('지도에서 보기', 'Show on map'))),
      b.scored ? [h('h3', null, tr('단계 · Stages', 'Stages')),
        cat.stages.map(s => h('div', { class: 'stage' + (s.n in got ? ' done' : '') },
          s.n in got
            ? h('button', { type: 'button', class: 'chip', 'aria-label': tr(s.title + ' 완료 취소', 'Undo completion of ' + s.title), onclick: () => A.toggleStage(id, s.n, false) }, tr('완료 ✓', 'Cleared ✓'))
            : MA.challenge.bank(id, s.n)
              ? h('button', { type: 'button', class: 'chip', 'data-stage': String(s.n), 'aria-label': tr(s.title + ' 도전', 'Challenge: ' + s.title), onclick: () => A.toggleStage(id, s.n, true) }, tr('도전', 'Challenge'))
              : h('small', { class: 'pending-bank' }, tr('출제 준비 중', 'Questions pending')),
          h('button', { type: 'button', class: 'chip study', 'data-study': String(s.n), 'aria-label': tr(s.title + ' 공부하기', 'Study: ' + s.title), onclick: () => A.study(id, s.n) }, tr('공부하기', 'Study')),
          h('span', { class: 'name' }, (s.label || s.n) + '. ' + MA.lang.math(s.title), s.why ? h('small', { style: 'display:block;opacity:.75' }, MA.lang.math(s.why)) : null),
          h('span', { class: 'xp' }, (s.n in got ? got[s.n] : s.xp) + ' XP')))] : null,
      ins.length ? [h('h3', null, tr('들어오는 길 · Roads in', 'Roads in')), ins.map(r => roadLine(r, r.from))] : null,
      outs.length ? [h('h3', null, tr('나가는 길 · Roads out', 'Roads out')), outs.map(r => roadLine(r, r.to))] : null,
      (() => { const on = MA.friends.onBook(A.progress, id); return on.length ? [h('h3', null, tr('동료 · Friends', 'Friends')), on.map(({ f, status, r }) => h('button', { class: 'line', type: 'button', onclick: () => A.openPanel(() => compare(A, f.id), true) },
        avatar(f.avatar, 2), h('div', null, h('span', null, f.nick), h('small', null, status === 'cleared' ? STATUS.cleared : tr(`읽는 중 · ${r[1]}/${r[2]}장`, `Reading · ${r[1]}/${r[2]} chapters`)))))] : null })(),
    ];
  }
  function field(A, key) {
    const r = A.map.region(key), f = A.map.game.fields.get(key), era = r.era;
    const eraText = era && MA.fieldText.eras[era.key];
    const others = r.members.filter(id => !r.settled.includes(id));
    return [
      heading(MA.lang.field(r), MA.lang.field(r) === r.en ? null : r.en),
      era ? h('div', { class: 'era' }, h('strong', null, tr(era.ko + ' · ' + era.en, era.en)), h('small', null, tr(era.years, eraText?.years || era.years)), era.style ? h('small', null, tr(era.style, eraText?.style || era.style)) : null) : null,
      r.origin ? h('p', null, tr(r.origin, MA.fieldText.origins[key] || r.origin)) : null,
      h('p', null, h('strong', { class: f.state === 'locked' ? 'ahead' : '' }, (f.state === 'locked' ? '🔒 ' : '') + STATE[f.state]), f.why ? ' — ' + f.why : ''),
      f.requirement.groups.length ? [h('h3', null, tr('도전 조건 · Requirement', 'Requirements')), requirement(A, f.requirement)] : null,
      h('h3', null, tr('진행 · Progress', 'Progress')),
      h('p', null, tr(`정착 ${r.settled.length}권 · 완주 ${r.cleared} · 진행 ${r.inProgress}`, `Books here: ${r.settled.length} · Cleared: ${r.cleared} · In progress: ${r.inProgress}`) + ' · ' + r.xp + ' XP'),
      h('div', { class: 'req' }, bar(Math.round(r.progress * 1000), 1000, tr('장 진행률', 'Chapter progress'))),
      (() => { const fr = fieldRanks(A, key); if (!fr) return null; return [h('h3', null, tr('등급 · Rank', 'Rank')), h('p', null, tr('현재 ', 'Current: ') + fr.label + ' (' + fr.got + '/' + fr.total + ')'),
        fr.next ? h('div', null, h('small', null, tr('다음 등급: ', 'Next rank: ') + fr.next.name), requirement(A, fr.next.requirement)) : null,
        fr.special ? h('p', null, tr("특별 칭호 '", "Special title '") + fr.special.displayTitle + "'" + (fr.special.done ? tr(' — 획득', ' — earned') : ' — ' + fr.special.requirement.text)) : null] })(),
      r.members.length ? null : h('p', { class: 'notice' }, tr('곧 도착: 이 분야의 책을 고르는 중입니다.', 'Books for this field are being selected.')),
      h('div', { class: 'row', style: 'margin-top:6px' }, h('button', { class: 'px-btn', type: 'button', onclick: () => A.flyToField(key) }, tr('지도에서 보기', 'Show on map'))),
      r.suggestions.length ? [h('h3', null, r.suggestedByRoad ? tr('앞길의 추천 · Suggested', 'Recommended next books') : tr('추천 출발점 · Suggested', 'Suggested starting points')), r.suggestions.map(id => bookLine(A, id, tr('추천', 'Recommended')))] : null,
      h('h3', null, tr('이 지역의 책 · Books', 'Books in this region')), r.settled.map(id => bookLine(A, id, STATUS[A.map.books.get(id).status])),
      others.length ? [h('h3', null, tr('다른 지역에서 걸쳐 온 책', 'Books shared with other regions')), others.map(id => bookLine(A, id, STATUS[A.map.books.get(id).status]))] : null,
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
      return ts.length ? { label: tr(...KIND_GROUP[kind]), options: ts.map(t => [t, g.titleLabel(t)]) } : null;
    }).filter(Boolean);
    const label = tr('칭호', 'Title');
    return h('div', { class: 'setting-row' }, h('span', null, label),
      pixelChoice('titleSelect', label, chosen,
        [{ options: [['', g.titles.length ? tr('칭호 없음', 'No title') : tr('아직 얻은 칭호가 없습니다', 'No titles earned yet')]] }, ...groups],
        value => A.setTitle(value || null)));
  }
  // Tutorial checklist: finished steps, the active step with its progress, later steps hidden.
  function tutorial(A, compact) {
    const t = A.map.game.tutorial; if (!t.steps.length) return null;
    const skipped = A.progress.tutorial === 'skipped';
    if (compact && (skipped || !t.active)) return null;
    const items = t.steps.map((q, i) => q.done ? h('li', { class: 'tut done' }, '✓ ' + q.name)
      : q === t.active ? h('li', { class: 'tut active' }, h('strong', null, q.name), q.why ? h('small', null, q.why) : null, compact ? h('small', null, q.requirement.text) : requirement(A, q.requirement))
      : h('li', { class: 'tut later' }, '???'));
    return [
      h('ol', { class: 'tutorial' }, items),
      t.active ? h('button', { class: 'px-link', type: 'button', onclick: () => A.skipTutorial(!skipped) }, skipped ? tr('튜토리얼 다시 보기', 'Show tutorial again') : tr('튜토리얼 건너뛰기', 'Skip tutorial')) : h('p', null, tr('튜토리얼을 마쳤습니다.', 'Tutorial complete.')),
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
        c.starter ? bookLine(A, c.starter, tr('시작 추천', 'Suggested first book')) : null)),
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
    const areas = A.world.conts.map(c => ({ ko: c.ko, en: c.en, fields: c.provinces.map(p => p.key) }));
    return [
      heading(tr('분야 목록 · Fields', 'Fields'), tr('지도 대신 목록으로 둘러보기', 'Browse the fields as a list')),
      areas.map(a => [h('h3', null, MA.lang.englishMath() ? a.en : tr(a.ko + ' · ' + a.en, a.en)),
        a.fields.filter(k => A.map.region(k)).map(k => {
          const r = A.map.region(k), st = A.map.game.state(k);
          return h('button', { class: 'line', type: 'button', onclick: () => A.openField(k, { push: true, fly: true }) },
            h('div', null, h('span', null, (st === 'locked' ? '🔒 ' : '') + (MA.lang.englishMath() ? r.en : tr(r.ko + ' · ' + r.en, MA.lang.field(r)))),
              h('small', null, STATE[st] + tr(` · 책 ${r.settled.length}권 · 완주 ${r.cleared}`, ` · Books: ${r.settled.length} · Cleared: ${r.cleared}`) + ' · ' + r.xp + ' XP · ' + Math.round(r.progress * 100) + '%')));
        })]),
    ];
  }
  function data(A) {
    const lv = A.map.level, cleared = [...A.map.books.values()].filter(b => b.status === 'cleared').length;
    return [
      heading(tr('데이터 · Data', 'Data')),
      h('p', null, tr('책과 장별 진도는 이 브라우저에 저장됩니다. 동료 화면에서 계정으로 요약을 공유할 수 있습니다.', 'Book and chapter progress is saved in this browser. You can share a summary with your account from Friends.')),
      h('p', null, tr(`Lv ${lv.level} · 총 ${lv.total} XP · 완주 ${cleared}권`, `Lv ${lv.level} · ${lv.total} XP total · Cleared: ${cleared}`)),
      h('div', { class: 'row' },
        h('button', { class: 'px-btn', type: 'button', id: 'exportBtn', onclick: () => A.exportProgress() }, tr('파일로 내보내기', 'Export file')),
        h('button', { class: 'px-btn', type: 'button', id: 'copyBtn', onclick: () => A.copyProgress() }, tr('복사', 'Copy')),
        h('button', { class: 'px-btn', type: 'button', id: 'importBtn', onclick: () => document.getElementById('importFile').click() }, tr('파일 가져오기', 'Import file')),
        h('button', { class: 'px-btn', type: 'button', id: 'resetBtn', onclick: () => A.resetProgress() }, tr('초기화', 'Reset'))),
      h('p', null, h('small', null, tr('내보내기에는 진행, 프로필, 친구 목록이 함께 들어갑니다.', 'Your export includes progress, your profile, and your friends list.'))),
      h('label', { for: 'importText' }, tr('붙여넣어 가져오기', 'Import by pasting')),
      h('textarea', { id: 'importText', rows: '4', placeholder: tr('내보낸 JSON을 여기에 붙여넣으세요', 'Paste the exported JSON here'), spellcheck: 'false' }),
      h('div', { class: 'row' }, h('button', { class: 'px-btn', type: 'button', id: 'importTextBtn', onclick: () => A.importText(document.getElementById('importText').value) }, tr('붙여넣은 내용 가져오기', 'Import pasted data'))),
      h('h3', null, tr('단축키 · Keys', 'Keyboard shortcuts')),
      h('p', null, tr('+ / − 확대·축소 · 0 전체 지도 · 화살표 이동 · / 검색 · Q 퀘스트 · B 책장 · L 목록 · Esc 닫기', '+ / − zoom · 0 fit map · arrows pan · / search · Q quests · B bookshelf · L fields · Esc close')),
      h('h3', null, tr('표지 · Covers', 'Book covers')),
      h('p', null, tr('표지 그림이 있는 책은 그 그림을 픽셀화해 쓰고, 없는 책은 시리즈 색조와 분야 문양으로 만든 원본 표지를 씁니다. 출판사 로고는 그리지 않습니다.', 'Where available, books use pixel versions of their covers. Other covers use the series colors and field patterns.')),
      h('h3', null, tr('글꼴 · Font', 'Font')),
      h('p', null, 'Galmuri (SIL Open Font License 1.1) — fonts/LICENSE.txt'),
    ];
  }
  // ---- friends ----
  const avatarName = a => tr(a.ko, a.key[0].toUpperCase() + a.key.slice(1));
  const avatar = (i, scale = 3) => h('img', { class: 'avatar', src: MA.friends.avatarURL(i, scale), width: String(12 * scale), height: String(14 * scale), alt: '' });
  const fieldName = (A, k) => MA.lang.field(A.cat.catByKey.get(k)) || k;
  const when = iso => { const d = new Date(iso); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') };
  // A friend card; every friend-supplied string goes in as a text node.
  function friendCard(A, f, actions) {
    const top = Object.entries(f.fieldXP).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, x]) => fieldName(A, k) + ' ' + x);
    return h('div', { class: 'friend', style: 'border-left-color:' + MA.friends.colorOf(f.id) },
      avatar(f.avatar),
      h('div', { class: 'friend-body' },
        h('strong', { class: 'nick' }, f.nick), f.title ? h('span', { class: 'title' }, " '" + A.map.game.titleLabel(f.title) + "'") : null,
        h('small', null, 'Lv ' + f.level + ' · ' + f.totalXP + ' XP · ' + tr(`완주 ${f.cleared.length}권 · 갱신 `, `Cleared: ${f.cleared.length} · Updated `) + when(f.updatedAt)),
        top.length ? h('small', null, top.join(' · ')) : null,
        actions || null));
  }
  const previews = new WeakMap();
  async function previewFriend(A, text, box = document.getElementById('friendPreview'), hash = '') {
    if (!box) return;
    const request = {};
    previews.set(box, request);
    box.replaceChildren();
    const current = () => box.isConnected && previews.get(box) === request && (!hash || location.hash === hash);
    const { card, error } = await MA.friends.decode(text, A.cat);
    if (!current()) return;
    function finish() {
      if (!current()) return false;
      if (hash) history.replaceState(history.state, '', location.pathname + location.search);
      return true;
    }
    const dismiss = h('button', { class: 'px-btn', type: 'button', id: 'friendDismiss', onclick: () => {
      if (!finish()) return;
      if (hash) A.openPanel(() => friends(A));
      else box.replaceChildren();
    } }, tr('닫기', 'Dismiss'));
    if (error) { box.replaceChildren(h('p', { role: 'alert', class: 'notice' }, error), dismiss); return }
    const state = MA.friends.statusOf(A.progress, card);
    const message = {
      added: tr('이 친구 카드를 이 기기에 추가할까요?', 'Add this friend card to this device?'),
      updated: tr('저장한 카드보다 새 카드예요. 갱신할까요?', 'This card is newer. Update your saved copy?'),
      self: tr('내 카드입니다. 다른 사람의 링크나 코드를 열어 주세요.', 'This is your own card. Open a link or code from a friend.'),
      older: tr('이미 더 최근 카드를 가지고 있어요.', 'Your saved card is newer.'),
      same: tr('이미 이 카드를 가지고 있어요.', 'You already have this card.'),
    }[state];
    const canAccept = state === 'added' || state === 'updated';
    const accept = canAccept ? h('button', { class: 'px-btn primary', type: 'button', id: 'friendAdd', onclick: () => {
      if (finish()) A.addFriend(card);
    } }, state === 'added' ? tr('수락', 'Accept') : tr('갱신', 'Update')) : null;
    box.replaceChildren(h('p', null, message), friendCard(A, card, h('div', { class: 'row' }, accept, dismiss)));
  }
  function friends(A) {
    const pr = MA.friends.profileOf(A.progress), fs = MA.friends.list(A.progress);
    const me = { nick: pr.nick || tr('탐험가', 'Explorer'), level: A.map.level.level, totalXP: A.map.level.total, me: true };
    const ranking = [me, ...fs].sort((a, b) => b.totalXP - a.totalXP || b.level - a.level);
    const preview = h('div', { id: 'friendPreview', 'aria-live': 'polite' });
    const hash = location.hash.startsWith('#friend=') ? location.hash : '';
    if (hash) queueMicrotask(() => previewFriend(A, hash, preview, hash));
    // Signed-in players add friends by username; friend codes, which work without an account, fold away.
    const codes = (...nodes) => MA.accounts.signedIn() && !hash
      ? h('details', { class: 'code-friends' }, h('summary', null, tr('친구 코드로 주고받기 (계정 없이)', 'Friend codes (no account needed)')), nodes)
      : nodes;
    return [
      heading(tr('동료 · Friends', 'Friends')),
      hash ? preview : null,
      MA.accounts.panel(A),
      h('h3', null, tr('내 프로필', 'My profile')),
      h('div', { class: 'row' }, avatar(pr.avatar),
        h('label', { for: 'nickInput' }, tr('닉네임', 'Nickname')),
        h('input', { id: 'nickInput', type: 'text', maxlength: '20', value: pr.nick, autocomplete: 'off', onchange: e => A.setProfile({ nick: e.target.value }) })),
      h('div', { class: 'avatars', role: 'group', 'aria-label': tr('아바타', 'Avatar') }, MA.friends.AVATARS.map((a, i) => h('button', { class: 'avatar-btn', type: 'button', title: avatarName(a), 'aria-label': avatarName(a), 'aria-pressed': String(i === pr.avatar), onclick: () => A.setProfile({ avatar: i }) }, avatar(i, 2)))),
      codes(h('div', { class: 'row' }, h('button', { class: 'px-btn primary', type: 'button', id: 'shareBtn', onclick: () => A.openShare() }, tr('내 카드 공유', 'Share my card'))),
      hash ? null : [
        h('h3', null, tr('친구 코드 추가', 'Add a friend code')),
        h('label', { for: 'friendCode', class: 'sr' }, tr('친구 코드', 'Friend code')),
        h('textarea', { id: 'friendCode', rows: '3', placeholder: tr(MA.friends.PREFIX + ' 로 시작하는 친구 코드를 붙여넣으세요', 'Paste a friend code starting with ' + MA.friends.PREFIX), spellcheck: 'false' }),
        h('div', { class: 'row' }, h('button', { class: 'px-btn', type: 'button', id: 'friendCheck', onclick: () => A.previewFriend(document.getElementById('friendCode').value) }, tr('코드 확인', 'Check code'))),
        preview],
      h('h3', null, tr('코드로 추가한 친구 (', 'Friends added by code (') + fs.length + ')'),
      fs.length ? fs.map(f => friendCard(A, f, h('div', { class: 'row' },
        h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: MA.friends.shown(A.progress, f.id), 'data-friend-toggle': f.id, onchange: e => A.showFriend(f.id, e.target.checked) }), tr('지도에 표시', 'Show on map')),
        h('button', { class: 'px-btn', type: 'button', 'data-compare': f.id, onclick: () => A.openPanel(() => compare(A, f.id), true) }, tr('비교', 'Compare')),
        h('button', { class: 'px-btn', type: 'button', 'data-remove': f.id, onclick: () => A.removeFriend(f.id) }, tr('삭제', 'Remove')))))
        : h('p', null, tr('아직 친구가 없습니다. 서로 카드 코드를 주고받아 보세요.', 'Exchange card codes to add your first friend.')),
      fs.length ? [h('h3', null, tr('순위 · Ranking', 'Ranking')), h('ol', { class: 'ranking' }, ranking.map(r => h('li', { class: r.me ? 'me' : '' }, r.nick + (r.me ? tr(' (나)', ' (me)') : '') + ' — Lv ' + r.level + ' · ' + r.totalXP + ' XP')))] : null,
      h('p', null, h('small', null, tr('코드로 추가한 친구의 진도는 새 카드를 받으면 갱신됩니다.', 'Receive a new card to update a friend\'s progress.')))),
    ];
  }
  function share(A, c, code) {
    const link = MA.friends.linkFor(code);
    const shareData = { title: tr('Math Atlas 친구 카드', 'Math Atlas friend card'), url: link };
    const canShare = link && typeof navigator.share === 'function' &&
      (typeof navigator.canShare !== 'function' || navigator.canShare(shareData));
    async function nativeShare() {
      try { await navigator.share(shareData); }
      catch (error) {
        if (error.name !== 'AbortError') toast(tr('공유 창을 열 수 없어요. 링크를 복사해 주세요.', 'Sharing is unavailable. Copy the link instead.'));
      }
    }
    const rows = [[tr('닉네임', 'Nickname'), c.nick], [tr('아바타', 'Avatar'), avatarName(MA.friends.AVATARS[c.avatar])], [tr('칭호', 'Title'), A.map.game.titleLabel(c.title) || tr('없음', 'None')], [tr('레벨 · 총 XP', 'Level · total XP'), 'Lv ' + c.level + ' · ' + c.totalXP + ' XP'],
      [tr('분야별 XP', 'XP by field'), tr(`${Object.keys(c.fieldXP).length}개 분야`, Object.keys(c.fieldXP).length)], [tr('완주한 책', 'Cleared books'), tr(`${c.cleared.length}권`, c.cleared.length)], [tr('읽는 중', 'Currently reading'), tr(`${c.reading.length}권 (장 진행 포함)`, `${c.reading.length} (includes chapter progress)`)],
      [tr('달성한 퀘스트', 'Completed quests'), tr(`${c.quests.length}개`, c.quests.length)], [tr('카드 만든 시각', 'Card created'), when(c.updatedAt)], [tr('카탈로그 책 수', 'Catalog book count'), tr(`${c.books}권`, c.books)], [tr('프로필 ID', 'Profile ID'), c.id]];
    return [
      heading(tr('내 카드 공유', 'Share my card'), tr('아래 내용만 공유됩니다', 'Only these details are shared')),
      h('table', { class: 'shared' }, rows.map(([k, v]) => h('tr', null, h('th', null, k), h('td', null, v)))),
      h('details', null, h('summary', null, tr('JSON 원문 보기', 'View raw JSON')), h('pre', { class: 'json' }, JSON.stringify(c, null, 1))),
      link ? [h('label', { for: 'shareLink' }, tr('친구 카드 링크', 'Friend card link')),
        h('textarea', { id: 'shareLink', rows: '2', readonly: true, spellcheck: 'false' }, link),
        h('div', { class: 'row' },
          h('button', { id: 'copyFriendLink', type: 'button', class: 'px-btn primary', onclick: () => A.copyText(link, document.getElementById('shareLink')) }, tr('링크 복사', 'Copy link')),
          canShare ? h('button', { id: 'shareFriendLink', type: 'button', class: 'px-btn', onclick: nativeShare }, tr('링크 공유', 'Share link')) : null)] : null,
      h('label', { for: 'shareCode' }, tr(`친구 코드 (${code.length}자)`, `Friend code (${code.length} characters)`)),
      h('textarea', { id: 'shareCode', rows: '4', readonly: true, spellcheck: 'false' }, code),
      h('div', { class: 'row' }, h('button', { class: 'px-btn primary', type: 'button', id: 'copyCode', onclick: () => A.copyText(code, document.getElementById('shareCode')) }, tr('코드 복사', 'Copy code'))),
      h('p', null, h('small', null, tr('친구가 이 코드를 [동료 → 친구 코드 추가]에 붙여넣으면 됩니다. 진행이 바뀌면 다시 공유하세요. 노트, 설정, 다른 친구 정보는 들어가지 않습니다.', 'Your friend can paste this code in Friends → Add a friend code. Share a new card when your progress changes. Your notes, settings, and other friends stay private.'))),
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
      h('div', { class: 'row vs' }, avatar(pr.avatar), h('strong', null, (pr.nick || tr('나', 'Me')) + ' Lv ' + A.map.level.level), h('span', null, ' vs '), avatar(f.avatar), h('strong', null, f.nick + ' Lv ' + f.level)),
      h('p', null, h('small', null, tr('위 막대: 나 · 아래 막대: ', 'Upper bar: me · Lower bar: ') + f.nick)),
      h('h3', null, tr('분야별 XP', 'XP by field')), keys.length ? keys.map(k => pair(fieldName(A, k), A.map.region(k)?.xp || 0, f.fieldXP[k] || 0)) : h('p', null, tr('아직 둘 다 XP가 없습니다.', 'Neither person has earned XP yet.')),
      h('h3', null, tr('같이 가는 길 · 둘 다 읽는 중', 'Books we are both reading')), together.length ? together.map(x => bookLine(A, x, tr('함께 읽는 중', 'Reading together'))) : h('p', null, tr('없음', 'None')),
      h('h3', null, tr(f.nick + '은(는) 완주, 나는 아직', 'Cleared only by ' + f.nick)), theyNotMe.length ? theyNotMe.map(x => bookLine(A, x, STATUS[books.get(x).status])) : h('p', null, tr('없음', 'None')),
      h('h3', null, tr('나는 완주, ' + f.nick + '은(는) 아직', 'Cleared only by me')), meNotThey.length ? meNotThey.map(x => bookLine(A, x, '')) : h('p', null, tr('없음', 'None')),
    ];
  }
  return { chapterChallenge, pixelChoice, chrome, h, toast, tip, hideTip, dialog, confirmBox, avatar, friendCard, previewFriend, panels: { book, field, quests, shelf, list, data, friends, share, compare }, tutorial, KIND, STATUS, coverOf };
})();
