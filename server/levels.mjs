// Levels for the ranking, computed by the server from each player's saved progress.
// The page's own rules (site/js) run here unchanged in a separate context, so the ranking and the
// game always agree: chapter XP comes from the catalog, not from numbers in the save, and the
// level, boss bonus XP and earned titles follow the same code the page runs.
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const FILES = ['catalog.js', 'js/util.js', 'js/quest-text.js', 'js/game.js', 'js/world.js', 'js/combat.js',
  'js/relics.js', 'js/bosses.js', 'js/friends.js'];

export function openLevels(site) {
  const context = vm.createContext({});
  context.window = context;
  context.MA = {};
  for (const file of FILES) vm.runInContext(readFileSync(join(site, file), 'utf8'), context, { filename: file });
  // Text comes back in Korean, which is how titles are stored. Gold needs the question banks and is
  // not part of the level, so no chapter counts as ready here.
  vm.runInContext(`MA.lang = { t: ko => ko, field: r => r.ko };
    MA.challenge = { ready: () => false };
    var LEVELS = (() => {
      const cat = MA.game.prepare(window.CATALOG);
      return json => {
        const raw = JSON.parse(json);
        if (!MA.game.validProgress(raw)) return { level: 1, totalXP: 0, title: '' };
        const p = MA.game.normalize(raw), map = MA.game.summarize(cat, p);
        return { level: map.level.level, totalXP: map.level.total,
          title: typeof p.title === 'string' && map.game.titles.includes(p.title) ? p.title : '' };
      };
    })();`, context);
  const levels = context.LEVELS;
  // `progress` is the saved JSON text, or null for a player with no save yet.
  return function summary(progress) {
    if (progress == null) return { level: 1, totalXP: 0, title: '' };
    const { level, totalXP, title } = levels(progress);
    return { level, totalXP, title };
  };
}
