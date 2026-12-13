// Play one visible turn from a real bank. The caller advances from the explanation.
'use strict';
const assert = require('node:assert/strict');
module.exports = async function answerTurn(page, correct = true, override) {
  const quiz = page.locator('#dialogWrap .quiz');
  const id = await quiz.getAttribute('data-question');
  const q = await page.evaluate(id => MA.challenge.allQuestions().find(q => q.id === id), id);
  assert.equal(await quiz.locator('fieldset').count(), 1);
  assert.equal(await quiz.locator('legend').getAttribute('data-raw-prompt'), q.prompt);
  const submit = page.locator('#dialogWrap [data-dialog=true]');
  assert.ok(await submit.isDisabled());
  if (q.written) await quiz.locator('input[type=text]').fill(override ?? (correct ? q.answer : '1/0'));
  else {
    const radios = quiz.locator('input[type=radio]');
    const values = await radios.evaluateAll(els => els.map(e => e.value));
    q.shuffled = JSON.stringify(values) !== JSON.stringify(q.choices);
    await radios.nth(values.findIndex(v => (v === q.answer) === correct)).check();
  }
  await submit.click();
  // On the defeat screen the explanation is folded away, so wait for it to exist.
  await page.locator('.quiz-review .quiz-why').waitFor({state:'attached'});
  assert.equal(await page.locator('.quiz-result').getAttribute('data-correct'), String(correct));
  return q;
};
