// Authored, offline English display text. Raw question records and grading stay unchanged.
'use strict';
MA.quizEnglish = (() => {
  const translations = new Map();
  const valid = s => typeof s === 'string' && s.trim().length > 0 && !/[\uac00-\ud7a3]/u.test(s);
  // A row that no longer matches its question is skipped, so one edited Korean prompt
  // cannot hide every translation after it. Tests require problems() to stay empty.
  const rejected = [];
  function register(records) {
    const source = new Map(MA.challenge.allQuestions().map(q => [q.id,q]));
    for (const [id, row] of Object.entries(records)) {
      const q=source.get(id);
      const reason = !q ? 'unknown question' : translations.has(id) ? 'duplicate translation' :
        !row || !Array.isArray(row.source) || !Array.isArray(row.en) ? 'malformed row' :
        (()=>{
          const original=[q.prompt,q.why,...q.choices];
          if(original.length!==row.source.length || original.some((s,i)=>s!==row.source[i])) return 'stale source text';
          if(row.en.length!==original.length || !row.en.every(valid)) return 'invalid English text';
          if(new Set(row.en.slice(2)).size!==q.choices.length) return 'duplicate English choices';
          return null;
        })();
      if (reason) {
        rejected.push({id, reason});
        try { console.warn('Skipped English translation for ' + id + ': ' + reason); } catch {}
        continue;
      }
      translations.set(id,Object.freeze({prompt:row.en[0],why:row.en[1],
        choices:new Map(q.choices.map((s,i)=>[s,row.en[i+2]]))}));
    }
  }
  // Built mode: an English chunk from tools/build-banks.cjs, already checked against its questions.
  // Its Korean chunk is ingested first, so each choice can be keyed by its raw text.
  function ingest(records) {
    for (const [id, en] of Object.entries(records)) {
      const q=MA.challenge.question(id);
      if (!q || translations.has(id)) continue;
      translations.set(id,Object.freeze({prompt:en[0],why:en[1],choices:new Map(q.choices.map((s,i)=>[s,en[i+2]]))}));
    }
  }
  const problems = () => rejected.map(x => ({...x}));
  if (MA.frontierEnglish) register(MA.frontierEnglish);
  const has = q => q.language==='en' || translations.has(q.id);
  const mode = () => MA.settings?.prefs?.quizLanguage==='en' ||
    (MA.settings?.prefs?.quizLanguage==='auto' && MA.settings?.prefs?.language==='en');
  const get = (q, field, raw, english=mode()) => {
    if(!english)return raw;
    const t=translations.get(q.id);
    return (field==='choice'?t?.choices.get(raw):t?.[field]) ?? raw;
  };
  const counts = () => MA.bankManifest ? {...MA.bankManifest.english} :
    {total:MA.challenge.allQuestions().length,english:MA.challenge.allQuestions().filter(has).length};
  return {register,ingest,has,get,mode,counts,problems};
})();
