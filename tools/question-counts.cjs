#!/usr/bin/env node
// Recompute the question counts in docs/BOSS_QUESTION_COVERAGE.json from the shipped banks.
//   node tools/question-counts.cjs          rewrite the report
//   node tools/question-counts.cjs --check  exit 1 if the report is out of date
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
  const html = fs.readFileSync(path.join(root, 'site/index.html'), 'utf8');
  for (const [, name] of html.matchAll(/<script src="questions\/([\w-]+)\.js"><\/script>/g))
    require(path.join(root, 'site/questions', name + '.js'));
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
  return { summary: { registeredIds: shipped.length, distinctPrompts: prompts.size, rolesById, distinctRole }, ...coverage };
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
if (process.argv.includes('--check')) {
  if (next !== raw) { console.error('docs/BOSS_QUESTION_COVERAGE.json is out of date: run node tools/question-counts.cjs'); process.exit(1); }
  console.log('Coverage report is up to date.');
} else {
  if (next !== raw) fs.writeFileSync(file, next);
  console.log(next === raw ? 'Coverage report already up to date.' : 'Updated docs/BOSS_QUESTION_COVERAGE.json.', fresh.summary);
}
