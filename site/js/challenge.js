// Topic-based question banks. Existing five-row banks remain compatible.
'use strict';
MA.challenge = (() => {
  const banks = new Map(), chapters = new Map(), ids = new Set();
  const text = s => typeof s === 'string' && s.trim().length > 0;
  const validId = s => typeof s === 'string' && /^[a-z0-9][a-z0-9._-]*$/.test(s);
  function store(topic, questions) {
    if (!validId(topic) || banks.has(topic) || questions.length < 3 ||
        new Set(questions.map(q => q.prompt)).size !== questions.length ||
        new Set(questions.map(q => q.id)).size !== questions.length ||
        questions.some(q => ids.has(q.id))) throw Error('Invalid question bank: ' + topic);
    for (const q of questions) { ids.add(q.id); Object.freeze(q.choices); Object.freeze(q) }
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
          !Array.isArray(q.choices) || q.choices.length < 3 || q.choices.length > 5 ||
          !q.choices.every(text) || new Set(q.choices).size !== q.choices.length ||
          !Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex >= q.choices.length)
        throw Error('Invalid question record: ' + topic + '/' + (q?.id ?? '?'));
      return { id:q.id, topic, difficulty:q.difficulty, language:q.language,
        prompt:q.prompt, choices:q.choices.slice(), answer:q.choices[q.answerIndex], why:q.why };
    });
    store(topic, questions);
  }
  function keyFor(book,n) {
    if (!validId(book) || !Number.isSafeInteger(n) || n < 0) throw Error('Invalid chapter: ' + book + '/' + n);
    return book + '/' + n;
  }
  function mapping(key, topics, options = {}) {
    if (chapters.has(key) || !Array.isArray(topics) || !topics.length ||
        new Set(topics).size !== topics.length) throw Error('Invalid chapter bank: ' + key);
    const {minDifficulty,maxDifficulty} = options;
    const constrained = minDifficulty !== undefined || maxDifficulty !== undefined;
    const lo=minDifficulty ?? 1, hi=maxDifficulty ?? 3;
    if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo<1 || hi>3 || lo>hi)
      throw Error('Invalid difficulty range: ' + key);
    const groups=topics.map(topic => {
      if (!banks.has(topic)) throw Error('Unknown topic: ' + key + ' ' + topic);
      const pool=banks.get(topic).filter(q=>!constrained || (q.difficulty!==null && q.difficulty>=lo && q.difficulty<=hi));
      if (!pool.length) throw Error('Empty topic at difficulty range: ' + key + ' ' + topic);
      return Object.freeze(pool);
    });
    const pool=groups.flat();
    // Reject duplicate prompts across selected topics so every sampled question is distinct.
    if (pool.length<3 || new Set(pool.map(q=>q.prompt)).size!==pool.length)
      throw Error('Too few questions or repeated prompts across topics: ' + key);
    return Object.freeze({topics:Object.freeze(topics.slice()),groups:Object.freeze(groups),pool:Object.freeze(pool)});
  }
  function assignTopics(book,n,topics,options) {
    const key=keyFor(book,n); chapters.set(key,mapping(key,topics,options));
  }
  function assign(book,first,topics) {
    const pending=[];
    for (const [i,topic] of topics.trim().split(/\s+/).entries()) {
      if (topic==='-') continue;
      const key=keyFor(book,first+i); pending.push([key,mapping(key,[topic])]);
    }
    for (const [key,value] of pending) chapters.set(key,value);
  }
  const bank=(id,n)=>chapters.get(id+'/'+n)?.pool;
  const chapterTopics=(id,n)=>chapters.get(id+'/'+n)?.topics;
  const assignments=()=>[...chapters.keys()];
  function shuffled(list,random) {
    const result=list.slice();
    for(let i=result.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1)); [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  function draw(id,n,random=Math.random) {
    const m=chapters.get(id+'/'+n);
    if(!m) return [];
    // Cover every topic when <=3; uniformly sample three distinct topics otherwise.
    const count=m.groups.length>=3?3:random()<0.5?2:3;
    const chosen=shuffled(m.groups,random).slice(0,count).map(group=>shuffled(group,random)[0]);
    const selected=new Set(chosen.map(q=>q.id));
    const rest=shuffled(m.pool.filter(q=>!selected.has(q.id)),random);
    return shuffled([...chosen,...rest.slice(0,count-chosen.length)],random)
      .map(q=>({...q,choices:shuffled(q.choices,random)}));
  }
  return {register,registerTopic,assign,assignTopics,bank,chapterTopics,assignments,draw};
})();
