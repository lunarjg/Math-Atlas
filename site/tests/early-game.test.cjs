// Early growth on the suggested route: the first dungeon, the level curve, the first-clear gold
// and novice blade, and the calculus field boss.
'use strict';
const assert = require('node:assert/strict');
const {cat} = require('../../tools/audit-battles.cjs');
const {challenge:C, combat, bosses:B, game:G, loot:L} = MA;

// Level boundaries: Lv.1=0, 2=18, 3=40, 4=65, 5=100, 6=150, 7=220, 8=310, then 100+50n+10n(n-1).
const bounds = [0,18,40,65,100,150,220,310];
bounds.forEach((xp,i) => assert.equal(G.threshold(i+1),xp,'Lv.'+(i+1)));
for (let n=5; n<=40; n++) assert.equal(G.threshold(n),100+50*(n-5)+10*(n-5)*(n-6));
for (let n=2; n<=40; n++) {
  assert.equal(G.level(G.threshold(n)).level,n,'at Lv.'+n);
  assert.equal(G.level(G.threshold(n)-1).level,n-1,'just before Lv.'+n);
}
// The XP bar runs from this level's threshold to the next.
for (let xp=0; xp<5000; xp++) {
  const {level,within,needed} = G.level(xp);
  assert.equal(within,xp-G.threshold(level));
  assert.equal(needed,G.threshold(level+1)-G.threshold(level));
  assert.ok(within>=0 && within<needed);
}
assert.deepEqual([17,18,39,40,64,65,99,100,140,149,150].map(x=>G.level(x).level),[1,2,2,3,3,4,4,5,5,5,6]);
assert.deepEqual([G.level(140).within,G.level(140).needed],[40,50]);
// The growth bonus keeps the earlier curve (Lv.2 at 100, Lv.3 at 250).
assert.deepEqual([0,40,99,100,249,250].map(G.growthLevel),[1,1,1,2,2,3]);

// The first dungeon of the suggested route: monster HP 5 and player HP 5 until it is cleared.
const first = C.firstDungeon;
assert.deepEqual([first.book,first.n],['openstax-c1',1]);
assert.deepEqual(C.rulesFor('openstax-c1',1,false),{monsterHP:5,playerHP:5});
assert.equal(C.rulesFor('openstax-c1',1,true),null,'replays and later fights keep the usual rules');
assert.equal(C.rulesFor('openstax-c1',2,false),null);
assert.equal(C.rulesFor('stewart',1,false),null);
assert.deepEqual({...C.chapterRules},{monsterHP:10,playerHP:4});
for (let run=0; run<50; run++) {
  const round = C.draw('openstax-c1',1);
  assert.equal(round.length,5);
  assert.equal(new Set(round.map(q=>q.id)).size,5);
  assert.equal(new Set(round.map(q=>q.prompt)).size,5);
  let s = C.startChapter(round,C.rulesFor('openstax-c1',1,false));
  assert.deepEqual([s.monsterHP,s.playerHP],[5,5]);
  const wrong = C.submitChapter(s,0,'not the answer');
  assert.deepEqual([wrong.monsterHP,wrong.playerHP],[5,4]);
  const answered = [];
  while (s.status!=='victory') { answered.push(s.queue[0].id); s = C.submitChapter(s,s.turn,s.queue[0].answer) }
  assert.equal(answered.length,5,'five correct answers win');
  assert.equal(new Set(answered).size,5,'no question repeats among them');
}
// Other dungeons keep 10/4 and practice keeps 5.
assert.deepEqual((({monsterHP,playerHP})=>({monsterHP,playerHP}))(C.startChapter(C.draw('stewart',1))),{monsterHP:10,playerHP:4});

// Gold: 50 per first chapter clear, and 50 more once per account.
const c1 = cat.byId.get('openstax-c1');
const xpOf = p => G.summarize(cat,p).level;
let p = G.empty();
assert.equal(B.chapterGoldFor(cat,p,c1,1),100);
MA.lang = {t:ko=>ko};
assert.equal(B.chapterPrize(18,true,B.chapterGoldFor(cat,p,c1,1)),'+18 XP · +100 골드');
assert.equal(B.chapterPrize(0,false,0),'0 XP · 0 골드');
delete MA.lang;
const cleared1 = G.clearStage(p,c1,1);
assert.equal(B.wallet(cat,cleared1).gold,100);
assert.deepEqual([xpOf(cleared1).total,xpOf(cleared1).level],[18,2]);
assert.equal(B.chapterGoldFor(cat,cleared1,c1,2),50);
const granted = L.grantStarter(cat,p,cleared1);
assert.equal(granted.item?.id,'starter');
assert.deepEqual(granted.progress.weapons,['starter']);
assert.equal(granted.progress.weapon,undefined,'the blade is offered, not equipped');
p = granted.progress;
// A replay, a reload or a second grant changes nothing.
assert.deepEqual(G.clearStage(p,c1,1).cleared,p.cleared);
assert.equal(B.wallet(cat,G.clearStage(p,c1,1)).gold,100);
assert.equal(L.grantStarter(cat,p,p).item,undefined);
const reloaded = G.load({getItem:()=>JSON.stringify(p)});
assert.equal(B.wallet(cat,reloaded).gold,100);
assert.equal(L.inventory(cat,reloaded).filter(w=>w.id==='starter').length,1);
// Equip it: +2 attack, once.
p = {...p,weapon:'starter'};
assert.equal(B.loadout(cat,p).attack,22);
assert.equal(B.power(cat,p,'field','calculus').weapon,2);
assert.equal(B.power(cat,p,'field','calculus').attack,15,'one chapter, novice blade');
assert.equal(Math.ceil(combat.hpFor('field.calculus','field')/15),15);
const before2 = p;
p = G.clearStage(p,c1,2);
assert.equal(L.grantStarter(cat,before2,p).item,undefined,'the blade comes once');
assert.equal(B.wallet(cat,p).gold,150);
assert.deepEqual([xpOf(p).total,xpOf(p).level],[40,3]);
// Undoing the only clear takes back 100; undoing one of two takes back 50.
assert.equal(B.earnings(cat,cleared1).gold-B.earnings(cat,G.clearStage(cleared1,c1,1,false)).gold,100);
assert.equal(B.earnings(cat,p).gold-B.earnings(cat,G.clearStage(p,c1,2,false)).gold,50);
// Undo keeps the blade (it is written in the save).
assert.ok(L.inventory(cat,G.clearStage(G.clearStage(p,c1,2,false),c1,1,false)).some(w=>w.id==='starter'));
// A save from before this change, with clears but no weapon list, owns the blade once and gets the bonus once.
const old = G.clearStage(G.clearStage(G.empty(),cat.byId.get('stewart'),1),cat.byId.get('stewart'),2);
assert.equal(B.wallet(cat,old).gold,150);
assert.equal(L.inventory(cat,old).filter(w=>w.id==='starter').length,1);
const old3 = G.clearStage(old,c1,1);
assert.equal(B.chapterGoldFor(cat,old,c1,1),50);
assert.equal(L.grantStarter(cat,old,old3).item,undefined);
assert.equal(B.wallet(cat,old3).gold,200);
// Purchases and the worn armor are kept; buying spends from the same ledger.
const bought = B.buy(cat,old,'induction');
const restored = B.restore(cat,G.load({getItem:()=>JSON.stringify(bought)}));
assert.deepEqual(restored.purchases,bought.purchases);

// Switching weapons replaces the bonus; it never adds both.
const drop = L.roll(cat,{...p,weapon:'starter'},'chapter.calculus',()=>0).progress;
assert.equal(L.inventory(cat,drop).filter(w=>w.id==='starter').length,1);
const other = L.catalog(cat).get('chapter.calculus');
assert.equal(B.power(cat,{...drop,weapon:'chapter.calculus'},'field','calculus').weapon,other.attack);
assert.equal(B.power(cat,{...drop,weapon:'starter'},'field','calculus').weapon,2);

// The calculus field boss: HP 216, and the growth bonus is 2 from 40 XP.
assert.equal(combat.hpFor('field.calculus','field'),216);
for (const f of cat.categories) if (f.key!=='calculus') assert.equal(combat.hpFor('field.'+f.key,'field'),300);
for (const a of MA.world.areasFor(cat)) assert.equal(combat.hpFor('continent.'+a.key,'continent'),600);
assert.equal(combat.hpFor('final','final'),1000);
const u = B.understanding(cat,p,'field','calculus');
assert.deepEqual([u.base,u.field,u.level,u.synergy],[10,4,2,0]);
assert.equal(B.understanding(cat,G.clearStage(G.empty(),c1,1),'field','calculus').level,1);
assert.equal(B.UNDERSTANDING.levelCap,20);
const stats = B.power(cat,p,'field','calculus');
assert.equal(stats.attack,18);
const cfg = B.encounter(cat,p,'field','calculus',60);
assert.equal(cfg.bossHP,216);
assert.equal(cfg.attack,18);
let s = combat.start({...cfg,critChance:0},0);
assert.deepEqual([s.bossHP,s.playerHP,s.deadline],[216,100,60000]);
const hurt = combat.resolve(s,s.questions[0].id,false,1,()=>0.5);
assert.equal(hurt.playerHP,80,'a wrong answer costs 20 without armor');
while (s.status==='active') s = combat.resolve(s,s.questions[s.index].id,true,s.lastAt+1,()=>0.99);
assert.deepEqual([s.status,s.correctCount],['victory',12]);
assert.deepEqual(combat.reward('field'),{gold:300,bonusXP:100,diamonds:1});
assert.equal(G.summarize(cat,p).unexploredLand('basic-analysis'),true);
const won = B.claim(p,s);
const map = G.summarize(cat,won);
assert.deepEqual([map.level.total,map.level.level,map.wallet.gold,map.wallet.diamonds],[140,5,450,1]);
assert.equal(map.unexploredLand('basic-analysis'),false,'basic analysis opens');

console.log('PASS early game: levels, first dungeon, first-clear gold and blade, calculus boss');
