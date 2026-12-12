// Pure boss-combat rules.
// UI/manifest builder/persistence/grading are separate phases; the caller provides a checked answer.
'use strict';
MA.combat = (() => {
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const id = s => typeof s === 'string' && /^[a-z0-9][a-z0-9._-]{0,100}$/.test(s);
  const integer = (n, lo, hi) => Number.isSafeInteger(n) && n >= lo && n <= hi;
  const clock = n => { if (!integer(n, 0, Number.MAX_SAFE_INTEGER - 120000)) throw Error('Invalid clock'); return n };
  const rules = Object.freeze({
    foundations: [5,0,0], algebra:[8,0,0], representations:[0,3,0],
    analysis:[0,2,0.03], geometry:[10,0,0], numbers:[8,0,0], applied:[5,0,0],
    combinatorics:[0,3,0], tutorial:[5,0,0]
  });
  function weapon(area, conqueredFields) {
    if (!Object.hasOwn(rules, area) || !Array.isArray(conqueredFields) || !conqueredFields.every(id))
      throw Error('Invalid weapon mastery');
    const mastery = new Set(conqueredFields).size;
    if (mastery > 100) throw Error('Invalid mastery');
    const [attack,crit,multiplier] = rules[area];
    return { mastery, attack: Math.round(20*(1+mastery*attack/100)),
      critChance:clamp((5+mastery*crit)/100,0,0.35),
      critMultiplier:clamp(1.5+mastery*multiplier,1.5,2.5) };
  }
  function continentReady(fields, conquered) {
    if (!Array.isArray(fields) || !Array.isArray(conquered) || !fields.length ||
        !fields.every(id) || !conquered.every(id)) return false;
    const got = new Set(conquered);
    return fields.every(f=>got.has(f));
  }
  function reward(kind) {
    if (kind==='field') return {gold:300,bonusXP:100,diamonds:1};
    if (kind==='continent') return {gold:2500,bonusXP:1000,diamonds:10};
    if (kind==='final') return {gold:5000,bonusXP:2000,diamonds:20};
    throw Error('Invalid boss kind');
  }
  const fieldMinimum = 15;
  function start({bossId,kind,requiredBooks,questions,playerHP=100,bossHP=120,attack=20,critChance=0.05,critMultiplier=1.5,armor=0,penalty=20},now) {
    clock(now);
    if (!id(bossId) || !['field','continent','final'].includes(kind) ||
        !Array.isArray(requiredBooks) || !requiredBooks.length || !requiredBooks.every(id) ||
        new Set(requiredBooks).size!==requiredBooks.length ||
        !Array.isArray(questions) || !questions.length || questions.length>2000 ||
        !integer(playerHP,1,10000) || !integer(bossHP,1,100000) ||
        !integer(attack,1,10000) || !integer(penalty,1,10000) ||
        !Number.isFinite(critChance) || critChance<0 || critChance>0.35 ||
        !Number.isFinite(critMultiplier) || critMultiplier<1 || critMultiplier>2.5 ||
        !Number.isFinite(armor) || armor<0 || armor>0.4)
      throw Error('Invalid encounter');
    const minimum = kind==='field' ? fieldMinimum : 0;
    if (questions.length < minimum) throw Error('Insufficient distinct field questions');
    const books = new Set(requiredBooks), seen=new Set(), covered=new Set();
    const deck = questions.map(q=>{
      if (!q || !id(q.id) || !books.has(q.bookId) || seen.has(q.id) ||
          !integer(q.seconds,1,120)) throw Error('Invalid or repeated question');
      seen.add(q.id); covered.add(q.bookId);
      return Object.freeze({id:q.id,bookId:q.bookId,seconds:q.seconds});
    });
    if (requiredBooks.some(b=>!covered.has(b))) throw Error('Missing required book coverage');
    return Object.freeze({bossId,kind,requiredBooks:Object.freeze(requiredBooks.slice()),
      questions:Object.freeze(deck),sealedBooks:Object.freeze([]),playerHP,bossHP,
      attack,critChance,critMultiplier,armor,penalty,minimum,guarded:false,correctCount:0,index:0,status:'active',
      deadline:now+deck[0].seconds*1000,lastAt:now,last:null});
  }
  const damageTaken = (penalty,armor) => Math.max(1,Math.ceil(penalty*(1-armor)));
  function resolve(s, questionId, correct, now, random=Math.random) {
    clock(now);
    if (s.status!=='active' || questionId!==s.questions[s.index]?.id) return s;
    if(now<s.lastAt) throw Error('Clock moved backwards');
    if(typeof correct!=='boolean') throw Error('Expected graded answer');
    const timeout=now>=s.deadline;
    const hit=correct&&!timeout;
    let critical=false,damage=0,loss=0;
    const sealed=new Set(s.sealedBooks);
    if(hit) {
      const roll=random();
      if(!Number.isFinite(roll)||roll<0||roll>=1)throw Error('Invalid random draw');
      critical=roll<s.critChance;
      damage=Math.min(s.bossHP,Math.round(s.attack*(critical?s.critMultiplier:1)));
      sealed.add(s.questions[s.index].bookId);
    } else {
      loss=damageTaken(s.penalty,s.armor);
    }
    const correctCount=s.correctCount+Number(hit);
    const enough=correctCount>=s.minimum;
    // A correct answer can also earn a seal. Reserve one HP per remaining
    // mandatory hit, never healing a boss whose starting HP was smaller.
    const remaining=Math.max(s.minimum-correctCount,s.requiredBooks.length-sealed.size);
    const floor=Math.min(s.bossHP,remaining);
    const guarded=remaining>0 && s.bossHP-damage<=floor;
    damage=Math.min(damage,s.bossHP-floor);
    const playerHP=Math.max(0,s.playerHP-loss),bossHP=s.bossHP-damage;
    let index=s.index+1;
    // With only the seal reserve left, skip books already sealed.
    while (guarded && enough && index<s.questions.length && sealed.has(s.questions[index].bookId)) index++;
    // Stop as soon as the questions left cannot supply the missing correct answers or seals,
    // instead of asking questions that can no longer lead to a victory.
    const left=s.questions.slice(index);
    const reachable=remaining===0 || (left.length>=remaining &&
      s.requiredBooks.every(id=>sealed.has(id)||left.some(q=>q.bookId===id)));
    const status=playerHP===0?'dead':bossHP===0?'victory':!left.length||!reachable?'retry':'active';
    return Object.freeze({...s,playerHP,bossHP,index,status,correctCount,guarded,sealedBooks:Object.freeze([...sealed]),
      deadline:status==='active'?now+s.questions[index].seconds*1000:null,lastAt:now,
      last:Object.freeze({questionId,outcome:timeout?'timeout':hit?'correct':'wrong',critical,damage,loss})});
  }
  function tick(s,now) {
    clock(now);
    if(s.status!=='active'||now<s.deadline)return s;
    return resolve(s,s.questions[s.index].id,false,now);
  }
  // Pure reward quote, NOT an award. Integration must update claim and wallet atomically.
  function victoryReward(s,claimed) {
    if(!Array.isArray(claimed)||!claimed.every(id))throw Error('Invalid claim ledger');
    return s.status==='victory'&&!claimed.includes(s.bossId)?reward(s.kind):null;
  }
  return {fieldMinimum,damageTaken,reward,weapon,continentReady,start,resolve,tick,victoryReward};
})();
