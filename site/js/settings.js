// Apply saved preferences before the map or its stylesheet is loaded.
'use strict';
(() => {
  const atlas = window.MA = window.MA || {};
  const key = 'math-atlas-settings-v1';
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  const media = matchMedia('(prefers-color-scheme: dark)');
  const prefs = {
    language: saved?.language === 'en' ? 'en' : 'ko',
    quizLanguage: ['ko','en','auto'].includes(saved?.quizLanguage) ? saved.quizLanguage : 'auto',
    theme: ['light', 'dark'].includes(saved?.theme) ? saved.theme : 'system',
  };
  function apply() {
    document.documentElement.lang = prefs.language;
    document.documentElement.dataset.theme = prefs.theme === 'system'
      ? (media.matches ? 'dark' : 'light') : prefs.theme;
  }
  function set(name, value) {
    const choices = { language: ['ko', 'en'], quizLanguage: ['auto','ko','en'], theme: ['system', 'light', 'dark'] };
    if (!choices[name]?.includes(value)) return;
    prefs[name] = value;
    apply();
    try { localStorage.setItem(key, JSON.stringify(prefs)); } catch {}
  }
  const t = (ko, en) => prefs.language === 'en' ? en : ko;
  atlas.lang = { t, field: region => region ? t(region.ko || region.en, region.en || region.ko) : '' };
  atlas.settings = { prefs, set, apply, media };
  apply();
})();
