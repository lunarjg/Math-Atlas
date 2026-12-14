#!/usr/bin/env node
// Build the question banks the page loads on demand.
//   node tools/build-banks.cjs        write site/banks/ (git-ignored; needed for file:// and static hosts)
// The account server builds the same files in memory when it starts (server/index.mjs).
//
// The sources run once here, in an isolated context, exactly as the page used to run them, so every
// check they make (record shapes, repeated prompts, chapter sizes, stale translations) still
// applies. The output is:
//   banks/manifest.js         loaded with the page: every chapter's spec and size, which chunk holds
//                             each topic, coast practice fields, boss candidates per chapter and the
//                             English count. Enough to draw the map, the book panels and boss gates.
//   banks/ko/<file>.<hash>.js the questions one source file registered, with their authored kind,
//                             exposure ID and boss role, loaded when a battle needs them.
//   banks/en/<file>.<hash>.js the English for those questions, loaded only in English mode.
// File names carry a content hash, so a returning browser keeps every unchanged chunk.
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), crypto = require('node:crypto');
const { SITE, questionFiles, englishFiles } = require('./bank-sources.cjs');

const hash = text => crypto.createHash('sha256').update(text).digest('hex').slice(0, 10);
// JSON is valid JavaScript (ES2019 allows U+2028 and U+2029 in strings).
const js = value => JSON.stringify(value);

function load(site) {
  const warnings = [];
  const ctx = { MA: {}, console: { log() {}, warn: m => warnings.push(String(m)), error: m => warnings.push(String(m)) } };
  ctx.window = ctx;
  vm.createContext(ctx);
  const run = file => vm.runInContext(fs.readFileSync(path.join(site, file), 'utf8'), ctx, { filename: file });
  run('js/challenge.js');
  const C = ctx.MA.challenge, owner = new Map();
  let current = null;
  // Record which file registered each topic: that file becomes the topic's chunk.
  for (const name of ['register', 'registerTopic']) {
    const original = C[name];
    C[name] = (topic, rows) => { const result = original(topic, rows); owner.set(topic, current); return result };
  }
  for (const file of questionFiles()) { current = file; run(file) }
  for (const file of englishFiles()) run(file);
  return { MA: ctx.MA, owner, warnings };
}

function build(site = SITE) {
  const { MA, owner, warnings } = load(site);
  const C = MA.challenge, boss = MA.bossQuestions, en = MA.quizEnglish;
  const questions = C.allQuestions();
  const chunkNames = [...new Set(owner.values())];
  const chunkOf = new Map(chunkNames.map((file, i) => [file, i]));
  const ko = chunkNames.map(() => ({})), english = chunkNames.map(() => ({}));
  const topics = {};
  let translated = 0;
  for (const q of questions) {
    const i = chunkOf.get(owner.get(q.topic));
    topics[q.topic] = i;
    const e = boss.eligibility(q.id);
    const record = { id: q.id, difficulty: q.difficulty, language: q.language, prompt: q.prompt, why: q.why };
    if (q.written) Object.assign(record, { written: q.written.type, answer: q.answer });
    else Object.assign(record, { choices: q.choices, answer: q.answer });
    if (C.kindSource(q) === 'authored') record.kind = C.kindOf(q);
    if (C.exposureOf(q.id) !== q.id) record.exposure = C.exposureOf(q.id);
    record.bossRole = e.role;
    if (e.canonicalId !== q.id) record.bossAlias = e.canonicalId;
    (ko[i][q.topic] ||= []).push(record);
    if (en.has(q)) {
      translated++;
      if (q.language !== 'en') english[i][q.id] = [en.get(q, 'prompt', q.prompt, true), en.get(q, 'why', q.why, true),
        ...q.choices.map(c => en.get(q, 'choice', c, true))];
    }
  }
  const files = new Map(), chunks = [];
  const stem = file => path.basename(file, '.js');
  chunkNames.forEach((file, i) => {
    const name = stem(file);
    const koText = '\'use strict\';MA.banks.chunk(' + js(name) + ',' + js(ko[i]) + ');\n';
    const koPath = 'ko/' + name + '.' + hash(koText) + '.js';
    files.set(koPath, koText);
    let enPath = null;
    if (Object.keys(english[i]).length) {
      const enText = '\'use strict\';MA.banks.english(' + js(name) + ',' + js(english[i]) + ');\n';
      enPath = 'en/' + name + '.' + hash(enText) + '.js';
      files.set(enPath, enText);
    }
    // [name, Korean file, English file or null, their sizes in bytes]
    chunks.push([name, koPath, enPath, Buffer.byteLength(koText), enPath ? Buffer.byteLength(files.get(enPath)) : 0]);
  });
  const chapters = {}, bossChapters = {}, canon = [], canonIndex = new Map();
  for (const [key, count, ...spec] of C.chapterSpecs()) {
    chapters[key] = [count, ...spec];
    const [book, n] = key.split('/');
    const candidates = [...new Set((C.bank(book, Number(n)) ?? []).filter(boss.isCandidate).map(q => boss.eligibility(q.id).canonicalId))];
    if (!candidates.length) continue;
    bossChapters[key] = candidates.map(id => {
      if (!canonIndex.has(id)) { canonIndex.set(id, canon.length); canon.push(id) }
      return canonIndex.get(id);
    });
  }
  const coast = {};
  for (const [key, field] of MA.coast.fields) coast[key] = [field.size, ...field.topics];
  const manifest = { version: 1, chunks, topics, chapters, coast, boss: { canon, chapters: bossChapters },
    english: { total: questions.length, english: translated } };
  files.set('manifest.js', '\'use strict\';MA.bankManifest=' + js(manifest) + ';\n');
  return { files, manifest, warnings, problems: en.problems() };
}

// Replace site/banks with a fresh build.
function write(site = SITE) {
  const out = build(site), dir = path.join(site, 'banks');
  fs.rmSync(dir, { recursive: true, force: true });
  for (const [file, text] of out.files) {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  }
  return out;
}

module.exports = { build, write };

if (require.main === module) {
  const started = Date.now(), out = write();
  const size = [...out.files.values()].reduce((s, t) => s + Buffer.byteLength(t), 0);
  const m = out.manifest;
  console.log('Built site/banks in ' + (Date.now() - started) + ' ms: ' + m.chunks.length + ' chunks, ' +
    Object.keys(m.chapters).length + ' chapters, ' + m.english.total + ' questions (' + m.english.english + ' in English), ' +
    (Buffer.byteLength(out.files.get('manifest.js')) / 1024).toFixed(0) + ' KB manifest, ' + (size / 1048576).toFixed(1) + ' MB in all.');
  for (const p of out.problems) console.warn('Skipped English for ' + p.id + ': ' + p.reason);
}
