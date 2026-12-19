// Shared question and feedback screens. Only a visible boss question runs a clock.
'use strict';
MA.battleUI = (() => {
  const { h, dialog } = MA.ui;
  const tr = (ko, en) => MA.lang.t(ko, en);
  const leave = () => ({label: tr('나가기', 'Leave'), value: false});
  const action = label => ({label, value: true, primary: true});
  const now = () => Math.floor(performance.now());
  const rewardText = r => r.bonusXP + ' XP · ' + r.gold + ' Gold · ' + r.diamonds + ' ◆';

  function stats(state) {
    const boss = !!state.bossId;
    // Two gauges face each other like the duellists on the canvas; goals sit between them as tokens.
    const hp = (side, name, value, max) => h('strong', {'data-hp':side, class:'gauge'},
      h('span', {class:'gauge-name'}, name + ' HP '), h('span', {class:'gauge-value'}, String(value)),
      h('span', {class:'hp-track', 'aria-hidden':'true', 'data-low':value > 0 && value / max <= .25},
        h('span', {style:'width:' + value / max * 100 + '%' + (value ? ';min-width:2px' : '')})));
    const goal = (cls, text, done) => h('strong', {class:'goal ' + cls, 'data-done':done}, text);
    const goals = boss ? [goal('attack', tr('공격력 ','ATK ')+state.attack, false),
      goal('field-score', tr('정답 ','Correct ')+state.correctCount, false)] : [];
    if (state.tacticLeft) goals.push(goal('tactic',
      (state.tactic==='strike' ? tr('강공','Strike') : tr('방어','Guard')) + ' ×' + state.tacticLeft, false));
    return h('div', {class:'battle-stats', 'aria-live':'polite'},
      hp('player', tr('나','You'), state.playerHP, state.maxPlayerHP),
      hp('enemy', boss ? tr('보스','Boss') : tr('몬스터','Monster'), state.bossHP ?? state.monsterHP, state.maxEnemyHP),
      h('small',{class:'enemy-name'},MA.bestiary.name(state.enemy)),
      goals.length ? h('div', {class:'battle-goals'}, goals) : null);
  }

  // Keep the original dialog, answers and deadline alive while confirming a retreat.
  function guardRetreat(box, close) {
    const row = box.querySelector('.row');
    const controls = [...row.children];
    const back = h('button',{type:'button', class:'px-btn primary',onclick:resume},tr('계속하기','Continue'));
    const confirm = h('div',{class:'retreat',hidden:true},h('strong',null,tr('전투를 포기할까요?', 'Forfeit this battle?')),
      back,h('button',{type:'button',class:'px-btn',onclick:()=>close(false)},tr('포기','Forfeit')));
    row.append(confirm);
    function resume() {
      confirm.hidden = true;
      controls.forEach(b => b.hidden = false);
      controls[0].focus({preventScroll:true});
    }
    function show() {
      controls.forEach(b => b.hidden = true);
      confirm.hidden = false;
      back.focus();
    }
    controls[0].addEventListener('click', e => { e.stopImmediatePropagation(); show() }, true);
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (!e.repeat) confirm.hidden ? show() : resume();
      } else if (!confirm.hidden && !confirm.contains(e.target) && e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        back.focus();
      }
    },true);
  }

  const names={
    brace:['막기','Brace'],mend:['회복','Mend'],rhythm:['연쇄 회복','Rhythm'],
    ward:['결계','Ward'],drain:['흡수','Drain'],gamble:['승부수','Gambit']
  };
  const skillName=id=>tr(...names[id]);
  function skillText(id,boss) {
    const hp=boss?20:1, heal=boss?30:2, drain=boss?15:1;
    return {
      brace:tr(`받는 피해 −${hp}`,`Reduce damage taken by ${hp}`),
      mend:tr(`정답 시 HP +${heal}`,`Correct answer heals ${heal} HP`),
      rhythm:tr('3연속 정답마다 자동 회복','Auto-heal every 3 correct in a row'),
      ward:tr('이번 피해 전부 무효','Block all damage this turn'),
      drain:tr(`정답 시 HP +${drain}, 오답 시 피해 −${drain}`,`Heal ${drain} on hit or reduce loss by ${drain}`),
      gamble:boss ? tr('주는 피해 ×2, 받는 피해 ×1.5','Deal ×2 and take ×1.5 damage')
        : tr('정답 시 HP +3, 오답 시 피해 +1','Heal 3 on hit or take 1 extra damage')
    }[id];
  }
  function traitText(id) {
    return {
      bloom:tr('개화 · 2연속 정답 시 HP +1','Bloom · Heal 1 at a streak of 2'),
      thorns:tr('가시 · 적 HP 2 이하에서 오답 피해 +1','Thorns · +1 loss at enemy HP ≤2'),
      dive:tr('급강하 · 적이 다치면 짝수 턴에 오답 피해 +1','Dive · Wounded foes deal +1 on even turns'),
      ambush:tr('기습 · 2연속 정답 이후 오답 피해 +1','Ambush · +1 loss after a streak of 2 or more')
    }[id];
  }
  function skillBar(state) {
    const {trait,streak,spent}=state.skills, danger=MA.combat.danger(state);
    const hint=h('small',{'aria-live':'polite'});
    const bar=h('div',{class:'skill-bar','data-danger':String(danger)},
      trait ? h('small',{class:'trait'},danger ? tr('위험! ','Danger! ') : '',traitText(trait)) : null);
    let selected=null;
    const buttons=MA.combat.available(state).map(id=>h('button',{
      class:'chip',type:'button','data-skill':id,'aria-pressed':'false',title:skillText(id,!!state.bossId),
      onclick:()=>{
        selected=selected===id ? null : id;
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skill===selected)));
        describe();
      }
    },skillName(id)));
    function describe() {
      hint.textContent=selected ? skillText(selected,!!state.bossId)+tr(' · 제출 시 사용',' · Use on submit')
        : spent ? tr('기술 사용 완료','Skill spent') : tr('전투당 기술 하나 · 선택 후 제출','One skill per battle · select before submitting');
    }
    describe();
    bar.append(h('div',null,h('strong',null,tr('연속 ','Streak ')+streak),buttons),hint);
    return {bar,selection:()=>selected};
  }
  function breakdown(state) {
    const x=state.last, notes=[];
    if (x.skill) notes.push(skillName(x.skill));
    if (x.heavy) notes.push(traitText(state.skills.trait));
    if (x.bloom) notes.push(tr('개화','Bloom'));
    if (x.rhythm) notes.push(skillName('rhythm'));
    if (x.loss && state.armor) notes.push(tr('방어구 −','Armor −')+Math.round(state.armor*100)+'%');
    if (x.skill==='brace' && x.loss) notes.push(tr('피해 −','Loss −')+(state.bossId?20:1));
    if (x.skill==='drain' && x.loss) notes.push(tr('피해 −','Loss −')+(state.bossId?15:1));
    if (x.strike) notes.push(tr('강공 ×1.5','Strike ×1.5'));
    if (x.skill==='gamble' && !x.blocked) {
      if(state.bossId) notes.push(x.loss?'×1.5':'×2');
      else if(x.loss) notes.push(tr('피해 +1','+1 loss'));
    }
    if (x.healed) notes.push('HP +'+x.healed);
    if (x.critical) notes.push(tr('치명타 ×','Critical ×')+Number(state.critMultiplier.toFixed(2)));
    if (state.skills.streak>=2) notes.push(tr('연속 정답 ','Streak ')+state.skills.streak);
    return notes.length ? h('small',{class:'hit-reasons'},notes.filter(Boolean).join(' · ')) : null;
  }

  async function ask(title, state, q, i, english, shown, source, arena) {
    const group = h('fieldset', { class: 'quiz-question' },
      h('legend', { 'data-raw-prompt': q.prompt }, (i + 1) + '. ', MA.mathText.render(shown(q,'prompt',q.prompt)), english && !MA.quizEnglish.has(q) ? h('small', {class:'setting-help'}, ' (Original: Korean)') : null),
      q.written ? h('label', {class:'quiz-written'},
        h('span',null,q.written.type==='integer'?tr('정수로 입력','Enter an integer'):q.written.type==='integer-set'?tr('정수 집합을 {1,2} 또는 {} 형식으로 입력','Enter an integer set: {1,2} or {}'):q.written.type==='integer-vector'?tr('정수 벡터를 (1,2) 형식으로 입력','Enter an integer vector: (1,2)'):tr('정확한 분수 또는 유한소수로 입력','Enter an exact fraction or terminating decimal')),
        h('input',{type:'text',name:'answer-'+i,autocomplete:'off',spellcheck:false,maxlength:128,inputmode:'text',placeholder:({integer:'−3',rational:'−3/4','integer-set':'{1,2}','integer-vector':'(1,2)'})[q.written.type]})) :
      q.choices.map(choice => h('label', null, h('input', { type: 'radio', name: 'answer-' + i, value: choice }), MA.mathText.render(shown(q,'choice',choice)))));
    const skills=skillBar(state);
    const timer = state.bossId ? h('strong', {role:'timer', class:'hourglass'}) : null;
    const body = h('div', {class:'quiz', 'data-question':q.id, 'data-book':q.bookId}, stats(state), arena.canvas,
      h('p', {class:'battle-source'}, timer,
        q.difficulty ? h('strong',null,[null,tr('기초','Easy'),tr('중급','Medium'),tr('심화','Hard')][q.difficulty]+' · ') : null, source),
      skills.bar,
      MA.mathText.cyclicNotation(q) ? h('p', {class:'setting-help'}, MA.mathText.render(tr('표기: \\(C_n\\)은 order가 \\(n\\)인 cyclic group을 뜻합니다.', 'Notation: \\(C_n\\) denotes a cyclic group of order \\(n\\).'))) : null, group);
    const value = () => group.querySelector(q.written ? 'input[type=text]' : 'input:checked')?.value ?? '';
    let interval;
    const result = await dialog(title, body, [leave(), action(tr('채점하기','Submit'))], (box, close) => {
      const submit = box.querySelector('[data-dialog=true]');
      const check = () => { submit.disabled = !value().trim() };
      check();
      group.addEventListener('change', check);
      group.addEventListener('input', check);
      group.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.isComposing && !e.repeat) { e.preventDefault(); submit.click() }
      });
      group.querySelector('input').focus({preventScroll:true});
      box.scrollTop = 0;
      if (timer) {
        guardRetreat(box,close);
        const total = Math.max(1, Math.round((state.deadline - now()) / 1000));
        const update = () => {
          const left = Math.ceil((state.deadline - now()) / 1000);
          if (left <= 0) close('timeout');
          else {
            timer.textContent = left + tr('초', 's');
            timer.style.setProperty('--left', Math.min(1, left / total));
            timer.toggleAttribute('data-urgent', left <= 10);
          }
        };
        update();
        interval = setInterval(update, 200);
      }
    });
    clearInterval(interval);
    return result ? {given:value(), at:now(),skill:skills.selection()} : null;
  }

  // Keep the earning animation inside the existing arena. It does not delay
  // the answer review or introduce an extra dialog to dismiss.
  function reveal(canvas,items) {
    if (!items?.length) return canvas;
    const grade=Math.max(...items.map(MA.loot.grade));
    const sparks=[[15,46],[29,27],[23,70],[36,57],[66,22],[73,64],[80,34],[88,55]];
    return h('div',{class:'drop-stage'},canvas,
      h('div',{class:'drop-light','data-grade':String(grade)},
        h('div',{class:'drop-beams'}),
        sparks.slice(0,4+grade).map(([x,y],i)=>h('i',{'aria-hidden':'true',style:'left:'+x+'%;top:'+y+'%;--delay:'+(i%4)*90+'ms'})),
        h('div',{class:'drop-items'},items.map(item=>MA.sprites.icon(item))),
        h('strong',{role:'status'},MA.loot.gradeName(grade)+' · '+tr('아이템 획득!','Item acquired!'))));
  }

  async function feedback(state, q, i, given, shown, prize, arena) {
    const outcome = state.last?.outcome ?? state.outcome;
    const g = {q, given, correct:outcome === 'correct'};
    const won = state.status === 'victory', choosing = state.status === 'choosing', active = choosing || state.status === 'active';
    const result = g.correct ? tr('정답', 'Correct') : outcome === 'timeout' ? tr('시간 초과', 'Time up') : tr('오답', 'Incorrect');
    const title = won ? tr('승리!', 'Victory!') : active ? result : state.status === 'dead' ? tr('패배', 'Defeat')
      : state.index < state.questions.length ? tr('남은 문항 부족', 'Not enough questions left') : tr('문항 소진', 'Deck exhausted');
    const damage = state.last?.damage === 0 && g.correct ? tr('정답 인정', 'Answer counted')
      : g.correct ? tr('적 HP −', 'Enemy HP −') + (state.last?.damage ?? 1)
      : state.last?.loss===0 ? tr('방어 성공 · 피해 없음','Guarded · no damage') : tr('내 HP −', 'Your HP −') + (state.last?.loss ?? 1);
    arena.strike(g.correct, state.last ? state.last.damage || state.last.loss : 1, state.status);
    const review = h('section', { class: 'quiz-result', 'data-correct': String(g.correct) },
        h('h3', null, (g.correct ? '✓ ' : '✗ ') + (i + 1) + '. ', MA.mathText.render(shown(g.q,'prompt',g.q.prompt))),
        g.correct ? null : h('p', null, tr('내 답: ', 'Your answer: '), h('span', null, g.q.written ? g.given.trim() || '—' : MA.mathText.render(shown(g.q,'choice',g.given || '—')))),
        h('p', null, tr('정답: ', 'Answer: '), h('strong', { 'data-raw-answer': g.q.answer }, g.q.written ? MA.mathText.renderAnswer(g.q) : MA.mathText.render(shown(g.q,'choice',g.q.answer)))),
        h('p', { class: 'quiz-why' }, tr('해설: ', 'Why: '), MA.mathText.render(shown(g.q,'why',g.q.why))));
    // A defeat dims the screen to a single word. The last question stays one tap away.
    if (state.status === 'dead') return dialog(tr('패배', 'Defeat'),
      h('div', {class:'quiz-review defeat-screen', 'data-result':'dead'},
        h('p', {class:'defeat-title', 'aria-hidden':'true'}, tr('패배', 'Defeat')),
        h('p', {class:'defeat-note', role:'status'}, tr('내 HP가 0이 되었어요. 이전에 얻은 진도와 보상은 그대로예요.', 'Your HP reached 0. Earlier progress and rewards are kept.')),
        breakdown(state),
        h('details', {class:'defeat-review'}, h('summary', null, tr('마지막 문제 보기', 'Show the last question')), review)),
      [action(tr('다시 도전','Try again')), leave()],
      (box) => {
        // Hold both choices briefly so a double tap on the last answer cannot pick one.
        const controls = box.querySelectorAll('[data-dialog]');
        box.tabIndex = -1;
        box.focus({preventScroll:true});
        controls.forEach(button => button.disabled = true);
        setTimeout(() => {
          if (!box.isConnected) return;
          controls.forEach(button => button.disabled = false);
          if (document.activeElement === box) controls[0].focus({preventScroll:true});
        }, 700);
      });
    const body = h('div', {class:'quiz-review', 'data-result':state.status}, stats(state), reveal(arena.canvas,prize?.items),
      h('p', {role:'status'}, result + ' · ' + damage,breakdown(state)),
      !state.bossId && active && !g.correct ? tr('이 문제는 뒤에서 다시 나와요.', 'This question returns at the end.') : null,
      state.bossId && active && !g.correct ? tr('틀린 문제는 덱이 한 바퀴 돈 뒤 다시 나와요.', 'Missed questions return after the deck comes round.') : null,
      prize ? h('div', {class:'battle-prize'}, prize.message ?? prize) : null,
      review);
    return dialog(title, body, won ? [action(tr('확인','OK'))] :
      [leave(), action(choosing ? tr('전술 선택','Choose tactics') : active ? tr('다음 문제','Next question') : tr('다시 도전','Try again'))],
      (box, close) => {
        box.scrollTop = 0;
        const controls = box.querySelectorAll('[data-dialog]');
        const primary = box.querySelector('.px-btn.primary');
        // Hold both actions through the second tap of a double-click or Enter pair.
        box.tabIndex = -1;
        box.focus({preventScroll:true});
        controls.forEach(button => button.disabled = true);
        if (state.bossId && active) guardRetreat(box,close);
        setTimeout(() => {
          if (!box.isConnected) return;
          controls.forEach(button => button.disabled = false);
          if (document.activeElement === box && !primary.hidden) primary.focus({preventScroll:true});
        }, 350);
      });
  }

  // Question text arrives on demand (MA.banks). A quick load shows nothing; a slow one shows a
  // notice, and a failed one says so and leaves the player where they were.
  async function prepare(load) {
    if (!load) return true;
    let notice = null;
    const slow = setTimeout(() => { notice = MA.ui.toast(tr('문제를 불러오는 중…', 'Loading questions…'), null, 60000) }, 250);
    try { await load(); return true }
    catch {
      // After a release the old question files are gone: a reload brings the new ones.
      if (await MA.offline?.checkUpdate(true)) {
        if (await dialog(tr('새 버전이 나왔어요', 'A new version is out'),
          h('p', null, tr('문제 파일이 바뀌었어요. 새로고침하면 바로 이어서 할 수 있어요. 진행 상황은 그대로예요.', 'The question files have changed. Reload to carry on. Your progress is unchanged.')),
          [leave(), action(tr('새로고침', 'Reload'))])) location.reload();
        return false;
      }
      await dialog(tr('문제를 불러오지 못했어요', 'Questions did not load'),
        h('p', null, tr('연결을 확인한 뒤 다시 시도해 주세요. 진행 상황은 그대로예요.', 'Check your connection and try again. Your progress is unchanged.')),
        [action(tr('확인', 'OK'))]);
      return false;
    } finally { clearTimeout(slow); notice?.remove() }
  }
  let starting = false;
  async function fight({title, load, start, source, victory, enemy, monsterHP, playerHP}) {
    if (starting || document.getElementById('dialogWrap')) return false;
    starting = true;
    let ok;
    try { ok = await prepare(load) } finally { starting = false }
    if (!ok) return false;
    const result = await runRounds({title, start, source, victory, enemy, monsterHP, playerHP});
    if (result !== null) MA.dungeon.shimmer('return');
    return result === true;
  }
  function tactics(state, arena) {
    const body=h('div',{class:'quiz-review tactic-choice'}, stats(state),arena.canvas,
      h('p',null,tr('보스 HP가 절반 이하예요. 다음 3문제에 쓸 전술을 한 번만 선택하세요. 선택 중에는 시간이 흐르지 않아요.',
        'The boss is at half HP or less. Choose once for the next 3 questions. The clock is paused.')),
      h('p',null,h('strong',null,tr('강공','Strike')),tr(' · 주고받는 피해 ×1.5',' · Deal and take ×1.5 damage')),
      h('p',null,h('strong',null,tr('방어','Guard')),tr(' · 첫 오답이나 시간 초과 피해를 한 번 막아요.',' · Block the first wrong answer or timeout.')));
    return dialog(tr('전술 선택','Choose tactics'),body,[leave(),
      {label:tr('강공','Strike'),value:'strike'},{label:tr('방어','Guard'),value:'guard',primary:true}],
      (box,close)=>{
        guardRetreat(box,close);
        const buttons=box.querySelectorAll('[data-dialog]');
        buttons.forEach(b=>b.disabled=true);
        box.tabIndex=-1;
        box.focus({preventScroll:true});
        setTimeout(()=>{
          if (!box.isConnected) return;
          buttons.forEach(b=>b.disabled=false);
          if (document.activeElement===box) buttons[2].focus({preventScroll:true});
        },350);
      });
  }
  async function runRounds({title, start, source, victory, enemy, monsterHP, playerHP}) {
    const english = MA.quizEnglish.mode();
    const shown = (q, field, raw) => MA.quizEnglish.get(q, field, raw, english);
    for (;;) {
      const round = start();
      if (!round) return null;
      const boss = !!round.bossId;
      const byId = boss ? new Map(round.questions.map(q => [q.id, q])) : null;
      const arena = MA.dungeon.create(enemy);
      let state = boss ? MA.combat.start(round, now()) : MA.challenge.startChapter(round, {monsterHP,playerHP});
      const A=MA.app;
      state=MA.combat.prepareSkills({...state,enemy},A.map.level.level,MA.loot.equipped(A.cat,A.progress),enemy);
      while (state.status === 'active') {
        const i = state.index ?? state.turn;
        // A repeated boss question comes back with its choices in a new order.
        const base = boss ? byId.get(state.questions[i].id) : state.queue[0];
        const q = boss && state.lap > 1 && !base.written ? {...base, choices:MA.challenge.shuffled(base.choices, Math.random)} : base;
        // Feedback is untimed. Arm a single fresh deadline on the next explicit advance.
        if (boss) { state = {...state, deadline:now() + q.seconds * 1000}; MA.challenge.markSeen?.([q.id]); }
        const answer = await ask(title, state, q, i, english, shown, source(q), arena);
        if (!answer) return false;
        state = boss ? MA.combat.resolve(state, q.id, MA.challenge.grade(q, answer.given), answer.at,Math.random,answer.skill)
          : MA.challenge.submitChapter(state, i, answer.given, answer.skill);
        const won = state.status === 'victory';
        // Save immediately, but start the unlock toast only after the victory
        // dialog closes, even when the player spends time reading the solution.
        const battleUnlocks = [];
        const prize = won ? victory(state, battleUnlocks) : null;
        const advance = await feedback(state, q, i, answer.given, shown, prize, arena);
        if (won) {
          if (battleUnlocks.length) {
            const notice = MA.ui.toast(tr('새 지역 개방: ', 'Region unlocked: ') + battleUnlocks.join(' · ') + '!',
              tr('지도에서 안개가 걷혔습니다', 'The fog has lifted from the map.'), 5200);
            notice.parentNode.prepend(notice);
          }
          return true;
        }
        if (!advance) return false;
        if (state.status==='choosing') {
          const choice=await tactics(state,arena);
          if (!choice) return false;
          state=MA.combat.choose(state,choice,now());
        }
      }
    }
  }
  function practice(A,key) {
    if (A.map.unexploredLand(key) || !MA.coast.fields.has(key)) return;
    const name=MA.lang.field(A.map.region(key));
    return fight({
      enemy:MA.bestiary.resident(A.cat,{primary:key},0),
      title:name+tr(' · 연습 전투',' · Practice'),
      load:()=>MA.banks?.coast(key),
      start:()=>MA.coast.draw(key),
      monsterHP:MA.challenge.roundSize,
      source:()=>tr('5문제 · 보상과 진도에 영향 없음','5 questions · No rewards or progress'),
      victory:()=>tr('연습 완료!','Practice complete!')
    });
  }
  function chapter(book, stage, clear, replay = false, elite = false, enemy = MA.bestiary.resident(MA.app.cat,book,stage.n)) {
    const attack = replay ? MA.bosses.power(MA.app.cat, MA.app.progress, 'field', book.primary).attack : null;
    const monsterHP = replay ? MA.challenge.replayHits(attack) : MA.challenge.roundSize;
    return fight({
      monsterHP,
      enemy:{...enemy,elite},
      playerHP: elite ? MA.challenge.chapterRules.eliteHP : MA.challenge.chapterRules.playerHP,
      title: (elite ? tr('엘리트 던전 ', 'Elite dungeon ') : tr('던전 ', 'Dungeon ')) + stage.label + '. ' + stage.title,
      load: () => MA.challenge.ready(book.id, stage.n) && MA.banks?.chapter(book.id, stage.n),
      start: () => MA.challenge.ready(book.id, stage.n) && MA.challenge.drawForPlayer(book.id, stage.n, monsterHP),
      source: () => (replay ? tr(`재도전 · 공격력 ${attack} · 정답 ${monsterHP}개`, `Replay · ATK ${attack} · ${monsterHP} correct`) : book.title) + ' · ' + MA.bosses.chapterPrize(replay ? 0 : stage.xp,!replay),
      victory: (_, battleUnlocks) => clear?.(battleUnlocks) ?? ('+' + stage.xp + ' XP')
    });
  }

  async function battle(A, info, title) {
    if (!info.ready || (info.kind==='field' && A.map.unexploredLand(info.key)) || document.getElementById('dialogWrap')) return;
    const stats = MA.bosses.power(A.cat,A.progress,info.kind,info.key), {attack,loss} = stats;
    const hp = MA.combat.bossHP[info.kind], hits = Math.ceil(hp/attack);
    const extra=h('input',{type:'checkbox',id:'bossExtraTime',autocomplete:'off'});
    const rules=tr('보스 HP '+hp+' · 내 공격력 '+attack+' → 정답 약 '+hits+'개면 이겨요. 문제당 60초, 오답·시간 초과 시 내 HP −'+loss+'. 틀린 문제는 다시 나와요. 나가거나 새로고침하면 처음부터 다시 도전합니다.',
      'Boss HP '+hp+' · your attack '+attack+' → about '+hits+' correct answers to win. 60s per question; a wrong answer or timeout costs '+loss+' HP. Missed questions come back. Leaving or reloading restarts the fight.');
    const details=h('div',null,h('p',null,rules),attackBreakdown(stats),h('label',{class:'toggle'},extra,
      tr('접근성 · 이번 전투만 문제당 120초','Accessibility · 120s per question for this battle only')));
    const ok=await dialog(title,details,[{label:tr('취소','Cancel'),value:false},action(tr('전투 시작','Start battle'))]);
    if (!ok) return;
    const seconds=extra.checked?120:60;
    return fight({
      title, enemy:MA.bestiary.list(A.cat).find(e=>e.id===info.bossId),
      load: () => MA.banks?.books(info.books),
      start: () => MA.bosses.encounter(A.cat, A.progress, info.kind, info.key, seconds),
      source: q => A.cat.byId.get(q.bookId).title,
      victory: (state, battleUnlocks) => {
        if(info.kind==='field' && A.map.unexploredLand(info.key))return tr('항로 잠김','Route locked');
        const next = MA.bosses.claim(A.progress, state);
        const first = next !== A.progress;
        const drop = MA.loot.roll(A.cat, next, state.bossId);
        if (drop.progress !== A.progress && !A.setProgress(drop.progress, {battleUnlocks}))
          return tr('저장 충돌 · 보상이 반영되지 않았어요.', 'Save conflict. Rewards were not recorded.');
        const area = first && state.kind==='field' && MA.world.areasFor(A.cat).find(a=>a.fields.includes(info.key));
        const mastery = area && MA.bosses.mastery(area,next);
        return MA.loot.prize([first ? '+' + rewardText(MA.combat.reward(state.kind)) :
          tr('이미 첫 승리 보상을 받았어요.', 'First victory already rewarded.'),
          area ? h('p',{class:'mastery-gain'},tr(area.ko,area.en)+tr(' 무기 숙련도 ',' weapon mastery ')+mastery.mastery+'/'+area.fields.length) : null],drop);
      }
    });
  }

  function scopeList(A, info) {
    const list = h('details', {class:'boss-scope'},
      h('summary', null, tr('이 범위의 책과 남은 장', 'Books in scope and remaining chapters') + ' · ' + info.books.length));
    list.addEventListener('toggle', () => {
      if (!list.open || list.childElementCount > 1) return;
      list.append(h('ol', null, info.books.map(b => {
        const left = b.stages.filter(s => !(s.n in (A.progress.cleared[b.id] || {})));
        const pending = left.filter(s => !MA.challenge.ready(b.id, s.n));
        const available = left.filter(s => MA.challenge.ready(b.id, s.n));
        return h('li', null, b.title + ' (' + b.id + ')',
          !left.length ? ' ✓' : null,
          available.length ? h('small', null, tr('미완료 ', 'Incomplete ') + available.map(s => s.n).join(', ')) : null,
          pending.length ? h('small', null, tr('5문제 미만 ', 'Fewer than five questions ') + pending.map(s => s.n).join(', ')) : null);
      })));
    });
    return list;
  }

  // Where attack comes from: base, this field's understanding, level, prerequisites, weapon.
  function attackBreakdown(stats) {
    const u = stats.understanding, part = (label, value, note) => h('li', null, h('span', null, label, note ? h('small', null, ' ' + note) : null), h('strong', null, '+' + value));
    return h('details', {class:'attack-breakdown'},
      h('summary', null, tr('공격력 ', 'Attack ') + stats.attack + tr(' 구성', ' breakdown')),
      h('ul', null,
        part(tr('기본', 'Base'), u.base),
        part(tr('분야 이해도', 'Field understanding'), u.field, u.chapters === null ? tr('분야 평균', 'average of fields')
          : u.fullAt ? tr('깬 장 ' + Math.min(u.chapters, u.fullAt) + '/' + u.fullAt + ', 다 깨면 +40', Math.min(u.chapters, u.fullAt) + '/' + u.fullAt + ' chapters, +40 when done')
          : tr('아직 몬스터가 없는 지역', 'No monsters here yet')),
        part(tr('레벨', 'Level'), u.level, tr('최대 20', 'up to 20')),
        u.prerequisites.length ? part(tr('선수 분야', 'Prerequisites'), u.synergy, u.prerequisites.map(k => MA.lang.field(MA.app.map.region(k))).join(', ') + tr(' 이해도의 절반', ', half their understanding')) : null,
        part(tr('무기', 'Weapon'), stats.weapon)));
  }
  function card(A, info, title) {
    const {kind, ready, won, books, pendingFields, pendingContinents} = info;
    const label = won ? tr('처치 완료','Defeated') : ready ? tr('도전 가능','Ready') : !info.covered ? tr('준비 중','Coming soon') : tr('잠김','Locked');
    const what = kind==='field' ? tr('이 지역 책 '+books.length+'권에서 문제가 나와요.','Questions come from the '+books.length+' books in this region.')
      : kind==='continent' ? tr('이 대륙의 분야 보스를 모두 이기면 열려요.','Opens once every field boss on this continent is defeated.')
      : tr('모든 대륙 보스를 이기면 열려요.','Opens once every continent boss is defeated.');
    const stats = MA.bosses.power(A.cat, A.progress, kind, info.key), hp = MA.combat.bossHP[kind];
    return h('details', {class:'boss-card', 'data-boss':info.bossId},
      h('summary', null, '⚔ ' + title + ' · ' + label),
      MA.hub.trophy(A,MA.bestiary.list(A.cat).find(e=>e.id===info.bossId),MA.loot.catalog(A.cat).get(info.bossId)),
      h('p', {class:'boss-what'}, what),
      h('p',{class:'boss-target'},tr('이기는 법 · 보스 HP '+hp+'을 0으로. 지금 공격력 '+stats.attack+'이면 정답 약 '+Math.ceil(hp/stats.attack)+'개',
        'To win · bring '+hp+' boss HP to 0. At your attack of '+stats.attack+', that is about '+Math.ceil(hp/stats.attack)+' correct answers')),
      attackBreakdown(stats),
      !books.length ? tr('배정된 책 없음','No books assigned') : null,
      pendingFields.length ? h('p', null, tr('미처치 분야 ', 'Undefeated fields ') + pendingFields.map(k => MA.lang.field(A.map.region(k))).join(', ')) : null,
      kind === 'final' && pendingContinents.length ? h('p', null, tr('미처치 대륙 ', 'Undefeated continents ') + pendingContinents.map(a => tr(a.ko, a.en)).join(', ')) : null,
      info.count < info.minimum ? h('p', null, tr('보스 문제 부족 ', 'Insufficient questions ') + info.count + '/' + info.minimum) : null,

      ready ? h('button', {class:'px-btn primary', type:'button', onclick:() => battle(A, info, title)},
        won ? tr('재도전 · 무기 드롭 가능','Rematch · weapon drop possible') : tr('도전 · ','Challenge · ') + rewardText(MA.combat.reward(kind))) : null,
      scopeList(A, info));
  }

  function panel(A, key) {
    const area = MA.world.areasFor(A.cat).find(a => a.fields.includes(key));
    const info = (kind, id) => MA.bosses.inspect(A.cat, A.progress, kind, id);
    const {total} = A.map.level;
    const {bonusXP, gold, diamonds} = A.map.wallet;
    return h('section', {class:'boss-panel', id:'fieldBosses'},
      h('p', {class:'setting-help boss-balance'},
        tr(`총 ${total} XP (보스 보상 ${bonusXP} XP 포함)`,
           `${total} XP total (including ${bonusXP} XP from bosses)`),
        h('br'), tr(`보유 ${gold} 골드`, `Balance ${gold} Gold`) + ' · ' + diamonds + ' ◆'),
      card(A, info('field', key), tr('분야 보스', 'Field boss')),
      card(A, info('continent', area.key), tr('대륙 보스 · ', 'Continent boss · ') + tr(area.ko, area.en)),
      card(A, info('final'), tr('최종 보스', 'Final boss')));
  }
  return {chapter, panel, practice,skillName,skillText,traitText};
})();
