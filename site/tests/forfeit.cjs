// Press Escape in an active boss battle and choose an option in the forfeit confirmation.
// A rare CI failure found no confirmation at all, so on failure this reports what the page
// did: dialog openings and closings and the keys that reached it.
'use strict';
function install() {
  if (window.__dialogLog) return;
  const log = window.__dialogLog = [];
  const t = () => Math.round(performance.now());
  const observe = () => new MutationObserver(list => list.forEach(r => {
    r.addedNodes.forEach(n => n.id === 'dialogWrap' && log.push(t() + ' open ' + n.querySelector('h2')?.textContent));
    r.removedNodes.forEach(n => n.id === 'dialogWrap' && log.push(t() + ' close ' + n.querySelector('h2')?.textContent));
  })).observe(document.body, {childList:true});
  document.body ? observe() : addEventListener('DOMContentLoaded', observe);
  addEventListener('keydown', e => log.push(t() + ' key ' + e.key + ' on ' + e.target.tagName + '.' + String(e.target.className).slice(0, 30)), true);
}
// Keep the log across reloads.
async function watch(page) {
  await page.addInitScript(install);
  await page.evaluate(install);
}
async function forfeit(page, choice = 'forfeit') {
  await page.keyboard.press('Escape');
  const confirm = page.locator('#dialogWrap .retreat');
  try { await confirm.waitFor({timeout:5000}) }
  catch (e) {
    const state = await page.evaluate(() => ({log:window.__dialogLog || 'not watched', dialogs:document.querySelectorAll('[role=dialog]').length,
      active:document.activeElement?.tagName + '.' + document.activeElement?.className}));
    throw Error('No forfeit confirmation after Escape: ' + JSON.stringify(state));
  }
  await confirm.locator(choice === 'continue' ? 'button:first-of-type' : 'button:last-child').click();
}
module.exports = {watch, forfeit};
