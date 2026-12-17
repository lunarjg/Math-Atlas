// Topic-based question banks. Existing five-row banks remain compatible.
'use strict';
MA.challenge = (() => {
  const banks = new Map(), chapters = new Map(), ids = new Set(), byId = new Map(), authoredKinds = new Map();
  // Kinds a chapter round tries to mix: definition, theorem or property, calculation, application,
  // counterexample. Authored kinds come from question-kinds.js (generated from the review files);
  // other questions get a kind inferred from their wording. Both only steer the mix of a round:
  // neither is a mathematical review.
  const KINDS = ['definition','theorem','calculation','application','counterexample'];
  const exposureById=new Map(), firstIdByPrompt=new Map();
  const text = s => typeof s === 'string' && s.trim().length > 0;
  const validId = s => typeof s === 'string' && /^[a-z0-9][a-z0-9._-]*$/.test(s);
  // Mobile IMEs may send full-width digits or signs (１２６, ３／４, －２); fold them to ASCII.
  const plain=value=>value.normalize('NFKC').trim().replace(/[−–]/g,'-');
  // Strict, bounded exact arithmetic. No evaluation of user-supplied expressions.
  function numberAnswer(value,type) {
    if(typeof value!=='string'||value.length>128)return null;
    const s=plain(value);
    if(type==='integer')return /^[+-]?\d{1,60}$/.test(s)?[BigInt(s),1n]:null;
    if(type!=='rational')return null;
    const f=/^([+-]?\d{1,60})\s*\/\s*([+-]?\d{1,60})$/.exec(s);
    if(f){const d=BigInt(f[2]);return d===0n?null:[BigInt(f[1]),d]}
    const m=/^([+-]?)(\d{1,60})(?:\.(\d{1,60}))?$/.exec(s);
    if(!m)return null;
    const tail=m[3]||'';
    return [BigInt((m[1]==='-'?'-':'')+m[2]+tail),10n**BigInt(tail.length)];
  }
  function collectionAnswer(value,type) {
    if(typeof value!=='string'||value.length>128)return null;
    const s=plain(value);
    if(type==='integer-set'&&s==='∅')return [];
    const set=type==='integer-set', vector=type==='integer-vector';
    if(!set&&!vector)return null;
    if(set?!(s.startsWith('{')&&s.endsWith('}')):
        !((s.startsWith('(')&&s.endsWith(')'))||(s.startsWith('[')&&s.endsWith(']'))))return null;
    const body=s.slice(1,-1).trim();
    if(!body)return set?[]:null;
    const parts=body.split(',');
    if(parts.length>16)return null;
    const values=parts.map(p=>numberAnswer(p,'integer'));
    if(values.some(v=>!v))return null;
    const result=values.map(v=>v[0].toString());
    return set?[...new Set(result)].sort():result;
  }
  function parsedAnswer(value,type) {
    return type==='integer-set'||type==='integer-vector'?collectionAnswer(value,type):numberAnswer(value,type);
  }
  function grade(q,input) {
    if(!q.written)return typeof input==='string'&&input===q.answer;
    const type=q.written.type,a=parsedAnswer(input,type),b=parsedAnswer(q.answer,type);
    if(!a||!b)return false;
    if(type==='integer-set'||type==='integer-vector')return a.length===b.length&&a.every((x,i)=>x===b[i]);
    return a[0]*b[1]===a[1]*b[0];
  }
  // A built chunk names each question's exposure ID (the first ID with its prompt across all
  // banks), so history stays the same whatever order the chunks arrive in.
  function store(topic, questions, exposure = {}) {
    if (!validId(topic) || banks.has(topic) || questions.length < 3 ||
        new Set(questions.map(q => q.prompt)).size !== questions.length ||
        new Set(questions.map(q => q.id)).size !== questions.length ||
        questions.some(q => ids.has(q.id))) throw Error('Invalid question bank: ' + topic);
    for (const q of questions) {
      ids.add(q.id); byId.set(q.id,q);
      if(!firstIdByPrompt.has(q.prompt))firstIdByPrompt.set(q.prompt,q.id);
      exposureById.set(q.id,exposure[q.id] ?? firstIdByPrompt.get(q.prompt));
      Object.freeze(q.choices);Object.freeze(q);
    }
    banks.set(topic, Object.freeze(questions));
  }
  // Legacy IDs are positional; do not reorder existing rows.
  function register(topic, rows) {
    const questions = rows.trim().split('\n').map((line, i) => {
      const parts = line.split('|').map(s => s.trim());
      if (parts.length !== 5 || parts.some(s => !s)) throw Error('Incomplete question: ' + topic);
      const [prompt, answer, second, third, why] = parts, choices = [answer, second, third];
      if (new Set(choices).size !== choices.length) throw Error('Duplicate choice: ' + prompt);
      return { id: topic + '.legacy-' + (i+1), topic, difficulty: null, language: 'ko', prompt, choices, answer, why };
    });
    if (questions.length !== 5) throw Error('Invalid legacy bank: ' + topic);
    store(topic, questions);
  }
  // Structured records preserve pipes and LaTeX backslashes. Grade raw answers, not markup.
  function registerTopic(topic, records) {
    if (!Array.isArray(records)) throw Error('Invalid topic records: ' + topic);
    const questions = records.map(q => {
      if (!q || !validId(q.id) || !q.id.startsWith(topic + '.') ||
          !Number.isInteger(q.difficulty) || q.difficulty < 1 || q.difficulty > 3 ||
          !['ko','en'].includes(q.language) || !text(q.prompt) || !text(q.why) ||
          (q.written ? (q.choices!==undefined || q.answerIndex!==undefined || !parsedAnswer(q.written.expected,q.written.type)) :
          (!Array.isArray(q.choices) || (q.choices.length<3 &&
            !(q.binary===true && q.choices.length===2 && q.choices[0]==='참' && q.choices[1]==='거짓')) || q.choices.length>5 ||
          !q.choices.every(text) || new Set(q.choices).size!==q.choices.length ||
          !Number.isInteger(q.answerIndex) || q.answerIndex<0 || q.answerIndex>=q.choices.length)))
        throw Error('Invalid question record: ' + topic + '/' + (q?.id ?? '?'));
      return {id:q.id,topic,difficulty:q.difficulty,language:q.language,prompt:q.prompt,why:q.why,
        ...(q.written?{choices:[],answer:q.written.expected,written:Object.freeze({type:q.written.type})}:
          {choices:q.choices.slice(),answer:q.choices[q.answerIndex]})};
    });
    store(topic, questions);
  }
  function registerKinds(map) {
    for (const [id,kind] of Object.entries(map||{})) {
      if (!validId(id) || !KINDS.includes(kind)) throw Error('Invalid question kind: ' + id);
      authoredKinds.set(id,kind);
    }
  }
  const inferredKinds = new Map();
  function inferKind(q) {
    const p=q.prompt;
    if (/반례|counterexample/i.test(p)) return 'counterexample';
    if (q.topic.startsWith('def.') || /정의|이란|뜻은|의미하는|definition|defined/i.test(p)) return 'definition';
    if (q.written || (/\d/.test(p) && /(값|구하|계산|몇|=|compute|evaluate|value|how many)/i.test(p))) return 'calculation';
    if (/모델|실험|응용|물리|관측|통계량|application|model/i.test(p)) return 'application';
    return 'theorem';
  }
  function kindOf(q) {
    if (authoredKinds.has(q.id)) return authoredKinds.get(q.id);
    if (!inferredKinds.has(q.id)) inferredKinds.set(q.id,inferKind(q));
    return inferredKinds.get(q.id);
  }
  const kindSource = q => authoredKinds.has(q.id) ? 'authored' : 'inferred';
  function keyFor(book,n) {
    if (!validId(book) || !Number.isSafeInteger(n) || n < 0) throw Error('Invalid chapter: ' + book + '/' + n);
    return book + '/' + n;
  }
  function mapping(key, topics, options = {}, part = false) {
    if (chapters.has(key) || !Array.isArray(topics) || !topics.length ||
        new Set(topics).size !== topics.length) throw Error('Invalid chapter bank: ' + key);
    const {minDifficulty,maxDifficulty} = options;
    const constrained = minDifficulty !== undefined || maxDifficulty !== undefined;
    const lo=minDifficulty ?? 1, hi=maxDifficulty ?? 3;
    if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo<1 || hi>3 || lo>hi)
      throw Error('Invalid difficulty range: ' + key);
    const groups=topics.map(topic => {
      if (!banks.has(topic)) throw Error('Unknown topic: ' + key + ' ' + topic + (manifest ? ' (bank not loaded)' : ''));
      const pool=banks.get(topic).filter(q=>!constrained || (q.difficulty!==null && q.difficulty>=lo && q.difficulty<=hi));
      if (!pool.length) throw Error('Empty topic at difficulty range: ' + key + ' ' + topic);
      return Object.freeze(pool);
    });
    const pool=groups.flat();
    // Reject duplicate prompts across selected topics so every sampled question is distinct.
    if ((!part && pool.length<3) || new Set(pool.map(q=>q.prompt)).size!==pool.length)
      throw Error('Too few questions or repeated prompts across topics: ' + key);
    // The spec is how the build writes the chapter: a topic, or [topic, lo, hi] for a difficulty range.
    const spec=topics.map(topic => constrained ? [topic,lo,hi] : topic);
    return Object.freeze({topics:Object.freeze(topics.slice()),groups:Object.freeze(groups),pool:Object.freeze(pool),spec:Object.freeze(spec)});
  }
  function assignTopics(book,n,topics,options) {
    const key=keyFor(book,n); chapters.set(key,mapping(key,topics,options));
  }
  // Preserve difficulty filters on an existing chapter. Do not turn a single
  // family of numerical variants into a new five-question chapter.
  function supplement(book,n,topics) {
    const key=keyFor(book,n), base=chapters.get(key);
    if (!base && topics.length<3) return;
    const extra=mapping('extra:'+key,topics);
    if (!base) { chapters.set(key,extra); return }
    const pool=base.pool.concat(extra.pool);
    if (new Set(pool.map(q=>q.prompt)).size!==pool.length) throw Error('Repeated prompt: '+key);
    chapters.set(key,Object.freeze({topics:Object.freeze(base.topics.concat(topics)),
      groups:Object.freeze(base.groups.concat(extra.groups)),pool:Object.freeze(pool),spec:Object.freeze(base.spec.concat(extra.spec))}));
  }
  function assign(book,first,topics) {
    const pending=[];
    for (const [i,topic] of topics.trim().split(/\s+/).entries()) {
      if (topic==='-') continue;
      const key=keyFor(book,first+i); pending.push([key,mapping(key,[topic])]);
    }
    for (const [key,value] of pending) chapters.set(key,value);
  }
  // Built mode: the page starts from the bank manifest, which gives every chapter's spec and size,
  // and question chunks arrive later (MA.banks). A chapter's pool is assembled from its loaded
  // topics the first time it is needed, with the same checks as a source registration.
  let manifest=null;
  function useManifest(specs) {
    if (manifest || banks.size || chapters.size) throw Error('The bank manifest must come first');
    manifest=specs;
    for (const [key,[count,...spec]] of Object.entries(specs)) chapters.set(key,Object.freeze({spec,count}));
  }
  const specTopics=spec=>spec.map(s=>typeof s==='string'?s:s[0]);
  function chapter(key) {
    const c=chapters.get(key);
    if (!c || c.pool) return c;
    const parts=[];
    for (const s of c.spec) {
      const [topic,lo,hi]=typeof s==='string'?[s]:s;
      if (!banks.has(topic)) throw Error('Question bank not loaded: ' + key + ' ' + topic);
      parts.push([topic,lo===undefined?{}:{minDifficulty:lo,maxDifficulty:hi}]);
    }
    // Specs from supplement() are a base mapping plus extra topics; one mapping per difficulty range
    // keeps the same groups, pool order and checks.
    const groups=[], pool=[];
    for (const [topic,options] of parts) {
      const m=mapping('built:'+key+':'+topic,[topic],options,true);
      groups.push(...m.groups); pool.push(...m.pool);
    }
    if (pool.length!==c.count || new Set(pool.map(q=>q.prompt)).size!==pool.length) throw Error('Built chapter does not match: ' + key);
    const built=Object.freeze({topics:Object.freeze(specTopics(c.spec)),groups:Object.freeze(groups),pool:Object.freeze(pool),spec:c.spec});
    chapters.set(key,built);
    return built;
  }
  const bank=(id,n)=>chapter(id+'/'+n)?.pool;
  const chapterTopics=(id,n)=>{const c=chapters.get(id+'/'+n);return c && (c.topics ?? Object.freeze(specTopics(c.spec)))};
  const assignments=()=>[...chapters.keys()];
  const chapterSpecs=()=>[...chapters].map(([key,c])=>[key,(c.pool?.length ?? c.count),...c.spec]);
  // A built chunk: topic -> question records already checked by the build (bossRole and other
  // fields for other modules are ignored here).
  function ingest(topics) {
    for (const [topic,records] of Object.entries(topics)) {
      if (banks.has(topic)) continue;
      const exposure={};
      store(topic,records.map(r=>{
        if (r.kind) authoredKinds.set(r.id,r.kind);
        if (r.exposure) exposure[r.id]=r.exposure;
        return {id:r.id,topic,difficulty:r.difficulty ?? null,language:r.language,prompt:r.prompt,why:r.why,
          ...(r.written?{choices:[],answer:r.answer,written:Object.freeze({type:r.written})}:{choices:r.choices.slice(),answer:r.answer})};
      }),exposure);
    }
  }
  const hasTopic=topic=>banks.has(topic);
  const question=id=>byId.get(id);
  const exposureOf=id=>exposureById.get(id) ?? id;
  // In built mode not every question is loaded: a history entry only has to be a well-formed ID.
  const known=id=>manifest ? validId(id) : ids.has(id);
  function shuffled(list,random) {
    const result=list.slice();
    for(let i=result.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1)); [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  // A monster always takes ten correct answers. The deck holds up to ten distinct questions;
  // a chapter with fewer (at least five) deals its deck again until the monster falls.
  // Practice rounds pass monsterHP 5.
  const chapterRules = Object.freeze({ monsterHP: 10, playerHP: 4 });
  // The first dungeon of the suggested route, until it is first cleared: five correct answers win,
  // one per distinct question in its round, and the player has five HP.
  const firstDungeon = Object.freeze({ book: 'openstax-c1', n: 1, monsterHP: 5, playerHP: 5 });
  const rulesFor = (bookId, n, cleared) => !cleared && bookId === firstDungeon.book && n === firstDungeon.n
    ? { monsterHP: firstDungeon.monsterHP, playerHP: firstDungeon.playerHP } : null;
  const roundSize = 5;
  const ready = (id,n) => { const c=chapters.get(id+'/'+n); return (c?.pool?.length ?? c?.count ?? 0) >= roundSize };
  function startChapter(questions, { monsterHP = chapterRules.monsterHP, playerHP = chapterRules.playerHP } = {}) {
    if (![monsterHP, playerHP].every(n => Number.isSafeInteger(n) && n > 0) ||
        questions.length < Math.min(roundSize, monsterHP) ||
        new Set(questions.map(q => q.id)).size !== questions.length ||
        new Set(questions.map(q => q.prompt)).size !== questions.length) throw Error('Invalid chapter deck');
    return { monsterHP, playerHP, deck: questions.slice(), queue: questions.slice(), lap: 1, turn: 0, status: 'active' };
  }
  // Never reward memorizing a button position: move the answer to another slot.
  function reshuffle(question) {
    if (question.written) return question;
    const choices = shuffled(question.choices, Math.random);
    const slot = choices.indexOf(question.answer);
    if (slot === question.choices.indexOf(question.answer)) {
      const other = (slot + 1 + Math.floor(Math.random() * (choices.length - 1))) % choices.length;
      [choices[slot], choices[other]] = [choices[other], choices[slot]];
    }
    return {...question, choices};
  }
  // Deal the deck again in a new order that does not open with the question just answered.
  function nextLap(deck, lastId) {
    const lap = shuffled(deck, Math.random).map(reshuffle);
    if (lap.length > 1 && lap[0].id === lastId) lap.push(lap.shift());
    return lap;
  }
  // Turn numbers distinguish a stale click from a later legitimate retry of the same ID.
  function submitChapter(state, turn, input) {
    if (state.status !== 'active' || turn !== state.turn || typeof input !== 'string' || !input.trim()) return state;
    let [question, ...queue] = state.queue;
    const hit = grade(question, input);
    // A missed question goes to the back of the queue.
    if (!hit) queue.push(reshuffle(question));
    const monsterHP = state.monsterHP - Number(hit), playerHP = state.playerHP - Number(!hit);
    const status = playerHP === 0 ? 'dead' : monsterHP === 0 ? 'victory' : 'active';
    let lap = state.lap ?? 1;
    if (status === 'active' && !queue.length) { queue = nextLap(state.deck ?? [question], question.id); lap++ }
    return { ...state, monsterHP, playerHP, queue, lap, turn: turn + 1, outcome: hit ? 'correct' : 'wrong', status };
  }
  // Draw least-recently-seen questions first; shared IDs make this work across textbooks.
  // History is a bounded ordered array (oldest first). With an empty history, behavior stays random.
  // A round first takes one question from each mapped topic, then fills the remaining slots so that
  // kinds differ, with a standard definition included whenever the chapter has an unseen one.
  function draw(id,n,random=Math.random,history=[]) {
    if(!ready(id,n)) return [];
    const m=chapter(id+'/'+n);
    return drawPool(m,random,history);
  }
  function drawPool(m,random,history,practice=false) {
    const rank=new Map(history.slice(-4000).map((q,i)=>[exposureById.get(q)??q,i]));
    const ordered=list=>shuffled(list,random).sort((a,b)=>(rank.get(exposureById.get(a.id))??-1)-(rank.get(exposureById.get(b.id))??-1));
    const distinct=new Set(m.pool.map(q=>exposureById.get(q.id)??q.id)).size;
    const count=practice ? roundSize : Math.max(roundSize,Math.min(chapterRules.monsterHP,distinct));
    const leaders=ordered(m.groups.map(group=>ordered(group)[0]));
    // When many families compete for five slots, mix formats among equally fresh questions.
    const chosen=[];
    if (leaders.length>count) {
      const fresh=leaders.filter(q=>!rank.has(exposureById.get(q.id)));
      for (const accept of [q=>kindOf(q)==='definition',q=>q.choices.length===2,q=>q.written,q=>q.difficulty===3,q=>q.difficulty===2]) {
        const q=fresh.find(accept);
        if (q && !chosen.includes(q)) chosen.push(q);
      }
    }
    for (const q of leaders) {
      if(chosen.length===count) break;
      if (!chosen.includes(q) && (practice || !rank.has(exposureById.get(q.id)))) chosen.push(q);
    }
    const finish=()=>{
      const round=shuffled(chosen,random).map(q=>({...q,choices:shuffled(q.choices,random)}));
      return practice ? round.sort((a,b)=>a.difficulty-b.difficulty) : round;
    };
    if(chosen.length===count) return finish();
    const taken=new Set(chosen.map(q=>exposureById.get(q.id))), kinds=new Set(chosen.map(kindOf));
    const rest=ordered(m.pool.filter(q=>!taken.has(exposureById.get(q.id))));
    const add=q=>{if(chosen.length<count&&!taken.has(exposureById.get(q.id))){chosen.push(q);taken.add(exposureById.get(q.id));kinds.add(kindOf(q))}};
    // Mixing kinds never brings back a recently seen question while unseen ones remain.
    const fresh=rest.filter(q=>!rank.has(exposureById.get(q.id)));
    if(!kinds.has('definition')){const d=fresh.find(q=>kindOf(q)==='definition');if(d)add(d)}
    for(const q of fresh)if(!kinds.has(kindOf(q)))add(q);
    // Take a second lap across families before a third variant of the same exercise.
    for(const q of fresh) {
      if(chosen.length===count) break;
      if(chosen.filter(x=>x.topic===q.topic).length<2)add(q);
    }
    for(const q of rest)add(q);
    return finish();
  }
  const HISTORY_KEY='math-atlas-question-history-v1';
  let fallbackHistory=[];
  function drawForPlayer(id,n) {
    return withHistory(history=>draw(id,n,Math.random,history));
  }
  function practice(topics) {
    const pool=mapping('practice',topics);
    return withHistory(history=>drawPool(pool,Math.random,history,true));
  }
  function loadHistory() {
    let history=fallbackHistory;
    try {
      const raw=JSON.parse(window.localStorage.getItem(HISTORY_KEY)||'[]');
      if(Array.isArray(raw))history=raw.filter(x=>typeof x==='string'&&known(x)).slice(-4000);
    } catch {}
    return history;
  }
  function remember(history,questionIds) {
    const seen=new Set(questionIds.map(id=>exposureById.get(id)??id));
    fallbackHistory=[...new Set(history.map(x=>exposureById.get(x)??x).reverse())].reverse().filter(x=>!seen.has(x)).concat([...seen]).slice(-4000);
    try { window.localStorage.setItem(HISTORY_KEY,JSON.stringify(fallbackHistory)) } catch {}
  }
  function withHistory(pick) {
    const history=loadHistory();
    const round=pick(history);
    remember(history,round.map(q=>q.id));
    return round;
  }
  // Boss decks are built from the reviewed candidate pools; they only use this to put
  // the least recently seen questions first among otherwise equal choices.
  function recency() {
    const rank=new Map(loadHistory().map((id,i)=>[exposureById.get(id)??id,i]));
    return q=>rank.get(exposureById.get(q.id)??q.id)??-1;
  }
  const markSeen=questionIds=>remember(loadHistory(),questionIds.filter(id=>known(id)));
  // The account save carries the most recent part of this history to other devices.
  const history=()=>loadHistory().map(x=>exposureById.get(x)??x);
  // Questions seen only on another device count as older than this device's own history.
  function mergeHistory(remote) {
    if (!Array.isArray(remote) || !remote.length) return;
    const local=history(), have=new Set(local), older=[];
    for (const x of remote) {
      if (typeof x!=='string' || !known(x)) continue;
      const id=exposureById.get(x)??x;
      if (!have.has(id)) { have.add(id); older.push(id) }
    }
    if (older.length) remember([...older,...local],[]);
  }
  const allQuestions=()=>Object.freeze([...banks.values()].flat());
  return {chapterRules,firstDungeon,rulesFor,roundSize,ready,startChapter,submitChapter,shuffled,supplement,practice,KINDS,registerKinds,kindOf,kindSource,register,registerTopic,assign,assignTopics,bank,chapterTopics,assignments,draw,drawForPlayer,recency,markSeen,history,mergeHistory,grade,allQuestions,
    useManifest,ingest,chapterSpecs,hasTopic,question,exposureOf};
})();
