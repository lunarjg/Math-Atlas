// Question banks on demand. The page loads banks/manifest.js (built by tools/build-banks.cjs), which
// gives every chapter's spec and size, coast practice fields and boss candidates. Question text
// arrives in chunks, one per source file, when a battle needs it; English chunks follow only in
// English mode. Without a manifest (Node tests and tools load the sources directly) this file
// does nothing.
'use strict';
(() => {
  const m = MA.bankManifest;
  if (!m) return;
  const C = MA.challenge;
  C.useManifest(m.chapters);
  const chunkByName = new Map(m.chunks.map(([name], i) => [name, i]));
  const loaded = new Set(), english = new Set(), pending = new Map();
  const roles = new Map(), alias = new Map();

  function chunk(name, topics) {
    const i = chunkByName.get(name);
    if (i === undefined || loaded.has(i)) return;
    C.ingest(topics);
    for (const records of Object.values(topics)) for (const r of records) {
      roles.set(r.id, r.bossRole);
      if (r.bossAlias) alias.set(r.id, r.bossAlias);
    }
    loaded.add(i);
  }
  function englishChunk(name, records) {
    const i = chunkByName.get(name);
    if (i === undefined || english.has(i)) return;
    MA.quizEnglish.ingest(records);
    english.add(i);
  }
  // One script per file; a failed download can be tried again.
  function script(file) {
    if (!pending.has(file)) pending.set(file, new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = 'banks/' + file;
      tag.async = true;
      tag.onload = () => { tag.remove(); resolve() };
      tag.onerror = () => { tag.remove(); pending.delete(file); reject(Error('Could not load banks/' + file)) };
      document.head.append(tag);
    }));
    return pending.get(file);
  }
  const english_ = () => MA.quizEnglish.mode();
  // Load the chunks holding these topics (and their English in English mode).
  async function topics(list, withEnglish = english_()) {
    const need = [...new Set(list.map(t => {
      const i = m.topics[t];
      if (i === undefined) throw Error('Unknown topic: ' + t);
      return i;
    }))];
    await Promise.all(need.filter(i => !loaded.has(i)).map(i => script(m.chunks[i][1])));
    if (withEnglish) await Promise.all(need.filter(i => !english.has(i) && m.chunks[i][2]).map(i => script(m.chunks[i][2])));
  }
  const specTopics = key => (m.chapters[key] || []).slice(1).map(s => typeof s === 'string' ? s : s[0]);
  const chapter = (id, n) => topics(specTopics(id + '/' + n));
  const books = list => topics(list.flatMap(b => b.stages.flatMap(s => specTopics(b.id + '/' + s.n))));
  const coast = key => topics(m.coast[key].slice(1));
  const all = () => topics(Object.keys(m.topics));

  MA.coast = {
    fields: new Map(Object.entries(m.coast).map(([key, [size, ...list]]) => [key, {topics: list, size}])),
    draw: key => C.practice(MA.coast.fields.get(key).topics),
  };

  // The same boss rules as questions/boss-classification.js, from the roles carried in each chunk.
  // Gates come from the manifest; decks need the books' chunks loaded first (MA.banks.books).
  const eligibility = id => {
    const role = roles.get(id) ?? 'unclassified';
    return Object.freeze({role, eligibleFor: Object.freeze(role === 'shared' || role === 'synthesis' ? ['chapter','fieldBoss','continentBoss'] : ['chapter']),
      reviewStatus: role === 'unclassified' ? 'unclassified' : role === 'chapter' ? 'chapter-only-provisional' : 'candidate-self-screened',
      canonicalId: alias.get(id) ?? id});
  };
  const isCandidate = q => ['shared','synthesis'].includes(eligibility(q.id).role);
  function bookPool(book) {
    const pool = new Map();
    for (const s of book.stages ?? []) for (const q of C.bank(book.id, s.n) ?? []) {
      if (!isCandidate(q)) continue;
      const key = eligibility(q.id).canonicalId;
      if (!pool.has(key)) pool.set(key, q);
    }
    return [...pool.values()];
  }
  const candidates = book => (book.stages ?? []).flatMap(s => m.boss.chapters[book.id + '/' + s.n] ?? []);
  const scope = list => ({empty: list.filter(b => !candidates(b).length).map(b => b.id), count: new Set(list.flatMap(candidates)).size});
  MA.bossQuestions = Object.freeze({version: 1, eligibility, isCandidate, bookPool, scope,
    classifiedIds: () => Object.freeze([...roles].filter(([, role]) => role !== 'unclassified').map(([id]) => id))});

  MA.banks = Object.freeze({chunk, english: englishChunk, topics, chapter, books, coast, all,
    loaded: () => loaded.size, total: m.chunks.length});
})();
