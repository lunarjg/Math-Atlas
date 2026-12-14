// The question sources in load order: the one list the bank build, the Node tests and the tools read.
// A chapter bank (site/questions/<name>-chapters-NN.js) and its English
// (site/js/quiz-en-<name>-chapters-NN.js) are found by name, so adding a bank edits no other file.
'use strict';
const fs = require('node:fs'), path = require('node:path');

const SITE = path.join(__dirname, '..', 'site');
// Banks that register topics or chapters other files build on, in dependency order.
const CORE = [
  'calculus', 'discrete', 'vanlint', 'probability', 'equations', 'proofs', 'group-theory',
  'core-algebra', 'core-topology', 'core-advanced', 'core-analysis', 'core-geometry-number',
  'core-manifolds', 'core-abstract', 'core-foundations', 'core-applied',
  'exp-analysis', 'exp-structure', 'standard-definitions', 'exp-core-concepts', 'exp-core-concepts-2',
  'exp-core-concepts-3', 'exp-chapter-depth', 'exp-chapter-depth-2', 'exp-chapter-depth-3',
  'exp-chapter-depth-4', 'general-algebra-priority', 'frontier',
  'coast', 'coast-analysis', 'coast-topology', 'coast-geometry', 'coast-algebra', 'coast-combinatorics', 'coast-chapters',
  'question-kinds',
];
const CHAPTER = /^[a-z0-9-]+-chapters-\d+$/;
const names = dir => fs.readdirSync(path.join(SITE, dir)).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));

// Chapter banks, sorted by name. Each registers only its own topics and chapters.
function chapterBanks() {
  return names('questions').filter(n => CHAPTER.test(n)).sort();
}
// Every questions/*.js file is either a core bank, a chapter bank or the boss classification.
function questionFiles() {
  const known = new Set([...CORE, ...chapterBanks(), 'boss-classification']);
  const stray = names('questions').filter(n => !known.has(n));
  if (stray.length) throw Error('Unlisted question files (name a chapter bank <field>-chapters-NN.js): ' + stray.join(', '));
  return [...CORE, ...chapterBanks(), 'boss-classification'].map(n => 'questions/' + n + '.js');
}
// English display text: quiz-english.js, then every quiz-en-*.js file. A question has at most one
// translation, so their order does not matter.
function englishFiles() {
  return ['js/quiz-english.js', ...names('js').filter(n => n.startsWith('quiz-en-')).sort().map(n => 'js/' + n + '.js')];
}
// Everything a source-mode loader runs after js/challenge.js, paths relative to site/.
function sources() {
  return [...questionFiles(), ...englishFiles()];
}
// Load the sources into the current global MA (tests and tools that check the raw banks).
function requireSources({ english = true } = {}) {
  require(path.join(SITE, 'js/challenge.js'));
  for (const file of english ? sources() : questionFiles()) require(path.join(SITE, file));
}

module.exports = { SITE, CORE, chapterBanks, questionFiles, englishFiles, sources, requireSources };
