// Pure combat rules for bosses and chapter abilities.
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
  // A field boss opens once its books offer this many distinct reviewed questions.
  const fieldMinimum = 10;
  // Boss HP is fixed; attack (understanding) decides how many correct answers a victory takes.
  const bossHP = Object.freeze({field:300, continent:600, final:1000});
  function start({bossId,kind,requiredBooks,questions,playerHP=100,bossHP:hp=bossHP[kind],attack=20,critChance=0.05,critMultiplier=1.5,armor=0,penalty=20},now) {
    clock(now);
    if (!id(bossId) || !['field','continent','final'].includes(kind) ||
        !Array.isArray(requiredBooks) || !requiredBooks.length || !requiredBooks.every(id) ||
        new Set(requiredBooks).size!==requiredBooks.length ||
        !Array.isArray(questions) || !questions.length || questions.length>2000 ||
        !integer(playerHP,1,10000) || !integer(hp,1,100000) ||
        !integer(attack,1,10000) || !integer(penalty,1,10000) ||
        !Number.isFinite(critChance) || critChance<0 || critChance>0.35 ||
        !Number.isFinite(critMultiplier) || critMultiplier<1 || critMultiplier>2.5 ||
        !Number.isFinite(armor) || armor<0 || armor>0.4)
      throw Error('Invalid encounter');
    const books = new Set(requiredBooks), seen=new Set();
    const deck = questions.map(q=>{
      if (!q || !id(q.id) || !books.has(q.bookId) || seen.has(q.id) ||
          !integer(q.seconds,1,120)) throw Error('Invalid or repeated question');
      seen.add(q.id);
      return Object.freeze({id:q.id,bookId:q.bookId,seconds:q.seconds});
    });
    return Object.freeze({bossId,kind,requiredBooks:Object.freeze(requiredBooks.slice()),
      deck:Object.freeze(deck),questions:Object.freeze(deck),missed:Object.freeze([]),playerHP,bossHP:hp,
      maxBossHP:hp,tactic:null,tacticLeft:0,attack,critChance,critMultiplier,armor,penalty,correctCount:0,index:0,lap:1,status:'active',
      deadline:now+deck[0].seconds*1000,lastAt:now,last:null});
  }
  const damageTaken = (penalty,armor) => Math.max(1,Math.ceil(penalty*(1-armor)));
  // When the deck runs out, start another lap: questions missed in the last lap come first,
  // then the rest, never repeating the question just asked. A fight ends by HP alone.
  function nextLap(s,missed,lastId) {
    const first = s.deck.filter(q=>missed.includes(q.id));
    const rest = s.deck.filter(q=>!missed.includes(q.id));
    const lap = [...first,...rest];
    if (lap.length>1 && lap[0].id===lastId) lap.push(lap.shift());
    return lap;
  }
  // A tactical pause has no live question or deadline. Only the first choice counts.
  function choose(s, tactic, now) {
    if (s.status!=='choosing' || !['strike','guard'].includes(tactic)) return s;
    if (clock(now)<s.lastAt) throw Error('Clock moved backwards');
    return Object.freeze({...s,status:'active',tactic,tacticLeft:3,lastAt:now,
      deadline:now+s.questions[s.index].seconds*1000});
  }
  // One optional skill per encounter. Only the level and equipped weapon come from the save.
  const unlocks = Object.freeze({brace:1, mend:2, rhythm:4});
  function weaponSkill(item) {
    if (!item || item.kind==='armor') return null;
    if (['tome','mirror','compass','fan','staff','quill'].includes(item.shape)) return 'ward';
    if (['harp','orb','star','crescent','bow','trident'].includes(item.shape)) return 'drain';
    return 'gamble';
  }
  const monsterTrait=enemy=>enemy?.kind==='monster' ? ['bloom','thorns','dive','ambush'][enemy.seed] : null;
  function prepareSkills(state,level,item,enemy) {
    const trait=monsterTrait(enemy);
    return {...state, maxPlayerHP:state.playerHP, maxEnemyHP:state.bossHP ?? state.monsterHP, skills:{level,trait,weapon:weaponSkill(item),spent:false,streak:0}};
  }
  function available(s) {
    const a=s.skills;
    if (!a || a.spent || s.status!=='active') return [];
    const covered=s.tactic==='guard' && s.tacticLeft>0;
    return [!covered && 'brace', a.level>=unlocks.mend && 'mend',
      !(covered && a.weapon==='ward') && a.weapon].filter(Boolean);
  }
  function danger(s) {
    switch (s.skills?.trait) {
      case 'thorns': return s.monsterHP<=2;
      case 'dive': return s.turn%2===1 && s.monsterHP<s.maxEnemyHP;
      case 'ambush': return s.skills.streak>=2;
      default: return false;
    }
  }
  // Called only after turn, clock and input validation. Skills cannot change the grade.
  function effects(s,hit,request,baseLoss) {
    const a=s.skills;
    const skill=request && available(s).includes(request) ? request : null;
    const boss=!!s.bossId, streak=hit ? (a?.streak||0)+1 : 0;
    const heavy=!hit && danger(s);
    const bloom=a?.trait==='bloom' && streak===2;
    const rhythm=a?.level>=unlocks.rhythm && streak>0 && streak%3===0;
    let loss=baseLoss+Number(heavy), heal=Number(bloom)+(rhythm ? (boss?10:1) : 0);
    if(skill==='brace') loss=Math.max(0,loss-(boss?20:1));
    if(skill==='mend' && hit) heal+=boss?30:2;
    if(skill==='ward') loss=0;
    if(skill==='drain') {
      if (hit) heal+=boss?15:1;
      else loss=Math.max(0,loss-(boss?15:1));
    }
    if(skill==='gamble') {
      if(!hit && loss) loss=boss?Math.round(loss*1.5):loss+1;
      if(hit && !boss) heal+=3;
    }
    const playerHP=clamp(s.playerHP-loss+heal,0,s.maxPlayerHP ?? s.playerHP);
    return {playerHP,loss,skill,heavy,bloom,rhythm,healed:Math.max(0,playerHP-s.playerHP),
      skills:a && {...a,streak,spent:a.spent||!!skill}};
  }
  function resolve(s, questionId, correct, now, random=Math.random, request=null) {
    clock(now);
    if (s.status!=='active' || questionId!==s.questions[s.index]?.id) return s;
    if(now<s.lastAt) throw Error('Clock moved backwards');
    if(typeof correct!=='boolean') throw Error('Expected graded answer');
    const timeout=now>=s.deadline;
    const hit=correct&&!timeout;
    const strike=s.tactic==='strike' && s.tacticLeft>0;
    const blocked=!hit && s.tactic==='guard' && s.tacticLeft>0;
    const tacticLeft=blocked ? 0 : Math.max(0,s.tacticLeft-1);
    const baseLoss=hit || blocked ? 0 : Math.round(damageTaken(s.penalty,s.armor)*(strike?1.5:1));
    const {playerHP,skills,...effect}=effects(s,hit,request,baseLoss);
    let critical=false,damage=0;
    if(hit) {
      const roll=random();
      if(!Number.isFinite(roll)||roll<0||roll>=1)throw Error('Invalid random draw');
      critical=roll<s.critChance;
      damage=Math.min(s.bossHP,Math.round(s.attack*(critical?s.critMultiplier:1)*(strike?1.5:1)*(effect.skill==='gamble'?2:1)));
    }
    const correctCount=s.correctCount+Number(hit);
    const bossHP=s.bossHP-damage;
    let missed=hit ? s.missed : Object.freeze([...s.missed,questionId]);
    let questions=s.questions, lap=s.lap;
    const index=s.index+1;
    const status=playerHP===0?'dead':bossHP===0?'victory':'active';
    if (status==='active' && index>=questions.length) {
      questions=Object.freeze([...questions,...nextLap(s,missed,questionId)]);
      missed=Object.freeze([]); lap++;
    }
    const pause=status==='active' && s.kind==='field' && s.bossId==='field.calculus' &&
      !s.tactic && bossHP*2<=s.maxBossHP;
    return Object.freeze({...s,skills,playerHP,bossHP,index,status:pause?'choosing':status,tacticLeft,correctCount,questions,missed,lap,
      deadline:status==='active'&&!pause?now+questions[index].seconds*1000:null,lastAt:now,
      last:Object.freeze({questionId,outcome:timeout?'timeout':hit?'correct':'wrong',critical,damage,blocked,strike,...effect})});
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
  return {unlocks,weaponSkill,monsterTrait,prepareSkills,available,danger,effects,fieldMinimum,bossHP,damageTaken,reward,weapon,continentReady,start,choose,resolve,tick,victoryReward};
})();
