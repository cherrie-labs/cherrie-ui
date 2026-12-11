// Cherrie.get 시험(빌드된 components/bundle.js).
// 1. 한 뿌리에 부품이 둘(data-cherrie="field-validate form-layout")이면 두 부품의 API 를 합쳐 주고, 이름을 주면 그 부품 것만 준다.
// 2. 문서를 읽는 중에 붙인 부품은 그 뒤에 읽힌 부위(뿌리 밖 패널)를 다 읽은 뒤 다시 찾아 지금 상태를 적는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = (await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8')).replace(/<\/script/gi, '<\\/script');
const page = body => `<!doctype html><html><head><script>${bundle}</script></head><body>${body}</body></html>`;

const FORM = `<form id="f" class="cherrie-form" data-cherrie="field-validate form-layout" novalidate>
  <div class="cherrie-field" data-cherrie-part="field"><label class="cherrie-label" for="n">이름</label><input class="cherrie-input" id="n" name="n" required></div>
  <button type="submit" class="cherrie-btn">보내기</button></form>
  <div id="one" class="cherrie-tabs" data-cherrie="tabs"><div role="tablist"><button role="tab" aria-selected="true">하나</button></div></div>`;
const TABS = `<div class="cherrie-tabs" data-cherrie="tabs" id="tb"><div class="cherrie-tabs__list" role="tablist">
  <button role="tab" aria-selected="true" aria-controls="p1" id="t1">하나</button><button role="tab" aria-selected="false" aria-controls="p2" id="t2">둘</button></div></div>
  <script>Cherrie.get("tb").select(1)</script>
  <div role="tabpanel" id="p1" aria-labelledby="t1">1</div><div role="tabpanel" id="p2" aria-labelledby="t2" hidden>2</div>`;

const browser = await launchBrowser();
try {
  const errors = [];
  const open = async body => {
    const p = await browser.newPage({ viewport: { width: 800, height: 600 } });
    p.on('pageerror', e => errors.push(e.message));
    await p.setContent(page(body));
    return p;
  };

  let p = await open(FORM);
  const got = await p.evaluate(() => {
    const keys = (/** @type {object | null} */ o) => (o ? Object.keys(o).sort() : null);
    const C = window.Cherrie;
    return {
      all: keys(C.get('f')), validate: keys(C.get('f', 'field-validate')), layout: keys(C.get('f', 'form-layout')),
      none: C.get('f', 'tabs'), single: keys(C.get('one')), singleNamed: keys(C.get('one', 'tabs')), same: C.get('one') === C.get('one', 'tabs')
    };
  });
  assert.ok(got.validate.length && got.layout.length, '이름으로 고르면 그 부품의 API 를 준다');
  assert.deepEqual(got.all, [...new Set([...got.validate, ...got.layout])].sort(), '부품이 둘인 뿌리: 두 부품의 API 를 합쳐 준다');
  assert.deepEqual(got.validate.filter(k => got.layout.includes(k)), [], '두 부품의 메서드 이름이 겹치지 않는다');
  assert.equal(got.none, null, '그 뿌리에 없는 이름이면 null');
  assert.deepEqual(got.single, got.singleNamed, '부품이 하나인 뿌리는 이름을 주나 안 주나 같다');
  assert.equal(got.same, true, '부품이 하나인 뿌리는 그 부품의 API 를 그대로 준다');
  // 합친 API 로 두 부품의 메서드를 모두 부른다(검토에서 hideSummary is not a function 이 났던 길)
  await p.click('button[type=submit]');
  await p.waitForFunction(() => document.querySelector('#n').getAttribute('aria-invalid') === 'true', null, { timeout: 5000 });
  const called = await p.evaluate(() => {
    const api = window.Cherrie.get('f');
    return Object.keys(api).filter(k => typeof api[k] !== 'function');
  });
  assert.deepEqual(called, [], '합친 API 의 값은 모두 함수다');
  await p.close();

  p = await open(TABS);
  await p.waitForFunction(() => document.readyState === 'complete');
  const state = () => p.evaluate(() => ({
    tabs: [...document.querySelectorAll('[role=tab]')].map(t => t.getAttribute('aria-selected')),
    hidden: [...document.querySelectorAll('[role=tabpanel]')].map(x => x.hidden)
  }));
  assert.deepEqual(await state(), { tabs: ['false', 'true'], hidden: [true, false] }, '읽는 중에 고른 탭: 뒤에 읽힌 패널도 고른 탭을 따른다');
  await p.click('#t1');
  assert.deepEqual(await state(), { tabs: ['true', 'false'], hidden: [false, true] }, '그 뒤 누름도 패널을 바꾼다');
  await p.close();

  assert.deepEqual(errors, []);
  console.log('Cherrie.get(합친 API·이름으로 고르기·읽는 중에 붙이기): 통과');
} finally {
  await browser.close();
}
