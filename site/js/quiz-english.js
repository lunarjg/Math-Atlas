// Authored, offline English display text. Raw question records and grading stay unchanged.
'use strict';
MA.quizEnglish = (() => {
  const translations = new Map();
  const valid = s => typeof s === 'string' && s.trim().length > 0 && !/[\uac00-\ud7a3]/u.test(s);
  function register(records) {
    const source = new Map(MA.challenge.allQuestions().map(q => [q.id,q]));
    for (const [id, row] of Object.entries(records)) {
      const q=source.get(id);
      if(!q || translations.has(id) || !row || !Array.isArray(row.source) || !Array.isArray(row.en))
        throw Error('Invalid English question: '+id);
      const original=[q.prompt,q.why,...q.choices];
      if(original.length!==row.source.length || original.some((s,i)=>s!==row.source[i]) ||
         row.en.length!==original.length || !row.en.every(valid) ||
         new Set(row.en.slice(2)).size!==q.choices.length)
        throw Error('Stale or invalid English translation: '+id);
      translations.set(id,Object.freeze({prompt:row.en[0],why:row.en[1],
        choices:new Map(q.choices.map((s,i)=>[s,row.en[i+2]]))}));
    }
  }
  if (MA.frontierEnglish) register(MA.frontierEnglish);
  const has = q => q.language==='en' || translations.has(q.id);
  const mode = () => MA.settings?.prefs?.quizLanguage==='en' ||
    (MA.settings?.prefs?.quizLanguage==='auto' && MA.settings?.prefs?.language==='en');
  const get = (q, field, raw, english=mode()) => {
    if(!english)return raw;
    const t=translations.get(q.id);
    return (field==='choice'?t?.choices.get(raw):t?.[field]) ?? raw;
  };
  const counts = () => ({total:MA.challenge.allQuestions().length,english:MA.challenge.allQuestions().filter(has).length});
  return {register,has,get,mode,counts};
})();
