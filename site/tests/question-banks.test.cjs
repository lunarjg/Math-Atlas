// Real-browser check of the shipped question banks in the game: the page starts with no question
// text and loads a chapter's chunk when its battle opens; every chunk then loads without an error;
// chapters from several batches can be played through the book panel with the real draw and
// grader; the review explains every answer; XP is added once; and chapters without a bank offer no
// challenge. Progress is synthetic (a fresh browser profile).
//
// Every chapter bank is checked in Node below (its first chapter holds nine questions that draw and
// grade). The browser plays the banks a change touches (ATLAS_BANK_BASE: a git revision to compare
// with) plus a fixed sample, so the run does not grow with the number of banks.
// ATLAS_BANK_ALL=1 plays every bank.
'use strict';
const answerTurn = require('./answer-turn.cjs');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const { execFileSync } = require('node:child_process');
const skipTitle = require('./skip-title.cjs');
const sourcesList = require('../../tools/bank-sources.cjs');

const OUT = process.env.ATLAS_TEST_OUTPUT || fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-banks-'));
const results = [];
function check(ok, name, detail = '') {
  results.push(ok);
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail && !ok ? ' — ' + detail : ''));
  if (!ok) process.exitCode = 1;
}

// The first chapter each chapter bank assigns, found by loading the sources in order.
const LEGACY = new Set(['diff-geom-chapters-01', 'diff-geom-chapters-02', 'general-algebra-chapters-01', 'general-algebra-chapters-02', 'point-set-chapters-01']);
const FIRST_CHAPTERS = (() => {
  const saved = global.MA, savedWindow = global.window;
  global.MA = {}; global.window = global;
  require('../js/challenge.js');
  const banks = new Set(sourcesList.chapterBanks()), picks = [];
  for (const file of sourcesList.questionFiles()) {
    const name = path.basename(file, '.js');
    if (name === 'boss-classification') continue;
    const before = new Set(MA.challenge.assignments());
    require('../' + file);
    const added = MA.challenge.assignments().filter(k => !before.has(k));
    if (banks.has(name)) {
      if (!added.length) throw Error(name + ' must assign a chapter');
      const [book, n] = added[0].split('/');
      // Node check of every bank: nine questions that draw as one deck and grade. The five first
      // banks extend core chapters and have their own picks below.
      const bank = MA.challenge.bank(book, Number(n)), round = MA.challenge.draw(book, Number(n), Math.random, []);
      const legacy = LEGACY.has(name), size = legacy ? round.length : 9;
      check((legacy || bank.length === 9) && round.length === size && size >= 5 && new Set(round.map(q => q.id)).size === size &&
        round.every(q => q.why.trim() && MA.challenge.grade(q, q.answer)), name + ' first chapter ' + added[0] + ' draws ' + size + ' graded questions');
      if (!legacy) picks.push({ name, book, stage: Number(n) });
    }
  }
  for (const key of Object.keys(require.cache)) if (/[\\/]site[\\/](js|questions)[\\/]/.test(key)) delete require.cache[key];
  global.MA = saved; global.window = savedWindow;
  return picks;
})();
// Banks this change touches, by their question or English file.
const CHANGED = (() => {
  const base = process.env.ATLAS_BANK_BASE;
  if (!base) return new Set();
  const files = execFileSync('git', ['diff', '--name-only', base, '--', 'site/questions', 'site/js'], { cwd: path.join(__dirname, '../..'), encoding: 'utf8' });
  return new Set(files.split('\n').map(f => /^site\/(?:questions\/|js\/quiz-en-)([a-z0-9-]+-chapters-\d+)\.js$/.exec(f)?.[1]).filter(Boolean));
})();
const SAMPLE = 6;
const PLAYED = process.env.ATLAS_BANK_ALL ? FIRST_CHAPTERS : FIRST_CHAPTERS.filter((p, i, all) =>
  CHANGED.has(p.name) || Array.from({ length: SAMPLE }, (_, k) => Math.round(k * (all.length - 1) / (SAMPLE - 1))).includes(i));
console.log('Playing ' + PLAYED.length + ' of ' + FIRST_CHAPTERS.length + ' chapter banks' + (CHANGED.size ? ' (changed: ' + [...CHANGED].join(', ') + ')' : ''));
const PICKS = [
  { kind: 'tutorial', why: 'tutorial calculus' },
  { kind: 'written', why: 'a chapter with a written answer' },
  { kind: 'definition', why: 'a standard-definition chapter' },
  { kind: 'generalAlgebraChapter', why: 'new general algebra chapter' },
  { kind: 'differentialGeometry', why: 'new differential geometry chapter' },
  ...PLAYED.map(({ name, book, stage }) => ({
    kind: 'approvedBank', why: `${name}: ${book} chapter ${stage} bilingual bank`, book, stage,
  })),
  { kind: 'pointSetA', why: 'new point-set topology A chapter' },
  { kind: 'pointSetB', why: 'new point-set topology B chapter' },
  { kind: 'applied', why: 'an applied-mathematics chapter' },
  { kind: 'depth', why: 'a chapter-depth chapter' },
];

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await skipTitle(ctx);
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) });
    await page.goto(process.env.ATLAS_TEST_URL || pathToFileURL(path.resolve(__dirname, '../index.html')).href);
    await page.locator('body[data-ready]').waitFor({ timeout: 90000 });
    await page.locator('#loading').waitFor({ state: 'hidden' });

    // The page starts from the manifest alone; opening a chapter loads just the chunks it needs.
    const lazy = await page.evaluate(async () => {
      const before = MA.banks.loaded(), b = MA.app.cat.byId.get('stewart'), s = b.stages.find(x => MA.challenge.ready(b.id, x.n));
      const done = MA.ui.chapterChallenge(b, s);
      await new Promise(r => { const t = setInterval(() => { if (document.querySelector('#dialogWrap .quiz')) { clearInterval(t); r() } }, 20) });
      return { before, after: MA.banks.loaded(), total: MA.banks.total, done: !!done };
    });
    check(lazy.before === 0 && lazy.after > 0 && lazy.after < lazy.total / 4, 'a battle loads only the question chunks it needs', JSON.stringify(lazy));
    await page.keyboard.press('Escape');
    const leave = page.getByRole('dialog').getByRole('button', { name: '나가기' });
    if (await leave.count()) await leave.click();
    await page.locator('#dialogWrap').waitFor({ state: 'detached' });
    await page.evaluate(() => MA.banks.all());

    const stats = await page.evaluate(() => {
      const C = MA.challenge, keys = C.assignments(), books = new Set(keys.map(k => k.split('/')[0]));
      return { chapters: keys.length, books: books.size, questions: C.allQuestions().length, kinds: C.allQuestions().filter(q => C.kindSource(q) === 'authored').length,
        classified: MA.bossQuestions.classifiedIds().length };
    });
    check(stats.chapters >= 2012 && stats.books >= 432, 'every bank file loads in the page', JSON.stringify(stats));
    check(stats.classified === stats.questions && stats.kinds >= 900, 'every loaded question is classified and authored kinds are loaded', JSON.stringify(stats));

    const shards = Number(process.env.ATLAS_BANK_TEST_SHARDS || 1);
    const shard = Number(process.env.ATLAS_BANK_TEST_SHARD || 0);
    if (!Number.isInteger(shards) || shards < 1 || !Number.isInteger(shard) || shard < 0 || shard >= shards)
      throw new Error('Invalid question bank test shard');
    for (const [index, pick] of PICKS.entries()) {
      if (index % shards !== shard) continue;
      const target = await page.evaluate(({kind, book, stage}) => {
        const A = MA.app, C = MA.challenge, bank = (b, s) => C.bank(b.id, s.n);
        const ok = {
          approvedBank: (b, s) => b.id === book && s.n === stage && bank(b,s).length === 9,
          tutorial: b => b.id === 'stewart',
          written: (b, s) => bank(b, s).some(q => q.written),
          definition: (b, s) => bank(b, s).some(q => q.topic.startsWith('def.')),
          applied: b => (b.categories || []).includes('statistics'),
          generalAlgebraChapter: (b, s) => b.primary === 'general-algebra' && bank(b,s).some(q => /^ga01[abcd]\./.test(q.id)),
          differentialGeometry: (b, s) => b.primary === 'diff-geom' && bank(b,s).some(q => /^dg01[abc]\./.test(q.id)),
          pointSetA: (b, s) => b.id === 'munkres' && s.n === 7 && bank(b,s).some(q => q.id.startsWith('ps01a.')),
          pointSetB: (b, s) => b.id === 'engelking' && s.n === 0 && bank(b,s).some(q => q.id.startsWith('ps01b.')),
          depth: (b, s) => bank(b, s).some(q => q.id.startsWith('depth.')),
        }[kind];
        for (const b of A.cat.books) for (const s of b.stages)
          if ((kind!=='tutorial' && kind!=='written' || A.map.canRead(b.id)) && C.ready(b.id, s.n) && !(s.n in (A.progress.cleared[b.id] || {})) && ok(b, s)) return { book: b.id, n: s.n, xp: s.xp };
        return null;
      }, pick);
      if (!target) { check(false, pick.why + ': a playable chapter exists'); continue }
      const before = await page.evaluate(() => MA.app.map.level.total);
      await page.evaluate(t => MA.app.openBook(t.book), target);
      const open = await page.evaluate(t=>MA.app.map.canRead(t.book),target);
      if (open) {
        await page.locator(`#panel [data-stage="${target.n}"]`).click();
      } else {
        // Unreleased banks still need a real renderer and grader test in isolation.
        await page.locator('#panel [data-locked]').waitFor();
        check(!await page.locator('#panel [data-stage]').count(),pick.why+' is gated');
        await page.evaluate(t=>{
          const b=MA.app.cat.byId.get(t.book);
          MA.ui.chapterChallenge(b,b.stages.find(s=>s.n===t.n)).then(result=>window.bankResult=result);
        },target);
      }
      const dialog = page.getByRole('dialog');
      let why = 0, shuffledSeen = false;
      const prompts = new Set();
      // A monster takes ten correct answers from a deck of five to ten distinct questions.
      let turns = 0;
      for (; turns < 10; turns++) {
        const q = await answerTurn(page);
        prompts.add(q.prompt);
        if (q.shuffled) shuffledSeen = true;
        why += await dialog.locator('.quiz-why').count();
        if (await dialog.locator('[data-result=victory]').count()) { turns++; break }
        await dialog.locator('[data-dialog=true]').click();
      }
      const count = prompts.size;
      await dialog.locator('[data-result=victory]').waitFor();
      if (pick === PICKS[1]) await page.screenshot({ path: path.join(OUT, 'review-written.png') });
      await dialog.getByRole('button', { name: '확인' }).click();
      if (open) await page.waitForFunction(b => MA.app.map.level.total > b, before);
      const after = await page.evaluate(() => MA.app.map.level.total);
      check(turns === 10 && count >= 5 && count <= 10 && why === turns && after === before + (open ? target.xp : 0),
        `${pick.why} (${target.book}/${target.n}): ${turns} answers from ${count} questions, ${why} explanations, +${after-before} XP`, JSON.stringify({ count, why, before, after }));
      if (shuffledSeen) results.shuffled = true;
      await page.keyboard.press('Escape');
    }
    check(results.shuffled === true, 'multiple-choice options appear in a shuffled order at least once');

    // A chapter without a bank: no challenge button, no invented questions.
    const empty = await page.evaluate(() => { for (const b of MA.app.cat.books) for (const s of b.stages) if (MA.app.map.canRead(b.id) && !MA.challenge.bank(b.id, s.n)) return { book: b.id, n: s.n }; return null });
    await page.evaluate(t => MA.app.openBook(t.book), empty);
    await page.locator('#panel .pending-bank').first().waitFor();
    check(await page.locator(`#panel [data-stage="${empty.n}"]`).count() === 0 && await page.evaluate(t => MA.challenge.draw(t.book, t.n).length, empty) === 0,
      `a chapter without a bank (${empty.book}/${empty.n}) says questions are pending and draws nothing`);
    check(errors.length === 0, 'no page or console errors', errors.join(' | '));
  } finally { await browser.close() }
  console.log(process.exitCode ? 'FAILED' : 'ALL PASSED ' + results.length + '/' + results.length, '· screenshots in', OUT);
})().catch(e => { console.error(e); process.exitCode = 1 });
