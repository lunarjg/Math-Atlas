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
  assert.equal(L.inventory(cat,p).length,4);
  assert.equal(B.account(cat,p).owned.length,4);
  const bought=B.buy(cat,{...p,bossWins:['field.combinatorics']},'induction');
  const restored=B.restore(cat,G.load({getItem:()=>JSON.stringify(bought)}));
  assert.deepEqual(restored.purchases,['induction']);
  assert.equal(B.account(cat,restored).owned.length,5);
  assert.equal(B.wallet(cat,restored).gold,12*B.chapterGold);
  const source='chapter.'+group.area.fields[0];
  const drop=L.roll(cat,restored,source,()=>0).progress;
  assert.deepEqual(drop.weapons,[source]);
  assert.equal(L.inventory(cat,drop).length,5);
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

// v0.3. Never change the answer ledger or shorten the first clear with a skill.
{
  const C=MA.challenge, K=MA.combat;
  const gear=[...L.catalog(cat).values(),...R.sets(cat).flatMap(set=>set.rewards)];
  assert.deepEqual(new Set(gear.map(L.grade)),new Set([0,1,2,3,4]));
  const weapons=gear.filter(i=>i.kind!=='armor');
  assert.deepEqual(new Set(weapons.map(K.weaponSkill)),new Set(['ward','drain','gamble']));
  const run=(seed,level=1,weapon=null)=>K.prepareSkills(C.startChapter(C.draw('stewart',1)),level,weapon,{kind:'monster',seed});
  const act=(s,hit,skill)=>C.submitChapter(s,s.turn,hit?s.queue[0].answer:'wrong',skill);
  const slime=run(0);
  assert.deepEqual(K.available(slime),['brace']);
  assert.equal(C.submitChapter(slime,0,'','brace'),slime);
  assert.equal(act(slime,false,'mend').skills.spent,false);
  const braced=act(slime,false,'brace');
  assert.equal(braced.playerHP,4);
  assert.equal(braced.monsterHP,5);
  assert.equal(C.submitChapter(braced,0,'wrong','brace'),braced);
  assert.equal(act(braced,false,'brace').playerHP,3);
  const bloom=act(act(act(slime,false),true),true);
  assert.equal(bloom.playerHP,4);
  assert.equal(bloom.last.bloom,true);
  const spikes=act(act(act(run(1),true),true),true);
  assert.equal(act(spikes,false).last.loss,2);
  const bat=act(run(2),true);
  assert.equal(K.danger(bat),true);
  assert.equal(act(bat,false,'brace').last.loss,1);
  assert.equal(K.danger(act(bat,true)),false);
  const ambush=act(act(run(3),true),true);
  assert.equal(act(ambush,false).last.loss,2);
  assert.equal(act(ambush,false).skills.streak,0);
  const recover=act(act(run(1,2),false),true,'mend');
  assert.equal(recover.playerHP,4);
  assert.equal(recover.last.healed,1);
  const tome=L.catalog(cat).get('chapter.calculus');
  const ward=act(act(run(2,2,tome),true),false,'ward');
  assert.equal(ward.last.loss,0);
  assert.equal(ward.monsterHP,4);
  let boosted=act(run(1,4),false);
  for(let i=0;i<3;i++)boosted=act(boosted,true);
  assert.equal(boosted.last.rhythm,true);
  assert.equal(boosted.playerHP,4);
  assert.equal(boosted.monsterHP,2);
  for(const w of weapons){
    const first=run(0,1,w), skill=K.weaponSkill(w);
    assert.ok(K.available(first).includes(skill));
    let state=act(first,false,skill);
    assert.equal(state.last.loss,skill==='gamble'?2:0);
    assert.equal(K.available(state).length,0);
    while(state.status==='active')state=act(state,true);
    assert.equal(state.turn,6);
    assert.equal(state.status,'victory');
  }
  console.log('PASS monster traits, ability unlocks, every weapon, requeues and all five drop grades');
}

// The encounter picker uses actual, currently reachable chapters in this field.
{
  const progress=G.empty();
  const app={cat,progress,map:G.summarize(cat,progress)};
  const region='calculus',source='chapter.'+region;
  const choices=E.encounters(app,region);
  assert.equal(new Set(choices.map(c=>c.enemy.id)).size,4);
  assert.ok(choices.every(c=>c.book.primary===region && !c.replay && MA.challenge.ready(c.book.id,c.stage.n)));
  assert.deepEqual(E.encounters(app,'basic-analysis'),[]);
  for(const b of cat.books.filter(b=>b.primary===region)) {
    progress.cleared[b.id]=Object.fromEntries(b.stages.map(s=>[s.n,s.xp]));
  }
  app.map=G.summarize(cat,progress);
  const replay=E.encounters(app,region);
  assert.equal(replay.length,4);
  assert.ok(replay.every(c=>c.replay));
  const item=L.catalog(cat).get(source);
  assert.equal(item.chance,5);
  assert.equal(L.roll(cat,progress,source,()=>.05).item,undefined);
  assert.equal(L.roll(cat,progress,source,()=>.1,true).item,undefined);
  const drop=L.roll(cat,progress,source,()=>.099,true);
  assert.equal(drop.item,item);
  assert.equal(L.roll(cat,drop.progress,source,()=>0,true).duplicate,true);
  assert.deepEqual(drop.progress.weapons,[source]);
  assert.equal(L.roll(cat,progress,'field.calculus',()=>.1,true).item,undefined);
  assert.deepEqual(B.wallet(cat,progress),B.wallet(cat,drop.progress));
  console.log('PASS field encounters, replay-only routes and elite chapter odds');
}
