// AppShell 상세 칸 openDetail(칸 id, opener) 의 opener 시험. 스크립트 태그 묶음(components/bundle.js)으로 본다.
// opener 는 id 글자나 요소다. 요소를 넘기면 닫을 때(Esc·닫기 단추) 그 요소로 초점이 돌아간다.
// id 가 없는 행에는 임시 id(cherrie-back-<번호>)가 붙고, id 가 있는 행은 그 id 를 그대로 쓴다. 글자로 넘기던 호출도 그대로 맞는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const page = body => `<!doctype html><html><head><script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>${body}</body></html>`;

// 행은 눌리는 li(role="button"). 첫 행과 둘째 행은 id 가 없고, 셋째 행은 id 가 있다. 넷째 행은 id 글자로 연다
const SHELL = `<div class="cherrie-app-shell" data-cherrie="app-shell" id="shell">
  <main>
    <button type="button" id="before">앞 단추</button>
    <ul id="rows">
      <li role="button" tabindex="0" data-how="el">첫 행</li>
      <li role="button" tabindex="0" data-how="el">둘째 행</li>
      <li role="button" tabindex="0" data-how="el" id="row-own">셋째 행</li>
      <li role="button" tabindex="0" data-how="id" id="row-str">넷째 행</li>
    </ul>
  </main>
  <button type="button" hidden tabindex="-1" data-cherrie-toggle="det" aria-controls="det"></button>
  <aside id="det" hidden aria-labelledby="det-t">
    <h2 id="det-t">상세</h2>
    <button type="button" id="det-close" data-cherrie-close>닫기</button>
  </aside>
</div>
<script>
  document.getElementById("rows").addEventListener("click", e => {
    const row = e.target.closest("li");
    if (!row) return;
    Cherrie.get("shell").openDetail("det", row.dataset.how === "id" ? row.id : row);
  });
</script>`;

const browser = await launchBrowser();
try {
  const errors = [];
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  p.on('pageerror', e => errors.push(e.message));
  await p.setContent(page(SHELL));
  await p.waitForTimeout(50);
  const state = () => p.evaluate(() => {
    const a = document.activeElement;
    return { open: !document.getElementById('det').hidden, focus: a ? (a.id || a.textContent.trim()) : '', text: a ? a.textContent.trim() : '' };
  });

  /** n 번째 행을 눌러 열고, how(Esc·닫기 단추)로 닫은 뒤 초점이 그 행에 오는지 */
  const roundTrip = async (n, how) => {
    const row = p.locator('#rows li').nth(n);
    // 열 때 초점은 행이 아닌 앞 단추에 둔다. 그래야 「열 때 초점이 있던 요소」가 아니라 opener 로 돌아오는지 가린다
    await p.focus('#before');
    await row.dispatchEvent('click');
    await p.waitForTimeout(50);
    const opened = await state();
    assert.equal(opened.open, true, `${n + 1}번째 행: 상세 칸이 열린다`);
    assert.equal(opened.focus, 'det-t', `${n + 1}번째 행: 열면 칸 제목으로 초점이 간다`);
    if (how === 'esc') await p.keyboard.press('Escape'); else await p.click('#det-close');
    await p.waitForTimeout(50);
    const closed = await state();
    assert.equal(closed.open, false, `${n + 1}번째 행: 닫힌다`);
    return { closed, id: await row.getAttribute('id'), text: await row.textContent() };
  };

  // 1. id 없는 행(요소)을 넘기면 임시 id 가 붙고, Esc 로 닫으면 그 행으로 돌아온다
  const first = await roundTrip(0, 'esc');
  assert.match(first.id || '', /^cherrie-back-\d+$/, 'id 없는 행에 임시 id 를 단다');
  assert.equal(first.closed.text, '첫 행', `Esc 로 닫으면 누른 행으로 초점이 돌아온다 ${JSON.stringify(first.closed)}`);
  // 2. 다른 id 없는 행은 다른 임시 id. 닫기 단추로 닫아도 그 행으로 돌아온다
  const second = await roundTrip(1, 'close');
  assert.match(second.id || '', /^cherrie-back-\d+$/, '둘째 행에도 임시 id');
  assert.notEqual(second.id, first.id, '임시 id 는 행마다 다르다');
  assert.equal(second.closed.text, '둘째 행', `닫기 단추로 닫으면 누른 행으로 초점이 돌아온다 ${JSON.stringify(second.closed)}`);
  // 3. 같은 행을 다시 열어도 붙인 id 를 그대로 쓴다
  const firstAgain = await roundTrip(0, 'esc');
  assert.equal(firstAgain.id, first.id, '다시 열어도 임시 id 가 바뀌지 않는다');
  assert.equal(firstAgain.closed.text, '첫 행', '다시 열고 닫아도 그 행으로 돌아온다');
  // 4. id 가 있는 행은 그 id 를 그대로 쓴다
  const own = await roundTrip(2, 'esc');
  assert.equal(own.id, 'row-own', 'id 가 있는 행의 id 를 바꾸지 않는다');
  assert.equal(own.closed.focus, 'row-own', 'id 가 있는 행으로 돌아온다');
  // 5. id 글자로 넘기던 호출도 그대로 맞는다
  const str = await roundTrip(3, 'esc');
  assert.equal(str.closed.focus, 'row-str', 'id 글자로 연 경우에도 그 요소로 돌아온다');
  // 6. opener 없이 API 로 열면 열 때 초점이 있던 요소로 돌아온다(바뀌지 않은 동작)
  await p.focus('#before');
  await p.evaluate(() => Cherrie.get('shell').openDetail('det'));
  await p.waitForTimeout(50);
  await p.keyboard.press('Escape');
  await p.waitForTimeout(50);
  assert.equal((await state()).focus, 'before', 'opener 가 없으면 열 때 초점이 있던 요소로 돌아온다');

  assert.deepEqual(errors, []);
  await p.close();
  console.log('AppShell openDetail opener: 통과(id 없는 행·id 있는 행·id 글자·opener 없음, Esc·닫기 단추)');
} finally {
  await browser.close();
}
