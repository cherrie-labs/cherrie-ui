// 폼 검사(field-validate) 오류 문장 칸의 자리 시험. 스크립트 태그 묶음(components/bundle.js)으로 본다.
// 1. 칸 묶음에 표지(data-cherrie-part="field")가 있으면 묶음 끝, 곧 도움말 아래다.
// 2. 표지 없이 칸 묶음 클래스(.cherrie-field)만 있는 0.1 마크업도 같은 자리다. 디자인 층(src/js/00-core.js)이 제출 때 표지를 달아 준다.
//    나중에 넣은 칸 묶음, 감싸개(.cherrie-input-wrap) 안의 칸도 같다.
// 3. 둘 다 없으면 칸 바로 뒤다(도움말 위). 묶음이 없는 마크업이라 기댈 자리가 칸뿐이다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const page = body => `<!doctype html><html><head><script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>${body}</body></html>`;

/** 칸 묶음 하나. attrs 는 묶음 여는 태그에 더할 것, inner 는 칸(없으면 그냥 input) */
const group = (id, attrs, inner = `<input class="cherrie-input" id="${id}" required>`) => `<div ${attrs}>
  <label class="cherrie-field__label" for="${id}">이름</label>
  ${inner}
  <div class="cherrie-field__help" id="${id}-help">도움말</div>
</div>`;

const FORM = `<form id="f" data-cherrie="field-validate" novalidate>
  ${group('marked', 'class="cherrie-field" data-cherrie-part="field"')}
  ${group('legacy', 'class="cherrie-field"')}
  ${group('wrapped', 'class="cherrie-field"', '<div class="cherrie-input-wrap"><input class="cherrie-input" id="wrapped" required></div>')}
  ${group('bare', 'class="plain"')}
  <div id="later-slot"></div>
  <button type="submit" id="go">보내기</button>
</form>`;

/** 칸 id → 오류 칸의 자리: 오류 칸이 든 요소, 그 안의 차례, 바로 앞 형제 */
const where = (p, ids) => p.evaluate(list => Object.fromEntries(list.map(id => {
  const err = document.getElementById(`${id}-err`);
  if (!err) return [id, null];
  const field = document.getElementById(id).closest('[data-cherrie-part="field"]');
  return [id, {
    hidden: err.hidden,
    text: err.textContent.trim(),
    lastInField: !!field && field.lastElementChild === err,
    afterHelp: !!err.previousElementSibling && err.previousElementSibling.id === `${id}-help`,
    afterControl: err.previousElementSibling === document.getElementById(id),
    marker: document.getElementById(id).parentElement.closest('.cherrie-field, .plain').getAttribute('data-cherrie-part')
  }];
})), ids);

const browser = await launchBrowser();
try {
  const errors = [];
  const p = await browser.newPage({ viewport: { width: 800, height: 900 } });
  p.on('pageerror', e => errors.push(e.message));
  await p.setContent(page(FORM));
  // 붙은 뒤에 넣은 0.1 칸 묶음(표지 없음)
  await p.evaluate(markup => { document.getElementById('later-slot').innerHTML = markup; }, group('later', 'class="cherrie-field"'));
  await p.waitForTimeout(50);
  await p.click('#go');
  await p.waitForTimeout(100);
  const got = await where(p, ['marked', 'legacy', 'wrapped', 'later', 'bare']);

  for (const id of ['marked', 'legacy', 'wrapped', 'later']) {
    const g = got[id];
    assert.ok(g, `${id}: 오류 칸이 생긴다`);
    assert.equal(g.hidden, false, `${id}: 오류 칸이 보인다`);
    assert.ok(g.text.length > 0, `${id}: 오류 문장이 있다`);
    assert.equal(g.marker, 'field', `${id}: 칸 묶음에 표지가 있다(없던 것은 디자인 층이 단다)`);
    assert.equal(g.lastInField, true, `${id}: 오류 칸이 칸 묶음 끝이다 ${JSON.stringify(g)}`);
    assert.equal(g.afterHelp, true, `${id}: 오류 칸이 도움말 아래다 ${JSON.stringify(g)}`);
  }
  const bare = got.bare;
  assert.ok(bare, 'bare: 오류 칸이 생긴다');
  assert.equal(bare.marker, null, 'bare: 칸 묶음 클래스가 없으면 표지를 달지 않는다');
  assert.equal(bare.afterControl, true, `bare: 표지도 칸 묶음 클래스도 없으면 칸 바로 뒤다 ${JSON.stringify(bare)}`);

  // 고치면 오류 칸이 숨고, 다시 틀리면 같은 자리에 다시 보인다
  await p.fill('#legacy', '홍길동');
  await p.waitForTimeout(50);
  assert.equal((await where(p, ['legacy'])).legacy.hidden, true, 'legacy: 고치면 오류 칸이 숨는다');
  await p.fill('#legacy', '');
  await p.click('#go');
  await p.waitForTimeout(100);
  const again = (await where(p, ['legacy'])).legacy;
  assert.equal(again.hidden, false, 'legacy: 다시 틀리면 보인다');
  assert.equal(again.lastInField && again.afterHelp, true, 'legacy: 다시 보여도 묶음 끝이다');

  assert.deepEqual(errors, []);
  await p.close();
  console.log('폼 검사 오류 칸 자리: 통과(표지 있음·0.1 칸 묶음·감싼 칸·나중에 넣은 묶음은 도움말 아래, 둘 다 없으면 칸 바로 뒤)');
} finally {
  await browser.close();
}
