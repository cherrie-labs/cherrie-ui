// 알림 편의 시험. 알림은 뿌리 없이 부르는 유일한 부품이라 묶음이 Cherrie.toast(opts) 와 기본 알림 영역을 둔다(src/classic/runtime.js).
// 문서에 알림 영역(data-cherrie="toast")이 없으면 body 끝에 하나만 만들고, 있으면 그 영역을 쓴다.
// data-cherrie-toast 단추도 영역이 없을 때 같은 기본 영역에 뜬다(처음부터 있던 단추, 나중에 넣은 단추 모두).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const page = body => `<!doctype html><html><head><script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>${body}</body></html>`;
const TRIGGER = `<button type="button" id="b" data-cherrie-toast='{"title":"눌렀다"}'>알림</button>`;
const count = p => p.evaluate(() => ({
  regions: document.querySelectorAll('[data-cherrie~="toast"]').length,
  toasts: document.querySelectorAll('[data-cherrie~="toast"] .cherrie-toast').length,
  made: !!document.querySelector('body > .cherrie-toast-region:last-child')
}));

const browser = await launchBrowser();
try {
  const errors = [];
  /** 경우마다 새 쪽을 쓴다(같은 window 에 묶음을 다시 돌리면 듣개가 겹친다) */
  const open = async body => {
    const p = await browser.newPage({ viewport: { width: 800, height: 600 } });
    p.on('pageerror', e => errors.push(e.message));
    await p.setContent(page(body));
    return p;
  };

  let p = await open('<p>본문</p>');
  const first = await p.evaluate(() => { const r = window.Cherrie.toast({ title: '저장했습니다' }); return { id: typeof r.id, close: typeof r.close }; });
  assert.deepEqual(first, { id: 'string', close: 'function' }, '함수: { id, close } 를 돌려준다');
  await p.evaluate(() => { window.Cherrie.toast({ title: '둘째' }); });
  assert.deepEqual(await count(p), { regions: 1, toasts: 2, made: true }, '함수, 영역 없음: 기본 영역 하나에 둘이 뜬다');
  await p.close();

  p = await open('<div class="cherrie-toast-region" data-cherrie="toast" id="mine"></div><p>본문</p>');
  await p.evaluate(() => { window.Cherrie.toast({ title: '있는 영역' }); });
  assert.deepEqual(await count(p), { regions: 1, toasts: 1, made: false }, '함수, 영역 있음: 새로 만들지 않는다');
  assert.equal(await p.evaluate(() => document.querySelectorAll('#mine .cherrie-toast').length), 1, '함수, 영역 있음: 그 영역에 뜬다');
  await p.close();

  p = await open(TRIGGER);
  await p.click('#b');
  assert.deepEqual(await count(p), { regions: 1, toasts: 1, made: true }, '단추, 영역 없음: 기본 영역에 한 번 뜬다');
  await p.close();

  p = await open('<p>본문</p>');
  await p.evaluate(html => { document.body.insertAdjacentHTML('afterbegin', html); }, TRIGGER);
  await p.click('#b');
  assert.deepEqual(await count(p), { regions: 1, toasts: 1, made: true }, '나중에 넣은 단추: 누른 그 사건에 뜬다');
  await p.click('#b');
  assert.deepEqual(await count(p), { regions: 1, toasts: 2, made: true }, '나중에 넣은 단추: 다시 눌러도 영역은 하나다');
  await p.close();

  assert.deepEqual(errors, []);
  console.log('알림 편의(Cherrie.toast·기본 알림 영역): 통과');
} finally {
  await browser.close();
}
