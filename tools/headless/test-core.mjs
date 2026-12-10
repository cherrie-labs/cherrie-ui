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
// 7단계 묶음 D(탐색·쪽 틀)
import { tabs as navTabs, accordion as navAccordion, stepper as navStepper, pagination as navPagination, sidebar as navSidebar, mobileMenu as navMobileMenu, topNav as navTopNav, scrollArea as navScrollArea } from '../../src/headless/core/index.js';
import { pageItems } from '../../src/headless/core/pagination.js';
import { appShell as navAppShell, specs as allSpecs } from '../../src/headless/core/index.js';
import { tableOfContents as navToc } from '../../src/headless/core/index.js';
import { frame as navFrame } from '../../src/headless/core/index.js';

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
  // 모든 부품 이름(명세 목록에서 뽑는다. 부품이 늘면 저절로 는다)과 카멜 꼴. 연결 층 React·Vue 도 본다
  const names = [...new Set(allSpecs.flatMap(sp => [sp.name, sp.name.replace(/-([a-z])/g, (_, c) => c.toUpperCase())]).concat(['listbox']))];
  assert.ok(names.includes('frame') && names.includes('toc') && names.includes('app-shell'), names.join());
  const nameRe = new RegExp(`["'\`](${names.join('|')})["'\`]`);
  for (const dir of ['src/headless/vanilla', 'src/headless/dom', 'src/headless/react', 'src/headless/vue']) {
    for (const f of fs.readdirSync(path.join(root, dir)).filter(n => n.endsWith('.js'))) {
      const src = fs.readFileSync(path.join(root, dir, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
      assert.doesNotMatch(src, nameRe, `${dir}/${f}: 부품 이름 문자열(대문자 태그 이름 DIALOG 비교는 네이티브 요소 검사라 뺀다)`);
      // React·Vue 는 디자인 묶음이 준 클래스를 VNode 의 className 으로 옮기므로 클래스 검사는 바닐라·DOM 에만
      if (!/react|vue/.test(dir)) assert.doesNotMatch(src, /classList\s*\.\s*(contains|add|remove|toggle)|className|getAttribute\(\s*["']class/, `${dir}/${f}: 클래스 읽기·쓰기`);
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

/* ── 7단계 묶음 D(탐색·쪽 틀) ── */
const tabsInit = (over = {}) => ({
  name: 'tabs', options: { variant: 'line' }, ids: {},
  items: {
    tab: [
      { key: 'a', id: 't1', controls: 'p1', selected: true },
      { key: 'b', id: 't2', controls: 'p2' },
      { key: 'c', id: 't3', controls: 'p3', disabled: true },
      { key: 'd', id: 't4', controls: 'p4' }
    ],
    panel: [{ key: 'x1', id: 'p1' }, { key: 'x2', id: 'p2' }, { key: 'x3', id: 'p3' }, { key: 'x4', id: 'p4' }]
  },
  ...over
});

test('Tabs: 고른 탭만 aria-selected·tabindex 0, 패널은 고른 것만 보이고 aria-labelledby', () => {
  const m = navTabs.create(tabsInit());
  assert.equal(m.props('tab', 'a').attrs['aria-selected'], 'true');
  assert.equal(m.props('tab', 'b').attrs['aria-selected'], 'false');
  assert.equal(m.props('tab', 'a').attrs.tabindex, '0');
  assert.equal(m.props('tab', 'b').attrs.tabindex, '-1');
  assert.equal(m.props('panel', 'x1').attrs.hidden, false);
  assert.equal(m.props('panel', 'x1').attrs['aria-labelledby'], 't1');
  assert.equal(m.props('panel', 'x2').attrs.hidden, true);
});

test('Tabs: 화살표는 꺼진 탭을 건너뛰고 감아 돌며 초점·change, Home·End', () => {
  const m = navTabs.create(tabsInit());
  m.takeEffects();
  m.send({ type: 'key', key: 'b', which: 'ArrowRight' });
  assert.equal(m.getState().selected, 'd');
  const fx = m.takeEffects();
  assert.ok(types(fx).includes('focus'));
  assert.equal(fx.find(f => f.type === 'emit').name, 'cherrie-tabs:change');
  m.send({ type: 'key', key: 'd', which: 'ArrowRight' });
  assert.equal(m.getState().selected, 'a');
  m.send({ type: 'key', key: 'a', which: 'ArrowLeft' });
  assert.equal(m.getState().selected, 'd');
  m.send({ type: 'key', key: 'd', which: 'Home' });
  assert.equal(m.getState().selected, 'a');
  m.send({ type: 'key', key: 'a', which: 'End' });
  assert.equal(m.getState().selected, 'd');
  m.send({ type: 'click', key: 'c' });
  assert.equal(m.getState().selected, 'd');
});

test('Tabs: 표시줄은 재어 둔다 — 선형은 좌우 안쪽 여백(-4)을 빼고 분할 단추는 탭 끝에서 끝까지', () => {
  const box = { offsetLeft: 100, offsetWidth: 80, css: { 'padding-left': '12px', 'padding-right': '12px' } };
  const line = navTabs.create(tabsInit());
  line.send({ type: 'measured', animate: false, boxes: [box] });
  assert.deepEqual(line.getState().bar, { x: 108, w: 64 });
  assert.equal(line.props('list').attrs['data-ready'], false);
  assert.ok(types(line.takeEffects()).includes('timer'));
  line.send({ type: 'ready' });
  assert.equal(line.props('list').attrs['data-ready'], true);
  const seg = navTabs.create(tabsInit({ options: { variant: 'segmented' } }));
  seg.send({ type: 'measured', animate: true, boxes: [box] });
  assert.deepEqual(seg.getState().bar, { x: 100, w: 80 });
});

test('Tabs: 목록이 가로로 넘치면 data-overflow-start·end(옛 00-core 의 넘침 표시를 코어로 옮김)', () => {
  const m = navTabs.create(tabsInit());
  m.send({ type: 'list-scroll', scroll: { scrollLeft: 0, scrollWidth: 300, clientWidth: 200 } });
  assert.equal(m.props('list').attrs['data-overflow-start'], false);
  assert.equal(m.props('list').attrs['data-overflow-end'], true);
  m.send({ type: 'list-scroll', scroll: { scrollLeft: 100, scrollWidth: 300, clientWidth: 200 } });
  assert.equal(m.props('list').attrs['data-overflow-start'], true);
  assert.equal(m.props('list').attrs['data-overflow-end'], false);
  m.send({ type: 'list-measured', boxes: [{ scrollLeft: 0, scrollWidth: 205, clientWidth: 200 }] });
  assert.equal(m.props('list').attrs['data-overflow-start'], false);
  assert.equal(m.props('list').attrs['data-overflow-end'], false);
});

test('Tabs: 앱이 aria-selected 를 바꾸면($items) 그 탭을 고른 것으로 받는다', () => {
  const m = navTabs.create(tabsInit());
  const items = tabsInit().items.tab.map(t => ({ ...t, selected: t.key === 'b' }));
  m.send({ type: '$items', part: 'tab', items });
  assert.equal(m.getState().selected, 'b');
  assert.equal(m.props('panel', 'x2').attrs.hidden, false);
});

test('Accordion: details 의 open 을 data-open 으로 비추고 toggle(index) 로 여닫는다', () => {
  const m = navAccordion.create({ name: 'accordion', options: {}, ids: {}, items: { item: [{ key: 'i1', open: true }, { key: 'i2' }] } });
  assert.equal(m.props('item', 'i1').attrs['data-open'], true);
  assert.equal(m.props('item', 'i2').attrs['data-open'], false);
  m.api.toggle(1);
  assert.equal(m.props('item', 'i2').attrs.open, true);
  m.api.toggle(1, false);
  assert.equal(m.props('item', 'i2').attrs.open, false);
});

test('Accordion: 머리를 누르면 브라우저 기본 열기를 막고 코어가 연다', () => {
  const m = navAccordion.create({ name: 'accordion', options: {}, ids: {}, items: { item: [{ key: 'i1' }, { key: 'i2' }] } });
  const e = fire(m, 'item', 'click', ev(), info({ targetParts: ['trigger', 'item'] }), 'i1');
  assert.equal(e.prevented, true);
  assert.equal(m.props('item', 'i1').attrs.open, true);
  const inside = fire(m, 'item', 'click', ev(), info({ targetParts: ['item'] }), 'i1');
  assert.equal(inside.prevented, false);
});

test('Accordion 제어 value: 누르기·toggle() 은 요청만, 브라우저가 연 것(사실)은 따르고 연결 층이 되돌린다', () => {
  const m = navAccordion.create({ name: 'accordion', options: {}, ids: {}, items: { item: [{ key: 'i1', value: 'a' }, { key: 'i2', value: 'b' }] } });
  m.send({ type: '$controlled', name: 'value', on: true });
  m.send({ type: '$control', name: 'value', value: 'a' });
  assert.equal(m.props('item', 'i1').attrs.open, true);
  m.api.toggle(1);
  assert.equal(m.props('item', 'i2').attrs.open, false);
  assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 'a b' }]);
  fire(m, 'item', 'click', ev(), info({ targetParts: ['trigger'] }), 'i1');
  assert.equal(m.props('item', 'i1').attrs.open, true);
  assert.deepEqual(m.takeRequests(), [{ name: 'value', value: '' }]);
  fire(m, 'item', 'toggle', ev({ newState: 'open' }), info(), 'i2');
  assert.equal(m.props('item', 'i2').attrs.open, true);
});

test('Accordion: 절을 읽기 전에 온 기본값(defaultValue)은 절을 읽을 때 연다', () => {
  const m = navAccordion.create({ name: 'accordion', options: {}, ids: {}, items: {} });
  m.send({ type: '$control', name: 'value', value: ['b'] });
  m.send({ type: '$items', part: 'item', items: [{ key: 'i1', value: 'a' }, { key: 'i2', value: 'b' }] });
  assert.equal(m.props('item', 'i2').attrs.open, true);
  assert.equal(m.props('item', 'i1').attrs.open, false);
});

test('Stepper: 앞은 끝남, 지금은 aria-current=step, 뒤는 예정. 낭독 글자를 채운다', () => {
  const m = navStepper.create({ name: 'stepper', options: {}, ids: {}, items: { step: [{ key: 's1' }, { key: 's2', current: true }, { key: 's3' }], status: [{ key: 'a' }, { key: 'b' }, { key: 'c' }] } });
  assert.equal(m.props('root').attrs['data-step'], '1');
  assert.equal(m.props('step', 's1').attrs['data-status'], 'done');
  assert.equal(m.props('step', 's2').attrs['aria-current'], 'step');
  assert.equal(m.props('step', 's2').attrs['data-current'], true);
  assert.equal(m.props('step', 's3').attrs['aria-current'], null);
  assert.deepEqual(m.children('status', 'a'), [' (완료)']);
  m.api.set(3);
  assert.equal(m.api.get(), 3);
  assert.equal(m.props('step', 's3').attrs['data-status'], 'done');
  assert.equal(m.takeEffects().find(f => f.type === 'emit').detail.index, 3);
  m.api.set(99);
  assert.equal(m.api.get(), 3);
});

/* 반대 검토(PR #106) 1·2·6: 제어 값의 요청-승인. 막힌 사용자 전이의 효과(초점·알림)는 요청과 함께 기억했다가
   부모가 그 값을 승인하면 실행하고, 거부하거나 다른 값을 주면 버린다. 부모가 정한 값과 기본값은 알리지 않는다 */
test('제어 Tabs: 화살표는 요청만 하고, 부모가 승인하면 그때 새 탭으로 초점과 change', () => {
  const m = navTabs.create(tabsInit());
  m.send({ type: '$controlled', name: 'value', on: true });
  m.takeEffects();
  m.send({ type: 'key', key: 'a', which: 'ArrowRight' });
  assert.equal(m.getState().selected, 'a', '제어 중이면 사용자 조작으로 바뀌지 않는다');
  assert.deepEqual(m.takeEffects(), [], '승인 전에는 효과가 없다');
  assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 't2' }]);
  m.send({ type: '$control', name: 'value', value: 't2' });
  assert.equal(m.getState().selected, 'b');
  const fx = m.takeEffects();
  assert.deepEqual(fx.find(f => f.type === 'focus').target, { $part: 'tab', key: 'b' }, '승인되면 요청한 탭으로 초점');
  assert.equal(fx.filter(f => f.type === 'emit').length, 1, 'change 는 한 번');
});

test('제어 Tabs: 부모가 거부하거나 다른 값을 주면 기억한 효과를 버린다', () => {
  const m = navTabs.create(tabsInit());
  m.send({ type: '$controlled', name: 'value', on: true });
  m.takeEffects();
  m.send({ type: 'key', key: 'a', which: 'ArrowRight' });
  m.takeRequests();
  // 다른 값(t4)을 정했다: 초점은 옮기지 않고 알리지도 않는다
  m.send({ type: '$control', name: 'value', value: 't4' });
  let fx = m.takeEffects();
  assert.equal(m.getState().selected, 'd');
  assert.ok(!fx.some(f => f.type === 'focus') && !fx.some(f => f.type === 'emit'), JSON.stringify(fx));
  // 거부(부모가 그대로 둠) 뒤 다른 조작이 오면 기억은 버려진다: 나중에 부모가 그 값을 정해도 초점이 튀지 않는다
  m.send({ type: 'key', key: 'd', which: 'ArrowLeft' });
  m.send({ type: 'click', key: 'd' });
  m.send({ type: '$control', name: 'value', value: 't2' });
  fx = m.takeEffects();
  assert.ok(!fx.some(f => f.type === 'focus'), '낡은 요청의 초점은 실행하지 않는다');
});

test('Tabs: 부모가 정한 값과 기본값($control)은 change 를 내지 않는다', () => {
  const m = navTabs.create(tabsInit());
  m.takeEffects();
  m.send({ type: '$control', name: 'value', value: 't2' });
  assert.equal(m.getState().selected, 'b');
  assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 0);
  m.api.select('t4');
  assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 1, '코드로 고른 select() 는 알린다');
});

test('제어 Pagination: 「다음」 승인 뒤 초점은 쪽 번호가 아니라 「다음」에 남는다', () => {
  const m = navPagination.create({ name: 'pagination', options: { total: 12, page: 3 }, ids: { root: 'pg' }, items: {} });
  m.send({ type: '$controlled', name: 'page', on: true });
  m.takeEffects();
  m.send({ type: 'go', key: 'next' });
  assert.equal(m.getState().page, 3);
  assert.deepEqual(m.takeEffects(), []);
  assert.deepEqual(m.takeRequests(), [{ name: 'page', value: 4 }]);
  m.send({ type: '$control', name: 'page', value: 4 });
  const focus = m.takeEffects().filter(f => f.type === 'focus');
  assert.ok(focus.length && String(focus[focus.length - 1].target.key).endsWith('-next'), JSON.stringify(focus));
});

test('Stepper: 앱이 aria-current="step" 을 옮기면($items) 그 단계를 지금으로 받는다(반대 검토 4)', () => {
  const m = navStepper.create({ name: 'stepper', options: { step: 0 }, ids: {}, items: { step: [{ key: 'a', current: true }, { key: 'b' }, { key: 'c' }] } });
  assert.equal(m.getState().index, 0);
  m.takeEffects();
  m.send({ type: '$items', part: 'step', items: [{ key: 'a' }, { key: 'b' }, { key: 'c', current: true }] });
  assert.equal(m.getState().index, 2);
  assert.equal(m.props('step', 'c').attrs['aria-current'], 'step');
  assert.equal(m.props('step', 'a').attrs['data-status'], 'done');
  // 코어가 적은 표시가 남은 채 새 단계에 더한 경우: 새로 옮긴 쪽
  m.send({ type: '$items', part: 'step', items: [{ key: 'a' }, { key: 'b', current: true }, { key: 'c', current: true }] });
  assert.equal(m.getState().index, 1);
  assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 0, '마크업을 따른 것은 알리지 않는다');
});

test('Pagination: 쪽 묶음은 1·끝과 지금 앞뒤, 사이는 null(…)', () => {
  assert.deepEqual(pageItems(5, 3), [1, 2, 3, 4, 5]);
  assert.deepEqual(pageItems(12, 6), [1, null, 5, 6, 7, null, 12]);
  assert.deepEqual(pageItems(12, 1), [1, 2, 3, 4, null, 12]);
});

test('Pagination: 쪽을 누르면 change·초점(사라진 단추 대비 orBody), 끝 쪽에서 다음은 꺼진다', () => {
  const m = navPagination.create({ name: 'pagination', options: { total: 12, page: 1 }, ids: { root: 'pg' }, items: {} });
  m.send({ type: 'go', key: 12 });
  const fx = m.takeEffects();
  const focus = fx.find(f => f.type === 'focus');
  assert.equal(focus.orBody, true);
  assert.equal(fx.find(f => f.type === 'emit').detail.page, 12);
  assert.equal(m.props('root').attrs['data-page'], '12');
  const kids = JSON.stringify(m.children('root'));
  assert.ok(kids.includes('"data-cherrie-part":"next"'));
  m.send({ type: 'go', key: 'next' });
  assert.equal(m.getState().page, 12);
});

test('Pagination: set 은 쪽을 당기고, 조용한 set 과 $options 는 이벤트도 초점 당김도 없다(orBody 없음)', () => {
  const m = navPagination.create({ name: 'pagination', options: { total: 12, page: 5 }, ids: {}, items: {} });
  m.api.set({ total: 3 });
  assert.equal(m.getState().page, 3);
  const fx = m.takeEffects();
  assert.equal(fx.find(f => f.type === 'emit').detail.page, 3);
  assert.ok(!fx.find(f => f.type === 'focus').orBody);
  m.send({ type: '$options', options: { total: 1 } });
  assert.equal(m.props('root').attrs.hidden, true);
  assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 0);
});

test('Pagination: data-page 는 값이 바뀔 때만 따른다(먼저 온 defaultPage 를 옛 문서 값으로 되돌리지 않는다)', () => {
  const m = navPagination.create({ name: 'pagination', options: { total: 12 }, ids: {}, items: {} });
  m.send({ type: '$control', name: 'page', value: 5 });
  m.send({ type: '$options', options: { total: 12, page: '1' } });
  assert.equal(m.getState().page, 5);
  const r = navPagination.create({ name: 'pagination', options: { total: 12, page: 1 }, ids: {}, items: {} });
  r.send({ type: '$control', name: 'page', value: 5 });
  r.send({ type: '$options', options: { total: 12, page: '1' } });
  assert.equal(r.getState().page, 5);
  r.send({ type: '$options', options: { total: 12, page: '8' } });
  assert.equal(r.getState().page, 8);
});

test('Sidebar: aria-current 를 data-current 로 비추고, data-select 일 때만 눌러 고른다', () => {
  const init = select => ({ name: 'sidebar', options: { select }, ids: {}, items: {
    item: [{ key: 'a', current: 'page' }, { key: 'b' }],
    toggle: [{ key: 't', controls: 'sub', expanded: true }],
    sub: [{ key: 's', id: 'sub' }]
  } });
  const off = navSidebar.create(init(false));
  const e1 = fire(off, 'item', 'click', ev(), info(), 'b');
  assert.equal(e1.prevented, false);
  assert.equal(off.props('item', 'a').attrs['aria-current'], 'page');
  const on = navSidebar.create(init(true));
  const e2 = fire(on, 'item', 'click', ev(), info(), 'b');
  assert.equal(e2.prevented, true);
  assert.equal(on.props('item', 'b').attrs['aria-current'], 'page');
  assert.equal(on.props('item', 'b').attrs['data-current'], true);
  assert.equal(on.props('item', 'a').attrs['aria-current'], null);
  assert.equal(on.takeEffects().find(f => f.type === 'emit').name, 'cherrie-sidebar:select');
  assert.equal(on.props('sub', 's').attrs.hidden, false);
  fire(on, 'toggle', 'click', ev(), info(), 't');
  assert.equal(on.props('toggle', 't').attrs['aria-expanded'], 'false');
  assert.equal(on.props('toggle', 't').attrs['data-expanded'], false);
  assert.equal(on.props('sub', 's').attrs.hidden, true);
});

test('Sidebar 맞추기: 같은 data-cherrie-sync 이름의 막대끼리 고른 순번을 맞추고, 받은 쪽은 알림을 내지 않는다', () => {
  const mk = (shared, sync) => navSidebar.create({ name: 'sidebar', options: { select: true, sync }, ids: {}, shared, items: { item: [{ key: 'a', current: 'page' }, { key: 'b' }, { key: 'c' }] } });
  const shared = sharedScope();
  const desk = mk(shared, 'main'), drawerNav = mk(shared, 'main'), other = mk(shared, 'other'), none = mk(shared, undefined);
  [desk, drawerNav, other, none].forEach(x => x.connect());
  fire(desk, 'item', 'click', ev(), info(), 'c');
  assert.equal(drawerNav.props('item', 'c').attrs['aria-current'], 'page');
  assert.equal(drawerNav.props('item', 'a').attrs['aria-current'], null);
  assert.equal(drawerNav.takeEffects().filter(f => f.type === 'emit').length, 0);
  assert.equal(other.props('item', 'c').attrs['aria-current'], null);
  assert.equal(none.props('item', 'c').attrs['aria-current'], null);
  // 서랍 쪽에서 고르면 데스크톱 쪽이 따라온다
  fire(drawerNav, 'item', 'click', ev(), info(), 'b');
  assert.equal(desk.props('item', 'b').attrs['aria-current'], 'page');
  // 연결 층이 다르면(저장소가 다르면) 맞추지 않는다
  const far = mk(sharedScope(), 'main'); far.connect();
  fire(desk, 'item', 'click', ev(), info(), 'a');
  assert.equal(far.props('item', 'a').attrs['aria-current'], 'page');
  assert.equal(far.props('item', 'b').attrs['aria-current'], null);
  fire(far, 'item', 'click', ev(), info(), 'c');
  assert.equal(desk.props('item', 'a').attrs['aria-current'], 'page');
});

test('AppShell: 상세 칸을 단추로 열면 제목에 초점·data-entering, 칸 안 닫기·Esc 로 닫으면 연 단추로 초점', () => {
  const m = navAppShell.create({ name: 'app-shell', options: {}, ids: {}, items: { toggle: [{ key: 't', target: 'det' }], detail: [{ key: 'd', id: 'det', hidden: true }] } });
  assert.equal(m.props('detail', 'd').attrs.hidden, true);
  assert.equal(m.props('toggle', 't').attrs['aria-expanded'], 'false');
  fire(m, 'toggle', 'click', ev(), info(), 't');
  assert.equal(m.props('detail', 'd').attrs.hidden, false);
  assert.equal(m.props('detail', 'd').attrs['data-entering'], true);
  assert.equal(m.props('toggle', 't').attrs['aria-expanded'], 'true');
  const fx = m.takeEffects();
  // 제목으로 옮기기 전에 지금 초점을 기억한다
  assert.deepEqual(types(fx), ['remember-focus', 'focus-initial', 'exit', 'emit']);
  assert.equal(fx[0].id, 'app-shell:detail:det');
  assert.equal(fx[3].name, 'cherrie-app-shell:detail-open');
  m.send(fx[2].then);
  assert.equal(m.props('detail', 'd').attrs['data-entering'], false);
  // 칸 안의 다른 곳을 누르면 그대로
  fire(m, 'detail', 'click', ev(), info({ targetParts: ['detail'] }), 'd');
  assert.equal(m.props('detail', 'd').attrs.hidden, false);
  const esc = fire(m, 'detail', 'keydown', ev({ key: 'Escape' }), info(), 'd');
  assert.equal(esc.prevented, true);
  assert.equal(m.props('detail', 'd').attrs.hidden, true);
  const back = m.takeEffects();
  // 단추로 열었으면 그 단추로
  assert.deepEqual(back[0], { type: 'restore-focus', id: 'app-shell:detail:det', prefer: { $part: 'toggle', key: 't' } });
  fire(m, 'toggle', 'click', ev(), info(), 't');
  fire(m, 'detail', 'click', ev(), info({ targetParts: ['detailClose', 'detail'] }), 'd');
  assert.equal(m.props('detail', 'd').attrs.hidden, true);
});

test('AppShell: API 로 연 상세 칸은 닫을 때 opener(id), 없으면 열 때 초점이 있던 요소로 돌아간다(옛 openers 기억)', () => {
  const m = navAppShell.create({ name: 'app-shell', options: {}, ids: {}, items: { toggle: [{ key: 't', target: 'det' }], detail: [{ key: 'd', id: 'det', hidden: true }] } });
  m.api.openDetail('det', 'row-3');
  assert.equal(m.takeEffects()[0].type, 'remember-focus');
  m.api.closeDetail('det');
  assert.deepEqual(m.takeEffects()[0], { type: 'restore-focus', id: 'app-shell:detail:det', prefer: { $part: 'root', key: 'row-3' } });
  // opener 없이 열었으면 기억한 요소로(prefer 없음). 앞서 단추로 연 기록도 남기지 않는다
  fire(m, 'toggle', 'click', ev(), info(), 't');
  fire(m, 'toggle', 'click', ev(), info(), 't');
  m.takeEffects();
  m.api.openDetail('det');
  m.takeEffects();
  m.api.closeDetail('det');
  assert.deepEqual(m.takeEffects()[0], { type: 'restore-focus', id: 'app-shell:detail:det' });
});

test('AppShell: 서랍 안 링크를 누르면 서랍 쌓임의 맨 위 단에 닫기를 부탁한다', () => {
  const shared = sharedScope();
  const d = drawer.create({ ...dlgInit({ name: 'drawer', label: '주 메뉴' }), options: { variant: 'drawer' }, shared });
  d.connect();
  const m = navAppShell.create({ name: 'app-shell', options: {}, ids: {}, items: { drawerLink: [{ key: 'l' }] }, shared });
  d.api.open(); d.takeEffects();
  assert.equal(d.props('root').attrs['data-open'], true);
  fire(m, 'drawerLink', 'click', ev(), info(), 'l');
  assert.equal(d.props('root').attrs['data-closing'], true);
  // 서랍이 없으면 아무 일도 없다
  const lone = navAppShell.create({ name: 'app-shell', options: {}, ids: {}, items: { drawerLink: [{ key: 'l' }] }, shared: sharedScope() });
  fire(lone, 'drawerLink', 'click', ev(), info(), 'l');
});

const tocMachine = (options = {}) => navToc.create({ name: 'toc', options, ids: {}, label: '이 쪽 목차', items: {
  link: [{ key: 'a', href: '#s-a', text: '첫 절' }, { key: 'b', href: '#s-b', text: '둘째 절' }, { key: 'c', href: '#s-c', text: '셋째 절' }],
  target: [{ key: 't1', id: 's-a' }, { key: 't2', id: 's-b' }, { key: 't3', id: 's-c' }]
} });
const box = (top, margin = '0px') => ({ rect: { top }, css: { 'scroll-margin-top': margin } });
const scrollAt = (scrollTop, extra = {}) => ({ window: false, top: 0, scrollPaddingTop: 0, scrollTop, clientHeight: 300, scrollHeight: 1000, ...extra });

test('TableOfContents: 기준선(scroll-padding-top + 8 + 절의 scroll-margin-top)을 지난 마지막 절의 링크가 지금 자리다', () => {
  const m = tocMachine();
  m.send({ type: 'scroll', scroll: scrollAt(100, { scrollPaddingTop: 16 }) });
  assert.equal(m.takeEffects().find(f => f.type === 'measure').css[0], 'scroll-margin-top');
  // 기준선 24. 둘째 절은 40 이지만 scroll-margin-top 24 를 더하면 48 안이라 지났다
  m.send({ type: 'targets', boxes: [box(-50), box(40, '24px'), box(200)] });
  assert.equal(m.props('link', 'b').attrs['aria-current'], 'location');
  assert.equal(m.props('link', 'a').attrs['aria-current'], null);
  const fx = m.takeEffects();
  assert.equal(fx.find(f => f.type === 'emit').name, 'cherrie-toc:change');
  assert.equal(fx.find(f => f.type === 'emit').detail.id, 's-b');
  // 끝까지 내려오면 화면 안에 든 마지막 절
  m.send({ type: 'scroll', scroll: scrollAt(700) });
  m.send({ type: 'targets', boxes: [box(-500), box(-300), box(250)] });
  assert.equal(m.props('link', 'c').attrs['aria-current'], 'location');
  // 아무 절도 지나지 않았으면 첫 절
  m.send({ type: 'scroll', scroll: scrollAt(0) });
  m.send({ type: 'targets', boxes: [box(100), box(400), box(800)] });
  assert.equal(m.props('link', 'a').attrs['aria-current'], 'location');
});

test('TableOfContents: 크기가 바뀌면 스크롤 지켜보기를 다시 걸어 그때의 스크롤 상태로 다시 고른다', () => {
  const m = tocMachine();
  m.send({ type: 'watch' });
  m.takeEffects();
  m.send({ type: 'resized' });
  const fx = m.takeEffects();
  // 옛 스크립트처럼 그 자리의 값(보이는 높이·끝 닿음)을 다시 읽는다. 걸어 둔 처음 값을 그대로 쓰지 않는다
  assert.ok(fx.some(f => f.type === 'observe' && f.id === 'scroll' && f.on === 'scroll'));
  assert.ok(fx.some(f => f.type === 'measure' && f.css[0] === '--_folded'));
});

test('TableOfContents: build 는 목록을 VNode 로 내고(level 3 은 앞 항목의 하위 목록), 링크 이름의 낙타 표기 경계에 <wbr>', () => {
  const m = tocMachine();
  m.takeEffects();
  m.api.build([{ id: 'a b', label: 'useState', level: 2 }, { id: 'c', label: 'getElementById', level: 3 }, { id: 'd', label: '정리', level: 2 }, { id: '', label: '빈 id' }]);
  const kids = m.children('list');
  assert.equal(kids.length, 2);
  const [first, second] = kids;
  const a = first.children[0];
  assert.equal(a.attrs.href, '#a%20b');
  assert.equal(a.attrs['data-cherrie-part'], 'link');
  assert.deepEqual(a.children, ['use', { tag: 'wbr', key: 'w1' }, 'State']);
  const sub = first.children[1];
  assert.equal(sub.tag, 'ol');
  assert.equal(sub.attrs['data-cherrie-part'], 'sublist');
  assert.deepEqual(sub.children[0].children[0].children, ['get', { tag: 'wbr', key: 'w1' }, 'Element', { tag: 'wbr', key: 'w2' }, 'By', { tag: 'wbr', key: 'w3' }, 'Id']);
  assert.deepEqual(second.children[0].children, ['정리']);
  // 만든 링크로 지금 절을 고른다
  m.send({ type: 'scroll', scroll: scrollAt(100) });
  m.send({ type: 'targets', boxes: [box(-50), box(5), box(400)] });
  assert.equal(m.children('list')[0].children[1].children[0].children[0].attrs['aria-current'], 'location');
  // 마크업 목록(build 없음)은 건드리지 않는다
  assert.equal(tocMachine().children('list'), undefined);
});

test('TableOfContents: 마크업 링크는 글자만 든 것만 <wbr> 을 넣고, fromHeadings 는 read-headings 로 읽어 build 한다', () => {
  const m = navToc.create({ name: 'toc', options: {}, ids: {}, label: '', items: {
    link: [{ key: 'p', href: '#p', text: 'fromHeadings', elements: 0 }, { key: 'i', href: '#i', text: 'withIcon', elements: 1 }, { key: 'k', href: '#k', text: '한글', elements: 0 }]
  } });
  assert.deepEqual(m.children('link', 'p'), ['from', { tag: 'wbr', key: 'w1' }, 'Headings']);
  assert.equal(m.children('link', 'i'), undefined);
  assert.equal(m.children('link', 'k'), undefined);
  m.takeEffects();
  m.api.fromHeadings('view', 'h2[id]');
  const fx = m.takeEffects().find(f => f.type === 'read-headings');
  assert.deepEqual(fx.within, { $part: 'root', key: 'view' });
  assert.equal(fx.selector, 'h2[id]');
  m.send({ ...fx.then, items: [{ id: 'x', label: '첫 절', level: 2 }] });
  assert.equal(m.children('list').length, 1);
});

test('TableOfContents: 뿌리에 이름이 없으면 「이 쪽 목차」를 달고, 작성자가 다른 이름을 주면 그만 단다', () => {
  const m = navToc.create({ name: 'toc', options: {}, ids: {}, label: '', items: {} });
  assert.equal(m.props('root').attrs['aria-label'], '이 쪽 목차');
  // 연결 층이 단 이름을 다시 읽어 와도 그대로
  m.send({ type: '$label', label: '이 쪽 목차' });
  assert.equal(m.props('root').attrs['aria-label'], '이 쪽 목차');
  m.send({ type: '$label', label: '이 글 목차' });
  assert.equal(m.props('root').attrs['aria-label'], undefined);
  const named = navToc.create({ name: 'toc', options: {}, ids: {}, label: '문서 목차', items: {} });
  assert.equal(named.props('root').attrs['aria-label'], undefined);
});

test('TableOfContents: data-offset 을 주면 그 값이 기준선이고 절의 scroll-margin-top 은 더하지 않는다', () => {
  const m = tocMachine({ offset: 24 });
  m.send({ type: 'scroll', scroll: scrollAt(100, { scrollPaddingTop: 200 }) });
  m.send({ type: 'targets', boxes: [box(-50), box(40, '24px'), box(200)] });
  assert.equal(m.props('link', 'a').attrs['aria-current'], 'location');
});

test('TableOfContents: 접힘은 --_folded 나 폭 질의로, 접히면 단추가 펴고 Esc 는 접고 단추로, 접힘이 풀리면 펼침도 푼다', () => {
  const m = tocMachine({ fold: 1024 });
  m.send({ type: 'watch' });
  const watch = m.takeEffects();
  assert.equal(watch.find(f => f.on === 'media').query, '(max-width: 1023.98px)');
  m.send({ type: 'fold-css', boxes: [{ css: { '--_folded': '1' } }] });
  assert.equal(m.props('root').attrs['data-folded'], true);
  fire(m, 'toggle', 'click');
  assert.equal(m.props('root').attrs['data-open'], true);
  assert.equal(m.props('toggle').attrs['aria-expanded'], 'true');
  fire(m, 'root', 'keydown', ev({ key: 'Escape' }));
  assert.equal(m.props('root').attrs['data-open'], false);
  assert.deepEqual(m.takeEffects().find(f => f.type === 'focus'), { type: 'focus', target: { $part: 'toggle' } });
  m.api.open();
  m.send({ type: 'fold-css', boxes: [{ css: { '--_folded': '0' } }] });
  assert.equal(m.props('root').attrs['data-folded'], false);
  assert.equal(m.props('root').attrs['data-open'], false);
  m.send({ type: 'media', matches: true });
  assert.equal(m.props('root').attrs['data-folded'], true);
  m.api.open();
  fire(m, 'link', 'click', ev(), info(), 'b');
  assert.equal(m.props('root').attrs['data-open'], false);
});

test('Frame: 서랍이 열리면 다른 영역을 inert, 닫히기 직전(beforetoggle)에 먼저 풀고, 틀이 넓어지면 서랍을 닫는다', () => {
  const m = navFrame.create({ name: 'frame', options: {}, ids: {}, items: {
    region: [{ key: 'h', region: 'head' }, { key: 'n', region: 'nav', popover: true, id: 'nav' }, { key: 'm', region: 'main' }],
    opener: [{ key: 'o', target: 'nav' }]
  } });
  fire(m, 'region', 'toggle', ev({ newState: 'open' }), info(), 'n');
  assert.equal(m.props('region', 'h').attrs.inert, true);
  assert.equal(m.props('region', 'n').attrs.inert, false);
  const opened = m.takeEffects();
  assert.equal(opened[0].type, 'focus-initial');
  // 열린 동안 Tab 을 서랍 안에 가둔다
  assert.deepEqual(opened[1], { type: 'observe', id: 'tab-loop', on: 'tab-loop', target: { $part: 'region', key: 'n' } });
  // 넓어지면(768 이상) 닫기
  m.send({ type: 'width', boxes: [{ clientWidth: 900 }] });
  assert.deepEqual(m.takeEffects(), [{ type: 'hide-popover', target: { $part: 'region', key: 'n' } }]);
  fire(m, 'region', 'beforetoggle', ev({ newState: 'closed' }), info(), 'n');
  assert.equal(m.props('region', 'h').attrs.inert, false);
  fire(m, 'region', 'toggle', ev({ newState: 'closed' }), info(), 'n');
  assert.deepEqual(m.takeEffects(), [{ type: 'unobserve', id: 'tab-loop' }, { type: 'focus', target: { $part: 'opener', key: 'o' }, onlyIfFocusIn: [{ $part: 'region', key: 'n' }], orBody: true }]);
});

test('Frame: 칸 바꾸기 단추는 data-view 를 바꾸고, 건너뛰기 링크는 대상 칸이 숨었을 때만 막고 보이는 swap 칸으로', () => {
  const m = navFrame.create({ name: 'frame', options: {}, ids: {}, items: {
    region: [{ key: 's', region: 'sub', fold: 'swap' }, { key: 'm', region: 'main', id: 'main' }],
    view: [{ key: 'v', view: 'main' }], skip: [{ key: 'k', href: '#main' }]
  } });
  m.send({ type: 'regions-measured', boxes: [{ css: { display: 'block' }, rect: { width: 400 } }, { css: { display: 'none' }, rect: { width: 0 } }] });
  const e1 = fire(m, 'skip', 'click', ev(), info(), 'k');
  assert.equal(e1.prevented, true);
  const jump = m.takeEffects()[0];
  assert.equal(jump.fallback.key, 's');
  // 제목은 미리 tabindex 를 받지 않고, 초점을 옮길 때만 받는다(옛 동작)
  assert.equal(m.props('heading', 'x').attrs.tabindex, undefined);
  assert.ok(jump.strategies.every(st => st.makeFocusable === true));
  fire(m, 'view', 'click', ev(), info(), 'v');
  assert.equal(m.props('root').attrs['data-view'], 'main');
  m.send({ type: 'regions-measured', boxes: [{ css: { display: 'none' }, rect: { width: 0 } }, { css: { display: 'block' }, rect: { width: 400 } }] });
  const e2 = fire(m, 'skip', 'click', ev(), info(), 'k');
  assert.equal(e2.prevented, false);
});

test('MobileMenu: 대화상자 코어를 쓰고, 여는 단추에 aria-expanded, 첫 초점은 링크, 링크를 누르면 닫는다', () => {
  const m = navMobileMenu.create({ name: 'mobile-menu', options: { variant: 'dialog', alert: false }, ids: {}, items: { opener: [{ key: 'o' }], link: [{ key: 'l1' }] }, label: '메뉴' });
  assert.equal(m.props('opener', 'o').attrs['aria-expanded'], 'false');
  fire(m, 'opener', 'click', ev(), info(), 'o');
  const fx = m.takeEffects();
  assert.ok(fx.find(f => f.type === 'focus-initial').strategies.some(s => s.match === 'ref'));
  assert.equal(m.props('opener', 'o').attrs['aria-expanded'], 'true');
  assert.equal(m.props('opener', 'o').attrs['data-expanded'], true);
  fire(m, 'link', 'click', ev(), info(), 'l1');
  assert.equal(m.props('root').attrs['data-closing'], true);
});

test('TopNav: 스크롤 상자를 지켜 보고 맨 위가 아니면 data-scrolled', () => {
  const m = navTopNav.create({ name: 'top-nav', options: {}, ids: {}, items: {} });
  m.send({ type: 'watch' });
  assert.equal(m.takeEffects().find(f => f.type === 'observe').on, 'scroll');
  m.send({ type: 'scroll', scroll: { scrollTop: 40 } });
  assert.equal(m.props('root').attrs['data-scrolled'], true);
  m.send({ type: 'scroll', scroll: { scrollTop: 0 } });
  assert.equal(m.props('root').attrs['data-scrolled'], false);
});

test('ScrollArea: 작성자가 준 tabindex 를 지키고, 없으면 0', () => {
  assert.equal(navScrollArea.create({ name: 'scroll-area', options: {}, ids: {}, items: {} }).props('root').attrs.tabindex, '0');
  assert.equal(navScrollArea.create({ name: 'scroll-area', options: { tabindex: '-1' }, ids: {}, items: {} }).props('root').attrs.tabindex, undefined);
});

console.log(`\n${passed}개 통과${failed.length ? `, ${failed.length}개 실패` : ''}`);
if (failed.length) process.exitCode = 1;
