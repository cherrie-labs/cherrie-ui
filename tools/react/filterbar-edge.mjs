// FilterBar 경계 장면(tools/react/pages/filterbar-edge.jsx)을 돈다. test-react.mjs 의 edge 절이 부른다(PR #118 반대 검토 1·2·6).

/**
 * @param {(url: string, o?: object) => Promise<{ page: import('playwright').Page, errors: string[] }>} open
 * @param {string} v 판 이름(적기용)
 * @param {string} q 주소 뒤 쿼리(?react=18, ?strict)
 * @returns {Promise<{ results: boolean[], problems: string[] }>}
 */
export async function checkFilterBarEdge(open, v, q) {
  const { page, errors } = await open(`/tools/react/filterbar-edge.html${q}`, { ready: 'html[data-react-ready]' });
  /** @type {boolean[]} */
  const results = [];
  /** @type {string[]} */
  const problems = [];
  /** @param {boolean} ok @param {string} msg */
  const check = (ok, msg) => { results.push(ok); if (!ok) problems.push(`FilterBar 경계(${v}): ${msg}`); };
  /** @returns {Promise<string[]>} */
  const take = () => page.evaluate(() => window.T.log.splice(0));
  const w = (/** @type {number} */ ms) => page.waitForTimeout(ms);
  /** @param {string} bar */
  const click = (bar, sel) => page.evaluate(([b, s]) => {
    const root = document.getElementById(b);
    const sheet = document.getElementById(root.getAttribute('data-sheet') || '');
    const el = root.querySelector(s) || (sheet && sheet.querySelector(s));
    if (!el) throw new Error(`없음 ${s}`);
    /** @type {HTMLElement} */ (el).click();
  }, [bar, sel]);
  /** 바와 시트에 든 묶음 이름(그릇·제자리 표시는 건너 본다), 시트 열림 @param {string} bar */
  const where = bar => page.evaluate(b => {
    const root = document.getElementById(b);
    const sheet = document.getElementById(root.getAttribute('data-sheet') || '');
    const flat = el => [...el.children].flatMap(c => (c.hasAttribute('data-cherrie-anchor') ? [] : c.hasAttribute('data-cherrie-holder') ? [...c.children] : [c]));
    const names = el => flat(el).filter(c => c.hasAttribute('data-narrow')).map(c => c.getAttribute('aria-label'));
    const body = sheet && sheet.querySelector('[data-cherrie-part="body"]');
    return { bar: names(root), sheet: body ? names(body) : [], open: !!(sheet && sheet.open) };
  }, bar);
  const label = (/** @type {string} */ bar) => page.evaluate(b => document.querySelector(`#${b} [data-cherrie-part="toggle-label"]`).textContent, bar);
  const tags = (/** @type {string} */ id) => page.evaluate(i => document.querySelectorAll(`#${i} [data-cherrie-part="tag"]`).length, id);
  const errs = (/** @type {string[]} */ log) => log.filter(l => /^(ERR|CE|UNCAUGHT)/.test(l));

  await w(300);
  check(errs(await take()).length === 0, '붙을 때 오류가 없다');

  /* 1. 시트 연 채 묶음 끄기·앞에 넣기 */
  await click('fe1', '[data-cherrie-part="toggle"]');
  await w(400);
  let at = await where('fe1');
  check(at.open && at.sheet.join() === '가,나', `「필터」를 누르면 두 묶음이 시트 몸으로 간다(${JSON.stringify(at)})`);
  await page.fill('#fe1-memo', '메모값');
  await page.focus('#fe1-ms');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await w(200);
  check(await tags('fe1-ms-root') === 1, `시트 안 MultiSelect 에서 하나 고른다(${await tags('fe1-ms-root')})`);
  await page.evaluate(() => window.T.set.hideB());
  await w(300);
  let log = await take();
  at = await where('fe1');
  check(errs(log).length === 0, `시트 연 채 묶음 「나」를 꺼도 오류가 없다(${errs(log).join(' | ')})`);
  check(at.open && at.sheet.join() === '가', `「나」가 시트에서 빠진다(${JSON.stringify(at)})`);
  await page.evaluate(() => window.T.set.front());
  await w(300);
  log = await take();
  check(errs(log).length === 0, `옮겨 간 묶음 앞에 새 묶음을 넣어도 오류가 없다(${errs(log).join(' | ')})`);
  check(await page.inputValue('#fe1-memo') === '메모값' && await tags('fe1-ms-root') === 1, '옮겨 간 묶음 안 비제어 칸 값과 MultiSelect 고름이 남는다(다시 붙지 않는다)');
  await click('fe1', '[data-cherrie-close]');
  await w(500);
  at = await where('fe1');
  check(!at.open && at.bar.join() === '앞,가' && at.sheet.length === 0, `닫으면 묶음이 앱이 그린 차례대로 바에 돌아온다(${JSON.stringify(at)})`);
  check(await page.inputValue('#fe1-memo') === '메모값' && await tags('fe1-ms-root') === 1, '돌아온 뒤에도 값이 남는다');
  await page.evaluate(() => window.T.set.showB());
  await w(200);
  check(errs(await take()).length === 0 && (await where('fe1')).bar.join() === '앞,가,나', '닫힌 뒤 「나」를 다시 켜면 제자리에 선다');

  /* 2·3. 제어 조작부·꺼진 MultiSelect */
  check(await label('fe2') === '필터 1', `처음은 꺼진 MultiSelect 의 고름만 센다(${await label('fe2')})`);
  await page.selectOption('#fe2-sel', '서울');
  await page.click('#fe2-chk');
  await page.evaluate(() => {
    const r = /** @type {HTMLInputElement} */ (document.getElementById('fe2-rng'));
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(r, '80');
    r.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await w(200);
  check(await page.textContent('#fe2-state') === '서울|true|80', `앱 상태가 바뀐다(${await page.textContent('#fe2-state')})`);
  check(await label('fe2') === '필터 4', `제어 select·체크 칸·슬라이더 셋을 바꾸면 셋을 더 센다(${await label('fe2')})`);
  await take();
  await click('fe2', '[data-cherrie-part="toggle"]');
  await w(400);
  await click('fe2', '[data-filter-reset]');
  await w(400);
  log = await take();
  check(await page.textContent('#fe2-state') === '전체|false|50', `초기화하면 앱 상태까지 처음 값으로(${await page.textContent('#fe2-state')})`);
  const n = (/** @type {string} */ p) => log.filter(l => l.startsWith(p)).length;
  check(n('sel:') === 1 && n('chk:') === 1 && n('rng:') === 1, `onChange 는 칸마다 한 번(${log.join(' ')})`);
  check(await tags('fe2-ms-root') === 0, `꺼진 MultiSelect 도 지운다(${await tags('fe2-ms-root')})`);
  check(await label('fe2') === '필터', `초기화 뒤 「필터」(${await label('fe2')})`);
  const focusInMs = await page.evaluate(() => !!document.activeElement && !!document.activeElement.closest('#fe2-ms-root'));
  check(!focusInMs, '초기화가 MultiSelect 로 초점을 옮기지 않는다');
  check(errs(log).length === 0, `초기화에 오류가 없다(${errs(log).join(' | ')})`);
  errors.forEach(e => problems.push(`FilterBar 경계(${v}) 콘솔: ${e}`));
  await page.close();
  return { results, problems };
}
