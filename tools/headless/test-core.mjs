// 헤드리스 코어 단위 시험. 브라우저 없이 node 로 돈다: node tools/headless/test-core.mjs
// 코어가 DOM 을 쓰지 않는다는 것(전역 document·window 가 없어도 돈다)도 함께 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dialog, drawer, menu, combobox } from '../../src/headless/core/index.js';
import { splitHit, particle, filterOptions } from '../../src/headless/core/text.js';
import { createStack } from '../../src/headless/core/stack.js';
import { applyBundle, restore } from '../../src/headless/vanilla/apply.js';
import { popover, tooltip, hoverCard, banner, toast, inlineConfirm, copyButton, bottomSheet, overflowList } from '../../src/headless/core/index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
assert.equal(typeof globalThis.document, 'undefined', 'node 에는 document 가 없어야 한다');

// 가짜 이벤트: 코어가 읽는 이름만 있다
const ev = (fields = {}) => {
  const e = { prevented: false, stopped: false, ...fields };
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => { e.stopped = true; };
  return e;
};
const info = (fields = {}) => ({ self: false, relatedInside: false, targetParts: [], ...fields });
const fire = (m, part, name, e = ev(), i = info(), key) => { m.props(part, key).on[name](e, i); return e; };
const types = fx => fx.map(f => f.type);
let passed = 0;
const failed = [];
// 하나가 실패해도 나머지를 돈다. 끝에 실패를 모아 알리고 종료 코드 1
const test = (name, fn) => {
  try { fn(); passed++; console.log(`PASS: ${name}`); }
  catch (e) { failed.push(name); console.log(`FAIL: ${name}\n  ${String(e.message).split('\n').slice(0, 4).join('\n  ')}`); }
};
// 연결 층이 주는 공유 저장소(한 연결 층 = 한 저장소). 시험은 저장소를 미리 채워 엿볼 수 있다
const sharedScope = (preset = {}) => {
  const store = new Map(Object.entries(preset));
  return (k, make) => { if (!store.has(k)) store.set(k, make()); return store.get(k); };
};

/* ── 코어는 DOM·React·클래스 이름을 가져오지 않는다 ── */
test('코어 파일에 DOM API·React·cherrie- 클래스 문자열이 없다', () => {
  const dir = path.join(root, 'src/headless/core');
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
    assert.doesNotMatch(src, /\b(document|window)\s*\.|\b(HTMLElement|Element|querySelector|addEventListener|getElementById)\b/, `${f}: DOM API`);
    assert.doesNotMatch(src, /from ["']react|React\./, `${f}: React`);
    assert.doesNotMatch(src, /["'`][^"'`]*\bcherrie-[a-z-]+__|cherrie-btn|cherrie-overlay|cherrie-listbox/, `${f}: 디자인 클래스`);
  }
});

test('연결 층·효과 실행기에 부품 이름 분기와 클래스 읽기가 없다(판정 조건)', () => {
  for (const dir of ['src/headless/vanilla', 'src/headless/dom']) {
    for (const f of fs.readdirSync(path.join(root, dir)).filter(n => n.endsWith('.js'))) {
      const src = fs.readFileSync(path.join(root, dir, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
      assert.doesNotMatch(src, /["'`](dialog|drawer|menu|combobox|listbox)["'`]/, `${dir}/${f}: 부품 이름 문자열(대문자 태그 이름 DIALOG 비교는 네이티브 요소 검사라 뺀다)`);
      assert.doesNotMatch(src, /classList\s*\.\s*(contains|add|remove|toggle)|className|getAttribute\(\s*["']class/, `${dir}/${f}: 클래스 읽기·쓰기`);
    }
  }
});

/* ── 글자 ── */
test('일치 구간·조사·걸러 보기', () => {
  assert.deepEqual(splitHit('대한민국', '한민'), [{ text: '대', hit: false }, { text: '한민', hit: true }, { text: '국', hit: false }]);
  assert.deepEqual(splitHit('일본', ''), [{ text: '일본', hit: false }]);
  assert.equal(particle('프로젝트 설정', '으로/로'), '프로젝트 설정으로');
  assert.equal(particle('서울', '으로/로'), '서울로');
  assert.equal(particle('ABC', '으로/로'), 'ABC로');
  assert.deepEqual(filterOptions([{ label: 'Apple' }, { label: 'banana' }], 'AP').map(o => o.label), ['Apple']);
});

/* ── Dialog ── */
const dlgInit = (over = {}) => ({ name: 'dialog', options: { variant: 'dialog', alert: false }, ids: {}, items: { opener: [{ key: 'o1' }] }, label: '삭제 확인', ...over });

test('Dialog: 열기 → 모달·첫 초점·열림 이벤트, data-open', () => {
  const m = dialog.create(dlgInit());
  assert.equal(m.props('root').attrs['data-open'], false);
  const e = fire(m, 'opener', 'click', ev(), info(), 'o1');
  assert.equal(e.prevented, true);
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['show-modal', 'focus-initial', 'emit']);
  assert.equal(fx[2].name, 'cherrie-dialog:open');
  // 첫 초점: autofocus → 몸 → 발 → X 를 뺀 상자 안 첫 조작부 → 상자
  assert.deepEqual(fx[1].strategies.map(s => s.match), ['autofocus', 'tabbable', 'tabbable', 'tabbable']);
  assert.deepEqual(fx[1].strategies[3].exclude, [{ $part: 'close' }]);
  assert.deepEqual(fx[1].fallback, { $part: 'panel' });
  assert.equal(m.props('root').attrs['data-open'], true);
  assert.equal(m.props('opener', 'o1').attrs['aria-haspopup'], 'dialog');
});

test('Dialog: 닫기 → data-closing 과 나가는 움직임, 끝나면 모달 닫기, 브라우저 close 에 닫힘 이벤트', () => {
  const m = dialog.create(dlgInit());
  m.api.open(); m.takeEffects();
  fire(m, 'closer', 'click');
  assert.equal(m.props('root').attrs['data-closing'], true);
  assert.equal(m.props('root').attrs['data-open'], true, '닫는 중에도 [open] 과 같이 data-open 이 남는다');
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['exit']);
  // 닫는 중에 다시 열거나 닫아도 무시
  m.api.open(); m.api.close();
  assert.deepEqual(m.takeEffects(), []);
  m.send(fx[0].then);
  assert.deepEqual(types(m.takeEffects()), ['close-modal']);
  assert.equal(m.props('root').attrs['data-closing'], false);
  assert.equal(m.props('root').attrs['data-open'], false);
  fire(m, 'root', 'close');
  const done = m.takeEffects();
  assert.equal(done[0].name, 'cherrie-dialog:close');
});

test('Dialog: Esc(cancel)는 기본 동작을 막고 움직임으로 닫는다', () => {
  const m = dialog.create(dlgInit());
  m.api.open(); m.takeEffects();
  const e = fire(m, 'root', 'cancel');
  assert.equal(e.prevented, true);
  assert.deepEqual(types(m.takeEffects()), ['exit']);
});

test('Dialog: 막은 누르기와 떼기가 둘 다 막 위일 때만 닫는다', () => {
  const m = dialog.create(dlgInit());
  m.api.open(); m.takeEffects();
  fire(m, 'root', 'pointerdown', ev(), info({ self: false }));
  fire(m, 'root', 'click', ev(), info({ self: true }));
  assert.equal(m.getState().status, 'open', '안에서 누르고 막에서 뗀 것(글자 끌기)은 닫지 않는다');
  fire(m, 'root', 'pointerdown', ev(), info({ self: true }));
  fire(m, 'root', 'click', ev(), info({ self: true }));
  assert.equal(m.getState().status, 'closing');
});

test('Dialog: role=alertdialog 면 첫 초점은 data-autofocus → cancel 부위 → 상자 자체', () => {
  const m = dialog.create(dlgInit({ options: { variant: 'dialog', alert: true } }));
  m.api.open();
  const f = m.takeEffects().find(x => x.type === 'focus-initial');
  assert.deepEqual(f.strategies, [
    { match: 'autofocus', within: { $part: 'panel' } },
    { match: 'ref', ref: { $part: 'cancel' }, within: { $part: 'panel' } }
  ]);
  assert.deepEqual(f.fallback, { $part: 'panel' }, 'cancel 부위가 없으면 상자 자체(어떤 단추에도 주지 않는다)');
  assert.ok(dialog.parts.cancel, 'cancel 부위가 명세에 있다');
});

test('Dialog: alertdialog 가 아니면 첫 초점이 cancel 부위를 보지 않는다', () => {
  const m = dialog.create(dlgInit({ options: { variant: 'dialog', alert: false } }));
  m.api.open();
  const f = m.takeEffects().find(x => x.type === 'focus-initial');
  assert.ok(!JSON.stringify(f.strategies).includes('cancel'));
  assert.ok(f.strategies.some(x => x.match === 'tabbable'));
});

/* ── Drawer(같은 기계의 변형) ── */
test('Drawer: 세 단까지 쌓이고, 아래 단은 data-under, 둘째 단부터 돌아가기 단추', () => {
  const shared = sharedScope();
  const mk = label => drawer.create({ ...dlgInit({ name: 'drawer', label }), options: { variant: 'drawer' }, shared });
  const [a, b, c, d] = ['프로젝트 설정', '권한 설정', '셋째', '넷째'].map(mk);
  [a, b, c, d].forEach(x => x.connect());
  a.api.open();
  const fa = a.takeEffects();
  assert.deepEqual(types(fa), ['show-modal', 'scroll-top', 'focus-initial', 'emit']);
  assert.deepEqual(fa[2].strategies, [{ match: 'autofocus', within: { $part: 'panel' } }]);
  assert.equal(fa[2].preventScroll, true);
  assert.equal(a.props('root').attrs['data-level'], '1');
  assert.equal(a.props('back'), null);
  b.api.open();
  assert.equal(a.props('root').attrs['data-under'], true);
  assert.equal(a.props('root').style['--_depth'], '1');
  assert.equal(b.props('root').attrs['data-level'], '2');
  assert.equal(b.props('back').attrs['aria-label'], '프로젝트 설정으로 돌아가기');
  assert.equal(b.children('back')[1].children[0], '프로젝트 설정');
  c.api.open(); d.api.open();
  assert.equal(d.getState().status, 'closed', '넷째 단은 열리지 않는다');
  // 아래 단을 닫으면 위 단부터 닫힌다
  a.api.close();
  assert.equal(c.getState().status, 'closing');
  assert.equal(b.getState().status, 'closing');
  assert.equal(a.getState().status, 'closing');
  [a, b, c, d].forEach(x => x.destroy());
});

/* ── Menu ── */
const menuItems = [
  { key: 'a', kind: 'menuitemradio', group: 'sort', checked: false, value: 'recent', text: '최근' },
  { key: 'b', kind: 'menuitemradio', group: 'sort', checked: true, value: 'name', text: '이름' },
  { key: 'c', kind: 'menuitem', disabled: true, value: 'x', text: '꺼짐' },
  { key: 'd', kind: 'menuitemcheckbox', checked: false, value: 'folders', text: '폴더' }
];
const menuInit = () => ({ name: 'menu', options: {}, ids: { content: 'm1' }, items: { item: menuItems }, label: '' });

test('Menu: 단추 속성과 항목 속성', () => {
  const m = menu.create(menuInit());
  const t = m.props('root').attrs;
  assert.equal(t.popovertarget, 'm1');
  assert.equal(t['aria-haspopup'], 'menu');
  assert.equal(t['aria-expanded'], 'false');
  assert.equal(m.props('content').attrs.role, 'menu');
  assert.equal(m.props('content').attrs.popover, 'auto');
  assert.equal(m.props('item', 'b').attrs['aria-checked'], 'true');
  assert.equal(m.props('item', 'b').attrs['data-checked'], true);
  assert.equal(m.props('item', 'c').attrs['aria-checked'], undefined, '보통 항목에는 aria-checked 를 쓰지 않는다');
  assert.equal(m.props('item', 'c').attrs['data-disabled'], true);
  assert.equal(m.props('item', 'a').attrs.tabindex, '-1');
  assert.equal(m.props('root').style['anchor-name'], m.props('content').style['position-anchor']);
});

test('Menu: 키보드로 열면 체크된 항목에, 마우스로 열면 초점을 옮기지 않는다', () => {
  const m = menu.create(menuInit());
  fire(m, 'root', 'click', ev({ detail: 0 }));
  fire(m, 'content', 'toggle', ev({ newState: 'open' }));
  let fx = m.takeEffects();
  assert.deepEqual(fx[0], { type: 'focus', target: { $part: 'item', key: 'b' } });
  assert.equal(m.props('root').attrs['aria-expanded'], 'true');
  assert.equal(m.props('root').attrs['data-expanded'], true);
  assert.equal(m.props('content').attrs['data-open'], true);
  fire(m, 'content', 'toggle', ev({ newState: 'closed' }));
  fx = m.takeEffects();
  assert.deepEqual(fx[0], { type: 'focus', target: { $part: 'root' }, onlyIfFocusIn: [{ $part: 'content' }], orBody: true });
  fire(m, 'root', 'click', ev({ detail: 1 }));
  fire(m, 'content', 'toggle', ev({ newState: 'open' }));
  assert.equal(m.takeEffects().filter(f => f.type === 'focus').length, 0);
});

test('Menu: 화살표는 꺼진 항목을 건너뛰며 감아 돌고, Home·End, Tab 은 초점 없이 닫는다', () => {
  const m = menu.create(menuInit());
  fire(m, 'root', 'keydown', ev({ key: 'ArrowDown' }));
  assert.deepEqual(types(m.takeEffects()), ['show-popover']);
  fire(m, 'content', 'toggle', ev({ newState: 'open' }));
  m.takeEffects();
  fire(m, 'item', 'focusin', ev(), info(), 'b');
  assert.equal(m.props('item', 'b').attrs['data-highlighted'], true);
  const k = key => { const e = fire(m, 'content', 'keydown', ev({ key })); return [e, m.takeEffects()]; };
  let [e, fx] = k('ArrowDown');
  assert.equal(e.prevented, true);
  assert.equal(fx[0].target.key, 'd', 'c 는 꺼져 있어 건너뛴다');
  fire(m, 'item', 'focusout', ev(), info(), 'b'); fire(m, 'item', 'focusin', ev(), info(), 'd');
  [, fx] = k('ArrowDown');
  assert.equal(fx[0].target.key, 'a', '끝에서 처음으로 감아 돈다');
  [, fx] = k('End');
  assert.equal(fx[0].target.key, 'd');
  [, fx] = k('Home');
  assert.equal(fx[0].target.key, 'a');
  [e, fx] = k('Tab');
  assert.equal(e.prevented, false);
  assert.deepEqual(types(fx), ['hide-popover']);
});

test('Menu: 라디오는 같은 묶음에서 하나만, 체크 항목은 뒤집고, 고르면 select 를 내고 닫는다', () => {
  const m = menu.create(menuInit());
  fire(m, 'content', 'toggle', ev({ newState: 'open' }));
  m.takeEffects();
  fire(m, 'item', 'click', ev(), info(), 'a');
  assert.equal(m.props('item', 'a').attrs['aria-checked'], 'true');
  assert.equal(m.props('item', 'b').attrs['aria-checked'], 'false');
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['emit', 'hide-popover', 'focus']);
  assert.equal(fx[0].name, 'cherrie-menu:select');
  assert.deepEqual(fx[0].detail, { item: { $part: 'item', key: 'a' }, value: 'recent', checked: true });
  assert.deepEqual(fx[2].onlyIfFocusIn, [{ $part: 'content' }, { $part: 'root' }]);
  fire(m, 'item', 'click', ev(), info(), 'd');
  assert.equal(m.props('item', 'd').attrs['aria-checked'], 'true');
  fire(m, 'item', 'click', ev(), info(), 'c');
  assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 1, '꺼진 항목은 고르지 않는다(d 하나만)');
});

/* ── Combobox ── */
const opts = [
  { key: 'k1', value: 'kr', label: '대한민국', meta: '아시아' },
  { key: 'k2', value: 'jp', label: '일본', meta: '아시아' },
  { key: 'k3', value: 'us', label: '미국', group: '', disabled: true },
  { key: 'k4', value: 'it', label: '이탈리아' }
];
const cbInit = (o = {}, items = opts) => ({
  name: 'combobox',
  options: { debounce: 150, emptyText: '결과가 없습니다', loadingText: '검색하는 중', name: 'country', ...o },
  ids: { input: 'cb' }, items: { sourceOption: items }, label: ''
});
const typeIn = (m, value) => fire(m, 'input', 'input', ev(), info({ value }));
const key = (m, k) => fire(m, 'input', 'keydown', ev({ key: k }));
const optionNodes = m => {
  const out = [];
  const walk = n => { if (typeof n !== 'object') return; if (n.attrs && n.attrs.role === 'option') out.push(n); (n.children || []).forEach(walk); };
  (m.children('listbox') || []).forEach(walk);
  return out;
};

test('Combobox: 입력 칸 ARIA, 숨은 칸 이름, 목록 상자 id', () => {
  const m = combobox.create(cbInit());
  const a = m.props('input').attrs;
  assert.equal(a.role, 'combobox');
  assert.equal(a['aria-controls'], 'cb-list');
  assert.equal(a['aria-expanded'], 'false');
  assert.equal(a.name, null, '폼 이름은 숨은 칸이 가진다');
  assert.equal(m.props('hidden').attrs.name, 'country');
  assert.equal(m.props('listbox').attrs.id, 'cb-list');
  assert.equal(m.props('listbox').attrs.popover, 'manual');
  assert.equal(m.props('clear').attrs.hidden, true);
});

test('Combobox: 글자를 치면 열리고 걸러지며 첫 행이 강조된다', () => {
  const m = combobox.create(cbInit());
  typeIn(m, '일');
  const fx = m.takeEffects();
  assert.ok(types(fx).includes('show-popover'));
  assert.equal(fx.find(f => f.type === 'announce').text, '1개 결과');
  const nodes = optionNodes(m);
  assert.equal(nodes.length, 1);
  assert.equal(nodes[0].attrs['data-highlighted'], true);
  assert.equal(m.props('input').attrs['aria-activedescendant'], nodes[0].attrs.id);
  // 일치한 글자는 hit 조각
  const label = nodes[0].children.find(c => c.attrs['data-cherrie-part'] === 'option-label');
  assert.equal(label.children[0].attrs['data-cherrie-part'], 'hit');
  assert.equal(m.props('clear').attrs.hidden, false);
});

test('Combobox: 닫힌 채 ↓ 는 고른 값(없으면 첫 행)을, ↑ 는 끝 행을 강조. 꺼진 옵션은 건너뛴다', () => {
  const m = combobox.create(cbInit({}, opts.map(o => (o.value === 'jp' ? { ...o, selected: true } : o))));
  assert.equal(m.props('input').attrs.value, '일본', '처음 고른 값의 이름이 칸에 든다');
  const e = key(m, 'ArrowDown');
  assert.equal(e.prevented, true);
  assert.equal(optionNodes(m).find(n => n.attrs['data-highlighted']).attrs['aria-selected'], 'true');
  key(m, 'ArrowDown');
  assert.match(m.props('input').attrs['aria-activedescendant'], /-o3$/, '꺼진 미국(o2)을 건너뛰어 이탈리아');
  key(m, 'ArrowDown');
  assert.match(m.props('input').attrs['aria-activedescendant'], /-o0$/, '끝에서 처음으로');
  key(m, 'Escape');
  assert.equal(m.getState().open, false);
  key(m, 'ArrowUp');
  assert.match(m.props('input').attrs['aria-activedescendant'], /-o3$/);
});

test('Combobox: Enter 로 고르면 칸·숨은 값·change·select 이벤트', () => {
  const m = combobox.create(cbInit());
  typeIn(m, '이탈');
  m.takeEffects();
  const e = key(m, 'Enter');
  assert.equal(e.prevented, true);
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['hide-popover', 'emit', 'emit']);
  assert.equal(fx[1].name, 'change');
  assert.equal(fx[1].native, true);
  assert.deepEqual(fx[2].detail.value, 'it');
  assert.equal(m.props('input').attrs.value, '이탈리아');
  assert.equal(m.props('hidden').attrs.value, 'it');
  assert.equal(m.api.getValue(), 'it');
});

test('Combobox: 닫힌 채 Esc 는 친 글자를 되돌리고, 바깥으로 나가도 되돌린다', () => {
  const m = combobox.create(cbInit());
  typeIn(m, '일'); key(m, 'Enter'); m.takeEffects();
  typeIn(m, '일본x');
  let e = key(m, 'Escape');
  assert.equal(e.stopped, true, '열린 목록의 Esc 는 바깥으로 퍼지지 않는다');
  e = key(m, 'Escape');
  assert.equal(e.prevented, true);
  assert.equal(m.props('input').attrs.value, '일본');
  typeIn(m, '미');
  fire(m, 'root', 'focusout', ev(), info({ relatedInside: false }));
  assert.equal(m.props('input').attrs.value, '일본');
  assert.equal(m.getState().open, false);
});

test('Combobox: 칸을 비우면 고른 값이 풀리고, 지우기 단추는 값을 지운다', () => {
  const m = combobox.create(cbInit({}, opts.map(o => (o.value === 'kr' ? { ...o, selected: true } : o))));
  typeIn(m, '');
  const fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.type === 'emit').map(f => f.detail && f.detail.value), [undefined, '']);
  const m2 = combobox.create(cbInit({}, opts.map(o => (o.value === 'kr' ? { ...o, selected: true } : o))));
  const d = fire(m2, 'clear', 'mousedown');
  assert.equal(d.prevented, true, '지우기 단추를 눌러도 칸의 초점이 빠지지 않는다');
  fire(m2, 'clear', 'click');
  const f2 = m2.takeEffects();
  assert.equal(f2[0].type, 'focus');
  assert.equal(m2.props('hidden').attrs.value, '');
});

test('Combobox: 새로 만들기 행, 막히면 닫고 아니면 옵션에 더해 고른다', () => {
  const m = combobox.create(cbInit({ creatable: true }));
  typeIn(m, '부산');
  const nodes = optionNodes(m);
  assert.equal(nodes.at(-1).attrs['data-cherrie-part'], 'create-option');
  m.takeEffects();
  key(m, 'Enter');
  const fx = m.takeEffects();
  assert.equal(fx[0].name, 'cherrie-combobox:create');
  assert.equal(fx[0].cancelable, true);
  m.send(fx[0].then);
  assert.equal(m.props('input').attrs.value, '부산');
  assert.equal(m.getState().options.at(-1).created, true);
  const m2 = combobox.create(cbInit({ creatable: true }));
  typeIn(m2, '부산'); m2.takeEffects(); key(m2, 'Enter');
  m2.send(m2.takeEffects()[0].otherwise);
  assert.equal(m2.getState().open, false);
  assert.equal(m2.getState().sel, null);
});

test('Combobox: 비동기 — 치면 불러오는 중, 잠시 뒤 query, setOptions 로 채움', () => {
  const m = combobox.create(cbInit({ async: true }, []));
  typeIn(m, '대');
  let fx = m.takeEffects();
  assert.equal(m.props('root').attrs['aria-busy'], 'true');
  assert.equal(m.props('root').attrs['data-busy'], true);
  assert.equal(m.children('listbox')[0].attrs['data-cherrie-part'], 'status');
  const timer = fx.find(f => f.type === 'timer');
  assert.equal(timer.ms, 150);
  m.send(timer.then);
  fx = m.takeEffects();
  assert.deepEqual(fx.find(f => f.type === 'emit').detail, { q: '대', id: 1 });
  m.api.setOptions([{ value: 'kr', label: '대한민국' }]);
  assert.equal(m.props('root').attrs['aria-busy'], null);
  assert.equal(optionNodes(m).length, 1);
});

test('Combobox: 꺼진·읽기 전용 칸은 열리지 않는다', () => {
  for (const o of [{ disabled: true }, { readOnly: true }]) {
    const m = combobox.create(cbInit(o));
    typeIn(m, '일'); key(m, 'ArrowDown'); fire(m, 'input', 'click'); fire(m, 'toggle', 'click');
    assert.equal(m.getState().open, false);
  }
});

/* ── 반대 검토에서 나온 결함의 재현 ── */
test('Dialog: 마크업이 처음부터 open 이면 열린 상태로 시작하고 닫는 단추로 닫힌다', () => {
  const m = dialog.create(dlgInit({ options: { variant: 'dialog', alert: false, open: true } }));
  assert.equal(m.getState().status, 'open');
  fire(m, 'closer', 'click');
  assert.equal(m.getState().status, 'closing');
});

test('Dialog: 앱이 showModal()·close() 로 직접 열고 닫으면($options.open) 코어가 따르고 Esc 로 닫힌다', () => {
  const m = dialog.create(dlgInit());
  // 따라잡기 전에 온 Esc 는 막지 않는다(브라우저가 닫게 둔다)
  assert.equal(fire(m, 'root', 'cancel').prevented, false);
  m.send({ type: '$options', options: { variant: 'dialog', alert: false, open: true } });
  assert.equal(m.getState().status, 'open');
  assert.equal(m.props('root').attrs['data-open'], true);
  const fx = m.takeEffects();
  assert.ok(!fx.some(f => f.type === 'show-modal'), '이미 열린 것을 다시 열지 않는다');
  assert.ok(fx.some(f => f.type === 'focus-initial'), '첫 초점 규칙은 따른다');
  const e = fire(m, 'root', 'cancel');
  assert.equal(e.prevented, true);
  assert.equal(m.getState().status, 'closing');
  // 앱이 close() 하면(움직임 없이) 닫힘으로 맞춘다
  const m2 = dialog.create(dlgInit());
  m2.api.open(); m2.takeEffects();
  m2.send({ type: '$options', options: { variant: 'dialog', alert: false, open: false } });
  assert.equal(m2.getState().status, 'closed');
});

test('Drawer: 앱이 직접 연 서랍도 쌓임에 들어가고 Esc 로 닫힌다', () => {
  const shared = sharedScope();
  const a = drawer.create({ ...dlgInit({ name: 'drawer', label: '필터' }), options: { variant: 'drawer' }, shared });
  const stop = a.connect();
  a.send({ type: '$options', options: { variant: 'drawer', open: true } });
  assert.equal(a.props('root').attrs['data-level'], '1');
  assert.equal(fire(a, 'root', 'cancel').prevented, true);
  assert.equal(a.getState().status, 'closing');
  stop(); a.destroy();
});

test('Drawer: 쌓임은 연결 층이 준 공유 저장소에 있다 — 연결 층이 다르면 섞이지 않고, connect 전에는 구독하지 않는다', () => {
  const mk = (shared, label) => drawer.create({ ...dlgInit({ name: 'drawer', label }), options: { variant: 'drawer' }, shared });
  const a = mk(sharedScope(), '하나'), b = mk(sharedScope(), '둘');
  a.connect(); b.connect();
  a.api.open(); b.api.open();
  assert.equal(a.props('root').attrs['data-level'], '1');
  assert.equal(b.props('root').attrs['data-level'], '1', '다른 연결 층의 서랍은 아래 단이 아니다');
  // connect 하지 않은 기계(StrictMode 가 만들고 버린 것)는 구독하지 않는다
  let subs = 0;
  const spy = { ...createStack(3), subscribe: () => { subs++; return () => { subs--; }; } };
  mk(sharedScope({ 'cherrie:drawer-stack': spy }), '버림');
  assert.equal(subs, 0);
  const c = mk(sharedScope({ 'cherrie:drawer-stack': spy }), '붙임');
  const stop = c.connect();
  assert.equal(subs, 1);
  stop(); stop();
  assert.equal(subs, 0, '떼기는 여러 번 불러도 한 번만');
});

test('Menu: 앱이 바꾼 aria-checked 를 받아들이고 data-checked 도 함께 맞춘다', () => {
  const m = menu.create(menuInit());
  m.send({ type: '$items', part: 'item', items: menuItems.map(it => (it.key === 'd' ? { ...it, checked: true } : it)) });
  assert.equal(m.props('item', 'd').attrs['aria-checked'], 'true');
  assert.equal(m.props('item', 'd').attrs['data-checked'], true);
});

test('Combobox: 기다리는 동안 칸을 떠나면 불러오기를 끄고, 다시 열면 다시 요청한다', () => {
  const m = combobox.create(cbInit({ async: true }, []));
  typeIn(m, '호'); m.takeEffects();
  fire(m, 'root', 'focusout', ev(), info({ relatedInside: false }));
  assert.equal(m.getState().loading, false);
  assert.equal(m.props('root').attrs['aria-busy'], null);
  fire(m, 'input', 'click');
  const q = m.takeEffects().find(f => f.type === 'emit' && f.name === 'cherrie-combobox:query');
  assert.ok(q, '다시 열면 query 를 낸다');
});

test('Combobox: 늦게 온 옛 응답은 버린다(setOptions 의 id·q 로 짝짓는다)', () => {
  const m = combobox.create(cbInit({ async: true }, []));
  const ask = v => { typeIn(m, v); const t = m.takeEffects().find(f => f.type === 'timer'); m.send(t.then); return m.takeEffects().find(f => f.type === 'emit').detail; };
  const d1 = ask('대'), d2 = ask('대한');
  assert.equal(d1.q, '대'); assert.equal(typeof d1.id, 'number'); assert.notEqual(d1.id, d2.id);
  m.api.setOptions([{ value: 'x', label: '대구' }], { id: d1.id });
  assert.equal(m.getState().loading, true, '옛 id 의 응답은 버린다');
  m.api.setOptions([{ value: 'x', label: '대구' }], { q: '대' });
  assert.equal(m.getState().loading, true, '옛 q 의 응답도 버린다');
  m.api.setOptions([{ value: 'kr', label: '대한민국' }], { id: d2.id });
  assert.equal(m.getState().loading, false);
  assert.equal(optionNodes(m).length, 1);
});

test('Combobox: 조합 중인 Enter(isComposing 또는 keyCode 229, Safari)는 고르지 않는다', () => {
  const m = combobox.create(cbInit());
  typeIn(m, '일');
  m.takeEffects();
  const e = fire(m, 'input', 'keydown', ev({ key: 'Enter', keyCode: 229, isComposing: false }));
  assert.equal(e.prevented, false);
  assert.equal(m.getState().sel, null);
  assert.equal(m.getState().open, true);
});

test('Dialog: 위험 확인은 뿌리 또는 상자(panel)의 role=alertdialog 로 안다(클래스는 읽지 않는다)', () => {
  const s = JSON.stringify(dialog.options.alert);
  assert.match(s, /"part":"panel"/);
  assert.doesNotMatch(s, /cherrie-btn/);
});

test('Drawer: 제목이 없으면(aria-label) 머리, 그것도 없으면 상자 맨 앞에 돌아가기 단추를 둔다', () => {
  const g = drawer.parts.back.generate;
  assert.deepEqual((g.fallback || []).map(x => x.near), ['head', 'panel']);
  assert.ok(drawer.parts.head, '머리 부위가 있다');
});

test('코어·연결 층에 모듈 전역 쌓임과 전역 document 가 없다(React·여러 문서 대비)', () => {
  const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
  assert.doesNotMatch(read('src/headless/core/dialog.js'), /drawerStack/);
  assert.doesNotMatch(read('src/headless/core/stack.js'), /export const/);
  for (const f of ['src/headless/vanilla/apply.js', 'src/headless/dom/effects.js']) {
    assert.doesNotMatch(read(f), /(?<![\w.])(document|window)\s*\./, `${f}: 전역 document·window`);
  }
});

test('연결 층: 한 요소를 두 부품이 맡으면 몫을 따로 두고 합쳐 적고, 떼면 자기 몫만 빠진다', () => {
  // 브라우저 없이 도는 가짜 요소(apply.js 가 쓰는 것만)
  const attrs = new Map([['tabindex', '0']]), listeners = {}, css = new Map();
  const el = {
    getAttribute: k => (attrs.has(k) ? attrs.get(k) : null), hasAttribute: k => attrs.has(k),
    setAttribute: (k, v) => attrs.set(k, String(v)), removeAttribute: k => attrs.delete(k),
    addEventListener: (n, fn) => { (listeners[n] = listeners[n] || []).push(fn); },
    style: { setProperty: (k, v) => css.set(k, v), removeProperty: k => css.delete(k), getPropertyValue: k => css.get(k) || '' }
  };
  const calls = [];
  const infoOf = who => () => ({ self: false, relatedInside: false, targetParts: [who] });
  applyBundle(el, { attrs: { tabindex: '-1', 'data-highlighted': true }, on: { click: (e, i) => calls.push(`menu:${i.targetParts[0]}`) } }, infoOf('item'), 'menu');
  applyBundle(el, { attrs: { 'aria-haspopup': 'dialog' }, on: { click: (e, i) => calls.push(`dialog:${i.targetParts[0]}`) } }, infoOf('opener'), 'dialog');
  // 메뉴가 다시 적어도 대화상자의 몫은 남는다
  applyBundle(el, { attrs: { tabindex: '-1', 'data-highlighted': false }, on: { click: (e, i) => calls.push(`menu:${i.targetParts[0]}`) } }, infoOf('item'), 'menu');
  assert.equal(listeners.click.length, 1, '이벤트 이름마다 듣개 하나');
  listeners.click[0]({});
  assert.deepEqual(calls, ['menu:item', 'dialog:opener'], '두 쪽 처리기를 붙은 차례로, info 는 각자의 것으로');
  restore(el, 'menu');
  assert.equal(el.getAttribute('tabindex'), '0', '메뉴가 적은 속성은 처음 값으로');
  assert.equal(el.getAttribute('aria-haspopup'), 'dialog', '대화상자의 몫은 남는다');
  calls.length = 0;
  listeners.click[0]({});
  assert.deepEqual(calls, ['dialog:opener']);
  restore(el, 'dialog');
  assert.equal(el.hasAttribute('aria-haspopup'), false);
});

test('연결 층에 찾기 속성 이름 문자열이 없다(명세의 find 에서 모은다)', () => {
  const src = fs.readFileSync(path.join(root, 'src/headless/vanilla/index.js'), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
  for (const a of ['aria-controls', 'aria-labelledby', 'data-cherrie-open', 'data-cherrie-close']) assert.ok(!src.includes(`"${a}"`), a);
});

/* ── 제어 값은 요청-승인(4단계 검토 반영) ── */

test('제어 open: 사용자 조작은 요청만 쌓고 상태·효과가 없다. $control 로 승인하면 연다. 되울림 요청은 없다', () => {
  const m = dialog.create(dlgInit());
  m.send({ type: '$controlled', name: 'open', on: true });
  m.takeEffects();
  fire(m, 'opener', 'click', ev(), info(), 'o1');
  assert.equal(m.getState().status, 'closed');
  assert.deepEqual(m.takeEffects(), []);
  assert.deepEqual(m.takeRequests(), [{ name: 'open', value: true }]);
  m.send({ type: '$control', name: 'open', value: true });
  assert.equal(m.getState().status, 'open');
  assert.ok(types(m.takeEffects()).includes('show-modal'));
  assert.deepEqual(m.takeRequests(), []);
  // Esc: 막고 요청만. 닫히는 중이 보이지 않는다
  const e = fire(m, 'root', 'cancel');
  assert.equal(e.prevented, true);
  assert.equal(m.getState().status, 'open');
  assert.deepEqual(m.takeRequests(), [{ name: 'open', value: false }]);
  // 브라우저가 이미 닫은 것(native-close)은 사실이라 관문을 지난다
  m.send({ type: 'native-close' });
  assert.equal(m.getState().status, 'closed');
  assert.deepEqual(m.takeRequests(), []);
});

test('비제어 open 은 관문이 없다. 같은 값 사건은 같은 상태', () => {
  const m = dialog.create(dlgInit());
  fire(m, 'opener', 'click', ev(), info(), 'o1');
  assert.equal(m.getState().status, 'open');
  assert.deepEqual(m.takeRequests(), []);
  const s = m.getState();
  m.send({ type: '$options', options: { alert: false, variant: 'dialog', open: true } });
  m.send({ type: '$label', label: s.label });
  assert.equal(m.getState(), s, '값이 같은 사건은 같은 상태 객체');
});

test('제어 서랍: 거부한 닫기는 쌓임 기록을 건드리지 않는다(전이가 순수하다)', () => {
  const shared = sharedScope();
  const a = drawer.create({ ...dlgInit({ name: 'drawer', options: { variant: 'drawer', alert: false } }), shared });
  const b = drawer.create({ ...dlgInit({ name: 'drawer', options: { variant: 'drawer', alert: false } }), shared });
  a.connect(); b.connect();
  a.send({ type: 'open' });
  b.send({ type: 'open' });
  const stack = shared('cherrie:drawer-stack', () => null);
  assert.equal(stack.list().length, 2);
  a.send({ type: '$controlled', name: 'open', on: true });
  a.send({ type: 'close' });
  assert.equal(stack.list().length, 2, '요청만 했으니 위 서랍도 닫히지 않는다');
  assert.equal(b.getState().status, 'open');
  assert.deepEqual(a.takeRequests(), [{ name: 'open', value: false }]);
});

test('Combobox value: null 은 값 없음, 숫자는 글자. 같은 값이면 같은 상태', () => {
  const c = combobox.controls.value;
  assert.equal(c.normalize(null), '');
  assert.equal(c.normalize(1), '1');
  const m = combobox.create({ name: 'combobox', options: {}, ids: {}, items: { sourceOption: [{ key: 'a', value: '1', label: 'One' }] } });
  m.send({ type: '$control', name: 'value', value: 1 });
  const s = m.getState();
  assert.equal(s.inputValue, 'One');
  m.send({ type: '$control', name: 'value', value: '1' });
  assert.equal(m.getState(), s);
  m.send({ type: '$control', name: 'value', value: null });
  const empty = m.getState();
  m.send({ type: '$control', name: 'value', value: null });
  assert.equal(m.getState(), empty);
});

test('Combobox 제어 value: 고르기는 요청만 하고 고른 값을 두되, 목록은 닫는다(keep)', () => {
  const m = combobox.create({ name: 'combobox', options: {}, ids: {}, items: { sourceOption: [{ key: 'a', value: 'kr', label: '대한민국' }, { key: 'b', value: 'jp', label: '일본' }] } });
  m.send({ type: '$controlled', name: 'value', on: true });
  m.send({ type: '$control', name: 'value', value: 'kr' });
  m.send({ type: 'open' });
  m.send({ type: 'option-click', row: 1 });
  assert.equal(m.getState().sel.value, 'kr');
  assert.equal(m.getState().inputValue, '대한민국');
  assert.equal(m.getState().open, false);
  assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 'jp' }]);
});

test('Menu 항목: 역할을 모르는 항목은 menuitem', () => {
  const m = menu.create({ name: 'menu', options: {}, ids: { content: 'mc' }, items: {} });
  assert.equal(m.props('item', 'x').attrs.role, 'menuitem');
});

/* ── 7단계 묶음 B(float): 떠 있는 층·알림 ── */
const mk = (spec, options = {}, ids = {}, items = {}) => spec.create({ name: spec.name, options, ids, items });

test('Popover: 키보드로 열면 첫 조작 요소, 포인터로 열면 상자, 닫히면 초점이 안에 있을 때만 단추로', () => {
  const m = mk(popover, {}, { content: 'p1' });
  assert.equal(m.props('root').attrs.popovertarget, 'p1');
  assert.equal(m.props('root').attrs['aria-expanded'], 'false');
  fire(m, 'root', 'click', ev({ detail: 0 }));
  fire(m, 'content', 'toggle', ev({ newState: 'open' }));
  assert.deepEqual(types(m.takeEffects()), ['position', 'focus-initial']);
  assert.equal(m.props('root').attrs['aria-expanded'], 'true');
  assert.equal(m.props('content').attrs['data-open'], true);
  fire(m, 'content', 'toggle', ev({ newState: 'closed' }));
  const back = m.takeEffects();
  assert.deepEqual(back.map(f => [f.type, f.target.$part, !!f.orBody]), [['focus', 'root', true]]);
  fire(m, 'root', 'click', ev({ detail: 1 }));
  fire(m, 'content', 'toggle', ev({ newState: 'open' }));
  assert.deepEqual(m.takeEffects().map(f => [f.type, f.target.$part]), [['position', 'content'], ['focus', 'content']]);
  fire(m, 'closer', 'click', ev(), info(), 'k1');
  assert.deepEqual(types(m.takeEffects()), ['hide-popover']);
});

test('Popover: 작성자 tabindex 는 건드리지 않고, 열림의 원천은 브라우저 popover(toggle 은 사실)다', () => {
  assert.equal(mk(popover, { tabindex: '0' }).props('content').attrs.tabindex, undefined);
  assert.equal(mk(popover, {}).props('content').attrs.tabindex, '-1');
  // Menu 와 같다: 제어 중이어도 toggle 은 관문을 지나지 않고, 연결 층이 부모에게 알린 뒤 부모 값으로 되돌린다
  const m = mk(popover);
  m.send({ type: '$controlled', name: 'open', on: true });
  fire(m, 'content', 'toggle', ev({ newState: 'open' }));
  assert.equal(m.getState().open, true);
  m.send({ type: '$control', name: 'open', value: false });
  assert.deepEqual(types(m.takeEffects()), ['position', 'focus', 'hide-popover']);
});

test('Tooltip: aria-describedby 를 잇고, 가리키는 동안만 Esc 를 듣고, Esc 는 data-dismissed', () => {
  const m = mk(tooltip, { describedby: 'help', side: 'left', align: 'start' }, { tip: 't1' });
  assert.equal(m.props('trigger').attrs['aria-describedby'], 'help t1');
  assert.deepEqual([m.props('tip').attrs['data-side'], m.props('tip').attrs['data-align']], ['top', 'start'], '모르는 쪽은 top');
  assert.equal(m.props('tip').attrs['data-open'], false);
  fire(m, 'root', 'pointerenter');
  assert.deepEqual(types(m.takeEffects()), ['listen-key']);
  assert.equal(m.props('tip').attrs['data-open'], true);
  fire(m, 'root', 'focusin');
  assert.deepEqual(m.takeEffects(), [], '이미 듣고 있다');
  m.send({ type: 'escape' });
  assert.equal(m.props('root').attrs['data-dismissed'], true);
  assert.equal(m.props('tip').attrs['data-open'], false);
  fire(m, 'root', 'pointerleave');
  fire(m, 'root', 'focusout', ev(), info({ relatedInside: false }));
  assert.deepEqual(types(m.takeEffects()), ['unlisten']);
  fire(m, 'root', 'pointerenter');
  assert.equal(m.props('root').attrs['data-dismissed'], false, '다시 가리키면 푼다');
  // 아무도 가리키지 않을 때의 Esc 는 닫지 않는다
  const idle = mk(tooltip, {});
  idle.send({ type: 'escape' });
  assert.equal(idle.props('root').attrs['data-dismissed'], false);
});

test('HoverCard: 손가락은 무시, 가리키면 지연 뒤 열고, Esc 뒤에는 다시 가리킬 때까지 열지 않는다', () => {
  const m = mk(hoverCard, { openDelay: 300 });
  fire(m, 'root', 'pointerenter', ev({ pointerType: 'touch' }));
  assert.deepEqual(m.takeEffects(), []);
  fire(m, 'root', 'pointerenter', ev({ pointerType: 'mouse' }));
  const fx = m.takeEffects();
  assert.deepEqual(fx.map(f => f.type), ['cancel-timer', 'timer']);
  assert.equal(fx[1].ms, 300);
  m.send(fx[1].then);
  assert.deepEqual(types(m.takeEffects()), ['cancel-timer', 'show-popover', 'position', 'listen-key', 'emit']);
  assert.equal(m.props('trigger').attrs['aria-expanded'], 'true');
  assert.equal(m.props('card').attrs.popover, 'manual');
  m.send({ type: 'escape' });
  assert.deepEqual(types(m.takeEffects()), ['cancel-timer', 'unlisten', 'hide-popover', 'focus']);
  m.send({ type: 'show' });
  assert.equal(m.getState().open, false, '닫은 뒤 다시 가리키기 전에는 열지 않는다');
  fire(m, 'root', 'pointerleave', ev({ pointerType: 'mouse' }));
  m.send({ type: 'show' });
  assert.equal(m.getState().open, true);
});

test('HoverCard: 키보드 초점이 트리거에 오면 바로, 포인터 초점이면 열지 않는다. 처음에는 aria-expanded 를 적지 않는다', () => {
  const m = mk(hoverCard);
  assert.equal(m.props('trigger').attrs['aria-expanded'], undefined);
  fire(m, 'root', 'focusin', ev(), info({ targetParts: ['trigger'], focusVisible: false }));
  assert.equal(m.getState().open, false);
  fire(m, 'root', 'focusout', ev(), info({ relatedInside: false }));
  fire(m, 'root', 'focusin', ev(), info({ targetParts: ['trigger'], focusVisible: true }));
  assert.equal(m.getState().open, true);
});

test('Banner: 닫기는 막을 수 있는 사건 → data-closing → hidden, show 로 다시, 마크업 hidden 을 따른다', () => {
  const m = mk(banner);
  fire(m, 'closer', 'click', ev(), info(), 'k1');
  const [e] = m.takeEffects();
  assert.equal(e.type, 'emit');
  assert.equal(e.name, 'cherrie-banner:dismiss');
  assert.equal(e.cancelable, true);
  assert.deepEqual(e.detail.banner, { $part: 'root' });
  assert.equal(m.getState().status, 'shown', '앱이 막을 수 있게 사건 뒤에 닫는다');
  m.send(e.then);
  assert.equal(m.props('root').attrs['data-closing'], true);
  const [exit] = m.takeEffects();
  m.send(exit.then);
  assert.deepEqual(m.props('root').attrs, { hidden: true, 'data-closing': false });
  m.api.show();
  assert.equal(m.props('root').attrs.hidden, false);
  m.send({ type: '$options', options: { hidden: true } });
  assert.equal(m.getState().status, 'hidden');
  assert.equal(mk(banner, { hidden: true }).getState().status, 'hidden');
});

test('Toast: 종류별 칸·자동 닫힘·멈춤과 남은 시간·닫힘 움직임 뒤 빼기·단추의 JSON', () => {
  const m = mk(toast, {}, {}, { trigger: [{ key: 'b1', opts: '{"tone":"success","title":"저장"}' }, { key: 'b2', opts: '{망가짐' }] });
  m.send({ type: 'show', opts: { tone: 'success', title: '저장했습니다' }, now: 1000 });
  let fx = m.takeEffects();
  assert.deepEqual(fx.map(f => f.type), ['into-modal', 'show-popover', 'timer']);
  assert.equal(fx[2].ms, 5000);
  const [t] = m.children('status');
  assert.equal(t.attrs['data-tone'], 'success');
  assert.equal(m.children('alert').length, 0);
  m.send({ type: 'show', opts: { tone: 'danger', title: '실패' }, now: 1000 });
  assert.deepEqual(types(m.takeEffects()), ['into-modal', 'show-popover'], '오류는 저절로 닫히지 않는다');
  assert.equal(m.children('alert').length, 1);
  m.send({ type: 'pause', id: t.key, now: 4500 });
  assert.equal(m.getState().items[0].left, 1500);
  m.send({ type: 'pause', id: t.key, now: 6000 });
  m.send({ type: 'resume', id: t.key, now: 7000 });
  fx = m.takeEffects();
  assert.equal(fx[fx.length - 1].ms, 1000, '남은 시간은 1초보다 줄지 않는다');
  m.send({ type: 'dismiss', id: t.key });
  fx = m.takeEffects();
  assert.deepEqual(fx.map(f => f.type), ['cancel-timer', 'exit']);
  assert.deepEqual(fx[1].target, { $part: 'status', key: t.key });
  assert.equal(m.children('status')[0].attrs['data-closing'], true);
  m.send(fx[1].then);
  assert.equal(m.children('status').length, 0);
  fire(m, 'trigger', 'click', ev(), info(), 'b2');
  assert.equal(m.getState().items.length, 1, '읽을 수 없는 JSON 은 무시');
  fire(m, 'trigger', 'click', ev(), info(), 'b1');
  assert.equal(m.children('status')[0].children[1].children[0].children[0], '저장');
  // 되돌리기 단추: 앱의 함수를 부르고 닫는다
  let called = 0;
  const api = m.api.show({ tone: 'info', title: 'x', action: { label: '되돌리기', onClick: () => { called++; } } });
  const node = m.children('status').find(v => v.key === api.id);
  const action = node.children[1].children.find(c => c.attrs['data-cherrie-part'] === 'action');
  action.on.click(ev(), info());
  assert.equal(called, 1);
  assert.equal(m.getState().items.find(x => x.id === api.id).closing, true);
});

test('Toast: 열린 모달 안 영역에 넘기면(handoff) 그 영역이 띄우고 이 영역은 거둔다. API close 도 넘긴 영역으로 간다', () => {
  const doc = mk(toast, {}, {}, {});
  const box = mk(toast, {}, {}, {});
  const api = doc.api.show({ tone: 'success', title: '저장' });
  const [into] = doc.takeEffects();
  assert.deepEqual([into.type, into.handoff.type, into.then], ['into-modal', 'add', { type: 'handed', id: api.id }]);
  // 실행기가 모달 안 영역에 넘기고 이쪽에 handed 를 보낸다
  box.send(into.handoff);
  assert.deepEqual(types(box.takeEffects()), ['show-popover', 'timer'], '받은 영역이 띄우고 자동 닫힘을 건다');
  assert.equal(box.children('status')[0].key, api.id, '같은 id');
  doc.send(into.then);
  assert.equal(doc.children('status').length, 0, '넘긴 영역에서는 거둔다');
  assert.ok(doc.takeEffects().some(f => f.type === 'cancel-timer'));
  api.close();
  const [fwd] = doc.takeEffects();
  assert.deepEqual([fwd.type, fwd.handoff], ['into-modal', { type: 'dismiss', id: api.id }], '닫기 요청을 넘긴 영역으로 보낸다');
  box.send(fwd.handoff);
  assert.equal(box.getState().items[0].closing, true);
  // 넘기지 않은 토스트의 close 는 이 영역에서 닫는다
  const own = doc.api.show({ title: 'x' });
  doc.takeEffects();
  own.close();
  assert.deepEqual(types(doc.takeEffects()), ['cancel-timer', 'exit']);
});

test('Toast: 영역은 popover=manual, 띄울 때 raise. 초점이 다른 토스트로 옮기면 앞 토스트는 다시 흐른다(옛 t.contains)', () => {
  const m = mk(toast);
  assert.equal(m.props('root').attrs.popover, 'manual');
  m.send({ type: 'show', opts: { title: 'a' }, now: 0 });
  m.send({ type: 'show', opts: { title: 'b' }, now: 0 });
  const fx0 = m.takeEffects();
  assert.deepEqual([fx0[0].type, fx0[1].type, fx0[1].raise], ['into-modal', 'show-popover', true], '모달 안으로 옮기기(바닐라만 함)와 다시 올리기');
  const [a, b] = m.children('status');
  const on = node => node.on;
  // a 에 초점 → 멈춤
  on(a).focusin(ev(), info());
  assert.ok(types(m.takeEffects()).includes('cancel-timer'));
  // a 안에서 a 의 닫기 단추로: focusout(안) → 0ms 타이머, 곧 a 의 focusin 이 와서 푼다 → 계속 멈춤
  on(a).focusout(ev(), info({ relatedInside: true }));
  let fx = m.takeEffects();
  assert.deepEqual(fx.map(f => [f.type, f.ms]), [['timer', 0]]);
  on(a).focusin(ev(), info());
  assert.deepEqual(types(m.takeEffects()).slice(0, 1), ['cancel-timer'], '같은 토스트 안이면 0ms 타이머를 푼다');
  // a → b: a 의 0ms 타이머는 풀리지 않고 울려 a 가 다시 흐른다
  on(a).focusout(ev(), info({ relatedInside: true }));
  const [t0] = m.takeEffects();
  on(b).focusin(ev(), info());
  m.takeEffects();
  m.send(t0.then);
  fx = m.takeEffects();
  assert.deepEqual(fx.map(f => [f.type, f.id]), [['timer', `toast-${a.key}`]], '앞 토스트는 다시 흐른다');
  // 영역 밖으로 나가면 바로 흐른다
  on(b).focusout(ev(), info({ relatedInside: false }));
  assert.deepEqual(m.takeEffects().map(f => f.id), [`toast-${b.key}`]);
});

test('InlineConfirm: 시작 → 취소에 초점, 확인 → 바쁨 → 실패 문장 → 성공, 막지 않으면 바로 끝', () => {
  const m = mk(inlineConfirm, { idleLabel: '연결 해제', busyLabel: '해제하는 중…' });
  assert.equal(m.props('box').attrs.hidden, true);
  assert.equal(m.props('error'), null);
  assert.equal(m.children('confirm'), undefined, '바쁘기 전에는 단추 글자를 건드리지 않는다');
  fire(m, 'start', 'click');
  assert.deepEqual(m.takeEffects().map(f => f.target.$part), ['cancel']);
  assert.equal(m.props('root').attrs['data-status'], 'confirm');
  fire(m, 'confirm', 'click');
  const [e] = m.takeEffects();
  assert.equal(e.name, 'cherrie-inline-confirm:confirm');
  assert.deepEqual(m.children('confirm'), ['해제하는 중…']);
  assert.equal(m.props('cancel').attrs.disabled, true);
  e.detail.fail('서버에 닿지 못했습니다');
  assert.equal(m.props('root').attrs['data-status'], 'confirm');
  assert.equal(m.props('error').attrs.role, 'alert');
  assert.equal(m.children('error')[1].children[0], '서버에 닿지 못했습니다');
  assert.deepEqual(m.takeEffects().map(f => f.target.$part), ['confirm'], '실패 뒤에는 확인 단추에 초점');
  e.detail.done();
  assert.equal(m.getState().status, 'confirm', '끝난 요청의 done 은 무시');
  fire(m, 'confirm', 'click');
  const [e2] = m.takeEffects();
  m.send(e2.then);
  assert.equal(m.getState().status, 'idle', '아무도 막지 않으면 바로 끝낸다');
  const a = mk(inlineConfirm, { async: true });
  a.send({ type: 'start' }); a.send({ type: 'ok' });
  const [e3] = a.takeEffects().filter(f => f.type === 'emit');
  a.send(e3.then);
  assert.equal(a.getState().status, 'busy', 'data-async 면 done 을 기다린다');
  fire(a, 'root', 'keydown', ev({ key: 'Escape' }));
  assert.equal(a.getState().status, 'busy', '바쁜 동안 Esc 는 닫지 않는다');
});

test('CopyButton: 이름 짓기, 클립보드 성공·실패, 말풍선은 처음부터 popover 다(옛 2px 자리 버릇을 버림)', () => {
  assert.equal(mk(copyButton, { copy: 'a'.repeat(41) }).props('root').attrs['aria-label'], '복사');
  assert.equal(mk(copyButton, { copy: 'x', label: '명령 복사' }).props('root').attrs['aria-label'], undefined);
  const m = mk(copyButton, { targetText: '  --gap  ' });
  assert.equal(m.props('root').attrs['aria-label'], '--gap 복사');
  assert.equal(m.props('bubble').attrs.popover, 'manual', '처음 복사 전에도 popover 라 글자 줄에 자리를 차지하지 않는다');
  fire(m, 'root', 'click');
  // 누른 때 대상의 값을 읽는다(처음 읽은 targetText 가 아니라 지금 입력 칸의 값)
  const [r] = m.takeEffects();
  assert.deepEqual([r.type, r.target], ['read-text', { $part: 'target' }]);
  m.send({ ...r.then, text: '  --gap  ' });
  const [c] = m.takeEffects();
  assert.deepEqual([c.type, c.text], ['clipboard', '--gap']);
  fire(m, 'root', 'click');
  m.send({ ...m.takeEffects()[0].then, text: 'typed-token' });
  assert.equal(m.takeEffects()[0].text, 'typed-token', '친 값이 바뀌면 바뀐 값을 복사한다');
  assert.equal(m.props('root').attrs['aria-label'], 'typed-token 복사');
  const fixed = mk(copyButton, { copy: 'npm i' });
  fire(fixed, 'root', 'click');
  assert.deepEqual(fixed.takeEffects().map(f => [f.type, f.text]), [['clipboard', 'npm i']], 'data-copy 는 읽지 않고 바로 쓴다');
  m.send(c.then);
  let fx = m.takeEffects();
  assert.deepEqual(fx.map(f => f.type), ['hide-popover', 'show-popover', 'announce', 'emit', 'timer']);
  assert.equal(fx[4].ms, 1500);
  assert.deepEqual(fx[3].detail, { text: '--gap', ok: true });
  assert.equal(m.props('root').attrs['data-copied'], true);
  assert.equal(m.props('bubble').attrs.popover, 'manual');
  assert.deepEqual(m.children('bubble'), ['복사했습니다']);
  m.send(c.otherwise);
  fx = m.takeEffects();
  assert.equal(fx[0].type, 'select-text');
  assert.equal(fx[fx.length - 1].ms, 3000);
  assert.equal(m.props('root').attrs['data-copied'], false);
  m.send({ type: 'flash-end' });
  assert.deepEqual(types(m.takeEffects()), ['hide-popover']);
  const none = mk(copyButton, {});
  fire(none, 'root', 'click');
  none.send({ ...none.takeEffects()[0].then, text: '   ' });
  assert.deepEqual(none.takeEffects(), [], '복사할 글자가 없으면 아무것도 하지 않는다');
  assert.deepEqual(copyButton.parts.target.find[1], { sibling: 'previous', notParts: ['bubble', 'live'] }, '앞 단추의 말풍선·알림 칸은 대상이 아니다');
});

test('CopyButton: 지은 이름을 다시 읽어도 작성자 이름으로 받지 않고, 나중에 받은 대상 글자로 이름을 짓는다', () => {
  // React 처럼 처음에는 문서를 못 읽고(targetText 없음) 그린 뒤 $options 로 받는 경우
  const m = mk(copyButton, {});
  assert.equal(m.props('root').attrs['aria-label'], '복사');
  m.send({ type: '$options', options: { targetText: 'cherrie-btn--key', label: '복사', ownText: '' } });
  assert.equal(m.props('root').attrs['aria-label'], 'cherrie-btn--key 복사', '지은 「복사」를 작성자 이름으로 받지 않고 대상 글자로 다시 짓는다');
  // 지어 단 이름을 다시 읽어 와도 그대로다(받아들이면 이름을 거두고 다시 짓는 되돌이가 생긴다)
  m.send({ type: '$options', options: { targetText: 'cherrie-btn--key', label: 'cherrie-btn--key 복사', ownText: '' } });
  assert.equal(m.props('root').attrs['aria-label'], 'cherrie-btn--key 복사');
  // 작성자가 다른 이름을 달면 그것을 따른다(지어 단 이름은 거둔다)
  m.send({ type: '$options', options: { targetText: 'cherrie-btn--key', label: '단추 이름 복사', ownText: '' } });
  assert.equal(m.props('root').attrs['aria-label'], undefined);
});

/* ── 하단 시트: Dialog 기계 위에 높이 단계와 끌기 ── */
// 열고 화면 높이를 잰 시트. 뿌리 높이 900, 패널 높이 868 이면 반 높이의 --_y 는 868 - 450 = 418
const openSheet = (options = {}, { O = 900, H = 868, translate = '0px 418px' } = {}) => {
  const m = mk(bottomSheet, { snap: 'half', dismissible: 'true', ...options });
  m.send({ type: 'open' });
  const fx = m.takeEffects();
  for (const f of fx.filter(f => f.type === 'measure')) {
    const box = f.then.which === 'root' ? { clientHeight: O, offsetHeight: O, css: {} } : { clientHeight: H, offsetHeight: H, css: { translate } };
    m.send({ ...f.then, boxes: [box] });
  }
  return { m, fx };
};
const y = m => m.props('panel').style['--_y'];
const ptr = (m, type, clientY, t, extra = {}) => fire(m, 'panel', type, ev({ pointerId: 1, clientY, button: 0, pointerType: 'mouse', timeStamp: t }), info(extra));

test('BottomSheet: 열면 Dialog 의 열기에 더해 재기·지켜보기를 붙이고, 닫히면 뗀다. 첫 초점은 본문 → 패널(머리의 X·손잡이 아님)', () => {
  const { m, fx } = openSheet();
  assert.deepEqual(types(fx), ['show-modal', 'focus-initial', 'emit', 'measure', 'measure', 'observe', 'observe']);
  const focus = fx.find(f => f.type === 'focus-initial');
  assert.deepEqual(focus.strategies.map(s => [s.match, s.within && s.within.$part]), [['autofocus', 'panel'], ['tabbable', 'body']]);
  assert.equal(focus.fallback.$part, 'panel');
  assert.equal(fx[2].name, 'cherrie-bottom-sheet:open');
  assert.equal(y(m), '418px');
  assert.equal(m.props('root').attrs['data-snap'], 'half');
  fire(m, 'closer', 'click');
  assert.deepEqual(types(m.takeEffects()), ['exit', 'unobserve', 'unobserve']);
});

test('BottomSheet: 손잡이 click 은 반 ↔ 전체, ArrowUp·ArrowDown, 바꿀 때마다 snap 이벤트. 이름은 작성자 것이 이긴다', () => {
  const { m } = openSheet();
  assert.equal(m.props('grabber').attrs['aria-label'], '시트 높이 바꾸기');
  fire(m, 'grabber', 'click');
  assert.equal(y(m), '0px');
  assert.deepEqual(m.takeEffects().map(f => f.detail), [{ snap: 'full' }]);
  const down = fire(m, 'grabber', 'keydown', ev({ key: 'ArrowDown' }));
  assert.equal(down.prevented, true);
  assert.equal(m.props('root').attrs['data-snap'], 'half');
  fire(m, 'grabber', 'keydown', ev({ key: 'ArrowUp' }));
  assert.equal(m.getState().snap, 'full');
  const named = mk(bottomSheet, { grabberLabel: '높이' });
  assert.equal(named.props('grabber').attrs['aria-label'], '높이');
});

test('BottomSheet: 6px 넘게 움직여야 끌기를 시작하고 포인터를 붙잡는다. 끄는 동안 --_y 는 손가락을 따르고 끝은 가장 가까운 단계', () => {
  const { m } = openSheet();
  ptr(m, 'pointerdown', 500, 0);
  const small = ptr(m, 'pointermove', 504, 16);
  assert.equal(small.prevented, false, '6px 안은 끌기가 아니다');
  assert.equal(m.props('root').attrs['data-dragging'], false);
  const move = ptr(m, 'pointermove', 600, 32);
  assert.equal(move.prevented, true, '끄는 중에는 기본 동작(손가락 스크롤)을 막는다');
  assert.deepEqual(types(m.takeEffects()), ['pointer-capture']);
  assert.equal(m.props('root').attrs['data-dragging'], true);
  assert.equal(y(m), '518px');
  // 멈춘 채 놓으면(마지막 속도 0) 518 은 반 높이(418)가 가장 가깝다
  ptr(m, 'pointermove', 600, 300);
  ptr(m, 'pointerup', 600, 400);
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['pointer-capture', 'timer', 'emit']);
  assert.equal(fx[0].release, true);
  assert.equal(y(m), '418px');
  assert.equal(m.props('root').attrs['data-dragging'], false);
});

test('BottomSheet: 놓을 때 속도로 200ms 더 간 자리를 본다. 전체에서 휙 내려도 절반 아래 중간을 넘지 않으면 닫지 않는다', () => {
  // 반 높이에서 위로 빠르게(1px/ms): 자리 368 이지만 내다본 자리 168 → 전체
  let { m } = openSheet();
  ptr(m, 'pointerdown', 500, 0); ptr(m, 'pointermove', 490, 10); ptr(m, 'pointermove', 450, 50); ptr(m, 'pointerup', 450, 60);
  assert.equal(m.getState().snap, 'full');
  // 전체에서 아래로 아주 빠르게(5px/ms): 자리 300(중간 643 전)이면 닫힘이 가장 가까워도 반 높이
  ({ m } = openSheet({ snap: 'full' }));
  ptr(m, 'pointerdown', 100, 0); ptr(m, 'pointermove', 350, 50); ptr(m, 'pointermove', 400, 60); ptr(m, 'pointerup', 400, 70);
  assert.equal(m.getState().status, 'open');
  assert.equal(m.getState().snap, 'half');
  // 중간을 넘겨 놓으면 닫힌다
  ({ m } = openSheet({ snap: 'full' }));
  ptr(m, 'pointerdown', 100, 0); ptr(m, 'pointermove', 750, 500); ptr(m, 'pointermove', 800, 600); ptr(m, 'pointerup', 800, 610);
  assert.equal(m.getState().status, 'closing');
  assert.deepEqual(types(m.takeEffects()).filter(t => t !== 'pointer-capture' && t !== 'timer'), ['exit', 'unobserve', 'unobserve']);
});

test('BottomSheet: data-dismissible="false" 면 Esc·막 누르기·끌어 내리기로 닫지 않고 반 높이 아래로 끌리지 않는다. 닫는 단추는 닫는다', () => {
  const { m } = openSheet({ dismissible: 'false' });
  const esc = fire(m, 'root', 'cancel');
  assert.equal(esc.prevented, true, '브라우저가 닫지 못하게 막는다');
  assert.equal(m.getState().status, 'open');
  // keydown Esc 도 막는다: close watcher 가 돌지 않게(Chrome 은 거듭 온 Esc 의 cancel 을 취소할 수 없게 낸다). 안에 열린 popover 가 있으면 막지 않는다
  assert.equal(fire(m, 'root', 'keydown', ev({ key: 'Escape' })).prevented, true);
  assert.equal(fire(m, 'root', 'keydown', ev({ key: 'Escape' }), info({ popoverInside: true })).prevented, false, '안의 popover 가 먼저 닫힌다');
  assert.equal(fire(m, 'root', 'keydown', ev({ key: 'Enter' })).prevented, false);
  assert.equal(m.getState().status, 'open', '미리 돌려 본 전이는 상태를 바꾸지 않는다');
  fire(m, 'root', 'pointerdown', ev(), info({ self: true }));
  fire(m, 'root', 'click', ev(), info({ self: true }));
  assert.equal(m.getState().status, 'open');
  ptr(m, 'pointerdown', 500, 0); ptr(m, 'pointermove', 900, 400);
  assert.equal(y(m), '418px', '반 높이 아래로 내려가지 않는다');
  ptr(m, 'pointerup', 900, 1000);
  assert.equal(m.getState().status, 'open');
  m.send(m.takeEffects().find(f => f.type === 'timer').then);
  fire(m, 'closer', 'click');
  assert.equal(m.getState().status, 'closing');
  // 비교: 닫을 수 있는 시트는 Esc 로 닫힌다
  const { m: open } = openSheet();
  open.takeEffects();
  assert.equal(fire(open, 'root', 'keydown', ev({ key: 'Escape' })).prevented, false, '닫을 수 있는 시트는 Esc 를 막지 않는다');
  assert.deepEqual(open.takeEffects(), [], '미리 돌려 본 전이의 효과(exit)는 버린다');
  assert.equal(open.getState().status, 'open');
  fire(open, 'root', 'cancel');
  assert.equal(open.getState().status, 'closing');
});

test('BottomSheet: 입력 칸·맨 위가 아닌 본문에서는 끌지 않고, 가운데 상자(translate: none)는 --_y 를 두지 않고 끌지 않는다', () => {
  let { m } = openSheet();
  ptr(m, 'pointerdown', 500, 0, { inField: true }); ptr(m, 'pointermove', 600, 50);
  assert.equal(m.props('root').attrs['data-dragging'], false);
  m.send({ type: 'sheet-scroll', scroll: { scrollTop: 120 } });
  assert.equal(m.props('body').attrs['data-at-top'], 'false');
  ptr(m, 'pointerdown', 500, 0, { targetParts: ['body'] }); ptr(m, 'pointermove', 600, 50);
  assert.equal(m.props('root').attrs['data-dragging'], false, '본문 스크롤이 먼저다');
  // 비교: 맨 위 본문에서는 끈다
  m.send({ type: 'sheet-scroll', scroll: { scrollTop: 0 } });
  ptr(m, 'pointerdown', 500, 0, { targetParts: ['body'] }); ptr(m, 'pointermove', 600, 50);
  assert.equal(m.props('root').attrs['data-dragging'], true);
  ({ m } = openSheet({}, { translate: 'none' }));
  assert.equal(y(m), null, '--_y 를 지운다');
  ptr(m, 'pointerdown', 500, 0); ptr(m, 'pointermove', 600, 50);
  assert.equal(m.props('root').attrs['data-dragging'], false);
});

test('BottomSheet: 끌고 난 같은 차례의 click 은 삼키고(닫는 단추도), 타이머 뒤에는 다시 받는다', () => {
  const { m } = openSheet();
  ptr(m, 'pointerdown', 500, 0); ptr(m, 'pointermove', 520, 300); ptr(m, 'pointerup', 520, 400);
  const timer = m.takeEffects().find(f => f.type === 'timer');
  const click = fire(m, 'panel', 'click');
  assert.equal(click.prevented && click.stopped, true);
  fire(m, 'closer', 'click');
  assert.equal(m.getState().status, 'open');
  m.send(timer.then);
  fire(m, 'closer', 'click');
  assert.equal(m.getState().status, 'closing');
});

test('BottomSheet: 제어 중인 snap 은 사용자가 바꿔도 단계만 그대로 두고 요청을 쌓는다. 끌기를 놓은 끝(포인터 놓기)은 남는다', () => {
  const { m } = openSheet();
  m.send({ type: '$controlled', name: 'snap', on: true });
  fire(m, 'grabber', 'click');
  assert.equal(m.getState().snap, 'half');
  assert.deepEqual(m.takeRequests(), [{ name: 'snap', value: 'full' }]);
  assert.deepEqual(m.takeEffects(), [], '바뀌지 않았으니 snap 이벤트도 없다');
  ptr(m, 'pointerdown', 500, 0); ptr(m, 'pointermove', 490, 10); ptr(m, 'pointermove', 450, 50); ptr(m, 'pointerup', 450, 60);
  assert.equal(m.getState().snap, 'half');
  assert.equal(m.getState().drag, null, '끌기는 끝난다');
  assert.deepEqual(types(m.takeEffects()), ['pointer-capture', 'pointer-capture', 'timer']);
  assert.deepEqual(m.takeRequests(), [{ name: 'snap', value: 'full' }]);
  // 부모가 승인하면 바뀐다
  m.send({ type: '$control', name: 'snap', value: 'full' });
  assert.equal(y(m), '0px');
});

/* ── 넘침 목록: measure 로 한 줄 개수를 정한다 ── */
const olItems = n => ({ item: Array.from({ length: n }, (_, i) => ({ key: `k${i}` })) });
// 줄 안쪽 폭 avail(좌우 안쪽 여백 11px 은 뺀다), 간격 gap, 항목 폭 widths, +N 폭 moreW 로 잰 결과를 넣는다
const olMeasure = (m, { avail, widths, moreW = 0, gap = 8 }) => {
  m.send({ type: 'ol-track', boxes: [{ clientWidth: avail + 22, css: { 'column-gap': `${gap}px`, 'padding-left': '11px', 'padding-right': '11px' } }] });
  m.send({ type: 'ol-more', boxes: [{ rect: { width: moreW } }] });
  m.send({ type: 'ol-items', boxes: widths.map(w => ({ rect: { width: w } })) });
};
const placed = fx => fx.filter(f => f.type === 'place').map(f => `${f.target.key}>${f.container.$part}${f.before ? `^${f.before.key || f.before.$part}` : ''}`);

test('OverflowList: 옛 셈과 같다 — 다 들어가면 모두, 아니면 앞에서부터 「항목 + 간격 + 단추」가 들어가는 데까지. 안쪽 여백은 뺀다', () => {
  const m = mk(overflowList, {}, {}, olItems(4));
  m.send({ type: 'ol-start' });
  assert.deepEqual(types(m.takeEffects()), ['observe', 'observe', 'observe', 'measure', 'measure', 'measure']);
  olMeasure(m, { avail: 304, widths: [70, 70, 70, 70] });
  assert.equal(m.getState().count, 4, '70×4 + 8×3 = 304 는 딱 들어간다');
  olMeasure(m, { avail: 300, widths: [70, 70, 70, 70], moreW: 30 });
  assert.equal(m.getState().count, 3, '226 + 8 + 30 = 264 ≤ 300 이라 셋, 넷째는 304 > 300');
  olMeasure(m, { avail: 300, widths: [70, 70, 70, 70], moreW: 80 });
  assert.equal(m.getState().count, 2, '셋째 뒤에 단추(8 + 80)를 둘 자리가 없다');
  assert.equal(m.props('more').attrs.hidden, false);
  assert.equal(m.props('more').attrs['aria-label'], '항목 2개 더 보기');
  assert.deepEqual(m.children('more'), ['+2']);
  // 「+N」 자리는 숨은 측정 단추(글자 「+전체 개수」 고정)로 잰다. 보이는 단추를 재면 글자가 바뀔 때마다 폭이 달라진다
  m.send({ type: 'ol-start' });
  const fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.target && f.target.$part === 'more'), [], '보이는 +N 단추는 재지도 지켜보지도 않는다');
  assert.ok(fx.some(f => f.type === 'measure' && f.target.$part === 'gauge' && f.then.type === 'ol-more'), '측정 단추를 잰다');
  assert.deepEqual(m.children('gauge'), ['+4'], '측정 단추 글자는 남은 수가 아니라 전체 개수다');
  assert.equal(m.props('measure').attrs['aria-hidden'], 'true');
  assert.equal(m.props('gauge').attrs.tabindex, '-1');
});

test('OverflowList: 개수가 바뀌면 뒤에서부터 「다음 항목 앞」에 옮겨 몇 번에 걸쳐도 순서가 원본과 같다', () => {
  const m = mk(overflowList, {}, {}, olItems(4));
  olMeasure(m, { avail: 300, widths: [70, 70, 70, 70], moreW: 30 });
  assert.deepEqual(placed(m.takeEffects()), ['k3>list', 'k2>track^more', 'k1>track^k2', 'k0>track^k1']);
  olMeasure(m, { avail: 300, widths: [70, 70, 70, 70], moreW: 80 });
  assert.deepEqual(placed(m.takeEffects()), ['k3>list', 'k2>list^k3', 'k1>track^more', 'k0>track^k1'], '셋째는 넷째 앞으로 간다(끝에 붙지 않는다)');
  olMeasure(m, { avail: 400, widths: [70, 70, 70, 70], moreW: 80 });
  assert.equal(m.props('more').attrs.hidden, true, '남은 것이 없으면 단추가 숨는다');
  m.takeEffects();
  olMeasure(m, { avail: 400, widths: [70, 70, 70, 70], moreW: 80 });
  assert.deepEqual(m.takeEffects().filter(f => f.type === 'place'), [], '개수가 같으면 옮기지 않는다');
});

test('OverflowList: 숨은 단추·닫힌 상자의 항목(폭 0)은 기억한 폭을 쓰고, data-max 가 위 끝이다', () => {
  const m = mk(overflowList, { max: '2' }, {}, olItems(4));
  olMeasure(m, { avail: 1000, widths: [70, 70, 70, 70], moreW: 30 });
  assert.equal(m.getState().count, 2);
  olMeasure(m, { avail: 1000, widths: [70, 70, 0, 0], moreW: 0 });
  assert.deepEqual([m.getState().widths[3], m.getState().moreW], [70, 30], '0 은 잰 값으로 받지 않는다');
  m.send({ type: '$options', options: { max: null } });
  assert.equal(m.getState().count, 4, 'data-max 를 지우면 모두');
});

test('OverflowList: 상자는 popover 로 열고 열리면 상자에 초점, 닫히면 초점이 상자 안일 때만 단추로. 초점이 부품 밖으로 나가면 닫는다', () => {
  const m = mk(overflowList, {}, {}, olItems(4));
  olMeasure(m, { avail: 200, widths: [70, 70, 70, 70], moreW: 30 });
  const more = m.props('more').attrs, panel = m.props('panel').attrs;
  assert.equal(more.popovertarget, panel.id);
  assert.deepEqual([more['aria-controls'], more['aria-haspopup'], more['aria-expanded']], [panel.id, 'dialog', 'false']);
  assert.deepEqual([panel.role, panel['aria-label'], panel.tabindex], ['dialog', '나머지 항목', '-1']);
  m.takeEffects();
  fire(m, 'panel', 'toggle', ev({ newState: 'open' }));
  assert.deepEqual(types(m.takeEffects()), ['position', 'focus']);
  assert.equal(m.props('more').attrs['aria-expanded'], 'true');
  fire(m, 'root', 'focusout', ev(), info({ relatedInside: true }));
  assert.deepEqual(m.takeEffects(), [], '상자 안으로 옮긴 초점은 닫지 않는다');
  fire(m, 'root', 'focusout', ev(), info({ relatedInside: false, relatedNone: true }));
  assert.deepEqual(m.takeEffects(), [], '초점이 문서 밖(창 전환)이나 body 로 가면 옛 스크립트처럼 열어 둔다');
  fire(m, 'root', 'focusout', ev(), info({ relatedInside: false }));
  assert.deepEqual(types(m.takeEffects()), ['hide-popover']);
  fire(m, 'panel', 'toggle', ev({ newState: 'closed' }));
  const back = m.takeEffects()[0];
  assert.deepEqual([back.type, back.target.$part, back.orBody], ['focus', 'more', true]);
});

test('OverflowList: 제어 중인 count 는 잰 폭은 남기고 개수·옮기기만 되돌려 요청한다(React 작성자가 항목을 자리에 그린다)', () => {
  const m = mk(overflowList, {}, {}, olItems(4));
  m.send({ type: '$controlled', name: 'count', on: true });
  olMeasure(m, { avail: 300, widths: [70, 70, 70, 70], moreW: 30 });
  assert.equal(m.getState().count, 4);
  assert.equal(m.getState().widths[3], 70, '잰 폭은 남는다');
  assert.deepEqual(m.takeEffects().filter(f => f.type === 'place'), []);
  assert.deepEqual(m.takeRequests(), [{ name: 'count', value: 3 }]);
  m.send({ type: '$control', name: 'count', value: 3 });
  assert.equal(m.props('more').attrs['aria-label'], '항목 1개 더 보기');
});

console.log(`\n${passed}개 통과${failed.length ? `, ${failed.length}개 실패` : ''}`);
if (failed.length) process.exitCode = 1;
