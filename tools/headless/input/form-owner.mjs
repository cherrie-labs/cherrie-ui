// 폼 검사 안에 오류 칸을 스스로 그리는 부품이 있을 때 오류 문장이 한 번만 보이는지(tools/headless/input/form-owner.html).
// test-browser.mjs 가 부른다. 양성 대조: 표지 없는 칸에 앱이 건 setCustomValidity 오류에는 폼 검사가 제 오류 칸을 만든다
import assert from 'node:assert/strict';

/** 칸 묶음 안에 보이는 오류 칸의 수 */
const visible = (page, id) => page.evaluate(i => [...document.getElementById(i).querySelectorAll('[data-cherrie-part="error"]')].filter(e => !e.hidden).length, id);

export async function checkFormOwner(open) {
  const { page, errors } = await open('/tools/headless/input/form-owner.html');
  await page.waitForSelector('html[data-headless-ready]');
  // 범위 밖 값을 치고 칸을 떠나면 NumberInput 이 제 오류 칸과 setCustomValidity 를 건다
  await page.fill('#fo-qty', '99');
  await page.press('#fo-qty', 'Tab');
  await page.waitForTimeout(50);
  await page.click('#fo-submit');
  await page.waitForTimeout(50);
  const out = {
    qty: await visible(page, 'fo-qty-field'),
    name: await visible(page, 'fo-name-field'),
    code: await visible(page, 'fo-code-field'),
    qtyInvalid: await page.getAttribute('#fo-qty', 'aria-invalid'),
    // 빈 필수 칸: 폼 검사가 켠 두 표시가 부품의 「오류 없음」에 지워지지 않는다(dom/attr-merge.js 의 ANY_TRUE)
    cnt: await page.evaluate(() => { const i = document.getElementById('fo-cnt'); return [i.getAttribute('aria-invalid'), i.hasAttribute('data-invalid')]; }),
    day: await page.evaluate(() => { const i = document.getElementById('fo-day'); return [i.getAttribute('aria-invalid'), i.hasAttribute('data-invalid')]; }),
    focus: await page.evaluate(() => document.activeElement && document.activeElement.id)
  };
  await page.close();
  console.log('\n폼 검사 안의 NumberInput 오류 칸:', JSON.stringify(out));
  assert.deepEqual(errors, []);
  assert.deepEqual(out, { qty: 1, name: 1, code: 1, qtyInvalid: 'true', cnt: ['true', true], day: ['true', true], focus: 'fo-qty' },
    '부품이 건 오류는 부품의 오류 칸 하나만, 빈 필수 칸과 표지 없는 칸의 오류(양성 대조)는 폼 검사의 오류 칸 하나씩');
  console.log('PASS: 오류 칸을 스스로 그리는 부품 안의 칸은 폼 검사가 오류 칸을 하나 더 만들지 않는다(표지로 가림, 표지 없는 칸은 만든다)');
}
