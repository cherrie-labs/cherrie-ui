// 한글 입력기 조합 흉내(Chrome DevTools Protocol). keyboard.insertText 는 조합 사건을 내지 않으므로,
// Input.imeSetComposition 으로 compositionstart·compositionupdate·input(isComposing) 을 내고 Input.insertText 로 확정해 compositionend 를 낸다.
// 장면 걸음(NumberInput·TagInput)과 조합 중 확인(checkIme)이 쓴다. Chromium 에서만 돈다.

/**
 * 조합을 시작해 text 를 조합 중 글자로 둔다. 돌려준 끝내기 함수로 확정한다
 * @param {import('playwright').Page} p
 * @param {string} text
 * @returns {Promise<(final?: string) => Promise<void>>}
 */
export async function compose(p, text) {
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Input.imeSetComposition', { text, selectionStart: text.length, selectionEnd: text.length });
  return async (final = text) => {
    await cdp.send('Input.insertText', { text: final });
    await cdp.detach();
  };
}

/**
 * 조합해 확정하는 걸음 하나
 * @param {string} text
 * @returns {(p: import('playwright').Page) => Promise<void>}
 */
export const composeAndCommit = text => async p => { const done = await compose(p, text); await done(); };

/**
 * 조합 중에는 칸 글자를 건드리지 않고, 확정하면 거른다(헤드리스 쪽만. 옛 NumberInput 은 조합 중에도 글자를 고쳐 써 조합을 깼다).
 * test-browser.mjs 가 부른다
 * @param {(url: string, o?: object) => Promise<{ page: import('playwright').Page, errors: string[] }>} open
 */
export async function checkIme(open) {
  const { page, errors } = await open('/components/NumberInput/headless.html');
  await page.click('#ni-qty');
  await page.keyboard.press('End');
  const start = await page.inputValue('#ni-qty');
  const done = await compose(page, 'ㅇ');
  const during = await page.inputValue('#ni-qty');
  await done();
  const after = await page.inputValue('#ni-qty');
  await page.close();
  const out = { start, during, after };
  console.log('\n한글 조합 중 NumberInput 칸 글자:', JSON.stringify(out));
  if (errors.length || !start || during !== `${start}ㅇ` || after !== start) {
    throw new Error(`조합 중에는 칸 글자를 두고(${start}ㅇ), 확정하면 거른다(${start}): ${JSON.stringify(out)} ${errors.join(' | ')}`);
  }
  console.log('PASS: 한글 조합 중에는 숫자 칸 글자를 건드리지 않고, 확정하면 숫자만 남긴다');
}
