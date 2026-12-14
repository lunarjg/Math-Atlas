// The built banks (tools/build-banks.cjs) reproduce the sources exactly: the page starts from the
// manifest alone, loads question chunks on demand, and then sees the same chapters, pools, kinds,
// history IDs, English, boss roles, boss gates and coast fields as a page that ran every source.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { build } = require('../../tools/build-banks.cjs');
const { sources } = require('../../tools/bank-sources.cjs');

const SITE = path.join(__dirname, '..');
const { files, manifest, problems } = build(SITE);
assert.equal(problems.length, 0, 'every English row matches its question');

function context() {
  const ctx = { console: { log() {}, warn() {}, error() {} }, MA: { settings: { prefs: { language: 'ko', quizLanguage: 'ko' } } } };
  ctx.window = ctx;
  vm.createContext(ctx);
  ctx.run = (file, text = fs.readFileSync(path.join(SITE, file), 'utf8')) => vm.runInContext(text, ctx, { filename: file });
  return ctx;
}
// Source mode: every bank file, as the tools and Node tests load them.
const src = context();
for (const file of ['js/challenge.js', ...sources()]) src.run(file);
// Built mode: the page's scripts, with a document that serves the built files.
const out = context();
const requested = [];
out.document = {
  createElement: () => ({ remove() {} }),
  head: { append(tag) {
    const file = tag.src.replace(/^banks\//, '');
    requested.push(file);
    setTimeout(() => {
      if (!files.has(file)) return tag.onerror();
      out.run('banks/' + file, files.get(file)); tag.onload();
    });
  } },
};
out.run('js/challenge.js');
out.run('js/quiz-english.js');
out.run('banks/manifest.js', files.get('manifest.js'));
out.run('js/banks.js');

const S = src.MA, B = out.MA;
// The two pages are separate realms: compare plain data.
const plain = x => JSON.parse(JSON.stringify(x));
const same = (a, b, message) => assert.deepEqual(plain(a), plain(b), message);
const keys = S.challenge.assignments().sort();
const bookList = [...new Set(keys.map(k => k.split('/')[0]))].map(id => ({ id,
  stages: keys.filter(k => k.startsWith(id + '/')).map(k => ({ n: Number(k.split('/')[1]) })) }));
const questionView = (C, q) => ({ ...q, kind: C.kindOf(q), kindSource: C.kindSource(q), exposure: C.exposureOf(q.id) });

(async () => {
  // Before any chunk: chapters, readiness, gates, coast and counts come from the manifest alone.
  assert.equal(B.banks.loaded(), 0);
  same(B.challenge.assignments().sort(), keys);
  for (const k of keys) {
    const [id, n] = k.split('/');
    assert.equal(B.challenge.ready(id, +n), S.challenge.ready(id, +n), k);
    same([...B.challenge.chapterTopics(id, +n)], [...S.challenge.chapterTopics(id, +n)], k);
  }
  for (const b of bookList) same(B.bossQuestions.scope([b]), S.bossQuestions.scope([b]), b.id);
  same(B.bossQuestions.scope(bookList), S.bossQuestions.scope(bookList));
  same(B.quizEnglish.counts(), S.quizEnglish.counts());
  same([...B.coast.fields].map(([k, f]) => [k, f.size, f.topics]), [...S.coast.fields].map(([k, f]) => [k, f.size, f.topics]));
  assert.throws(() => B.challenge.bank('stewart', 1), /not loaded/);

  // One chapter loads only the chunks its topics live in, and then plays.
  const sample = keys.find(k => k.startsWith('stewart/') && S.challenge.ready('stewart', +k.split('/')[1]));
  const [sid, sn] = sample.split('/');
  await B.banks.chapter(sid, +sn);
  const owners = new Set(S.challenge.chapterTopics(sid, +sn).map(t => manifest.topics[t]));
  assert.equal(B.banks.loaded(), owners.size);
  same(B.challenge.bank(sid, +sn).map(q => q.id), S.challenge.bank(sid, +sn).map(q => q.id));
  const round = B.challenge.draw(sid, +sn, () => 0.5, []);
  assert.ok(round.length >= 5 && round.every(q => B.challenge.grade(q, q.answer)));
  assert.ok(requested.every(f => f.startsWith('ko/')), 'Korean mode asks for no English');
  // A history entry for a question not loaded yet survives; nonsense does not.
  B.challenge.mergeHistory(['zz-not-loaded.q1', '<bad>']);
  same(B.challenge.history(), ['zz-not-loaded.q1']);

  // English mode loads the English chunks too.
  out.MA.settings.prefs.quizLanguage = 'en';
  await B.banks.chapter(sid, +sn);
  assert.ok(requested.some(f => f.startsWith('en/')));
  out.MA.settings.prefs.quizLanguage = 'ko';

  // Everything loaded: the same questions, field for field, and the same boss and English views.
  await out.MA.banks.all();
  assert.equal(B.banks.loaded(), B.banks.total);
  await (async () => { out.MA.settings.prefs.quizLanguage = 'en'; await B.banks.all(); out.MA.settings.prefs.quizLanguage = 'ko' })();
  const sq = S.challenge.allQuestions(), bq = new Map(B.challenge.allQuestions().map(q => [q.id, q]));
  assert.equal(bq.size, sq.length);
  for (const q of sq) {
    const b = bq.get(q.id);
    same(questionView(B.challenge, b), questionView(S.challenge, q), q.id);
    same(B.bossQuestions.eligibility(q.id), S.bossQuestions.eligibility(q.id), q.id);
    assert.equal(B.quizEnglish.has(b), S.quizEnglish.has(q), q.id);
    for (const [field, raw] of [['prompt', q.prompt], ['why', q.why], ...q.choices.map(c => ['choice', c])])
      assert.equal(B.quizEnglish.get(b, field, raw, true), S.quizEnglish.get(q, field, raw, true), q.id + ' ' + field);
  }
  for (const k of keys) {
    const [id, n] = k.split('/');
    same(B.challenge.bank(id, +n).map(q => q.id), S.challenge.bank(id, +n).map(q => q.id), k);
  }
  for (const b of bookList) same(B.bossQuestions.bookPool(b).map(q => q.id), S.bossQuestions.bookPool(b).map(q => q.id), b.id);
  same([...B.bossQuestions.classifiedIds()].sort(), sq.map(q => q.id).filter(id => S.bossQuestions.eligibility(id).role !== 'unclassified').sort());
  for (const key of B.coast.fields.keys()) assert.equal(B.coast.draw(key).length, S.challenge.roundSize, key);

  // A missing chunk rejects, and the same request can be tried again.
  const missing = context();
  missing.document = { createElement: () => ({ remove() {} }), head: { append: tag => setTimeout(() => tag.onerror()) } };
  for (const f of ['js/challenge.js', 'js/quiz-english.js']) missing.run(f);
  missing.run('banks/manifest.js', files.get('manifest.js'));
  missing.run('js/banks.js');
  await assert.rejects(missing.MA.banks.chapter(sid, +sn), /Could not load/);
  await assert.rejects(missing.MA.banks.chapter(sid, +sn), /Could not load/);

  console.log('banks test passed', { chunks: manifest.chunks.length, chapters: keys.length, questions: sq.length,
    manifestKB: Math.round(Buffer.byteLength(files.get('manifest.js')) / 1024) });
})().catch(e => { console.error(e); process.exitCode = 1 });
