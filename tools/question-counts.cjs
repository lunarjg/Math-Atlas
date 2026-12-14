#!/usr/bin/env node
// Recompute the question counts in docs/BOSS_QUESTION_COVERAGE.json from the shipped banks, and
// docs/QUESTION_GAPS.md: the chapters that still need questions, in the order players meet them.
//   node tools/question-counts.cjs          rewrite both reports
//   node tools/question-counts.cjs --check  exit 1 if either report is out of date
// Question-bank PRs do not need to edit the report or any count in the tests: run this after
// merging banks to refresh the report.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
const file = path.join(root, 'docs', 'BOSS_QUESTION_COVERAGE.json');

function compute() {
  global.MA = {};
  global.window = global;
  require(path.join(root, 'site/js/challenge.js'));
  for (const file of require('./bank-sources.cjs').questionFiles()) require(path.join(root, 'site', file));
  const api = MA.challenge, boss = MA.bossQuestions;
  const shipped = api.allQuestions().filter(q => !q.topic.startsWith('test.'));
  const rolesById = { chapter: 0, shared: 0, synthesis: 0 }, prompts = new Map();
  for (const q of shipped) {
    const e = boss.eligibility(q.id);
    rolesById[e.role]++;
    if (!prompts.has(q.prompt)) prompts.set(q.prompt, e);
  }
  const distinctRole = { chapter: 0, shared: 0, synthesis: 0 };
  for (const e of prompts.values()) distinctRole[e.role]++;
  require(path.join(root, 'site/js/util.js'));
  require(path.join(root, 'site/js/world.js'));
  require(path.join(root, 'site/js/game.js'));
  const prepared = MA.game.prepare(require(path.join(root, 'catalog.json')));
  const coverage = boss.coverage(prepared, MA.world.areasFor(prepared));
  gaps = gapReport(prepared, api);
  return { summary: { registeredIds: shipped.length, distinctPrompts: prompts.size, rolesById, distinctRole }, ...coverage };
}

// A chapter battle needs MA.challenge.roundSize questions; chapter banks aim for TARGET.
const TARGET = 9;
const GAPS = path.join(root, 'docs', 'QUESTION_GAPS.md');
let gaps = '';
function gapReport(cat, C) {
  const paths = MA.game.paths, need = C.roundSize;
  const fieldOrder = [...cat.categories.filter(c => c.tutorial).map(c => c.key), ...paths.map(p => p.intro), ...paths.flatMap(p => p.next)];
  const tier = key => cat.catByKey.get(key)?.tutorial ? 0 : paths.some(p => p.intro === key) ? 1 : paths.some(p => p.next.includes(key)) ? 2 : 3;
  const TIERS = ['1. 처음부터 열린 분야 (튜토리얼)', '2. 보스를 잡으면 열리는 분야', '3. 그다음에 열리는 분야', '4. 준비 중인 분야 (아직 지도에서 열리지 않음)'];
  const name = key => cat.catByKey.get(key)?.ko || key;
  const fields = new Map();
  for (const b of cat.books) {
    const rows = b.stages.map(s => ({ n: s.n, label: s.label, title: s.title, count: (C.bank(b.id, s.n) || []).length }));
    if (!fields.has(b.primary)) fields.set(b.primary, []);
    fields.get(b.primary).push({ b, rows });
  }
  const keys = [...fields.keys()].sort((a, c) => tier(a) - tier(c) || (fieldOrder.indexOf(a) + 1 || 999) - (fieldOrder.indexOf(c) + 1 || 999) || a.localeCompare(c));
  const tally = list => {
    const rows = list.flatMap(x => x.rows);
    return { chapters: rows.length, empty: rows.filter(r => r.count === 0).length, short: rows.filter(r => r.count > 0 && r.count < need).length,
      thin: rows.filter(r => r.count >= need && r.count < TARGET).length };
  };
  const out = ['# 문제가 부족한 장', '',
    '`node tools/question-counts.cjs`가 만드는 파일이에요. 손으로 고치지 마세요. 문제은행을 병합한 뒤 다시 만들어요.', '',
    `장 전투는 문제가 ${need}개 이상이어야 열리고, 장마다 ${TARGET}개를 목표로 해요. 아래는 플레이어가 만나는 순서예요: 분야는 열리는 순서대로, 책과 장은 카탈로그 순서대로.`, '',
    '| 단계 | 분야 | 장 | 문제 없음 | 1~' + (need - 1) + '개 (전투 불가) | ' + need + '~' + (TARGET - 1) + '개 |', '|---|---|--:|--:|--:|--:|'];
  for (let t = 0; t < TIERS.length; t++) {
    const list = keys.filter(k => tier(k) === t).flatMap(k => fields.get(k)), x = tally(list);
    out.push(`| ${TIERS[t].split(' ')[0].replace('.', '')} | ${TIERS[t].slice(3)} | ${x.chapters} | ${x.empty} | ${x.short} | ${x.thin} |`);
  }
  for (let t = 0; t < TIERS.length; t++) {
    out.push('', '## ' + TIERS[t]);
    for (const key of keys.filter(k => tier(k) === t)) {
      const list = fields.get(key), x = tally(list);
      out.push('', `### ${name(key)} (\`${key}\`) — ${x.chapters}장 중 문제 없음 ${x.empty}, 전투 불가 ${x.short}, ${need}~${TARGET - 1}개 ${x.thin}`);
      if (t === 3) {
        // Not yet on the map: one line per book.
        for (const { b, rows } of list) {
          const missing = rows.filter(r => r.count < TARGET);
          if (missing.length) out.push(`- \`${b.id}\` ${b.title} (${b.author}): ${missing.length}/${rows.length}장 부족` + (missing.length === rows.length && rows.every(r => r.count === 0) ? ', 문제 없음' : ''));
        }
        continue;
      }
      for (const { b, rows } of list) {
        const missing = rows.filter(r => r.count < TARGET);
        if (!missing.length) continue;
        out.push(`- \`${b.id}\` ${b.title} (${b.author}): ` + missing.map(r => `${r.label}장 ${r.count}개`).join(', '));
      }
    }
  }
  return out.join('\n') + '\n';
}

const raw = fs.readFileSync(file, 'utf8');
let report;
try { report = JSON.parse(raw) } catch {
  // A merge that kept both sides of a conflict: take either side's file, then run this again.
  console.error('docs/BOSS_QUESTION_COVERAGE.json is not valid JSON. Take one side of the merge (git checkout --ours or --theirs) and run this again.');
  process.exit(1);
}
const fresh = compute();
Object.assign(report.summary, fresh.summary);
for (const key of ['byBook', 'fields', 'areas']) report[key] = fresh[key];
const next = JSON.stringify(report, null, 2) + '\n';
const oldGaps = fs.existsSync(GAPS) ? fs.readFileSync(GAPS, 'utf8') : '';
if (process.argv.includes('--check')) {
  if (next !== raw || gaps !== oldGaps) { console.error('docs/BOSS_QUESTION_COVERAGE.json or docs/QUESTION_GAPS.md is out of date: run node tools/question-counts.cjs'); process.exit(1); }
  console.log('Coverage reports are up to date.');
} else {
  if (next !== raw) fs.writeFileSync(file, next);
  if (gaps !== oldGaps) fs.writeFileSync(GAPS, gaps);
  console.log(next === raw && gaps === oldGaps ? 'Coverage reports already up to date.' : 'Updated docs/BOSS_QUESTION_COVERAGE.json and docs/QUESTION_GAPS.md.', fresh.summary);
}
