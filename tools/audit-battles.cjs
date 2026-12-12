// Run from any directory. Use the exact same loaders and unlock rules as site/index.html.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
global.window = global;
global.MA = {};
for (const name of ['util','challenge','world','game','combat','relics','sprites','loot','bosses']) require('../site/js/' + name + '.js');
const html = fs.readFileSync(path.join(__dirname, '../site/index.html'), 'utf8');
for (const match of html.matchAll(/<script src="(questions\/[\w-]+\.js)"><\/script>/g)) require('../site/' + match[1]);
const cat = MA.game.prepare(require('../catalog.json'));
function audit() {
  const pools = new Map();
  let assigned = 0, ready = 0;
  for (const b of cat.books) for (const stage of b.stages) {
    const pool = MA.challenge.bank(b.id, stage.n);
    if (!pool) continue;
    assigned++;
    if (MA.challenge.ready(b.id, stage.n)) { ready++; continue }
    const id = MA.challenge.chapterTopics(b.id, stage.n).join('+');
    if (!pools.has(id)) pools.set(id, {id, questions:pool.map(q => q.id), chapters:[]});
    pools.get(id).chapters.push(b.id + '/' + stage.n);
  }
  const describe = (kind, key) => {
    const x = MA.bosses.inspect(cat, MA.game.empty(), kind, key);
    return {id:x.bossId, books:x.books.length, candidates:x.count, covered:x.covered, missing:x.missing,
      empty:x.empty, requiredFields:x.pendingFields};
  };
  return {assigned, ready, short:assigned-ready, shortPools:[...pools.values()],
    fields:cat.categories.map(f => describe('field', f.key)),
    continents:MA.world.areasFor(cat).map(a => describe('continent', a.key)),
    final:describe('final')};
}
if (require.main === module) console.log(JSON.stringify(audit(), null, 2));
module.exports = {audit, cat};
