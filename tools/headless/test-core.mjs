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

/* ── data 묶음(7단계): 서식, Timestamp, Stat, MetadataList, Timer ── */
import { timestamp, stat, metadataList, timer, config } from '../../src/headless/core/index.js';
import { createFormat, clock, bytes, duration, DASH } from '../../src/headless/core/format.js';
import { clockSource } from '../../src/headless/core/timer.js';

test('서식: 옛 Cherrie.format 과 같은 글자(기준 시각은 넘긴다)', () => {
  const f = createFormat({ timeZone: 'Asia/Seoul' });
  const base = new Date('2026-12-10T10:00:00+09:00');
  assert.equal(f.relative(new Date(base - 30000), base), '방금');
  assert.equal(f.relative(new Date(base - 3 * 60000), base), '3분 전');
  assert.equal(f.relative(new Date(+base + 2 * 3600000), base), '2시간 후');
  assert.equal(f.relative(new Date(base - 27 * 3600000), base), '12월 9일');
  assert.equal(f.relative(new Date('2025-01-02T10:00:00+09:00'), base), '2025년 1월 2일');
  assert.equal(f.date('2026-12-10T08:30:00+09:00', 'full'), '2026-12-10 08:30');
  assert.equal(f.date('2026-12-10T08:30:00+09:00', 'short'), '12-10');
  assert.equal(f.date('2026-12-10T08:30:00+09:00', 'long'), '2026년 12월 10일');
  assert.equal(f.date('잘못된 값'), DASH);
  assert.equal(f.number(1234567.891, { decimals: 1 }), '1,234,567.9');
  assert.equal(f.percent(0.256, { decimals: 1 }), '25.6%');
  assert.equal(f.currency(12000), '12,000원');
  assert.equal(f.compact(3012345, { trim: true }), '301.2만');
  assert.equal(f.compact(3012345, { locale: 'en', trim: true }), '3M');
  assert.equal(f.compact(999950, { locale: 'en' }), '1.0M');
  assert.equal(bytes(1258291), '1.2MB');
  assert.equal(duration(3900000), '1시간 5분');
  assert.equal(clock(65), '01:05');
  assert.equal(clock(65, true), '00:01:05');
  assert.equal(f.particle('국그릇', '은/는'), '국그릇은');
});

test('Timestamp: 기준 시각은 요소 data-now → config({ now })(함수도) → 문서 data-cherrie-now 차례다(옛 00-core)', () => {
  const at = iso => ({ name: 'timestamp', options: { datetime: '2026-12-10T08:00:00+09:00', format: 'relative', ...iso }, ids: {}, items: {} });
  const text = init => { const m = timestamp.create(init); m.connect(); return m.children('root')[0]; };
  try {
    config({ now: () => '2026-12-10T11:00:00+09:00' });
    assert.equal(text(at({ pageNow: '2026-12-10T09:00:00+09:00' })), '3시간 전', 'config 가 문서 data-cherrie-now 보다 먼저(함수는 불러서)');
    assert.equal(text(at({ now: '2026-12-10T10:00:00+09:00', pageNow: '2026-12-10T09:00:00+09:00' })), '2시간 전', '요소 data-now 가 config 보다 먼저');
    config({ now: null });
    assert.equal(text(at({ pageNow: '2026-12-10T09:00:00+09:00' })), '1시간 전', 'config 를 지우면 문서 data-cherrie-now');
  } finally { config({ now: null }); }
});

test('Timestamp: 상대 시각 글자, 60초 타이머, datetime 이 바뀌면 다시 쓰고 data-swap', () => {
  const now = '2026-12-10T10:00:00+09:00';
  const m = timestamp.create({ name: 'timestamp', options: { datetime: '2026-12-10T09:57:00+09:00', format: 'relative', now }, ids: {}, items: {} });
  assert.deepEqual(m.children('root'), [''], '붙기 전(서버 그리기)에는 비어 있다');
  m.api.refresh();
  assert.deepEqual(m.children('root'), [''], '붙기 전에는 다시 세지 않는다');
  m.connect();
  assert.deepEqual(m.children('root'), ['3분 전']);
  assert.equal(m.props('root').attrs['data-swap'], false, '처음 세기는 움직이지 않는다');
  assert.deepEqual(m.takeEffects().map(f => [f.type, f.ms]), [['timer', 60000]]);
  m.send({ type: '$options', options: { datetime: '2026-12-10T09:50:00+09:00', format: 'relative', now } });
  assert.deepEqual(m.children('root'), ['10분 전']);
  assert.equal(m.props('root').attrs['data-swap'], true);
  const fx = m.takeEffects();
  assert.equal(fx[0].type, 'exit');
  m.send(fx[0].then);
  assert.equal(m.props('root').attrs['data-swap'], false);
  // 꼴이 relative 가 아니면 다시 세지 않는다(타이머를 끈다)
  m.send({ type: '$options', options: { datetime: '2026-12-10T09:50:00+09:00', format: 'short', now } });
  assert.deepEqual(m.children('root'), ['12-10']);
  assert.ok(m.takeEffects().some(f => f.type === 'cancel-timer'));
});

test('Stat: 글자를 칸으로 나누고 sr 하나만 읽힌다. set 은 묶음 꼴로 쓰고 튀어 오른다', () => {
  const m = stat.create({ name: 'stat', options: { text: ' 3,012,345 ', format: 'compact', decimals: null, locale: 'ko' }, ids: {}, items: {} });
  const kids = m.children('root');
  assert.equal(kids[0].attrs['data-cherrie-part'], 'sr');
  assert.deepEqual(kids[0].children, ['301.2만']);
  assert.equal(kids.length, 1 + '301.2만'.length);
  assert.ok(kids.slice(1).every(k => k.attrs['aria-hidden'] === 'true' && k.attrs['data-pop'] === false));
  m.api.set(12345678);
  const after = m.children('root');
  assert.deepEqual(after[0].children, ['1,234.6만']);
  assert.ok(after.slice(1).every(k => k.attrs['data-pop'] === true));
  assert.notEqual(after[1].key, kids[1].key, '새 칸이라 움직임이 처음부터 돈다');
  assert.equal(after[3].style['--_i'], '2');
  // 다시 읽은 글자(text)는 받지 않는다(코어가 쓴 글자다)
  m.send({ type: '$options', options: { text: '1,234.6만1,234.6만', format: 'compact', decimals: null, locale: 'ko' } });
  assert.deepEqual(m.children('root')[0].children, ['1,234.6만']);
  const ex = stat.create({ name: 'stat', options: { text: '1,284', format: 'exact', decimals: null, locale: 'ko' }, ids: {}, items: {} });
  ex.api.set(5321.5);
  assert.deepEqual(ex.children('root')[0].children, ['5,322']);
});

test('Stat: 글자를 모르면 그리지 않고(작성자 자식), 문서에서 읽은 글자·묶음 꼴로 그린다. 꼴이 바뀌면 다시 세고 코어가 쓴 글자는 받지 않는다', () => {
  // React 의 첫 그림: 문서를 읽기 전이라 글자가 없고 꼴은 기본값
  const m = stat.create({ name: 'stat', options: { format: 'exact', decimals: null, locale: 'ko' }, ids: {}, items: {} });
  assert.equal(m.children('root'), undefined, '작성자 자식을 지우지 않는다');
  m.send({ type: '$options', options: { text: '3,012,345', format: 'compact', decimals: null, locale: 'ko' } });
  const kids = m.children('root');
  assert.deepEqual(kids[0].children, ['301.2만'], '묶음의 data-format(compact)을 따른다');
  assert.ok(kids.slice(1).every(k => k.attrs['data-pop'] === false), '처음 알게 된 글자는 튀지 않는다');
  // 그린 뒤 다시 읽은 글자(숨긴 칸 + 칸들)는 코어가 쓴 것이다
  m.send({ type: '$options', options: { text: '301.2만301.2만', format: 'compact', decimals: null, locale: 'ko' } });
  assert.deepEqual(m.children('root')[0].children, ['301.2만']);
  // 꼴이 바뀌면 원문에서 다시 센다(exact 는 쓴 글자 그대로)
  m.send({ type: '$options', options: { text: '301.2만301.2만', format: 'exact', decimals: null, locale: 'ko' } });
  assert.deepEqual(m.children('root')[0].children, ['3,012,345']);
  // 작성자가 글자를 바꿨다: 받고 튄다
  m.send({ type: '$options', options: { text: '4,100,000', format: 'compact', decimals: null, locale: 'ko' } });
  const changed = m.children('root');
  assert.deepEqual([changed[0].children[0], changed[1].attrs['data-pop']], ['410만', true]);
});

test('MetadataList: 복사 성공이면 체크·알림, 1.5초 뒤 되돌림. 단추 이름은 작성자 것 그대로. 실패면 알림만', () => {
  const m = metadataList.create({ name: 'metadata-list', options: {}, ids: {}, items: { copy: [{ key: 'c1', value: 'ORD-1', label: '주문 번호 복사' }] } });
  assert.equal(m.props('copy', 'c1').attrs['aria-label'], '주문 번호 복사');
  assert.equal(m.children('copy', 'c1')[0].attrs['data-icon'], 'copy');
  fire(m, 'copy', 'click', ev(), info(), 'c1');
  const [clip] = m.takeEffects();
  assert.deepEqual([clip.type, clip.text], ['clipboard', 'ORD-1']);
  m.send(clip.then);
  const b = m.props('copy', 'c1').attrs;
  assert.deepEqual([b['aria-label'], b['data-copy-label'], b['data-copied']], ['주문 번호 복사', undefined, true], '이름은 바꾸지 않는다(작성자 ARIA 가 원천)');
  assert.equal(m.children('copy', 'c1')[0].attrs['data-icon'], 'check');
  assert.deepEqual(m.children('live'), ['복사했습니다.']);
  const t = m.takeEffects().find(f => f.type === 'timer');
  assert.equal(t.ms, 1500);
  m.send(t.then);
  assert.equal(m.props('copy', 'c1').attrs['aria-label'], '주문 번호 복사');
  assert.equal(m.props('copy', 'c1').attrs['data-copied'], false);
  fire(m, 'copy', 'click', ev(), info(), 'c1');
  m.send(m.takeEffects().find(f => f.type === 'clipboard').otherwise);
  assert.equal(m.props('copy', 'c1').attrs['data-copied'], false);
  assert.match(m.children('live')[0], /직접 복사/);
  assert.equal(m.props('live').attrs.role, 'status');
  // 작성자가 이름을 주지 않았으면 기본 이름. 다시 읽어도(값 복사) 같은 값이라 흔들리지 않는다
  const bare = metadataList.create({ name: 'metadata-list', options: {}, ids: {}, items: { copy: [{ key: 'c', value: 'x', label: null }] } });
  assert.equal(bare.props('copy', 'c').attrs['aria-label'], '값 복사');
  bare.send({ type: '$items', part: 'copy', items: [{ key: 'c', value: 'x', label: '값 복사' }] });
  assert.equal(bare.props('copy', 'c').attrs['aria-label'], '값 복사');
});

test('Timer: 시작·멈춤·계속·경고·끝. 글자는 시계에서 읽는다. 사건과 aria-pressed·data-pressed·data-status', () => {
  let t = 1_000_000;
  const real = clockSource.now;
  clockSource.now = () => t;
  try {
    const items = { display: [{ key: 'd', format: '' }], action: [{ key: 'tg', action: 'toggle' }, { key: 'rs', action: 'restart' }], when: [{ key: 'w1', when: 'running' }, { key: 'w2', when: 'idle paused ended' }] };
    const m = timer.create({ name: 'timer', options: { mode: 'countdown', duration: 70, warnAt: 60, autostart: false, endLabel: '시간이 끝났습니다' }, ids: {}, items });
    assert.deepEqual(m.children('display', 'd'), ['01:10']);
    assert.equal(m.props('root').attrs['data-status'], 'idle');
    assert.equal(m.props('when', 'w1').attrs.hidden, true);
    fire(m, 'action', 'click', ev(), info(), 'tg');
    let fx = m.takeEffects();
    assert.deepEqual(types(fx), ['timer', 'emit']);
    assert.equal(fx[1].name, 'cherrie-timer:start');
    assert.deepEqual([m.props('action', 'tg').attrs['aria-pressed'], m.props('action', 'tg').attrs['data-pressed']], ['true', true]);
    assert.equal(m.props('action', 'rs').attrs.disabled, true, '다시 보내기는 도는 동안 꺼진다');
    assert.equal(m.props('when', 'w1').attrs.hidden, false);
    t += 2000; m.send({ type: 'tick' });
    assert.deepEqual(m.children('display', 'd'), ['01:08']);
    fire(m, 'action', 'click', ev(), info(), 'tg');
    assert.equal(m.props('root').attrs['data-status'], 'paused');
    t += 5000; m.send({ type: 'tick' });
    assert.deepEqual(m.children('display', 'd'), ['01:08'], '멈춘 동안은 그대로');
    fire(m, 'action', 'click', ev(), info(), 'tg');
    t += 9000; m.send({ type: 'tick' });
    assert.equal(m.props('root').attrs['data-tone'], 'warning');
    t += 60000; m.takeEffects(); m.send({ type: 'tick' });
    fx = m.takeEffects();
    assert.equal(fx.find(f => f.type === 'emit').name, 'cherrie-timer:end');
    assert.equal(m.props('root').attrs['data-tone'], 'danger');
    assert.deepEqual(m.children('live'), ['시간이 끝났습니다']);
    assert.deepEqual(m.children('display', 'd'), ['00:00']);
    // 끝난 뒤 시작은 재설정부터
    fire(m, 'action', 'click', ev(), info(), 'tg');
    assert.deepEqual(m.takeEffects().filter(f => f.type === 'emit').map(f => f.name), ['cherrie-timer:reset', 'cherrie-timer:start']);
    // 초 수만 보이는 칸, 시가 있으면 시:분:초
    const sec = timer.create({ name: 'timer', options: { mode: 'countdown', duration: 10, autostart: true }, ids: {}, items: { display: [{ key: 'd', format: 'seconds' }] } });
    sec.connect();
    assert.equal(sec.props('root').attrs['data-status'], 'running', '자동 시작은 붙을 때');
    assert.deepEqual(sec.children('display', 'd'), ['10']);
    const long = timer.create({ name: 'timer', options: { mode: 'countdown', duration: 5400 }, ids: {}, items: { display: [{ key: 'd' }] } });
    assert.deepEqual(long.children('display', 'd'), ['01:30:00']);
    const sw = timer.create({ name: 'timer', options: { mode: 'stopwatch' }, ids: {}, items: { display: [{ key: 'd' }] } });
    sw.api.start(); t += 3500; sw.send({ type: 'tick' });
    assert.deepEqual(sw.children('display', 'd'), ['00:03']);
    assert.equal(sw.props('root').attrs['data-tone'], null);
  } finally { clockSource.now = real; }
});

test('Timer: 같은 초 안의 째깍은 상태를 바꾸지 않고(구독자를 깨우지 않는다) 타이머만 다시 건다. 옵션($options)이 바뀌면 길이를 따른다', () => {
  let t = 2_000_000;
  const real = clockSource.now;
  clockSource.now = () => t;
  try {
    const m = timer.create({ name: 'timer', options: { mode: 'countdown', duration: 10 }, ids: {}, items: { display: [{ key: 'd' }] } });
    m.api.start(); m.takeEffects();
    const s0 = m.getState();
    // 같은 초(10 → 남은 9.x 초는 올림 10) 안의 째깍 셋: 상태가 그대로다
    for (const step of [250, 250, 250]) { t += step; m.send({ type: 'tick' }); }
    assert.equal(m.getState(), s0, '같은 초 안에서는 같은 상태(React 가 다시 그리지 않는다)');
    assert.deepEqual(types(m.takeEffects()), ['timer', 'timer', 'timer'], '타이머 효과는 계속 낸다');
    t += 300; m.send({ type: 'tick' });
    assert.notEqual(m.getState(), s0, '초가 바뀌면 상태가 바뀐다');
    assert.deepEqual(m.children('display', 'd'), ['00:09']);
    // 길이를 바꾼다(React 의 duration prop, 바닐라의 data-duration): 지난 1초는 그대로, 남은 시간을 다시 센다
    m.send({ type: '$options', options: { mode: 'countdown', duration: 20 } });
    assert.deepEqual(m.children('display', 'd'), ['00:19']);
    // 길이보다 이미 많이 지났으면 끝난다
    m.takeEffects();
    m.send({ type: '$options', options: { mode: 'countdown', duration: 1 } });
    assert.equal(m.props('root').attrs['data-status'], 'ended');
    // React 의 첫 그림: 길이를 모른 채 붙고(자동 시작 못 함), 문서에서 읽은 길이가 오면 그때 자동 시작한다
    const r = timer.create({ name: 'timer', options: { mode: 'countdown', duration: 0, autostart: true }, ids: {}, items: { display: [{ key: 'd' }] } });
    r.connect();
    assert.equal(r.props('root').attrs['data-status'], 'idle');
    r.send({ type: '$options', options: { mode: 'countdown', duration: 5, autostart: true } });
    assert.deepEqual([r.props('root').attrs['data-status'], r.children('display', 'd')[0]], ['running', '00:05']);
    // 자동 시작은 한 번이다: 재설정 뒤 옵션이 다시 와도 저절로 시작하지 않는다
    r.api.reset();
    r.send({ type: '$options', options: { mode: 'countdown', duration: 6, autostart: true } });
    assert.equal(r.props('root').attrs['data-status'], 'idle');
  } finally { clockSource.now = real; }
});

/* ── data 묶음(7단계): CodeBlock — 동작만(그리기는 디자인 층) ── */
import { codeBlock } from '../../src/headless/core/index.js';

test('CodeBlock: 복사는 코드 칸 글자를 1초 안에 쓰고, 되면 data-copied·「복사했습니다」, 안 되면 글자를 고르고 알린다. 1.5초 뒤 되돌림', () => {
  const m = codeBlock.create({ name: 'code-block', options: {}, ids: {}, items: {} });
  assert.deepEqual(m.children('copy-label'), ['복사']);
  assert.deepEqual(m.children('status'), []);
  fire(m, 'copy', 'click', ev(), info());
  const [clip] = m.takeEffects();
  assert.deepEqual([clip.type, clip.from, clip.timeout], ['clipboard', { $part: 'code' }, 1000]);
  m.send(clip.then);
  assert.equal(m.props('copy').attrs['data-copied'], true);
  assert.deepEqual(m.children('copy-label'), ['복사했습니다']);
  assert.deepEqual(m.children('status'), ['코드를 복사했습니다.']);
  const t = m.takeEffects().find(f => f.type === 'timer');
  assert.equal(t.ms, 1500);
  m.send(t.then);
  assert.equal(m.props('copy').attrs['data-copied'], false);
  assert.deepEqual(m.children('status'), []);
  fire(m, 'copy', 'click', ev(), info());
  m.send(m.takeEffects()[0].otherwise);
  const fx = m.takeEffects();
  assert.deepEqual(fx.find(f => f.type === 'select-text').target, { $part: 'code' });
  assert.equal(m.props('copy').attrs['data-copied'], false, '못 했으면 표시하지 않는다');
  assert.deepEqual(m.children('copy-label'), ['선택했습니다']);
  assert.match(m.children('status')[0], /직접 복사/);
});

test('CodeBlock: 펼칠 만큼 길 때만 접힌 채 시작하고, 단추가 aria-expanded·글자를 바꾼다', () => {
  const short = codeBlock.create({ name: 'code-block', options: {}, ids: {}, items: {} });
  assert.equal(short.props('root').attrs['data-collapsed'], false);
  const m = codeBlock.create({ name: 'code-block', options: { collapsible: true }, ids: {}, items: {} });
  assert.equal(m.props('root').attrs['data-collapsed'], true);
  assert.equal(m.props('expand').attrs['aria-expanded'], 'false');
  assert.deepEqual(m.children('expand-label'), ['펼치기']);
  fire(m, 'expand', 'click', ev(), info());
  assert.equal(m.props('root').attrs['data-collapsed'], false);
  assert.equal(m.props('expand').attrs['aria-expanded'], 'true');
  assert.deepEqual(m.children('expand-label'), ['접기']);
  // 그리기가 뒤늦게 길다고 재면($options) 접힘이 켜진다
  short.send({ type: '$options', options: { collapsible: true } });
  assert.equal(short.props('root').attrs['data-collapsed'], true);
});

/* ── data 묶음(7단계): Composer ── */
import { composer } from '../../src/headless/core/composer.js';

test('Composer: Enter 는 보내고 Shift+Enter·한글 조합 중(isComposing·keyCode 229)은 보내지 않는다. 막히지 않으면 칸을 비운다', () => {
  const m = composer.create({ name: 'composer', options: { value: '' }, ids: {}, items: {} });
  assert.equal(m.props('send').attrs.disabled, true, '빈 칸이면 보내기 단추가 꺼진다');
  fire(m, 'input', 'input', ev(), { ...info(), value: '  안녕  ' });
  assert.equal(m.props('send').attrs.disabled, false);
  m.takeEffects();
  for (const k of [{ key: 'Enter', shiftKey: true }, { key: 'Enter', isComposing: true }, { key: 'Enter', keyCode: 229 }]) {
    fire(m, 'input', 'keydown', ev(k), info());
    assert.deepEqual(m.takeEffects(), [], JSON.stringify(k));
  }
  fire(m, 'input', 'keydown', ev({ key: 'Enter' }), info());
  const [e] = m.takeEffects();
  assert.deepEqual([e.type, e.name, e.detail, e.cancelable], ['emit', 'cherrie-composer:send', { text: '안녕' }, true]);
  assert.equal(m.props('input').attrs.value, '  안녕  ', '막힐 수 있으니 답을 받기 전에는 지우지 않는다');
  m.send(e.then);
  assert.equal(m.props('input').attrs.value, '');
});

test('Composer: 흘러나오는 중이면 data-status=streaming·보내기 꺼짐·보내지 않음. aria-disabled 도 막는다. 멈추기는 stop 을 낸다', () => {
  const m = composer.create({ name: 'composer', options: { value: '글' }, ids: {}, items: {} });
  m.api.setStreaming(true);
  assert.equal(m.props('root').attrs['data-status'], 'streaming');
  assert.equal(m.props('send').attrs.disabled, true);
  m.takeEffects();
  fire(m, 'root', 'submit', ev(), info());
  assert.deepEqual(m.takeEffects(), []);
  fire(m, 'stop', 'click', ev(), info());
  assert.equal(m.takeEffects()[0].name, 'cherrie-composer:stop');
  m.api.setStreaming(false);
  m.send({ type: '$options', options: { value: '글', disabled: 'true' } });
  fire(m, 'root', 'submit', ev(), info());
  assert.deepEqual(m.takeEffects(), []);
});

/* ── data 묶음(7단계): Chat·ChatPanel ── */
test('Composer: 흘러나오기가 시작되면 보내기 단추가 꺼지고, 글을 치면 다시 켜진다. 보내기 자체는 흘러나오는 동안 막힌다', () => {
  const m = composer.create({ name: 'composer', options: {}, ids: {}, items: {} });
  m.send({ type: 'input', value: '다음 질문' });
  m.api.setStreaming(true);
  assert.equal(m.props('send').attrs.disabled, true, '시작하면 끈다');
  m.send({ type: 'input', value: '다음 질문!' });
  assert.equal(m.props('send').attrs.disabled, false, '치면 다시 켠다(옛 동작)');
  m.takeEffects();
  m.send({ type: 'submit' });
  assert.deepEqual(m.takeEffects().filter(f => f.type === 'emit'), [], '흘러나오는 동안은 보내지 않는다');
  m.send({ type: '$options', options: { streaming: false } });
  m.send({ type: '$options', options: { streaming: true } });
  assert.equal(m.props('send').attrs.disabled, true, 'React prop 으로 다시 시작해도 끈다');
  m.api.setStreaming(false);
  assert.equal(m.props('send').attrs.disabled, false);
});

import { chat, chatPanel } from '../../src/headless/core/index.js';

test('Chat: 바닥을 보고 있으면 새 메시지를 따라가고, 위를 보고 있으면 「새 메시지」 단추만. 단추는 끝으로 부드럽게', () => {
  const m = chat.create({ name: 'chat', options: {}, ids: {}, items: {} });
  m.send({ type: 'connect' });
  assert.deepEqual(types(m.takeEffects()), ['observe-overflow', 'scroll-end']);
  const at = (top, reason) => ({ type: 'metrics', reason, scrollTop: top, scrollHeight: 1000, clientHeight: 400 });
  assert.equal(m.props('jump').attrs.hidden, true);
  m.send(at(600, 'content'));
  assert.deepEqual(types(m.takeEffects()), ['scroll-end'], '바닥이면 따라간다');
  m.send(at(100, 'scroll'));
  m.send(at(100, 'content'));
  assert.deepEqual(m.takeEffects(), [], '위를 보고 있으면 넘기지 않는다');
  assert.equal(m.props('jump').attrs.hidden, false);
  fire(m, 'jump', 'click', ev(), info());
  assert.equal(m.takeEffects()[0].smooth, true);
  assert.equal(m.props('jump').attrs.hidden, true);
  m.send(at(560, 'scroll'));
  m.send(at(560, 'content'));
  assert.deepEqual(types(m.takeEffects()), ['scroll-end'], '바닥에서 48px 안이면 바닥이다');
});

test('Chat: 메시지 단추는 품은 메시지를 넘기고, 복사는 글 칸을 복사한 뒤 1.5초 동안 data-copied·check·알림. 이름은 바꾸지 않는다', () => {
  const m = chat.create({ name: 'chat', options: {}, ids: {}, items: { cite: [{ key: 'c', cite: 'req:1' }], copy: [{ key: 'k', label: '답 복사' }] } });
  fire(m, 'cite', 'click', ev(), info(), 'c');
  const [cite] = m.takeEffects();
  assert.deepEqual([cite.name, cite.detail.cite, cite.detail.message], ['cherrie-chat:cite', 'req:1', { $part: 'cite', key: 'c', closest: 'message' }]);
  fire(m, 'copy', 'click', ev(), info(), 'k');
  const [clip, emit] = m.takeEffects();
  assert.deepEqual(clip.from, { $part: 'copy', key: 'k', closest: 'message', inner: 'text' });
  assert.equal(emit.detail.text.text, true);
  m.send(clip.then);
  assert.equal(m.props('copy', 'k').attrs['aria-label'], '답 복사', '이름은 작성자 것 그대로');
  assert.equal(m.props('copy', 'k').attrs['data-copied'], true);
  assert.equal(m.children('copy', 'k')[0].attrs['data-icon'], 'check');
  assert.deepEqual(m.children('live'), ['복사했습니다.']);
  m.send(m.takeEffects().find(f => f.type === 'timer').then);
  assert.equal(m.props('copy', 'k').attrs['data-copied'], false);
  assert.deepEqual(m.children('live'), []);
});

test('ChatPanel: 열면 쓰는 칸 초점·목록 끝·open, 닫으면 나가는 움직임 뒤 숨고 여는 단추로 초점·close. Esc 는 창에서 받는다', () => {
  const m = chatPanel.create({ name: 'chat-panel', options: { hidden: true }, ids: {}, items: { suggest: [{ key: 's', value: '', label: '이번 주 할 일은?' }] } });
  assert.equal(m.props('root').attrs.hidden, true);
  fire(m, 'launcher', 'click', ev(), info(), 'l');
  const opened = m.takeEffects();
  assert.deepEqual(types(opened), ['remember-focus', 'focus-initial', 'scroll-end', 'emit']);
  assert.equal(opened[0].id, 'opener');
  assert.equal(m.props('launcher', 'l').attrs['aria-expanded'], 'true');
  const esc = fire(m, 'root', 'keydown', ev({ key: 'Escape' }), info());
  assert.equal(esc.prevented, true);
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['exit', 'restore-focus', 'emit']);
  assert.deepEqual([fx[1].id, fx[1].prefer], ['opener', { $part: 'launcher' }], '여는 단추가 먼저, 없으면 열 때 기억한 요소');
  assert.equal(m.props('root').attrs['data-closing'], true);
  m.send(fx[0].then);
  assert.equal(m.props('root').attrs.hidden, true);
  fire(m, 'suggest', 'click', ev(), info(), 's');
  const [fill, submit] = m.takeEffects();
  assert.deepEqual([fill.type, fill.value, submit.type], ['fill', '이번 주 할 일은?', 'request-submit']);
});

test('ChatPanel: 열림의 원천은 창의 hidden 이다. 앱이 숨기면($options) 효과 없이 닫힘으로, 그 뒤 여는 단추는 연다', () => {
  const m = chatPanel.create({ name: 'chat-panel', options: { hidden: false }, ids: {}, items: {} });
  assert.equal(m.props('launcher', 'l').attrs['aria-expanded'], 'true');
  m.send({ type: '$options', options: { hidden: true } });
  assert.deepEqual(m.takeEffects(), [], '앱이 숨긴 것은 알림·초점 없이 맞춘다');
  assert.equal(m.props('root').attrs.hidden, true, '다시 그려도 숨김을 되돌리지 않는다');
  assert.equal(m.props('launcher', 'l').attrs['aria-expanded'], 'false');
  fire(m, 'launcher', 'click', ev(), info(), 'l');
  assert.deepEqual(types(m.takeEffects()), ['remember-focus', 'focus-initial', 'scroll-end', 'emit'], '닫기가 아니라 열기');
  // 닫는 중(hidden 이 아직 없다)의 읽기는 사실이 아니다
  fire(m, 'root', 'keydown', ev({ key: 'Escape' }), info());
  m.takeEffects();
  m.send({ type: '$options', options: { hidden: false } });
  assert.equal(m.props('root').attrs['data-closing'], true, '닫는 중에 다시 열리지 않는다');
  // 앱이 보였다: 열림으로 맞춘다
  const m2 = chatPanel.create({ name: 'chat-panel', options: { hidden: true }, ids: {}, items: {} });
  m2.send({ type: '$options', options: { hidden: false } });
  assert.deepEqual([m2.takeEffects().length, m2.props('root').attrs.hidden, m2.props('launcher', 'l').attrs['aria-expanded']], [0, false, 'true']);
});

/* ── data 묶음(7단계): Chart ── */
import { chart } from '../../src/headless/core/index.js';

test('Chart: 범례는 계열을 켜고 끄고(aria-pressed·data-pressed), 마지막 하나는 막고, Shift 는 그것만 남기거나 모두 켠다', () => {
  const legend = [{ key: 'a', series: 'sub' }, { key: 'b', series: 'ads' }, { key: 'c', series: 'fee' }];
  const m = chart.create({ name: 'chart', options: { count: '12', drawn: 'x1' }, ids: {}, items: { 'legend-item': legend } });
  const st = k => { const a = m.props('legend-item', k).attrs; return `${a['aria-pressed']}${a['data-pressed'] ? '+' : '-'}${a['aria-disabled'] ? '!' : ''}`; };
  assert.deepEqual(['a', 'b', 'c'].map(st), ['true+', 'true+', 'true+']);
  fire(m, 'legend-item', 'click', ev(), info(), 'b');
  assert.deepEqual(m.takeEffects().map(f => [f.name, f.detail.hidden]), [['cherrie-chart:series', ['ads']]]);
  fire(m, 'legend-item', 'click', ev(), info(), 'c');
  m.takeEffects();
  assert.deepEqual(['a', 'b', 'c'].map(st), ['true+!', 'false-', 'false-'], '남은 하나는 막힌다');
  fire(m, 'legend-item', 'click', ev(), info(), 'a');
  assert.deepEqual(m.takeEffects(), [], '마지막 하나는 끄지 않는다');
  fire(m, 'legend-item', 'click', ev({ shiftKey: true }), info(), 'c');
  assert.deepEqual(m.takeEffects()[0].detail.hidden, ['sub', 'ads'], 'Shift: 그것만 남긴다');
  fire(m, 'legend-item', 'click', ev({ shiftKey: true }), info(), 'c');
  assert.deepEqual(m.takeEffects()[0].detail.hidden, [], '그것만 남은 계열을 Shift 로 누르면 모두 켠다');
  fire(m, 'legend-item', 'click', ev(), info(), 'b');
  m.send({ type: '$options', options: { count: '12', drawn: 'x2' } });
  assert.equal(st('b'), 'true+', '다시 그리면 처음 상태');
});

test('Chart: 그림 칸 키로 값을 훑고(처음이면 끝·처음부터), Esc·초점 떠남은 풀고, 가리킨 점에서 이어 간다. 점이 없으면 키를 받지 않는다', () => {
  const m = chart.create({ name: 'chart', options: { count: '5', drawn: 'x' }, ids: {}, items: {} });
  const key = k => { const e = fire(m, 'plot', 'keydown', ev({ key: k }), info()); const fx = m.takeEffects(); return [e.prevented, fx.map(f => `${f.detail.index}${f.detail.key ? 'k' : ''}`).join()]; };
  assert.deepEqual(key('ArrowLeft'), [true, '4k'], '처음 ← 는 끝');
  assert.deepEqual(key('Home'), [true, '0k']);
  assert.deepEqual(key('ArrowUp'), [true, '0k'], '처음보다 앞으로는 가지 않고 다시 알린다');
  assert.deepEqual(key('Escape'), [true, '-1k']);
  assert.deepEqual(key('Escape'), [false, ''], '풀린 뒤 Esc 는 넘긴다');
  assert.deepEqual(key('Tab'), [false, '']);
  m.api.point(2);
  assert.equal(m.takeEffects()[0].detail.index, 2);
  m.api.point(2);
  assert.deepEqual(m.takeEffects(), [], '같은 점을 다시 가리키면 알리지 않는다');
  assert.deepEqual(key('ArrowRight'), [true, '3k'], '가리킨 점에서 이어 간다');
  fire(m, 'plot', 'focusout', ev(), info());
  assert.equal(m.takeEffects()[0].detail.index, -1);
  m.send({ type: '$options', options: { count: '0', drawn: 'x' } });
  assert.deepEqual(key('ArrowRight'), [false, ''], '훑기를 끈 차트(점 0개)는 키를 받지 않는다');
});

/* ── data 묶음(7단계): Mermaid ── */
import { mermaid } from '../../src/headless/core/index.js';

test('Mermaid: 탭과 탭 목록 키로 보기를 바꾸고(키면 그 탭에 초점), 확대는 25%~300% 에서 막히고, 맞추기는 그리기에 맡기고 그 배율을 읽는다', () => {
  const m = mermaid.create({ name: 'mermaid', options: { view: 'diagram', zoom: '1' }, ids: {}, items: { tab: [{ key: 'd', view: 'diagram' }, { key: 's', view: 'source' }] } });
  assert.deepEqual([m.props('tab', 'd').attrs['aria-selected'], m.props('tab', 's').attrs.tabIndex], ['true', -1]);
  fire(m, 'tab', 'click', ev(), info(), 's');
  assert.deepEqual(m.takeEffects().map(f => [f.name, f.detail.view]), [['cherrie-mermaid:view', 'source']]);
  assert.equal(m.props('root').attrs['data-view'], 'source');
  const k = fire(m, 'tablist', 'keydown', ev({ key: 'Home' }), info());
  assert.equal(k.prevented, true);
  assert.deepEqual(types(m.takeEffects()), ['focus', 'emit'], '키로 옮기면 그 탭에 초점');
  for (let i = 0; i < 10; i++) fire(m, 'viewport', 'keydown', ev({ key: '=' }), info());
  assert.deepEqual([m.children('zoom-label')[0], m.props('zoom-in').attrs.disabled, m.props('root').attrs['data-zoom']], ['300%', true, '3']);
  m.takeEffects();
  fire(m, 'viewport', 'keydown', ev({ key: '0' }), info());
  assert.deepEqual(m.takeEffects().map(f => f.name), ['cherrie-mermaid:fit']);
  m.send({ type: '$options', options: { view: 'diagram', zoom: '0.73' } });
  assert.deepEqual([m.children('zoom-label')[0], m.props('zoom-in').attrs.disabled], ['73%', false], '그리기가 맞춘 배율을 읽는다');
  for (let i = 0; i < 5; i++) fire(m, 'zoom-out', 'click', ev(), info());
  assert.deepEqual([m.children('zoom-label')[0], m.props('zoom-out').attrs.disabled], ['25%', true]);
});

test('Mermaid: 원문 칸 글자를 복사하면 1.5초 동안 check·알림, 못 하면 원문 탭으로 바꾸고 골라 두되 check 는 띄우지 않는다', () => {
  const m = mermaid.create({ name: 'mermaid', options: {}, ids: {}, items: { tab: [{ key: 'd', view: 'diagram' }, { key: 's', view: 'source' }] } });
  fire(m, 'copy', 'click', ev(), info());
  const [clip] = m.takeEffects();
  assert.deepEqual([clip.type, clip.from, clip.timeout], ['clipboard', { $part: 'source' }, 1000]);
  m.send(clip.otherwise);
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['emit', 'select-text', 'timer']);
  assert.deepEqual([m.props('root').attrs['data-view'], m.children('copy')[0].attrs['data-icon'], m.children('status')[0]], ['source', 'copy', '복사하지 못했습니다. 선택된 원문을 직접 복사해 주세요.']);
  m.send(fx[2].then);
  assert.deepEqual(m.children('status'), []);
  m.send(clip.then);
  assert.deepEqual([m.children('copy')[0].attrs['data-icon'], m.children('status')[0]], ['check', '원문을 복사했습니다.']);
});

import { overflow, codeBlock as codeBlockSpec } from '../../src/headless/core/index.js';
import { overflowFlags } from '../../src/headless/core/overflow.js';
test('Overflow: 8px 넘게 넘칠 때만 앞·뒤·아래 표시, 오른쪽에서 왼쪽 문서의 음수 scrollLeft 도 읽는다', () => {
  const M = (o) => ({ scrollTop: 0, scrollLeft: 0, scrollWidth: 200, scrollHeight: 100, clientWidth: 200, clientHeight: 100, ...o });
  assert.deepEqual(overflowFlags(M({ scrollWidth: 208 })), { start: false, end: false, bottom: false }, '8px 은 넘침이 아니다');
  assert.deepEqual(overflowFlags(M({ scrollWidth: 400 })), { start: false, end: true, bottom: false });
  assert.deepEqual(overflowFlags(M({ scrollWidth: 400, scrollLeft: 100 })), { start: true, end: true, bottom: false });
  assert.deepEqual(overflowFlags(M({ scrollWidth: 400, scrollLeft: 200 })), { start: true, end: false, bottom: false });
  assert.deepEqual(overflowFlags(M({ scrollWidth: 400, scrollLeft: -200 })), { start: true, end: false, bottom: false }, 'RTL');
  assert.deepEqual(overflowFlags(M({ scrollHeight: 300 })), { start: false, end: false, bottom: true });
  assert.deepEqual(overflowFlags(M({ scrollHeight: 300, scrollTop: 200 })).bottom, false);
  const m = overflow.create({ name: 'overflow', options: {}, ids: {}, items: {} });
  const off = m.connect();
  const [watch] = m.takeEffects();
  assert.deepEqual([watch.type, watch.then, watch.content, watch.children], ['observe-overflow', 'metrics', true, true]);
  assert.deepEqual(Object.keys(m.props('root').attrs).filter(k => m.props('root').attrs[k] !== undefined && m.props('root').attrs[k] !== false), ['data-overflow-headless'], '처음엔 넘침 표시가 없다(헤드리스 명세가 맡는다는 표시만)');
  m.send({ type: 'metrics', ...M({ scrollWidth: 400, scrollLeft: 100 }) });
  const a = m.props('root').attrs;
  assert.deepEqual([a['data-overflow-start'], a['data-overflow-end'], a['data-overflow-bottom']].map(v => v !== undefined && v !== false), [true, true, false]);
  off();
});

test('CodeBlock: 코드 칸이 넘치면 넘침 표시를 단다(옛 00-core 넘침 감시를 옮김)', () => {
  const m = codeBlockSpec.create({ name: 'code-block', options: {}, ids: {}, items: {} });
  m.connect();
  const fx = m.takeEffects();
  assert.deepEqual(fx.map(f => [f.type, f.target && f.target.$part]), [['observe-overflow', 'code']]);
  m.send({ type: 'code-metrics', scrollTop: 0, scrollLeft: 0, scrollWidth: 900, scrollHeight: 100, clientWidth: 300, clientHeight: 100 });
  const a = m.props('code').attrs;
  assert.deepEqual([a['data-overflow-start'], a['data-overflow-end']].map(v => v !== undefined && v !== false), [false, true]);
});

/* ── 7단계: DataTable ── */
import { datatable as dtSpec } from '../../src/headless/core/index.js';
import { intern as dtIntern } from '../../src/headless/core/datatable.js';
const dtRows = n => Array.from({ length: n }, (_, i) => ({ key: `r${i + 1}`, cells: {
  name: { text: `이름${String.fromCharCode(0xAC00 + ((i * 7) % 11))}`, value: `이름${String.fromCharCode(0xAC00 + ((i * 7) % 11))}` },
  role: { text: i % 3 === 0 ? '관리자' : '편집자', value: i % 3 === 0 ? '관리자' : '편집자' },
  n: { text: String((i * 5) % 9), value: i === 2 ? '' : String((i * 5) % 9) }
} }));
const dtItems = () => ({
  head: [{ key: 'h1', col: 'name', type: 'text', label: '이름', dir: 'none' }, { key: 'h2', col: 'n', type: 'number', label: '수', dir: 'none' }],
  sort: [{ key: 's1', col: 'name' }, { key: 's2', col: 'n' }],
  filter: [{ key: 'f1', col: 'role', value: '관리자', pressed: false }],
  page: [{ key: 'p1', pg: '2' }, { key: 'p2', pg: 'next' }],
  action: [{ key: 'a1', action: 'export' }]
});
/** 표 하나: 자료를 넣고 첫 뷰까지 받는다 */
const dtMake = (options = {}, n = 12) => {
  const m = dtSpec.create({ name: 'datatable', options: { pageSize: 5, ...options }, ids: {}, items: dtItems() });
  m.connect();
  m.takeEffects();
  m.send({ type: 'rows', rows: dtRows(n) });
  m.takeEffects();
  return m;
};
const views = fx => fx.filter(f => f.name === 'cherrie-datatable:view').map(f => f.detail);
const said = fx => fx.filter(f => f.type === 'timer' && f.id === 'live').map(f => f.then.text);
const rowItems = keys => keys.map((k, i) => ({ key: `k${i}`, row: k, href: '', open: true }));

test('DataTable: 연결하면 ready:false 뷰를 내고, 자료를 받으면 그 쪽의 행 차례를 낸다', () => {
  const m = dtSpec.create({ name: 'datatable', options: { pageSize: 5 }, ids: {}, items: dtItems() });
  m.connect();
  assert.deepEqual(views(m.takeEffects()).map(v => [v.ready, v.reason]), [[false, 'connect']]);
  m.send({ type: 'rows', rows: dtRows(12) });
  const [v] = views(m.takeEffects());
  assert.deepEqual([v.ready, v.keys, v.total, v.pages, v.page, v.from, v.to], [true, ['r1', 'r2', 'r3', 'r4', 'r5'], 12, 3, 1, 0, 5]);
  assert.equal(m.props('select-all').attrs.disabled, false);
  assert.equal(m.props('root').attrs['data-bulk'], undefined, '처음 고르기 전에는 data-bulk 를 달지 않는다(옛 스크립트)');
});

test('DataTable: 정렬은 오름 → 내림 → 해제로 돌고, 숫자 열은 숫자로·빈 값은 뒤로, 같은 값은 원래 차례. aria-sort 와 알림', () => {
  const m = dtMake();
  fire(m, 'sort', 'click', ev(), info(), 's2');
  let fx = m.takeEffects();
  const asc = views(fx)[0].order;
  assert.equal(asc[asc.length - 1], 'r3', '빈 값(NaN)은 맨 뒤');
  const nums = asc.slice(0, -1).map(k => (Number(k.slice(1)) - 1) * 5 % 9);
  assert.deepEqual(nums, [...nums].sort((a, b) => a - b));
  assert.deepEqual(said(fx), ['수 오름차순 정렬']);
  assert.equal(m.props('head', 'h2').attrs['aria-sort'], 'ascending');
  assert.equal(m.props('head', 'h1').attrs['aria-sort'], 'none');
  fire(m, 'sort', 'click', ev(), info(), 's2');
  fx = m.takeEffects();
  assert.equal(views(fx)[0].order.at(-1), 'r3', '내림차순에서도 빈 값은 뒤');
  assert.deepEqual(said(fx), ['수 내림차순 정렬']);
  fire(m, 'sort', 'click', ev(), info(), 's2');
  fx = m.takeEffects();
  assert.deepEqual(views(fx)[0].order, dtRows(12).map(r => r.key), '해제하면 원래 차례');
  assert.deepEqual(said(fx), ['수 정렬 해제']);
  // 알림은 비웠다가 30ms 뒤에 적는다
  assert.deepEqual(fx.filter(f => f.type === 'announce').map(f => f.text), ['']);
});

test('DataTable: 검색은 150ms 뒤(Enter 는 바로), 숨긴 열은 찾지 않는다. 거르기는 aria-pressed 와 건수 알림', () => {
  const m = dtMake();
  fire(m, 'search', 'input', ev(), info({ value: '관리' }));
  let fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.type === 'timer').map(f => [f.id, f.ms]), [['search', 150]]);
  assert.equal(views(fx).length, 0, '기다리는 동안은 그대로');
  m.send({ type: 'search-apply' });
  fx = m.takeEffects();
  assert.deepEqual(views(fx)[0].order, ['r1', 'r4', 'r7', 'r10']);
  assert.deepEqual(said(fx), ['검색 결과 4건']);
  m.send({ type: 'hidden', cols: ['role'] });
  assert.deepEqual(views(m.takeEffects())[0].total, 0, '숨긴 열의 글자는 찾지 않는다');
  m.send({ type: 'hidden', cols: [] });
  fire(m, 'search', 'input', ev(), info({ value: '' }));
  fire(m, 'search', 'keydown', ev({ key: 'Enter' }));
  fx = m.takeEffects();
  assert.equal(types(fx).filter(t => t === 'cancel-timer').length, 1);
  assert.deepEqual(said(fx), ['검색을 지웠습니다']);
  fire(m, 'filter', 'click', ev(), info(), 'f1');
  fx = m.takeEffects();
  assert.equal(m.props('filter', 'f1').attrs['aria-pressed'], 'true');
  assert.deepEqual(said(fx), ['필터 적용, 4건']);
});

test('DataTable: 행 고르기·이 쪽 전체 고르기(일부면 indeterminate), 일괄 막대와 도구 막대 inert, 선택 수, 선택 해제는 검색 칸으로 초점', () => {
  const m = dtMake();
  m.send({ type: '$items', part: 'select', items: [{ key: 'c1', row: 'r1' }, { key: 'c2', row: 'r2' }] });
  fire(m, 'select', 'input', ev(), info(), 'c1');
  let fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.name === 'cherrie-datatable:select').map(f => f.detail.keys), [['r1']]);
  assert.deepEqual(said(fx), ['12건 중 1개 선택됨']);
  assert.deepEqual([m.props('select-all').attrs.checked, m.props('select-all').attrs.indeterminate], [false, true]);
  assert.deepEqual([m.props('root').attrs['data-bulk'], m.props('toolbar').attrs.inert, m.props('bulk').attrs.inert], ['true', true, false]);
  assert.deepEqual(m.children('count'), ['1']);
  assert.equal(m.props('select', 'c1').attrs.checked, true);
  fire(m, 'select-all', 'input');
  m.takeEffects();
  assert.deepEqual(m.api.getSelection(), ['r1', 'r2', 'r3', 'r4', 'r5']);
  assert.deepEqual([m.props('select-all').attrs.checked, m.props('select-all').attrs.indeterminate], [true, false]);
  fire(m, 'action', 'click', ev(), info(), 'a1');
  assert.deepEqual(m.takeEffects().map(f => [f.name, f.detail.action, f.detail.keys.length]), [['cherrie-datatable:bulk', 'export', 5]]);
  fire(m, 'clear', 'click');
  fx = m.takeEffects();
  assert.deepEqual(said(fx), ['선택을 해제했습니다']);
  assert.deepEqual(fx.filter(f => f.type === 'focus').map(f => f.target.$part), ['search']);
  assert.equal(m.props('root').attrs['data-bulk'], 'false', '한 번 고른 뒤로는 false 를 단다');
  m.api.clearSelection();
  assert.deepEqual(m.takeEffects(), [], '고른 것이 없으면 아무것도 하지 않는다');
});

test('DataTable: 펼치기는 aria-expanded 와 expand 뷰, 쪽 넘김은 page 뷰와 「N쪽」, 쪽당 개수는 1쪽으로', () => {
  const m = dtMake();
  m.send({ type: '$items', part: 'expand', items: [{ key: 'e1', row: 'r1' }] });
  fire(m, 'expand', 'click', ev(), info(), 'e1');
  let fx = m.takeEffects();
  assert.deepEqual(views(fx).map(v => [v.reason, v.expanded]), [['expand', ['r1']]]);
  assert.equal(m.props('expand', 'e1').attrs['aria-expanded'], 'true');
  fire(m, 'page', 'click', ev(), info(), 'p1');
  fx = m.takeEffects();
  assert.deepEqual(views(fx).map(v => [v.reason, v.page, v.keys[0]]), [['page', 2, 'r6']]);
  assert.deepEqual(said(fx), ['2쪽']);
  fire(m, 'page', 'click', ev(), info(), 'p2');
  fire(m, 'page', 'click', ev(), info(), 'p2');
  assert.deepEqual(views(m.takeEffects()).map(v => v.page), [3], '마지막 쪽 뒤로는 가지 않는다');
  fire(m, 'size', 'input', ev(), info({ value: '20' }));
  fx = m.takeEffects();
  assert.deepEqual(views(fx).map(v => [v.page, v.size, v.pages]), [[1, 20, 1]]);
  assert.deepEqual(said(fx), ['쪽당 20개']);
  assert.equal(m.props('size').attrs.value, '20');
});

test('DataTable: 행 키보드(roving tabindex, ↑↓ Home End, 보조 키는 무시), Enter·누르기는 연다(조작 요소 안은 아님), 열면 data-href 로 간다', () => {
  const m = dtMake({ rowOpen: true });
  m.send({ type: '$items', part: 'row', items: [...rowItems(['r1', 'r2', 'r3']), { key: 'k9', row: 'r9', href: '/u/9', open: false }] });
  assert.deepEqual(['k0', 'k1', 'k2'].map(k => m.props('row', k).attrs.tabindex), [0, -1, -1]);
  let e = fire(m, 'row', 'keydown', ev({ key: 'ArrowDown' }), info({ self: true }), 'k0');
  assert.equal(e.prevented, true);
  assert.deepEqual(m.takeEffects().map(f => [f.type, f.target.key]), [['focus', 'k1']]);
  assert.deepEqual(['k0', 'k1'].map(k => m.props('row', k).attrs.tabindex), [-1, 0]);
  e = fire(m, 'row', 'keydown', ev({ key: 'ArrowDown', shiftKey: true }), info({ self: true }), 'k1');
  assert.equal(e.prevented, false, 'Shift 를 누른 채면 옮기지 않는다');
  e = fire(m, 'row', 'keydown', ev({ key: 'End' }), info({ self: false }), 'k1');
  assert.equal(e.prevented, false, '행 안의 단추에서 누른 키는 받지 않는다');
  fire(m, 'row', 'keydown', ev({ key: 'End' }), info({ self: true }), 'k1');
  assert.deepEqual(m.takeEffects().map(f => f.target.key), ['k9']);
  fire(m, 'row', 'click', ev(), info({ interactive: true }), 'k0');
  assert.deepEqual(m.takeEffects(), [], '체크 상자·단추·메뉴를 누른 것은 열지 않는다');
  fire(m, 'row', 'click', ev(), info({ interactive: false }), 'k9');
  const [open] = m.takeEffects();
  assert.deepEqual([open.name, open.detail.key, open.detail.href, open.cancelable, open.detail.row.key], ['cherrie-datatable:open', 'r9', '/u/9', true, 'k9']);
  m.send(open.then);
  assert.deepEqual(m.takeEffects(), [{ type: 'navigate', href: '/u/9' }]);
  // 상세를 따라가는 중(setCurrent)이면 옮긴 행을 연다
  m.api.setCurrent('r1');
  assert.equal(m.props('row', 'k0').attrs['aria-current'], 'true');
  fire(m, 'row', 'keydown', ev({ key: 'ArrowDown' }), info({ self: true }), 'k0');
  assert.deepEqual(m.takeEffects().map(f => f.type === 'emit' ? f.detail.key : f.type), ['focus', 'r2']);
  assert.equal(m.props('row', 'k1').attrs['aria-current'], 'true');
});

test('DataTable: 서버 모드는 정렬·검색·쪽·거르기를 사건으로만 내고(쪽 넘김만 다시 그린다), setRows 의 total·page 를 쓴다', () => {
  const m = dtSpec.create({ name: 'datatable', options: { mode: 'server', pageSize: 5, total: 37 }, ids: {}, items: dtItems() });
  m.connect(); m.takeEffects();
  m.api.setRows(dtRows(5), { total: 37, page: 1 });
  let fx = m.takeEffects();
  assert.deepEqual(views(fx).map(v => [v.total, v.pages, v.keys.length]), [[37, 8, 5]]);
  assert.deepEqual(said(fx), ['37건']);
  fire(m, 'sort', 'click', ev(), info(), 's1');
  fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.name === 'cherrie-datatable:sort').map(f => f.detail), [{ key: 'name', dir: 'asc', id: 1 }]);
  assert.deepEqual(views(fx).map(v => v.part), ['foot']);
  fire(m, 'search', 'input', ev(), info({ value: '김' }));
  m.takeEffects();
  m.send({ type: 'search-apply' });
  fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.type === 'emit').map(f => [f.name, f.detail.q]), [['cherrie-datatable:search', '김']]);
  fire(m, 'filter', 'click', ev(), info(), 'f1');
  fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.type === 'emit').map(f => [f.name, JSON.stringify(f.detail)]), [['cherrie-datatable:filter', '{"filters":{"role":["관리자"]},"id":3}']]);
  m.api.setLoading(true);
  fx = m.takeEffects();
  assert.deepEqual(views(fx).map(v => [v.loading, v.keys.length]), [[true, 0]]);
  assert.deepEqual(said(fx), ['불러오는 중입니다']);
  assert.equal(m.props('select-all').attrs.disabled, true, '불러오는 중에는 고를 행이 없다');
});

test('DataTable 제어 값: 사용자 조작은 요청만, 같은 내용의 배열은 같은 참조(되울림이 다시 그리지 않는다), 거부하는 부모, 쪽만 되돌리기', () => {
  assert.equal(dtIntern(['a', 'b']), dtIntern(['a', 'b']));
  const norm = dtSpec.controls.selected.normalize;
  assert.equal(norm(['r1', 'r2']), norm(['r1', 'r2', 'r1']), '겹친 key 는 하나로');
  assert.equal(norm(undefined), norm([]));
  assert.equal(dtSpec.controls.sort.normalize('-name'), '-name');
  assert.equal(dtSpec.controls.sort.normalize(null), '');
  const m = dtMake();
  m.send({ type: '$items', part: 'select', items: [{ key: 'c1', row: 'r1' }] });
  m.send({ type: '$controlled', name: 'selected', on: true });
  fire(m, 'select', 'input', ev(), info(), 'c1');
  assert.deepEqual(m.takeRequests(), [{ name: 'selected', value: ['r1'] }]);
  assert.deepEqual(m.takeEffects(), [], '거부하는 부모: 상태도 사건도 그대로');
  assert.deepEqual(m.api.getSelection(), []);
  // 부모가 승인한다
  m.send({ type: '$control', name: 'selected', value: ['r1'] });
  const ref1 = dtSpec.controls.selected.get(m.getState());
  assert.equal(ref1, norm(['r1']), '같은 내용이면 같은 참조');
  assert.deepEqual(m.takeEffects().filter(f => f.type === 'emit').map(f => f.detail.keys), [['r1']]);
  // 같은 값을 다시 내려보내도(되울림) 아무 일도 없다
  m.send({ type: '$control', name: 'selected', value: ['r1'] });
  assert.deepEqual(m.takeEffects(), []);
  assert.equal(dtSpec.controls.selected.get(m.getState()), ref1);
  // 정렬 제어: 사용자 정렬은 요청만, 코드로 바꾸면 그대로 따른다
  m.send({ type: '$controlled', name: 'sort', on: true });
  fire(m, 'sort', 'click', ev(), info(), 's1');
  assert.deepEqual(m.takeRequests(), [{ name: 'sort', value: 'name' }]);
  m.send({ type: '$control', name: 'sort', value: '-name' });
  assert.equal(m.props('head', 'h1').attrs['aria-sort'], 'descending');
  assert.deepEqual(said(m.takeEffects()), ['이름 내림차순 정렬']);
  // 쪽 제어: 쪽 넘김은 통째로 버리고 요청만, 거르기는 받고 쪽만 되돌린다
  m.send({ type: '$controlled', name: 'page', on: true });
  fire(m, 'page', 'click', ev(), info(), 'p1');
  assert.deepEqual(m.takeRequests(), [{ name: 'page', value: 2 }]);
  assert.deepEqual(m.takeEffects(), []);
  m.send({ type: '$control', name: 'page', value: 2 });
  m.takeEffects();
  assert.equal(m.getState().page, 2);
  m.send({ type: '$controlled', name: 'sort', on: false });
  fire(m, 'sort', 'click', ev(), info(), 's2');
  assert.deepEqual(m.takeRequests(), [{ name: 'page', value: 1 }]);
  assert.equal(m.props('head', 'h2').attrs['aria-sort'], 'ascending', '정렬은 받는다');
  assert.equal(m.getState().page, 2, '쪽은 부모가 정할 때까지 그대로');
  // 거르면 쪽 수가 줄어 지금 쪽이 넘치면 마지막 쪽으로 맞춘다(부모에게도 그 값을 요청한다)
  fire(m, 'filter', 'click', ev(), info(), 'f1');
  assert.deepEqual(m.takeRequests(), [{ name: 'page', value: 1 }]);
  assert.equal(m.getState().page, 1);
});

test('DataTable 제어 값 search·pageSize: 적용될 때 요청만, 거부하면 표는 그대로, 승인·코드로 바꾸면 따른다. 옵션은 마크업 값(같은 이름)', () => {
  assert.equal(dtSpec.controls.search.normalize('  관리 '), '관리');
  assert.equal(dtSpec.controls.search.normalize(undefined), '');
  assert.equal(dtSpec.controls.pageSize.normalize('10'), 10);
  assert.equal(dtSpec.controls.pageSize.normalize(0), 1);
  assert.ok(!('query' in dtSpec.options) && !('sizeValue' in dtSpec.options) && !('size' in dtSpec.options), '옛 옵션 이름은 없다(쪽당 개수는 pageSize 하나)');
  assert.deepEqual(dtSpec.options.pageSize, { attr: 'data-size', number: true }, '쪽당 개수의 처음 값은 뿌리 data-size 에서 읽는다');
  // 옵션 search·pageSize 는 처음 값(마크업의 검색 칸 value·뿌리 data-size)
  const o = dtSpec.create({ name: 'datatable', options: { search: ' 관리 ', pageSize: '10' }, ids: {}, items: dtItems() });
  assert.deepEqual([o.getState().q, o.getState().text, o.getState().size], ['관리', ' 관리 ', 10]);
  const m = dtMake();
  m.send({ type: '$controlled', name: 'search', on: true });
  fire(m, 'search', 'input', ev(), info({ value: '관리' }));
  assert.deepEqual(m.takeRequests(), [], '치는 동안은 요청하지 않는다');
  assert.equal(m.props('search').attrs.value, '관리', '칸의 글자는 친 대로');
  m.takeEffects();
  m.send({ type: 'search-apply' });
  assert.deepEqual(m.takeRequests(), [{ name: 'search', value: '관리' }]);
  assert.deepEqual(m.takeEffects(), [], '거부하는 부모: 표·알림 그대로');
  assert.equal(m.getState().q, '');
  m.send({ type: '$control', name: 'search', value: '관리' });
  let fx = m.takeEffects();
  assert.deepEqual(views(fx)[0].order, ['r1', 'r4', 'r7', 'r10']);
  assert.deepEqual(said(fx), ['검색 결과 4건']);
  m.send({ type: '$control', name: 'search', value: '관리' });
  assert.deepEqual(views(m.takeEffects()), [], '되울림은 다시 그리지 않는다');
  // 코드로 바꾸면 칸 글자도 바뀐다
  m.send({ type: '$control', name: 'search', value: '' });
  fx = m.takeEffects();
  assert.equal(m.props('search').attrs.value, '');
  assert.deepEqual(said(fx), ['검색을 지웠습니다']);
  // 쪽당 개수
  m.send({ type: '$controlled', name: 'pageSize', on: true });
  fire(m, 'size', 'input', ev(), info({ value: '20' }));
  assert.deepEqual(m.takeRequests(), [{ name: 'pageSize', value: 20 }]);
  assert.deepEqual(m.takeEffects(), []);
  assert.equal(m.props('size').attrs.value, '5', '거부하면 select 값도 그대로');
  m.send({ type: '$control', name: 'pageSize', value: 20 });
  fx = m.takeEffects();
  assert.deepEqual(views(fx).map(v => [v.page, v.size, v.pages]), [[1, 20, 1]]);
  assert.deepEqual(said(fx), ['쪽당 20개']);
  m.send({ type: '$control', name: 'pageSize', value: '20' });
  assert.deepEqual(m.takeEffects(), [], '같은 값은 아무 일도 없다');
});

test('DataTable defaultPageSize: 행을 받기 전에 맞춘 쪽당 개수는 마크업 data-size 와 같다(page 사건·알림 없음). 받은 뒤 바꾸면 알린다', () => {
  for (const mode of ['', 'server']) {
    const m = dtSpec.create({ name: 'datatable', options: { mode, total: 37 }, ids: {}, items: dtItems() });
    m.connect();
    m.takeEffects();
    m.send({ type: '$control', name: 'pageSize', value: 5 });
    let fx = m.takeEffects();
    assert.equal(m.getState().size, 5);
    assert.deepEqual(said(fx), [], `${mode || 'client'}: 처음 맞추기는 읽어 주지 않는다`);
    assert.ok(!fx.some(f => f.name === 'cherrie-datatable:page'), `${mode || 'client'}: 처음 맞추기는 새 쪽을 청하지 않는다`);
    m.send({ type: 'rows', rows: dtRows(12) });
    m.takeEffects();
    m.send({ type: '$control', name: 'pageSize', value: 10 });
    fx = m.takeEffects();
    assert.deepEqual(said(fx), ['쪽당 10개'], `${mode || 'client'}: 받은 뒤에는 읽어 준다`);
    assert.equal(fx.some(f => f.name === 'cherrie-datatable:page'), mode === 'server', '서버 모드만 새 쪽을 청한다');
  }
});

test('DataTable 처음 값(default<값>): 행을 받기 전의 sort·search·page·selected 는 사건·알림 없이 상태만, 쪽은 행을 받은 뒤 범위로 자른다', () => {
  for (const mode of ['', 'server']) {
    const tag = mode || 'client';
    const m = dtSpec.create({ name: 'datatable', options: { mode, pageSize: 5, total: 37 }, ids: {}, items: dtItems() });
    m.connect();
    m.takeEffects();
    m.send({ type: '$control', name: 'sort', value: '-name' });
    m.send({ type: '$control', name: 'search', value: '' });
    m.send({ type: '$control', name: 'selected', value: ['r1'] });
    m.send({ type: '$control', name: 'page', value: 3 });
    const fx = m.takeEffects();
    assert.deepEqual(said(fx), [], `${tag}: 처음 값은 읽어 주지 않는다`);
    assert.deepEqual(fx.filter(f => f.type === 'emit' && !/:view$/.test(f.name)).map(f => f.name), [], `${tag}: 처음 값은 sort·search·page·select 사건을 내지 않는다(앱이 다시 불러오지 않게)`);
    assert.equal(dtSpec.controls.sort.get(m.getState()), '-name');
    assert.equal(dtSpec.controls.page.get(m.getState()), 3, `${tag}: 행을 받기 전에는 쪽을 자르지 않는다(defaultPage=3)`);
    m.send({ type: 'rows', rows: dtRows(37), opts: { total: 37 } });
    m.takeEffects();
    assert.equal(dtSpec.controls.page.get(m.getState()), 3, `${tag}: 행을 받은 뒤에도 범위 안이면 그 쪽`);
    // 받은 뒤 바꾸면 알린다
    m.send({ type: '$control', name: 'sort', value: 'name' });
    assert.ok(said(m.takeEffects()).length > 0, `${tag}: 행을 받은 뒤 바꾼 정렬은 알린다`);
  }
  // 범위 밖 쪽은 행을 받은 뒤 마지막 쪽으로
  const m = dtSpec.create({ name: 'datatable', options: { pageSize: 5 }, ids: {}, items: dtItems() });
  m.connect();
  m.send({ type: '$control', name: 'page', value: 99 });
  m.send({ type: 'rows', rows: dtRows(12) });
  assert.equal(dtSpec.controls.page.get(m.getState()), 3, '12행·쪽당 5 → 마지막 쪽 3');
});

test('DataTable 서버 모드: 요청 사건에 id 를 달고, setRows 의 opts.id 가 마지막 요청과 다르면(늦게 온 옛 응답) 버린다', () => {
  const m = dtSpec.create({ name: 'datatable', options: { mode: 'server', pageSize: 5, total: 37 }, ids: {}, items: dtItems() });
  m.connect();
  m.send({ type: 'rows', rows: dtRows(5), opts: { total: 37 } });
  m.takeEffects();
  const ids = [];
  const grab = () => m.takeEffects().filter(f => f.type === 'emit' && /:(search|sort|page|filter)$/.test(f.name)).map(f => f.detail.id);
  m.send({ type: '$control', name: 'search', value: '가' }); ids.push(...grab());
  m.send({ type: '$control', name: 'search', value: '나' }); ids.push(...grab());
  m.send({ type: '$control', name: 'sort', value: 'name' }); ids.push(...grab());
  m.send({ type: '$control', name: 'page', value: 2 }); ids.push(...grab());
  assert.equal(ids.length, 4, '요청 사건 넷');
  assert.ok(ids.every(Number.isInteger), `요청마다 정수 id(${ids})`);
  assert.equal(new Set(ids).size, 4, `요청마다 다른 id(${ids})`);
  const last = ids[3];
  m.send({ type: 'loading', on: true });
  m.takeEffects();
  // 옛 응답(첫 검색)이 늦게 온다: 버리고 불러오는 중을 그대로 둔다
  m.send({ type: 'rows', rows: dtRows(3), opts: { total: 3, id: ids[0] } });
  assert.equal(m.getState().loading, true, '옛 응답은 불러오는 중을 풀지 않는다');
  assert.equal(m.getState().total, 37, '옛 응답의 전체 수를 받지 않는다');
  assert.deepEqual(said(m.takeEffects()), [], '옛 응답은 읽어 주지 않는다');
  m.send({ type: 'rows', rows: dtRows(5), opts: { total: 12, page: 2, id: last } });
  assert.equal(m.getState().loading, false, '마지막 요청의 응답은 받는다');
  assert.equal(m.getState().total, 12);
  // id 를 주지 않은 응답은 늘 받는다(예전 꼴)
  m.send({ type: 'rows', rows: dtRows(2), opts: { total: 2 } });
  assert.equal(m.getState().total, 2, 'id 없는 응답은 받는다');
});

console.log(`\n${passed}개 통과${failed.length ? `, ${failed.length}개 실패` : ''}`);
if (failed.length) process.exitCode = 1;
