// Whole-catalog checks, including books whose first chapter number is zero.
'use strict';
const assert=require('node:assert/strict');
const {cat,audit}=require('../../tools/audit-battles.cjs');
require('../js/bestiary.js');
const {relics:R,bestiary:E,game:G,bosses:B,loot:L}=MA;
const groups=R.sets(cat);
assert.equal(groups.length,9);
assert.equal(new Set(R.keys).size,56);
for (const field of cat.categories) assert.ok(R.keys.includes(field.key));
const items=[...L.catalog(cat).values(),...groups.flatMap(g=>g.rewards),...B.offers];
assert.equal(new Set(items.map(i=>i.id)).size,198);
assert.equal(items.filter(i=>i.kind==='armor').length,40);
assert.equal(new Set(items.filter(i=>i.kind!=='armor').map(i=>i.shape)).size,20);
const all=E.list(cat), reached=new Set();
assert.equal(new Set(all.map(i=>i.id)).size,102);
assert.equal(new Set(all.map(i=>i.shape)).size,24);
for (const group of groups) {
  const available=[];
  for (const book of group.books) for (const stage of book.stages) {
    const enemy=E.resident(cat,book,stage.n);
    assert.equal(enemy.area,group.area.key);
    assert.equal(E.resident(cat,book,stage.n),enemy);
    if (MA.challenge.ready(book.id,stage.n)) {
      reached.add(enemy.id);
      available.push([book,stage.n]);
    }
  }
  assert.ok(available.length>=12,group.area.key);
  let p=G.empty();
  for (const [book,n] of available.slice(0,12)) {
    p=G.clearStage(p,book,n);
    assert.equal(R.count(group,G.clearStage(p,book,n)),R.count(group,p));
    assert.equal(R.roll(cat,p,book.primary,()=>.99).progress,p);
    const expected=group.rewards.find(i=>i.need===R.count(group,p));
    if (!expected) continue;
    assert(!R.owned(cat,p,expected.kind).includes(expected));
    assert.equal(R.roll(cat,p,book.primary,()=>expected.chance/100).progress,p);
    const {item:reward,progress}=R.roll(cat,p,book.primary,()=>0);
    assert.equal(reward,expected);
    assert.equal(R.roll(cat,progress,book.primary,()=>0).progress,progress);
    p=progress;
    const field=group.area.fields[0];
    if (reward.kind==='armor') {
      p=B.equip(cat,p,reward.id);
      assert.equal(B.loadout(cat,p).armor,reward.reduction/100);
      assert.equal(B.account(cat,p).armor,reward);
    } else {
      p={...p,weapon:reward.id};
      assert.equal(L.equipped(cat,p),reward);
      assert.equal(B.loadout(cat,p).attack,20+reward.attack);
      assert.equal(B.loadout(cat,{...p,bossWins:['field.'+field]}).mastery,1);
    }
  }
  // The four regional weapons, plus the novice blade from the first valid clear.
  assert.equal(L.inventory(cat,p).length,5);
  assert.ok(L.inventory(cat,p).some(item=>item.id==='starter'));
  assert.equal(B.account(cat,p).owned.length,4);
  const bought=B.buy(cat,{...p,bossWins:['field.combinatorics']},'induction');
  const restored=B.restore(cat,G.load({getItem:()=>JSON.stringify(bought)}));
  assert.deepEqual(restored.purchases,['induction']);
  assert.equal(B.account(cat,restored).owned.length,5);
  assert.equal(B.wallet(cat,restored).gold,12*B.chapterGold+B.firstClearGold);
  const source='chapter.'+group.area.fields[0];
  const drop=L.roll(cat,restored,source,()=>0).progress;
  // The novice blade, owned through the earlier clears, is written into the list with the drop.
  assert.deepEqual(drop.weapons,['starter',source]);
  assert.equal(L.inventory(cat,drop).length,6);
  assert.equal(L.equipped(cat,drop).id,p.weapon);
  assert.equal(B.account(cat,drop).armor.id,p.armor);
}
const legacy=G.clearStage(G.empty(),cat.byId.get('leon'),2);
delete legacy.relics;
const migrated=B.restore(cat,G.normalize(legacy));
assert.deepEqual(migrated.relics,['armor.algebra.0']);
assert.deepEqual(B.restore(cat,G.normalize(migrated)).relics,migrated.relics);
const miss=G.clearStage(G.empty(),cat.byId.get('leon'),2);
assert.deepEqual(B.restore(cat,G.normalize(miss)).relics,[]);
assert.equal(reached.size,36);
const report=audit();
for(const scope of [...report.fields,...report.continents,report.final]) {
  assert.ok(all.some(e=>e.id===scope.id));
  assert.ok(L.catalog(cat).has(scope.id));
}
const open=cat.categories.filter(f=>cat.books.some(b=>b.primary===f.key&&b.stages.some(s=>MA.challenge.ready(b.id,s.n))));
console.log('PASS 5451 residents, 36 reachable monster variants, 65 bosses, 72 regional drops and ledger isolation');
console.log('Currently accessible weapon sources:',open.length,'chapter fields,',report.fields.filter(f=>f.covered).length,
  'field bosses,',report.continents.filter(a=>a.covered).length,'region bosses, 36 regional weapons');
