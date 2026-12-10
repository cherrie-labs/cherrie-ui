// 입력 부품 제어 값 경계 장면(tools/react/pages/edge-input.jsx)을 돈다. test-react.mjs 의 edge 절이 부른다.
// 같은 값의 $control 은 같은 상태(무한 갱신 없음), 부모가 바꾼 값은 되울리지 않음, 알림은 사건마다 한 번,
// 코어가 값을 바로잡으면(범위·step·시작>끝) 그 값을 한 번 요청하고 부모가 거부하면 그 상태로 머문다.

/**
 * @param {(url: string, o?: object) => Promise<{ page: import('playwright').Page, errors: string[] }>} open
 * @param {string} v React 판 이름(적기용)
 * @param {string} q 주소 뒤 쿼리(?react=18)
 * @returns {Promise<{ results: boolean[], problems: string[] }>}
 */
export async function checkEdgeInput(open, v, q) {
  const { page, errors } = await open(`/tools/react/edge-input.html${q}`, { ready: 'html[data-react-ready]' });
  /** @type {boolean[]} */
  const results = [];
  /** @type {string[]} */
  const problems = [];
  /** @param {boolean} ok @param {string} msg */
  const check = (ok, msg) => { results.push(ok); if (!ok) problems.push(`입력 경계(React ${v}): ${msg}`); };
  /** @returns {Promise<string[]>} */
  const take = () => page.evaluate(() => window.T.log.splice(0));
  /** @param {string[]} log @param {string} p */
  const only = (log, p) => log.filter(l => l.startsWith(p));
  const w = (/** @type {number} */ ms) => page.waitForTimeout(ms);
  /** 태그 칸의 태그 글자와 틀림 표시 */
  const tags = (/** @type {string} */ id) => page.evaluate(i => [...document.querySelectorAll(`#${i}-root [data-cherrie-part="tag"]`)].map(t => `${(t.firstChild && t.firstChild.textContent || t.textContent || '').trim()}${t.getAttribute('aria-invalid') === 'true' ? '!' : ''}`), id);

  await w(600);
  const boot = await take();
  let log = boot;
  check(!log.some(l => /Maximum update depth|UNCAUGHT|^CE|^ERR/.test(l)), `무한 갱신·오류가 없다(${log.filter(l => /UNCAUGHT|^CE|^ERR/.test(l)).join(' | ')})`);

  // 1. 틀린 태그를 제어 값으로: 태그 하나(틀림 표시), 요청 없음, 붙을 때 change 한 번
  check(JSON.stringify(await tags('tb')) === '["nope!"]', `틀린 제어 값 ['nope'] 은 틀린 태그 하나다(${await tags('tb')})`);
  check(only(log, 'tb:value').length === 0, `틀린 제어 값을 받았다고 값을 요청하지 않는다(${only(log, 'tb:value')})`);
  check(only(log, 'tb:change').length === 1, `붙을 때 onChange 한 번(${only(log, 'tb:change')})`);
  await w(500);
  log = await take();
  check(only(log, 'tb:').length === 0 && JSON.stringify(await tags('tb')) === '["nope!"]', `가만히 두면 알림도 태그도 늘지 않는다(${only(log, 'tb:')})`);

  // 2. 같은 태그를 다른 차례로: 그 차례를 따르고, 되울리지 않고, change 는 한 번
  await page.evaluate(() => window.T.set.order(['b', 'a']));
  await w(400);
  log = await take();
  check(JSON.stringify(await tags('to')) === '["b","a"]', `부모가 준 차례를 따른다(${await tags('to')})`);
  check(only(log, 'to:value').length === 0, `부모가 바꾼 값은 되울리지 않는다(${only(log, 'to:value')})`);
  check(only(log, 'to:change').length === 1, `차례를 바꾸면 change 한 번(${only(log, 'to:change')})`);

  // 3. 받아들이는 부모: 붙을 때 change 한 번, 요청 없음. 태그 하나 더하면 요청 한 번(새 값만)
  check(JSON.stringify(only(boot, 'ta:')) === '["ta:change:[\\"a\\"]"]', `받아들이는 부모: 붙을 때 onChange 한 번, 요청 없음(${only(boot, 'ta:')})`);
  await page.click('#ta');
  await page.keyboard.type('x');
  await page.keyboard.press('Enter');
  await w(300);
  log = await take();
  check(JSON.stringify(only(log, 'ta:value')) === '["ta:value:[\\"a\\",\\"x\\"]"]', `태그 하나 더하면 onValueChange 한 번, 새 값으로(${only(log, 'ta:value')})`);
  check(JSON.stringify(only(log, 'ta:change')) === '["ta:change:[\\"a\\",\\"x\\"]"]', `태그 하나 더하면 onChange 한 번(${only(log, 'ta:change')})`);
  check(JSON.stringify(await tags('ta')) === '["a","x"]', `받아들인 값이 태그로 보인다(${await tags('ta')})`);

  // 같은 이름의 알림 둘이 한 번에 나가도 처리기는 알림마다 한 번
  await page.evaluate(() => window.T.set.twice());
  await w(200);
  log = await take();
  check(JSON.stringify(only(log, 'tw:')) === '["tw:change:[\\"p\\"]","tw:change:[\\"p\\",\\"q\\"]"]', `API 로 두 번 더하면 onChange 두 번(${only(log, 'tw:')})`);

  // 4. 거부하는 부모 아래 NumberInput: 요청은 하되 칸 글자는 승인된 값(5)으로 돌아온다
  await page.click('#nr');
  await page.keyboard.press('ArrowUp');
  await w(150);
  log = await take();
  check(JSON.stringify(only(log, 'nr:value')) === '["nr:value:6"]', `ArrowUp → onValueChange(6) 한 번(${only(log, 'nr:value')})`);
  check(await page.inputValue('#nr') === '5', `거부하면 칸 글자는 5(${await page.inputValue('#nr')})`);
  await page.fill('#nr', '99');
  await page.keyboard.press('Tab');
  await w(150);
  log = await take();
  check(JSON.stringify(only(log, 'nr:value')) === '["nr:value:99"]', `99 확정 → onValueChange(99) 한 번(${only(log, 'nr:value')})`);
  check(await page.inputValue('#nr') === '5', `거부하면 확정 뒤 칸 글자는 5(${await page.inputValue('#nr')})`);

  // 5·6. 코어가 바로잡은 값(범위 밖, step 어긋남, 시작 > 끝)은 붙을 때 한 번 요청하고, 거부하면 그 상태로 머문다(무한 갱신 없음)
  check(JSON.stringify(only(boot, 'so:')) === '["so:value:100"]', `Slider value=500 max=100 → onValueChange(100) 한 번(${only(boot, 'so:')})`);
  check(await page.inputValue('#so') === '100', `범위 칸은 100(${await page.inputValue('#so')})`);
  check(JSON.stringify(only(boot, 'ss:')) === '["ss:value:22000"]', `Slider value=21500 step=1000 → onValueChange(22000) 한 번(${only(boot, 'ss:')})`);
  check(await page.inputValue('#ss') === '22000', `범위 칸은 22000(${await page.inputValue('#ss')})`);
  check(JSON.stringify(only(boot, 'rs:')) === '["rs:value:\\"2026-10-10/2026-10-20\\""]', `DateRangeInput 시작>끝 → 바꾼 값을 한 번 요청(${only(boot, 'rs:')})`);
  log = await take();
  check(!only(log, 'so:').length && !only(log, 'ss:').length && !only(log, 'rs:').length, `거부한 뒤 다시 요청하지 않는다(${log})`);

  await page.close();
  errors.forEach(e => problems.push(`입력 경계(React ${v}) 콘솔: ${e}`));
  return { results, problems };
}
