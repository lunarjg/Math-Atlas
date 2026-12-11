// Tests that are not about the title screen start each tab as if it had already passed it.
'use strict';
module.exports = target => target.addInitScript(() => {
  try { sessionStorage.setItem('math-atlas-title-v1', '1') } catch { /* storage may be blocked */ }
});
