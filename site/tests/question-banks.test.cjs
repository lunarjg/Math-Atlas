// Real-browser check of the shipped question banks in the game: every bank file loads without an
// error, chapters from several batches can be played through the book panel with the real draw
// and grader, the review explains every answer, XP is added once, and chapters without a bank
// offer no challenge. Progress is synthetic (a fresh browser profile).
'use strict';
const answerTurn = require('./answer-turn.cjs');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const skipTitle = require('./skip-title.cjs');

const OUT = process.env.ATLAS_TEST_OUTPUT || fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-banks-'));
const results = [];
function check(ok, name, detail = '') {
  results.push(ok);
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail && !ok ? ' — ' + detail : ''));
  if (!ok) process.exitCode = 1;
}

// Chapters from different batches: a tutorial book, the core banks, a written answer, the
// applied batch and the standard-definition batches. Picked by what they contain, not by ID.
const EXPECTED_CHAPTERS = [
  ['brown-churchill', 11],
  ['brown-churchill', 12],
  ['stein-r', 5],
  ['stein-r', 7],
  ['botttu', 2],
  ['botttu', 3],
  ['gamelin', 9],
  ['gamelin', 10],
  ['eisenbud', 14],
  ['eisenbud', 16],
  ['may', 4],
  ['may', 11],
  ['rca', 2],
  ['rca', 6],
  ['massey', 3],
  ['massey', 10],
  ['dieck', 5],
  ['dieck', 6],
  ['matsumura', 3],
  ['matsumura', 4],
  ['stein-c', 4],
  ['stein-c', 6],
  ['cartan-af', 1],
  ['cartan-af', 4],
  ['cartan-af', 5],
  ['cartan-af', 6],
  ['matsumura', 6],
  ['matsumura', 7],
  ['dieck', 8],
  ['dieck', 14],
  ['stein-c', 5],
  ['stein-c', 7],
  ['folland', 3],
  ['folland', 10],
  ['massey', 1],
  ['massey', 15],
  ['ahlfors', 1],
  ['ahlfors', 3],
  ['ahlfors', 7],
  ['ahlfors', 8],
  ['am', 1],
  ['am', 2],
  ['bartle', 8],
  ['bartle', 9],
  ['bartle', 11],
  ['bartle', 12],
  ['bartle', 14],
  ['bartle', 15],
  ['bartle', 16],
  ['bartle', 17],
  ['conway', 6],
  ['conway', 8],
  ['conway', 9],
  ['conway', 11],
  ['eisenbud', 3],
  ['eisenbud', 7],
  ['eisenbud', 10],
  ['eisenbud', 12],
  ['eisenbud', 15],
  ['eisenbud', 17],
  ['folland', 7],
  ['folland', 8],
  ['folland', 9],
  ['folland', 11],
  ['lee-top', 6],
  ['lee-top', 7],
  ['lee-top', 10],
  ['lee-top', 11],
  ['lee-top', 12],
  ['lee-top', 13],
  ['marshall', 7],
  ['marshall', 8],
  ['marshall', 10],
  ['marshall', 12],
  ['marshall', 13],
  ['marshall', 16],
  ['munk-at', 2],
  ['munk-at', 3],
  ['munk-at', 6],
  ['munk-at', 8],
  ['rotman', 2],
  ['rotman', 7],
  ['rotman', 8],
  ['rotman', 9]
];
const PICKS = [
  { kind: 'tutorial', why: 'tutorial calculus' },
  { kind: 'written', why: 'a chapter with a written answer' },
  { kind: 'definition', why: 'a standard-definition chapter' },
  { kind: 'generalAlgebraChapter', why: 'new general algebra chapter' },
  { kind: 'differentialGeometry', why: 'new differential geometry chapter' },
  ...EXPECTED_CHAPTERS.map(([book, stage]) => ({
    kind: 'approvedBank', why: `${book} chapter ${stage} bilingual bank`, book, stage,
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
