// Encounter scope follows the map's primary placements, including books with no stages.
'use strict';
MA.bosses = (() => {
  const fieldId = key => 'field.' + key;
  const names = cat => new Map([
    ...cat.categories.map(f => [fieldId(f.key), 'field']),
    ...MA.world.areasFor(cat).map(a => ['continent.' + a.key, 'continent']),
    ['final', 'final']
  ]);
  // A single ledger is both the unlock record and the source of first-kill rewards.
  function wallet(cat, progress) {
    const totals = {gold: 0, bonusXP: 0, diamonds: 0};
    const kinds = names(cat);
    for (const id of new Set(progress.bossWins)) {
      if (!kinds.has(id)) continue;
      const amount = MA.combat.reward(kinds.get(id));
      for (const key of Object.keys(totals)) totals[key] += amount[key];
    }
    return totals;
  }
  function claim(progress, state) {
    const wins = progress.bossWins || [];
    if (!MA.combat.victoryReward(state, wins)) return progress;
    return {...progress, bossWins: [...wins, state.bossId]};
  }

  function inspect(cat, progress, kind, key) {
    const area = MA.world.areasFor(cat).find(a => a.key === key);
    const scope = kind === 'field' ? [key] : kind === 'continent' ? area.fields : null;
    const books = cat.books.filter(b => !scope || scope.includes(b.primary));
    const bossId = kind === 'final' ? kind : kind + '.' + key;
    const fields = [...new Set(books.map(b => b.primary))];
    const wins = progress.bossWins || [];
    const pendingFields = kind === 'continent' ? fields.filter(f => !wins.includes(fieldId(f))) : [];
    const incomplete = books.filter(b => !b.scored || b.stages.some(s => !(s.n in (progress.cleared[b.id] || {}))));
    const {missing, empty} = MA.bossQuestions.allocate(books);
    const count = new Set(books.flatMap(b => MA.bossQuestions.bookPool(b).map(q => MA.bossQuestions.eligibility(q.id).canonicalId))).size;
    const covered = books.length > 0 && !missing.length && count >= 5;
    const ready = covered && (kind !== 'continent' || MA.combat.continentReady(fields.map(fieldId), wins))
      && (kind !== 'final' || !incomplete.length);
    return {kind, key, bossId, books, fields, pendingFields, missing, empty, count, incomplete, covered, ready,
      won: wins.includes(bossId)};
  }

  function encounter(cat, progress, kind, key, seconds, random = Math.random) {
    const info = inspect(cat, progress, kind, key);
    if (!info.ready) return null;
    const shuffle = list => MA.challenge.shuffled(list, random);
    const {allocated, missing} = MA.bossQuestions.allocate(info.books, shuffle);
    if (missing.length) return null;
    const used = new Set(), deck = [], extras = [];
    function add({bookId, q}) {
      const canonical = MA.bossQuestions.eligibility(q.id).canonicalId;
      if (used.has(canonical)) return;
      used.add(canonical);
      deck.push({...q, choices: shuffle(q.choices), bookId, seconds});
    }
    // Reserve a full matching before drawing any spare questions from shared pools.
    for (const {bookId, questionId} of shuffle(allocated)) {
      const pool = MA.bossQuestions.bookPool(cat.byId.get(bookId));
      add({bookId, q: pool.find(q => q.id === questionId)});
      for (const q of pool) if (q.id !== questionId) extras.push({bookId, q});
    }
    const spare = shuffle(extras);
    const backed = new Set();
    for (const item of spare) {
      if (backed.has(item.bookId)) continue;
      const before = deck.length;
      add(item);
      if (deck.length > before) backed.add(item.bookId);
    }
    for (const item of spare) {
      if (deck.length >= 8) break;
      add(item);
    }
    return {bossId: info.bossId, kind, requiredBooks: info.books.map(b => b.id), questions: deck, bossHP: 100,
      attack:20+(MA.loot.equipped(cat,progress)?.attack || 0)};
  }
  return {inspect, encounter, wallet, claim};
})();
