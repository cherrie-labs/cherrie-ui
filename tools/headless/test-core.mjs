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
import { inputCoreTests } from './input/registry.mjs';
import { navigate, typeahead, startsWithText, listboxNodes } from '../../src/headless/core/listbox.js';
import { toggleButton } from '../../src/headless/core/toggle-button.js';
import { toggleGroup } from '../../src/headless/core/toggle-group.js';
import { segmented } from '../../src/headless/core/segmented.js';
import { toolbar } from '../../src/headless/core/toolbar.js';
import { contextMenu } from '../../src/headless/core/context-menu.js';
import { commandPalette } from '../../src/headless/core/command-palette.js';
import { list, rowList, treeList } from '../../src/headless/core/index.js';
import { sameValue } from '../../src/headless/core/values.js';
import { multiSelect } from '../../src/headless/core/multi-select.js';
import { select } from '../../src/headless/core/select.js';
import { filterBar } from '../../src/headless/core/filter-bar.js';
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
  // 효과 종류 이름(contract.d.ts 의 Effect type)은 계약의 효과 이름이다. 부품 이름과 같은 글자(select)여도 실행기의 case 는 분기가 아니다
  const effectTypes = new Set([...fs.readFileSync(path.join(root, 'src/headless/core/contract.d.ts'), 'utf8').matchAll(/\{ type: "([a-z-]+)"/g)].map(m => m[1]));
  const effectCase = /case "([a-z-]+)":/g;
  for (const dir of ['src/headless/vanilla', 'src/headless/dom', 'src/headless/react', 'src/headless/vue']) {
    for (const f of fs.readdirSync(path.join(root, dir)).filter(n => n.endsWith('.js'))) {
      const src = fs.readFileSync(path.join(root, dir, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')
        .replace(effectCase, (m, t) => (effectTypes.has(t) ? 'case EFFECT:' : m));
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

test('Dialog: 시트 꼴 표지(옵션 sheet)를 뿌리에 data-sheet-form 으로 다시 적는다. 안의 Select 가 클래스 대신 이것을 읽는다', () => {
  const m = dialog.create(dlgInit({ options: { variant: 'dialog', alert: false, sheet: true } }));
  assert.equal(m.props('root').attrs['data-sheet-form'], true);
  const plain = dialog.create(dlgInit());
  assert.equal(plain.props('root').attrs['data-sheet-form'], false, '표지가 없으면 지운다');
  plain.send({ type: '$options', options: { alert: false, sheet: true } });
  assert.equal(plain.props('root').attrs['data-sheet-form'], true, '앱이 표지를 달면 따른다');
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

test('Dialog: 취소 부위(cancel)를 누르면 닫는다(닫는 단추 표시를 함께 달지 않아도)', () => {
  const m = dialog.create(dlgInit({ options: { variant: 'dialog', alert: true } }));
  m.api.open();
  m.takeEffects();
  fire(m, 'cancel', 'click');
  assert.equal(m.getState().status, 'closing');
  // 같은 요소가 닫는 단추이기도 하면(바닐라 마크업) 둘째 요청은 버려진다
  fire(m, 'closer', 'click');
  assert.equal(m.getState().status, 'closing');
});

test('Dialog: 위험 확인 옵션(alert)이면 뿌리에 role=alertdialog 를 적는다. 상자가 이미 달았으면 적지 않는다', () => {
  const on = dialog.create(dlgInit({ options: { variant: 'dialog', alert: true } }));
  assert.equal(on.props('root').attrs.role, 'alertdialog');
  const off = dialog.create(dlgInit({ options: { variant: 'dialog', alert: false } }));
  assert.equal(off.props('root').attrs.role, undefined, '위험 확인이 아니면 작성자의 role 을 건드리지 않는다');
  const panel = dialog.create(dlgInit({ options: { variant: 'dialog', alert: true, alertPanel: true } }));
  assert.equal(panel.props('root').attrs.role, undefined, '상자가 단 역할을 뿌리에 겹쳐 적지 않는다');
  off.send({ type: '$options', options: { variant: 'dialog', alert: true } });
  assert.equal(off.props('root').attrs.role, 'alertdialog');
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

test('Chat: 알림 칸(live)은 복사 단추가 있을 때만 만들고, 첫 복사 전에 미리 둔다', () => {
  const bare = chat.create({ name: 'chat', options: {}, ids: {}, items: {} });
  assert.equal(bare.props('live'), null, '복사 단추가 없으면 알릴 것이 없어 만들지 않는다(옛 스크립트도 복사 전에는 없었다)');
  const withCopy = chat.create({ name: 'chat', options: {}, ids: {}, items: { copy: [{ key: 'k', label: '답 복사' }] } });
  assert.equal(withCopy.props('live').attrs.role, 'status', '복사 단추가 있으면 복사 전에도 둔다');
  bare.send({ type: '$items', part: 'copy', items: [{ key: 'n', label: '새 답 복사' }] });
  assert.equal(bare.props('live').attrs.role, 'status', '복사 단추가 생기면 그때 만든다');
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
  const [fill, focus, submit] = m.takeEffects();
  assert.deepEqual([fill.type, fill.value, focus.type, focus.target.$part, submit.type], ['fill', '이번 주 할 일은?', 'focus', 'input', 'request-submit']);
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
  // 그린 행을 다시 읽으면 열 폭 잠그기를 잰다(앱이 그리는 쪽을 위해)
  assert.deepEqual(m.takeEffects().map(f => f.type), ['measure']);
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

test('DataTable 서버 모드: 행을 받기 전에 맞춘 제어 값은 요청 번호를 올리지 않는다(첫 응답을 옛 응답으로 버리지 않는다)', () => {
  const m = dtSpec.create({ name: 'datatable', options: { mode: 'server', total: 37 }, ids: {}, items: dtItems() });
  m.connect();
  m.takeEffects();
  // React 제어 값 pageSize·sort·search 가 행을 받기 전에 들어온다(요청 사건은 버린다)
  m.send({ type: '$control', name: 'pageSize', value: 5 });
  m.send({ type: '$control', name: 'sort', value: 'name' });
  m.send({ type: '$control', name: 'search', value: '가' });
  assert.equal(m.getState().size, 5, '상태는 바뀐다');
  assert.equal(m.getState().reqId, 0, '첫 요청(id 0)의 응답이 여전히 마지막 요청의 것(isLatest(0))');
  m.send({ type: 'rows', rows: dtRows(5), opts: { total: 37, id: 0 } });
  assert.equal(m.getState().ready, true, '첫 응답을 받는다');
  assert.equal(m.getState().total, 37);
});

test('DataTable 열 폭 잠그기(measure): 다시 그린 뒤 뿌리·머리 칸을 재어 짧은 열에 본 가장 넓은 폭을 min-width 로, 남는 폭 열·숨긴 열·표 꼴이 아닌 배치는 잠그지 않고, 뿌리 폭이 바뀌면 푼다', () => {
  const m = dtSpec.create({ name: 'datatable', options: { pageSize: 5 }, ids: {}, items: dtItems() });
  m.connect();
  m.takeEffects();
  // 머리 칸: h1(이름, 남는 폭 --_fill: 1) · h2(수)
  const heads = (w1, w2) => [{ rect: { width: w1 }, css: { '--_fill': '1' } }, { rect: { width: w2 }, css: { '--_fill': '' } }];
  /** 뷰 뒤의 재기를 돌려준다: 뿌리 폭 at, 표 몸의 배치 display, 머리 칸 boxes */
  const answer = (fx, at, boxes, display = 'table-row-group') => {
    const root = fx.find(f => f.type === 'measure' && f.target.$part === 'root');
    assert.ok(root, '다시 그리면 뿌리 폭을 잰다');
    m.send({ ...root.then, boxes: [{ clientWidth: at }] });
    const fx2 = m.takeEffects();
    const body = fx2.find(f => f.type === 'measure' && f.target.$part === 'body');
    const head = fx2.find(f => f.type === 'measure' && f.target.$part === 'head');
    assert.deepEqual([body.css, head.css], [['display'], ['--_fill']]);
    m.send({ ...body.then, boxes: [{ css: { display } }] });
    m.send({ ...head.then, boxes });
    // 뿌리 폭이 잠근 때와 다르면 풀고 머리 칸을 한 번 더 잰다
    const again = m.takeEffects().find(f => f.type === 'measure' && f.target.$part === 'head');
    if (again) { m.send({ ...again.then, boxes }); m.takeEffects(); }
  };
  const minW = () => ['h1', 'h2'].map(k => (m.props('head', k).style || {})['min-width'] ?? null);
  m.send({ type: 'rows', rows: dtRows(12) });
  answer(m.takeEffects(), 800, heads(500, 60));
  assert.deepEqual(minW(), [null, '60.00px'], '남는 폭 열은 잠그지 않는다');
  m.send({ type: '$control', name: 'page', value: 2 });
  answer(m.takeEffects(), 800, heads(480, 72.5));
  assert.deepEqual(minW(), [null, '72.50px'], '더 넓으면 늘린다');
  m.send({ type: '$control', name: 'page', value: 3 });
  answer(m.takeEffects(), 800, heads(520, 40));
  assert.deepEqual(minW(), [null, '72.50px'], '좁아져도 그대로');
  m.send({ type: '$control', name: 'page', value: 1 });
  answer(m.takeEffects(), 600, heads(380, 50));
  assert.deepEqual(minW(), [null, '50.00px'], '뿌리 폭이 바뀌면 풀고 다시 잰다');
  m.send({ type: '$control', name: 'page', value: 2 });
  answer(m.takeEffects(), 600, heads(300, 200), 'block');
  assert.deepEqual(minW(), [null, '50.00px'], '표 꼴이 아닌 배치(카드로 쌓기)에서는 재지 않는다');
  m.send({ type: 'hidden', cols: ['n'] });
  m.send({ type: '$control', name: 'page', value: 1 });
  answer(m.takeEffects(), 600, heads(500, 90));
  assert.deepEqual(minW(), [null, '50.00px'], '숨긴 열은 재지 않는다');
});

test('DataTable: aria-sort 없이 data-col 만 단 머리는 정렬 머리가 아니다(aria-sort 를 적지 않고 폭만 잠근다)', () => {
  const items = { ...dtItems(), head: [...dtItems().head, { key: 'h3', col: 'p', type: '', label: '프로젝트', dir: 'none', sortable: false }] };
  const m = dtSpec.create({ name: 'datatable', options: { pageSize: 5 }, ids: {}, items });
  m.connect();
  m.send({ type: 'rows', rows: dtRows(12) });
  assert.equal(m.props('head', 'h3').attrs['aria-sort'], null, '정렬 머리가 아니면 aria-sort 를 달지 않는다');
  assert.equal(m.props('head', 'h2').attrs['aria-sort'], 'none');
  const root = m.takeEffects().find(f => f.type === 'measure');
  m.send({ ...root.then, boxes: [{ clientWidth: 800 }] });
  const fx2 = m.takeEffects();
  const body = fx2.find(f => f.type === 'measure' && f.target.$part === 'body');
  const head = fx2.find(f => f.type === 'measure' && f.target.$part === 'head');
  m.send({ ...body.then, boxes: [{ css: { display: 'table-row-group' } }] });
  const cell = (w, fill = '') => ({ rect: { width: w }, css: { '--_fill': fill } });
  m.send({ ...head.then, boxes: [cell(500, '1'), cell(60), cell(88)] });
  const again = m.takeEffects().find(f => f.type === 'measure' && f.target.$part === 'head');
  assert.ok(again, '처음(잠근 폭이 없다)에는 풀고 한 번 더 잰다');
  m.send({ ...again.then, boxes: [cell(500, '1'), cell(60), cell(88)] });
  assert.equal(m.props('head', 'h3').style['min-width'], '88.00px', '정렬 없는 열도 폭을 잠근다');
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

/* id 없는 탭: 짝짓기(aria-controls → 값 → 순번)와 코어가 짓는 id */
const bareTabs = (tab, panel, over = {}) => ({ name: 'tabs', options: { variant: 'line' }, ids: {}, idBase: 'cherrie-r1', items: { tab, panel }, ...over });

test('Tabs: 마크업이 id·aria-controls 를 모두 가졌으면 코어는 그 속성을 내지 않는다(DOM 이 달라지지 않는다)', () => {
  const m = navTabs.create(tabsInit());
  for (const k of ['a', 'b', 'c', 'd']) {
    const at = m.props('tab', k).attrs;
    assert.equal(at.id, undefined);
    assert.equal(at['aria-controls'], undefined);
  }
  assert.deepEqual(m.props('panel', 'x1').attrs, { hidden: false, 'aria-labelledby': 't1', id: undefined });
  assert.deepEqual(m.props('panel', 'x2').attrs, { hidden: true, id: undefined });
});

test('Tabs: id 도 값도 없으면 같은 순번의 패널과 짝짓고 id·aria-controls·aria-labelledby 를 지어 적는다', () => {
  const m = navTabs.create(bareTabs([{ key: ':r1:' }, { key: ':r2:' }], [{ key: ':r3:' }, { key: ':r4:' }]));
  const t1 = m.props('tab', ':r1:').attrs, t2 = m.props('tab', ':r2:').attrs;
  assert.equal(t1.id, 'cherrie-r1-tab-r1');
  assert.equal(t1['aria-controls'], 'cherrie-r1-panel-r3');
  assert.equal(t2['aria-controls'], 'cherrie-r1-panel-r4');
  assert.deepEqual(m.props('panel', ':r3:').attrs, { id: 'cherrie-r1-panel-r3', hidden: false, 'aria-labelledby': 'cherrie-r1-tab-r1' });
  assert.deepEqual(m.props('panel', ':r4:').attrs, { id: 'cherrie-r1-panel-r4', hidden: true });
  fire(m, 'tab', 'click', ev(), info(), ':r2:');
  assert.equal(m.props('panel', ':r3:').attrs.hidden, true);
  assert.equal(m.props('panel', ':r4:').attrs.hidden, false);
  assert.equal(m.props('panel', ':r4:').attrs['aria-labelledby'], 'cherrie-r1-tab-r2');
  assert.equal(navTabs.controls.value.get(m.getState()), 'cherrie-r1-tab-r2', '값이 없으면 이름은 id(지은 것)');
});

test('Tabs: 지은 id 를 연결 층이 문서에서 다시 읽어 와도 계속 같은 id 를 낸다(React 는 내지 않은 속성을 지운다)', () => {
  const m = navTabs.create(bareTabs([{ key: 'a' }, { key: 'b' }], [{ key: 'x' }, { key: 'y' }]));
  m.send({ type: '$items', part: 'tab', items: [{ key: 'a', id: 'cherrie-r1-tab-a', controls: 'cherrie-r1-panel-x', selected: true }, { key: 'b', id: 'cherrie-r1-tab-b', controls: 'cherrie-r1-panel-y' }] });
  m.send({ type: '$items', part: 'panel', items: [{ key: 'x', id: 'cherrie-r1-panel-x' }, { key: 'y', id: 'cherrie-r1-panel-y' }] });
  assert.equal(m.props('tab', 'a').attrs.id, 'cherrie-r1-tab-a');
  assert.equal(m.props('tab', 'a').attrs['aria-controls'], 'cherrie-r1-panel-x');
  assert.equal(m.props('panel', 'y').attrs.id, 'cherrie-r1-panel-y');
  assert.equal(m.props('panel', 'y').attrs.hidden, true);
});

test('Tabs: 값(value)이 같은 탭과 패널을 짝짓는다. 패널 차례가 달라도 되고, 제어 값·select() 는 값으로 부른다', () => {
  const m = navTabs.create(bareTabs(
    [{ key: 'a', value: 'overview' }, { key: 'b', value: 'tasks' }],
    [{ key: 'y', value: 'tasks' }, { key: 'x', value: 'overview' }]));
  assert.equal(m.props('tab', 'a').attrs['aria-controls'], 'cherrie-r1-panel-x');
  assert.equal(m.props('panel', 'x').attrs.hidden, false);
  assert.equal(m.props('panel', 'y').attrs.hidden, true);
  assert.equal(navTabs.controls.value.get(m.getState()), 'overview');
  m.takeEffects();
  m.send({ type: '$control', name: 'value', value: 'tasks' });
  assert.equal(m.getState().selected, 'b');
  assert.equal(m.props('panel', 'y').attrs.hidden, false);
  m.api.select('overview');
  assert.equal(m.getState().selected, 'a');
  m.send({ type: '$controlled', name: 'value', on: true });
  m.send({ type: 'click', key: 'b' });
  assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 'tasks' }], '제어 중의 요청도 값으로 한다');
});

test('Tabs: 작성자의 aria-controls 가 값·순번보다 먼저다. 짝 없는 탭과 아무 탭도 가리키지 않는 패널은 건드리지 않는다', () => {
  const m = navTabs.create(bareTabs(
    [{ key: 'a', id: 't1', controls: 'p2' }, { key: 'b', id: 't2', controls: 'p2' }, { key: 'c' }],
    [{ key: 'x', id: 'p1' }, { key: 'y', id: 'p2' }]));
  assert.equal(m.props('tab', 'a').attrs['aria-controls'], undefined);
  assert.deepEqual(m.props('panel', 'x').attrs, {}, '아무 탭도 가리키지 않는 패널');
  assert.equal(m.props('panel', 'y').attrs.hidden, false);
  assert.equal(m.props('tab', 'c').attrs.id, undefined, '셋째 탭은 같은 순번의 패널이 없다');
  // 패널이 없는 탭 목록(걸러 보기 탭)은 id 를 짓지 않는다
  const solo = navTabs.create(bareTabs([{ key: 'a' }, { key: 'b' }], []));
  assert.equal(solo.props('tab', 'a').attrs.id, undefined);
  assert.equal(solo.props('tab', 'a').attrs['aria-controls'], undefined);
});

test('Tabs: 대기 값(탭이 들어오기 전의 기본값)은 값으로도 찾는다', () => {
  const m = navTabs.create(bareTabs([], []));
  m.send({ type: '$control', name: 'value', value: 'tasks' });
  m.send({ type: '$items', part: 'tab', items: [{ key: 'a', value: 'overview' }] });
  assert.equal(m.getState().selected, null, '그 탭이 들어오기 전에는 아무 탭도 고르지 않는다');
  m.send({ type: '$items', part: 'tab', items: [{ key: 'a', value: 'overview' }, { key: 'b', value: 'tasks' }] });
  assert.equal(m.getState().selected, 'b');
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

test('AppShell: openDetail 의 opener 는 요소(id 칸이 있는 것)도 받는다. 상태에는 id 만, id 가 빈 요소에는 임시 id', () => {
  const m = navAppShell.create({ name: 'app-shell', options: {}, ids: {}, items: { toggle: [{ key: 't', target: 'det' }], detail: [{ key: 'd', id: 'det', hidden: true }] } });
  const own = { id: 'row-7' };
  m.api.openDetail('det', own);
  m.takeEffects();
  m.api.closeDetail('det');
  assert.deepEqual(m.takeEffects()[0], { type: 'restore-focus', id: 'app-shell:detail:det', prefer: { $part: 'root', key: 'row-7' } });
  assert.equal(own.id, 'row-7', 'id 가 있는 요소의 id 는 그대로');
  const bare = { id: '' };
  m.api.openDetail('det', bare);
  // 상태에는 요소가 아니라 id 글자만 남는다(직렬화되는 값)
  assert.equal(m.getState().details[0].back, bare.id);
  m.takeEffects();
  assert.match(bare.id, /^cherrie-back-\d+$/);
  m.api.closeDetail('det');
  assert.deepEqual(m.takeEffects()[0], { type: 'restore-focus', id: 'app-shell:detail:det', prefer: { $part: 'root', key: bare.id } });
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

// 입력 부품 묶음(0.2 7단계 input)의 코어 시험. 부품마다 tools/headless/input/<부품>.mjs 의 coreTests
inputCoreTests({ test, ev, info, fire, types, sharedScope });
/* ── 목록 상자 공용(listbox.js) ── */
test('목록 상자 이동: 감아 돌기·끝에서 멈춤·PageUp/Down·가로 화살표', () => {
  assert.equal(navigate('ArrowDown', -1, 3), 0);
  assert.equal(navigate('ArrowUp', -1, 3), 2);
  assert.equal(navigate('ArrowDown', 2, 3), 0, '감아 돈다');
  assert.equal(navigate('ArrowDown', 2, 3, { wrap: false }), 2, '끝에서 멈춘다');
  assert.equal(navigate('ArrowUp', 0, 3, { wrap: false }), 0);
  assert.equal(navigate('End', 0, 3), 2);
  assert.equal(navigate('PageDown', 1, 30, { page: 10 }), 11);
  assert.equal(navigate('PageDown', 1, 30), null, 'page 가 없으면 PageDown 을 받지 않는다');
  assert.equal(navigate('ArrowRight', 0, 3), null, '가로 화살표는 horizontal 일 때만');
  assert.equal(navigate('ArrowRight', 0, 3, { horizontal: true }), 1);
  assert.equal(navigate('ArrowDown', 0, 0), null, '칸이 없으면 null');
});

test('글자 찾기: 첫소리, 같은 글자 거듭 치기, 쌓인 글자 비우기 타이머', () => {
  assert.equal(startsWithText('보통', 'ㅂ'), true);
  assert.equal(startsWithText('보통', 'ㅂㅌ'), true);
  assert.equal(startsWithText('보통', 'ㅂ', false), false);
  const labels = ['빠름', '보통', '느림', '바다'];
  let fx = [];
  let r = typeahead('', 'ㅂ', labels, -1, fx);
  assert.deepEqual([r.index, r.buffer], [1, 'ㅂ']);
  assert.deepEqual(types(fx), ['cancel-timer', 'timer']);
  assert.deepEqual(fx[1].then, { type: 'typeahead-reset' });
  r = typeahead(r.buffer, 'ㅂ', labels, r.index, fx = []);
  assert.equal(r.index, 3, '같은 글자를 거듭 치면 다음 항목');
  r = typeahead('', 'n', ['Apple', 'nut', 'Nest'], 1, fx = [], { from: 'next', ms: 700, resetType: 'reset' });
  assert.equal(r.index, 2);
  assert.equal(fx[1].ms, 700);
  assert.equal(typeahead('', 'z', ['a'], 0, []).index, -1);
});

test('목록 상자 그리기: 고름·꺼짐·강조를 ARIA 와 data-* 로 한 번에, 묶음 머리, 결과 없음', () => {
  const items = [{ value: 'a', label: '사과', group: '과일' }, { value: 'b', label: '배', group: '과일', disabled: true }, { value: 'c', label: '오이' }];
  const picked = [];
  const nodes = listboxNodes({
    listId: 'L', items, optionId: o => `L-${o.value}`, optionKey: o => o.value,
    row: o => ['a', 'c'].indexOf(o.value), selected: o => o.value === 'c', active: 0, query: '사',
    onPick: i => picked.push(i)
  });
  assert.equal(nodes[0].attrs.role, 'group');
  const [head, a, b] = nodes[0].children;
  assert.equal(head.attrs['data-cherrie-part'], 'group-label');
  assert.equal(a.attrs['data-highlighted'], true);
  assert.equal(a.attrs['aria-selected'], 'false');
  assert.equal(b.attrs['aria-disabled'], 'true');
  assert.equal(b.attrs['data-disabled'], true);
  assert.deepEqual(b.on, {}, '꺼진 옵션은 누를 수 없다');
  assert.equal(nodes[1].attrs['aria-selected'], 'true');
  assert.equal(nodes[1].attrs['data-selected'], true);
  const label = a.children.find(k => k.attrs['data-cherrie-part'] === 'option-label');
  assert.equal(label.children[0].attrs['data-cherrie-part'], 'hit', '일치 구간');
  a.on.click();
  assert.deepEqual(picked, [0]);
  const empty = listboxNodes({ listId: 'L', items: [], optionId: String, optionKey: String, row: () => -1, selected: () => false, active: -1, empty: '없음' });
  assert.equal(empty[0].attrs['data-cherrie-part'], 'status');
  const start = listboxNodes({ listId: 'L', items: [items[2]], optionId: String, optionKey: o => o.value, row: () => 0, selected: () => true, active: -1, check: 'start' });
  assert.equal(start[0].children[0].attrs['data-cherrie-part'], 'option-check', '체크 표시를 앞에 둘 수 있다(메뉴 면)');
});

/* ── MultiSelect ── */
const msInit = (extra = {}) => multiSelect.create({
  name: 'multi-select', ids: { input: 'ms' }, label: '',
  options: { name: 'skills', maxVisible: 2, max: 0, emptyText: '없음', placeholder: '고르기', ...extra },
  items: { sourceOption: [
    { key: 'a', value: 'ts', label: 'TypeScript', selected: true },
    { key: 'b', value: 'js', label: 'JavaScript' },
    { key: 'c', value: 'go', label: 'Go', selected: true },
    { key: 'd', value: 'rs', label: 'Rust' }
  ] }
});

test('MultiSelect: 처음 고른 값, 태그·+N·숨은 칸, 자리 글자는 고른 것이 없을 때만', () => {
  const m = msInit({ maxVisible: 1 });
  const tags = m.children('tagList');
  assert.deepEqual(tags.filter(t => t.attrs['data-cherrie-part'] === 'tag').map(t => [t.children[0].children[0], t.attrs['data-extra']]), [['TypeScript', false], ['Go', true]]);
  const more = tags[tags.length - 1];
  assert.deepEqual([more.attrs.hidden, more.children[0], more.attrs['aria-label']], [false, '+1', '외 1개 더 선택됨']);
  assert.deepEqual(m.children('values').map(v => v.attrs.value), ['ts', 'go']);
  assert.equal(m.props('input').attrs.placeholder, '');
  assert.equal(m.props('input').attrs.name, null, '폼 이름은 숨은 칸이 가진다');
  assert.equal(m.props('clear').attrs.hidden, false);
  m.api.clear();
  assert.equal(m.props('input').attrs.placeholder, '고르기');
  assert.equal(m.props('clear').attrs.hidden, true);
});

test('MultiSelect: ↓ 로 열면 고른 첫 행, Enter 는 뒤집고 강조는 그 자리, change 사건', () => {
  const m = msInit();
  fire(m, 'input', 'keydown', ev({ key: 'ArrowDown' }));
  assert.equal(m.getState().open, true);
  assert.equal(m.props('input').attrs['aria-activedescendant'], 'ms-list-o0');
  m.takeEffects();
  fire(m, 'input', 'keydown', ev({ key: 'Enter' }));
  assert.deepEqual(m.api.getValue(), ['go']);
  assert.equal(m.getState().active, 0, '강조는 그 자리');
  const fx = m.takeEffects();
  const emit = fx.find(f => f.type === 'emit');
  assert.equal(emit.name, 'cherrie-multi-select:change');
  assert.deepEqual(emit.detail.values, ['go']);
  const opts = m.children('listbox');
  assert.equal(opts[0].attrs['aria-selected'], 'false');
  assert.equal(opts[2].attrs['aria-selected'], 'true');
});

test('MultiSelect: 글자를 치면 걸러 첫 행 강조, 고르면 칸이 빈다. 빈 칸 Backspace 는 마지막 태그', () => {
  const m = msInit();
  fire(m, 'input', 'input', ev(), info({ value: 'ru' }));
  assert.equal(m.getState().open, true);
  assert.equal(m.getState().active, 0);
  fire(m, 'input', 'keydown', ev({ key: 'Enter' }));
  assert.deepEqual(m.api.getValue(), ['ts', 'go', 'rs']);
  assert.equal(m.getState().inputValue, '');
  const e = fire(m, 'input', 'keydown', ev({ key: 'Backspace' }));
  assert.equal(e.prevented, true);
  assert.deepEqual(m.api.getValue(), ['ts', 'go']);
});

test('MultiSelect: 최대 개수에 닿으면 안 고른 옵션이 꺼지고, 꺼진·읽기 전용 칸은 열리지 않는다', () => {
  const m = msInit({ max: 2 });
  m.api.open();
  const opts = m.children('listbox');
  assert.deepEqual(opts.map(o => o.attrs['aria-disabled']), [null, 'true', null, 'true']);
  const d = msInit({ disabled: true });
  fire(d, 'input', 'click');
  fire(d, 'input', 'keydown', ev({ key: 'ArrowDown' }));
  assert.equal(d.getState().open, false);
});

test('MultiSelect 제어 value: 고르기는 요청만, 같은 고른 목록은 같은 값(sameValue 로 견줌)', () => {
  const m = msInit();
  const c = multiSelect.controls.value;
  assert.ok(sameValue(c.get(m.getState()), c.get(m.getState())));
  assert.deepEqual(c.normalize(null), []);
  m.send({ type: '$controlled', name: 'value', on: true });
  m.api.open();
  m.takeEffects();
  fire(m, 'input', 'keydown', ev({ key: 'ArrowDown' }));
  fire(m, 'input', 'keydown', ev({ key: 'Enter' }));
  assert.deepEqual(m.api.getValue(), ['ts', 'go'], '고른 값은 그대로');
  assert.deepEqual(m.takeRequests().map(r => [...r.value]), [['go']]);
  assert.ok(!m.takeEffects().some(f => f.type === 'emit'), '요청만 하고 change 사건은 내지 않는다');
  m.send({ type: '$control', name: 'value', value: ['js'] });
  assert.deepEqual(m.api.getValue(), ['js']);
});

/* ── Select ── */
const selItems = () => [
  { key: 'a', value: '서울', label: '서울', group: '수도권', disabled: false, hidden: false, selected: false, index: 0 },
  { key: 'b', value: '경기', label: '경기', group: '수도권', disabled: false, hidden: false, selected: true, index: 1 },
  { key: 'c', value: '보통', label: '보통', group: '', disabled: false, hidden: false, selected: false, index: 2 },
  { key: 'd', value: '제주', label: '제주', group: '', disabled: true, hidden: false, selected: false, index: 3 },
  { key: 'e', value: '숨김', label: '숨김', group: '', disabled: false, hidden: true, selected: false, index: 4 }
];
const mkSelect = (o = {}) => select.create({ name: 'select', options: { disabled: false, ...o }, ids: { source: 's' }, items: { sourceOption: selItems(), label: [{ key: 'L' }] } });

test('Select: 열면 고른 칸 강조, 꺼진·숨은 항목은 칸이 아니고, 끝에서 멈춘다', () => {
  const m = mkSelect();
  const e = fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  assert.equal(e.prevented, true);
  assert.equal(m.getState().open, true);
  assert.equal(m.getState().active, 1);
  assert.deepEqual(types(m.takeEffects()), ['show-popover', 'position', 'scroll-into-view']);
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  assert.equal(m.getState().active, 2, '꺼진 제주·숨은 항목은 건너뛰고 끝에서 멈춘다');
  assert.equal(m.props('trigger').attrs['aria-activedescendant'], 's-list-o2');
  const kids = m.children('listbox');
  assert.equal(kids.filter(k => k.attrs.role === 'option').length, 2, '묶이지 않은 옵션: 보통·제주(숨김은 그리지 않는다)');
  assert.equal(m.props('trigger').attrs['aria-labelledby'], 's-label', '이름표에 id 를 지어 가리킨다');
  assert.equal(m.props('label', 'L').attrs.id, 's-label');
});

test('Select: 고르면 selectedIndex 를 한 번 쓰고 input·change 를 내고 트리거로 초점', () => {
  const m = mkSelect();
  fire(m, 'trigger', 'keydown', ev({ key: 'Home' }));
  m.takeEffects();
  fire(m, 'trigger', 'keydown', ev({ key: 'Enter' }));
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['set-prop', 'hide-popover', 'focus', 'emit', 'emit']);
  assert.deepEqual([fx[0].prop, fx[0].value], ['selectedIndex', 0]);
  assert.deepEqual(fx.filter(f => f.type === 'emit').map(f => [f.name, f.native]), [['input', true], ['change', true]]);
  assert.equal(m.getState().selKey, 'a');
  assert.equal(m.children('trigger')[0].children[0], '서울');
  // 같은 것을 다시 고르면 이벤트가 없다
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  m.takeEffects();
  fire(m, 'trigger', 'keydown', ev({ key: 'Enter' }));
  assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 0);
});

const rowsOf = m => { const out = []; fire(m, 'trigger', 'keydown', ev({ key: 'Home' })); for (let i = 0; i < 5; i++) { const a = m.props('trigger').attrs['aria-activedescendant']; const n = Number(String(a).split('-o')[1]); if (out[out.length - 1] !== n) out.push(n); fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' })); } return out; };
test('Select: optgroup 사이에 낀 항목은 원본 차례 그대로, 같은 이름의 묶음도 떨어져 있으면 따로', () => {
  const items = [
    { key: 'a', value: 'fe', label: '프론트', group: '개발', index: 0 },
    { key: 'b', value: 'ds', label: '디자인', group: '', index: 1 },
    { key: 'c', value: 'in', label: '인프라', group: '개발', index: 2 }
  ].map(x => ({ disabled: false, hidden: false, selected: false, ...x }));
  const m = select.create({ name: 'select', options: {}, ids: { source: 's' }, items: { sourceOption: items, label: [] } });
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  const kids = m.children('listbox');
  assert.deepEqual(kids.map(k => k.attrs.role), ['group', 'option', 'group']);
  assert.notEqual(kids[0].key, kids[2].key, '떨어진 같은 이름의 묶음은 key 가 다르다');
  assert.deepEqual(rowsOf(m), [0, 1, 2], '↓ 차례도 원본 그대로');
});

test('Select: 좁은 손가락 화면이면 바닥 시트를 여는 표시를 누르고, 받는 부품이 없으면 팝업, 닫기는 닫기 단추를 누른다', () => {
  const m = mkSelect();
  m.send({ type: 'mount' });
  const watch = m.takeEffects().find(f => f.type === 'observe' && f.on === 'media');
  assert.equal(watch.query, '(max-width: 639.98px) and (pointer: coarse)');
  m.send({ ...watch.then, matches: true });
  fire(m, 'trigger', 'pointerdown', ev({ pointerType: 'touch' }));
  fire(m, 'trigger', 'click');
  let fx = m.takeEffects();
  const opener = fx.find(f => f.type === 'emit');
  assert.deepEqual([opener.target.key, opener.name, opener.native, opener.cancelable], ['s-sheet-title', 'click', true, true]);
  assert.equal(fx.some(f => f.type === 'show-popover'), false);
  assert.equal(m.getState().sheet, true);
  assert.equal(m.props('trigger').attrs['aria-expanded'], 'true');
  const sheet = m.props('sheet').attrs;
  assert.deepEqual([sheet.id, sheet['data-cherrie'], sheet['data-snap'], sheet['aria-labelledby']], ['s-sheet', 'bottom-sheet', 'half', 's-sheet-title']);
  const list = m.children('sheet')[0].children[2].children[0];
  assert.equal(list.attrs.id, 's-sheet-list');
  assert.equal(list.attrs['aria-activedescendant'], 's-sheet-list-o1', '고른 칸 강조');
  assert.equal(list.attrs['data-touch'], true, '손가락으로 열면 활성 바탕을 그리지 않는다');
  assert.equal(m.children('listbox').length, 0, '팝업 목록은 그리지 않는다');
  // 시트 목록에서 키를 누르면 활성 바탕을 다시 그린다. Tab 은 시트를 닫지 않는다
  list.on.keydown(ev({ key: 'ArrowDown' }));
  assert.ok(!m.children('sheet')[0].children[2].children[0].attrs['data-touch'], '키를 누르면 활성 바탕을 다시 그린다');
  list.on.keydown(ev({ key: 'Tab' }));
  assert.equal(m.getState().sheet, true);
  m.takeEffects();
  list.on.keydown(ev({ key: 'Escape' }));
  fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.type === 'emit').map(f => f.target.key), ['s-sheet-close'], '닫기 단추를 누른다');
  assert.equal(m.getState().sheet, false);
  // 받는 부품이 없으면(기본 동작이 막히지 않으면) 팝업으로 연다
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  m.send(m.takeEffects().find(f => f.type === 'emit').then);
  assert.deepEqual([m.getState().sheet, m.getState().open], [false, true]);
  assert.ok(m.takeEffects().some(f => f.type === 'show-popover'));
  // 시트가 바깥에서 닫히면(끌어내리기) 상태를 되돌린다
  fire(m, 'trigger', 'keydown', ev({ key: 'Escape' }));
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  assert.equal(m.getState().sheet, true);
  m.props('sheet').on.close(ev());
  assert.equal(m.getState().sheet, false);
  // open({ sheet: false }) 는 팝업
  m.takeEffects();
  m.api.open({ focus: false, sheet: false });
  assert.equal(m.getState().open, true);
});

test('Select: 이미 시트·서랍 안이면 시트를 겹쳐 쌓지 않고 팝업으로 연다. 시트 제목은 이름표 글자', () => {
  const m = select.create({ name: 'select', options: { inSheet: true }, ids: { source: 's' }, items: { sourceOption: selItems(), label: [{ key: 'L', text: '지역' }] } });
  m.send({ type: 'media', matches: true });
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  assert.deepEqual([m.getState().sheet, m.getState().open], [false, true]);
  assert.equal(m.children('sheet')[0].children[1].children[0].children[0], '지역');
});

test('Select: 첫소리 글자 찾기(닫힌 채로 열기), Space 는 글자를 치는 중이면 글자다', () => {
  const m = mkSelect();
  fire(m, 'trigger', 'keydown', ev({ key: 'ㅂ' }));
  assert.equal(m.getState().open, true);
  assert.equal(m.getState().active, 2, 'ㅂ → 보통');
  const fx = m.takeEffects();
  assert.ok(fx.some(f => f.type === 'timer' && f.ms === 600));
  fire(m, 'trigger', 'keydown', ev({ key: ' ' }));
  assert.equal(m.getState().open, true, '글자를 치는 중의 Space 는 고르기가 아니다');
  m.send({ type: 'typed-reset' });
  fire(m, 'trigger', 'keydown', ev({ key: ' ' }));
  assert.equal(m.getState().open, false, '쌓인 글자가 비면 Space 로 고른다');
  assert.equal(m.getState().selKey, 'c');
  fire(m, 'trigger', 'keydown', ev({ key: 'a', metaKey: true }));
  assert.equal(m.getState().open, false, '⌘ 조합은 받지 않는다');
});

test('Select: 원본이 원천 — 앱이 낸 input, $items, 꺼짐($options)을 따른다', () => {
  const m = mkSelect();
  fire(m, 'source', 'input', ev(), info({ value: '서울' }));
  assert.equal(m.getState().selKey, 'a');
  m.send({ type: '$items', part: 'sourceOption', items: selItems().map(x => ({ ...x, selected: x.key === 'c' })) });
  assert.equal(m.getState().selKey, 'c');
  assert.equal(m.props('root').attrs['data-enhanced'], true);
  assert.equal(m.props('source').attrs['aria-hidden'], 'true');
  m.send({ type: '$options', options: { disabled: true, invalid: 'true' } });
  const t = m.props('trigger').attrs;
  assert.equal(t.disabled, true);
  assert.equal(t['aria-invalid'], 'true');
  assert.equal(t['data-invalid'], true);
  fire(m, 'trigger', 'keydown', ev({ key: 'ArrowDown' }));
  assert.equal(m.getState().open, false, '꺼진 칸은 열리지 않는다');
});

test('Select: 마우스 — 열린 채 트리거를 누르면 닫고 다시 열지 않는다, 바깥 닫힘(toggle) 을 따른다', () => {
  const m = mkSelect();
  fire(m, 'trigger', 'click', ev({ detail: 1 }));
  assert.equal(m.getState().open, true);
  fire(m, 'trigger', 'pointerdown');
  m.send({ type: 'toggle', newState: 'closed' });
  assert.equal(m.getState().open, false);
  fire(m, 'trigger', 'click', ev({ detail: 1 }));
  assert.equal(m.getState().open, false, '누르는 순간 바깥 누르기로 닫힌 목록을 다시 열지 않는다');
  fire(m, 'trigger', 'click', ev({ detail: 0 }));
  assert.equal(m.getState().open, false, '키보드 click(detail 0)은 keydown 이 맡는다');
});

/* ── 7단계 list-b: ToggleButton·ToggleGroup·SegmentedControl·Toolbar ── */
const baseInit = (name, over = {}) => ({ name, options: {}, ids: {}, items: {}, label: '', ...over });

test('ToggleButton: 누르면 켜짐을 바꾸고 두 이름으로 알림, 묶음 안이면 손대지 않음', () => {
  const m = toggleButton.create(baseInit('toggle-button', { options: { pressed: false } }));
  assert.equal(m.props('root').attrs['aria-pressed'], 'false');
  assert.equal(m.props('root').attrs['data-pressed'], false);
  fire(m, 'root', 'click');
  const fx = m.takeEffects();
  assert.equal(m.props('root').attrs['aria-pressed'], 'true');
  assert.equal(m.props('root').attrs['data-pressed'], true);
  assert.deepEqual(fx.filter(f => f.type === 'emit').map(f => f.name), ['cherrie-toggle-button:change']);
  assert.deepEqual(fx[0].detail, { pressed: true });
  const radio = toggleButton.create(baseInit('toggle-button', { options: { pressed: true, radio: true } }));
  assert.equal(radio.props('root').attrs['aria-checked'], 'true', 'role=radio 면 aria-checked');
  assert.equal(radio.props('root').attrs['aria-pressed'], undefined);
  const managed = toggleButton.create(baseInit('toggle-button', { options: { managed: true } }));
  assert.deepEqual(managed.props('root').attrs, {}, '묶음이 맡는 단추에는 아무것도 적지 않는다');
  const off = toggleButton.create(baseInit('toggle-button', { options: { disabled: true } }));
  fire(off, 'root', 'click');
  assert.equal(off.props('root').attrs['aria-pressed'], 'false', '꺼진 단추는 바뀌지 않는다');
});

const tgItems = [{ key: 'a', value: 'L' }, { key: 'b', value: 'C', on: true }, { key: 'c', value: 'R' }];
test('ToggleGroup: 하나 고르기는 radiogroup·aria-checked, 화살표로 옮기며 고름', () => {
  const m = toggleGroup.create(baseInit('toggle-group', { options: { mode: 'single' }, items: { item: tgItems } }));
  assert.equal(m.props('root').attrs.role, 'radiogroup');
  assert.equal(m.props('item', 'b').attrs['aria-checked'], 'true');
  assert.equal(m.props('item', 'b').attrs.tabindex, '0', '고른 칸이 Tab 자리');
  assert.equal(m.props('item', 'a').attrs.tabindex, '-1');
  const e = fire(m, 'item', 'keydown', ev({ key: 'ArrowRight' }), info(), 'b');
  assert.ok(e.prevented);
  const fx = m.takeEffects();
  assert.equal(m.api.value(), 'R');
  assert.ok(types(fx).includes('focus'));
  assert.deepEqual(fx.find(f => f.type === 'emit').detail, { value: 'R' });
});

test('ToggleGroup: 여러 개는 group·aria-pressed, 막대 안이면 이동을 맡지 않음', () => {
  const m = toggleGroup.create(baseInit('toggle-group', { options: { mode: 'multiple' }, items: { item: tgItems } }));
  assert.equal(m.props('root').attrs.role, 'group');
  fire(m, 'item', 'click', ev(), info(), 'a');
  assert.deepEqual(m.api.value(), ['L', 'C']);
  assert.equal(m.props('item', 'a').attrs['aria-pressed'], 'true');
  m.api.set(['R']);
  assert.deepEqual(m.api.value(), ['R']);
  const bar = toggleGroup.create(baseInit('toggle-group', { options: { mode: 'single', inToolbar: true }, items: { item: tgItems } }));
  assert.equal(bar.props('item', 'a').attrs.tabindex, undefined, 'tabindex 는 Toolbar 가 맡는다');
  const e = fire(bar, 'item', 'keydown', ev({ key: 'ArrowRight' }), info(), 'b');
  assert.equal(e.prevented, false);
});

test('SegmentedControl: 붙이면 재고 지켜보고 준비, 고르면 다시 재고 알림, set 은 checked 를 적음', () => {
  const m = segmented.create(baseInit('segmented', { items: {
    item: [{ key: 'l1' }, { key: 'l2' }, { key: 'l3' }],
    input: [{ key: 'i1', value: 'd', checked: false }, { key: 'i2', value: 'w', checked: true }, { key: 'i3', value: 'm', checked: false }]
  } }));
  m.connect();
  let fx = m.takeEffects();
  assert.deepEqual(types(fx), ['measure-into', 'observe-resize', 'watch-overflow', 'timer']);
  assert.equal(fx[0].target.key, 'l2', '고른 칸의 label 을 잰다');
  assert.equal(fx[0].reveal, true);
  assert.equal(m.props('root').style['--_i'], '1');
  assert.equal(m.props('root').style['--_n'], '3');
  m.send({ type: 'ready' });
  assert.equal(m.props('root').attrs['data-ready'], true);
  m.takeEffects();
  fire(m, 'input', 'input', ev(), info(), 'i3');
  fx = m.takeEffects();
  assert.equal(fx[0].target.key, 'l3');
  assert.deepEqual(fx.find(f => f.type === 'emit').detail, { value: 'm' });
  m.api.set('d');
  fx = m.takeEffects();
  assert.deepEqual(fx.filter(f => f.type === 'set-prop').map(f => [f.target.key, f.value]), [['i1', true], ['i2', false], ['i3', false]]);
  assert.equal(fx.some(f => f.type === 'emit'), false, '바깥에서 바꾸면 알리지 않는다');
  assert.equal(m.api.value(), 'd');
});

const barItems = [
  { key: 'b', label: '굵게', pressed: 'false', group: 'g1' },
  { key: 'x', label: '꺼짐', disabled: true, group: 'g1' },
  { key: 'r1', label: '왼쪽', role: 'radio', checked: 'true', group: 'g2', icon: 'align-left' },
  { key: 'r2', label: '가운데', role: 'radio', checked: 'false', group: 'g2' },
  { key: 'u', label: '실행 취소', group: 'g3' }
];
test('Toolbar: roving tabindex, 꺼진 칸 건너뛰기, 끝에서 처음으로', () => {
  const m = toolbar.create(baseInit('toolbar', { items: { item: barItems, group: [{ key: 'g1' }, { key: 'g2' }, { key: 'g3' }], sep: [{ key: 's1' }, { key: 's2' }] } }));
  assert.equal(m.props('item', 'b').attrs.tabindex, '0');
  assert.deepEqual(m.props('item', 'x').attrs, { tabindex: '-1' }, '꺼진 칸은 칸이 아니다(Tab 자리 아님, 이동 처리기 없음)');
  assert.deepEqual(Object.keys(m.props('item', 'x').on), []);
  fire(m, 'item', 'keydown', ev({ key: 'ArrowRight' }), info(), 'b');
  let fx = m.takeEffects();
  assert.equal(fx[0].target.key, 'r1', '꺼진 칸을 건너뛴다');
  assert.equal(m.props('item', 'r1').attrs.tabindex, '0');
  fire(m, 'item', 'keydown', ev({ key: 'End' }), info(), 'r1');
  fire(m, 'item', 'keydown', ev({ key: 'ArrowRight' }), info(), 'u');
  assert.equal(m.props('item', 'b').attrs.tabindex, '0', '끝에서 → 는 처음');
  const v = toolbar.create(baseInit('toolbar', { options: { orientation: 'vertical' }, items: { item: barItems } }));
  assert.equal(fire(v, 'item', 'keydown', ev({ key: 'ArrowRight' }), info(), 'b').prevented, false, '세로 막대는 ↓↑ 로 옮긴다');
  assert.equal(fire(v, 'item', 'keydown', ev({ key: 'ArrowDown' }), info(), 'b').prevented, true);
  assert.equal(v.props('root').attrs['aria-orientation'], 'vertical');
  const vg = toggleGroup.create(baseInit('toggle-group', { options: { mode: 'single', orientation: 'vertical' }, items: { item: tgItems } }));
  assert.equal(fire(vg, 'item', 'keydown', ev({ key: 'ArrowDown' }), info(), 'b').prevented, true, '세로 묶음도 orientation 으로');
});

test('Toolbar: 넘치면 fit 결과대로 뒤 묶음을 숨기고 더보기 메뉴에 같은 칸, 메뉴를 누르면 원래 칸을 누름', () => {
  const m = toolbar.create(baseInit('toolbar', { items: { item: barItems, group: [{ key: 'g1' }, { key: 'g2' }, { key: 'g3' }], sep: [{ key: 's1' }, { key: 's2' }] } }));
  m.connect();
  let fx = m.takeEffects();
  assert.deepEqual(types(fx), ['fit', 'observe-resize']);
  assert.equal(fx[0].keep, 1);
  assert.equal(m.props('more'), null, '넘치기 전에는 더보기를 만들지 않는다');
  m.send({ type: 'fitted', count: 2 });
  fx = m.takeEffects();
  assert.deepEqual(types(fx), ['fit'], '처음 넘치면 더보기를 넣고 다시 잰다');
  m.send({ type: 'fitted', count: 2 });
  assert.equal(m.props('group', 'g1').attrs.hidden, false);
  assert.equal(m.props('group', 'g2').attrs.hidden, true);
  assert.equal(m.props('sep', 's1').attrs.hidden, true, '숨는 묶음 앞의 구분선도 숨는다');
  assert.equal(m.props('more').attrs.hidden, false);
  const [trigger, menuEl] = m.children('more');
  assert.equal(trigger.attrs['data-cherrie'], 'menu');
  assert.equal(trigger.attrs['aria-controls'], menuEl.attrs.id);
  const entries = menuEl.children;
  assert.deepEqual(entries.map(x => x.attrs.role), ['menuitemradio', 'menuitemradio', 'separator', 'menuitem']);
  assert.equal(entries[0].attrs['aria-checked'], 'true');
  assert.equal(entries[0].attrs.name, 'g2', '라디오 묶음 이름');
  entries[1].on.click();
  fx = m.takeEffects();
  assert.deepEqual(fx[0], { type: 'emit', target: { $part: 'item', key: 'r2' }, name: 'click', native: true });
  m.send({ type: 'fitted', count: 0 });
  assert.equal(m.props('more').attrs.hidden, true);
  assert.equal(m.children('more')[1].children.length, 4, '다시 넓어져도 메뉴는 마지막 것을 둔다');
});

/* ── ContextMenu ── */
const ctxInit = () => contextMenu.create({
  name: 'context-menu', options: { contentId: 'cm' }, ids: {}, label: '',
  items: {
    target: [{ key: 't1' }, { key: 't2' }],
    submenu: [{ key: 's', id: 'cm-sub' }],
    item: [
      { key: 'a', kind: 'menuitem', value: 'open', text: '열기', menu: 'cm' },
      { key: 'b', kind: 'menuitem', text: '내보내기', sub: true, controls: 'cm-sub', menu: 'cm' },
      { key: 'c', kind: 'menuitem', value: 'pdf', text: 'PDF', menu: 'cm-sub' },
      { key: 'd', kind: 'menuitemcheckbox', value: 'grid', text: '격자', menu: 'cm', checked: false }
    ]
  }
});

test('ContextMenu: 오른쪽 단추는 누른 점에 열고 메뉴에 초점, 바깥·창 듣개를 단다. 키보드는 대상 아래에 열고 첫 항목', () => {
  const m = ctxInit();
  const e = fire(m, 'root', 'contextmenu', ev({ clientX: 50, clientY: 60, detail: 1 }), info({ targetItems: { target: 't2' } }));
  assert.equal(e.prevented, true);
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['show-popover', 'listen', 'listen', 'listen', 'place-point', 'focus', 'cancel-timer', 'timer']);
  assert.deepEqual([fx[4].x, fx[4].y], [50, 60]);
  assert.deepEqual(fx[5].target, { $part: 'content' });
  assert.equal(fx[1].outside, true);
  m.send({ type: 'placed', flipX: true, flipY: false, x: 50, y: 60 });
  assert.equal(m.props('content').attrs['data-x'], 'end');
  const open = m.takeEffects().find(f => f.type === 'emit');
  assert.equal(open.name, 'cherrie-context-menu:open');
  assert.deepEqual(open.detail.target, { $part: 'target', key: 't2' });
  // 방금 연 뒤 따라온 contextmenu 는 버린다
  fire(m, 'root', 'contextmenu', ev({ clientX: 1, clientY: 1, detail: 1 }));
  assert.deepEqual(m.takeEffects(), []);
  m.send({ type: 'dismiss' });
  assert.deepEqual(types(m.takeEffects()), ['unlisten', 'unlisten', 'unlisten', 'hide-popover']);
  const k = fire(m, 'root', 'keydown', ev({ key: 'F10', shiftKey: true }), info({ targetItems: { target: 't1' } }));
  assert.equal(k.prevented, true);
  const kf = m.takeEffects();
  assert.deepEqual(kf.find(f => f.type === 'place-point').at, { $part: 'target', key: 't1' });
  assert.deepEqual(kf.find(f => f.type === 'focus').target, { $part: 'item', key: 'a' }, '키보드로 열면 첫 항목');
});

test('ContextMenu: 하위 메뉴는 → 로 열고 재어 뒤집고, ← 로 닫아 여는 항목으로. 체크 항목을 고르면 뒤집고 대상과 함께 알린 뒤 닫는다', () => {
  const m = ctxInit();
  m.send({ type: 'open-key', target: 't1' });
  m.takeEffects();
  fire(m, 'item', 'focusin', ev(), info(), 'b');
  fire(m, 'content', 'keydown', ev({ key: 'ArrowRight' }));
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['measure-fit']);
  assert.equal(m.props('item', 'b').attrs['aria-expanded'], 'true');
  assert.equal(m.props('submenu', 's').attrs.hidden, false);
  m.send({ ...fx[0].then, flip: true, shift: -12 });
  const ff = m.takeEffects();
  assert.deepEqual(ff.map(f => f.target), [{ $part: 'item', key: 'c' }], '잰 뒤에 첫 항목 초점');
  assert.equal(m.props('submenu', 's').attrs['data-side'], 'left');
  assert.equal(m.props('submenu', 's').style.translate, '0 -12px');
  fire(m, 'item', 'focusin', ev(), info(), 'c');
  const left = fire(m, 'content', 'keydown', ev({ key: 'ArrowLeft' }));
  assert.equal(left.stopped, true);
  const lf = m.takeEffects();
  assert.deepEqual(types(lf), ['exit', 'focus']);
  assert.equal(m.props('submenu', 's').attrs['data-closing'], true, '나가는 움직임 동안 data-closing');
  m.send(lf[0].then);
  assert.equal(m.props('submenu', 's').attrs.hidden, true);
  fire(m, 'item', 'click', ev({ detail: 1 }), info(), 'd');
  const sf = m.takeEffects();
  const sel = sf.find(f => f.type === 'emit');
  assert.equal(sel.name, 'cherrie-context-menu:select');
  assert.deepEqual([sel.detail.value, sel.detail.checked], ['grid', true]);
  assert.deepEqual(sel.detail.target, { $part: 'target', key: 't1' });
  assert.ok(types(sf).includes('hide-popover'));
  assert.equal(m.props('item', 'd').attrs['aria-checked'], 'true');
});

test('ContextMenu: 터치 길게 누르기(500ms)로 열고, 10px 넘게 움직이면 그만둔다. 마우스는 길게 누르기를 쓰지 않는다', () => {
  const m = ctxInit();
  fire(m, 'root', 'pointerdown', ev({ pointerType: 'mouse', clientX: 1, clientY: 1 }));
  assert.deepEqual(m.takeEffects(), []);
  fire(m, 'root', 'pointerdown', ev({ pointerType: 'touch', clientX: 10, clientY: 10 }), info({ targetItems: { target: 't1' } }));
  const t = m.takeEffects().find(f => f.type === 'timer');
  assert.equal(t.ms, 500);
  fire(m, 'root', 'pointermove', ev({ clientX: 30, clientY: 10 }));
  assert.equal(m.getState().press, null);
  fire(m, 'root', 'pointerdown', ev({ pointerType: 'touch', clientX: 10, clientY: 10 }));
  m.send(t.then);
  assert.equal(m.getState().open, true);
  const c = fire(m, 'root', 'click', ev());
  assert.equal(c.prevented, true, '길게 누르기 뒤의 click 은 막는다');
});

/* ── CommandPalette ── */
const CP_ITEMS = [
  { id: 'home', group: '페이지', name: '홈', hint: '대시보드', icon: 'house', kbd: 'G H' },
  { id: 'report', group: '최근', name: '지난주 보고서', hint: '문서' },
  { id: 'theme', group: '동작', name: '테마 바꾸기', children: [{ id: 'light', name: '밝은 테마' }, { id: 'dark', name: '어두운 테마' }] }
];
const cpInit = (o = {}, shared = sharedScope()) => commandPalette.create({
  name: 'command-palette', options: { listId: 'cp-list', placeholder: '명령 검색', ...o }, ids: {}, label: '명령 팔레트', items: {}, shared
});
const texts = n => (typeof n === 'string' ? n : (n.children || []).map(texts).join(''));

test('CommandPalette: 열면 대화상자 효과 다음 첫 행 강조, 묶음 차례로 행을 그리고 검색어 일치는 mark', () => {
  const m = cpInit();
  m.send({ type: 'set-items', items: CP_ITEMS });
  m.send({ type: 'open' });
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['show-modal', 'focus-initial', 'emit']);
  assert.equal(fx[2].name, 'cherrie-command-palette:open');
  const input = m.props('input').attrs;
  assert.deepEqual([input.role, input['aria-expanded'], input['aria-activedescendant'], input['aria-controls']], ['combobox', 'true', 'cp-list-o0', 'cp-list']);
  const groups = m.children('list');
  assert.deepEqual(groups.map(g => texts(g.children[0])), ['페이지', '최근', '동작']);
  const first = groups[0].children[1];
  assert.equal(first.attrs['aria-selected'], 'true');
  assert.deepEqual(first.children.map(c => c.attrs['data-cherrie-part']), ['item-icon', 'item-text', 'item-keys']);
  fire(m, 'input', 'input', ev(), info({ value: '보고' }));
  const hit = m.children('list')[0].children[1].children[0].children[0].children;
  assert.deepEqual(hit.map(h => (typeof h === 'string' ? h : `<${h.tag}>${h.children[0]}`)), ['지난주 ', '<mark>보고', '서']);
  fire(m, 'input', 'input', ev(), info({ value: '없는말' }));
  assert.equal(m.props('empty').attrs.hidden, false);
  assert.deepEqual(m.children('emptyTitle'), ['「없는말」과 맞는 결과가 없습니다']);
  assert.deepEqual(m.children('status'), ['「없는말」과 맞는 결과가 없습니다. 검색어를 바꿔 보세요.']);
});

test('CommandPalette: ↑↓ 는 감아 돌고, 하위 단계로 들어가 경로·자리 글을 바꾸며, 빈 칸 Backspace 로 돌아오고, 실행하면 알리고 닫는다', () => {
  const m = cpInit();
  m.send({ type: 'set-items', items: CP_ITEMS });
  m.send({ type: 'open' });
  m.takeEffects();
  const up = fire(m, 'input', 'keydown', ev({ key: 'ArrowUp' }), info({ value: '' }));
  assert.equal(up.prevented, true);
  assert.equal(m.getState().active, 2, '처음에서 ↑ 는 끝');
  assert.deepEqual(m.takeEffects()[0].target, { $part: 'list', key: 'cp-list-o2' });
  fire(m, 'input', 'keydown', ev({ key: 'Enter' }), info({ value: '' }));
  assert.equal(m.props('input').attrs.placeholder, '테마 바꾸기 안에서 검색');
  assert.equal(m.props('crumb').attrs.hidden, false);
  assert.deepEqual(m.children('crumb'), ['테마 바꾸기']);
  const bs = fire(m, 'input', 'keydown', ev({ key: 'Backspace' }), info({ value: '' }));
  assert.equal(bs.prevented, true);
  assert.equal(m.props('input').attrs.placeholder, '명령 검색');
  const typed = fire(m, 'input', 'keydown', ev({ key: 'Backspace' }), info({ value: '' }));
  assert.equal(typed.prevented, false, '맨 위 단계의 Backspace 는 막지 않는다');
  m.send({ type: 'row-click', row: 0 });
  const fx = m.takeEffects();
  assert.deepEqual(types(fx), ['emit', 'exit']);
  assert.equal(fx[0].name, 'cherrie-command-palette:run');
  assert.deepEqual([fx[0].detail.id, fx[0].detail.item.name], ['home', '홈']);
});

test('CommandPalette: ⌘K 듣개는 붙일 때 달고, 팔레트가 여럿이면 첫째(단축키 끔 제외)만 연다·닫는다', () => {
  const shared = sharedScope();
  const off = cpInit({ shortcut: 'off' }, shared), a = cpInit({}, shared), b = cpInit({}, shared);
  [off, a, b].forEach(x => x.connect());
  assert.deepEqual(off.takeEffects(), [], '끈 팔레트는 듣지 않는다');
  const l = a.takeEffects()[0];
  assert.deepEqual([l.type, l.on, l.key, l.prevent], ['listen', 'document', { key: 'k', mod: true }, true]);
  b.takeEffects();
  b.send(l.then);
  assert.equal(b.getState().status, 'closed');
  a.send(l.then);
  assert.equal(a.getState().status, 'open');
  a.takeEffects();
  a.send(l.then);
  assert.equal(a.getState().status, 'closing');
});

test('CommandPalette: 한 번에 하나만 열린다(하나가 열리면 열려 있던 다른 팔레트를 닫는다), 자리 글은 단계 밖에서 처음 값', () => {
  const shared = sharedScope();
  const a = cpInit({}, shared), b = cpInit({ shortcut: 'off' }, shared), other = cpInit({});
  [a, b, other].forEach(x => x.connect());
  b.send({ type: 'open' });
  other.send({ type: 'open' });
  assert.equal(b.getState().status, 'open');
  a.send({ type: 'open' });
  assert.equal(a.getState().status, 'open');
  assert.equal(b.getState().status, 'closing', '같은 저장소의 다른 팔레트는 닫힌다');
  assert.equal(other.getState().status, 'open', '다른 연결 층(저장소)의 팔레트는 건드리지 않는다');
  assert.equal(a.props('input').attrs.placeholder, '명령 검색');
  const fresh = cpInit({ placeholder: undefined });
  assert.equal(fresh.props('input').attrs.placeholder, undefined, '처음 값을 모르면 작성자 값을 덮지 않는다');
});

/* ── List·RowList·TreeList ── */
test('List: 화살표는 초점만(끝에서 멈춤), Enter 가 고르고 cherrie-list:select, 꺼진·숨은 항목은 건너뜀', () => {
  const items = [{ key: 'a', selected: false, value: 'all' }, { key: 'b', disabled: true, value: 'x' }, { key: 'c', selected: true, value: 'm' }, { key: 'd', hidden: true, value: 'h' }];
  const m = list.create({ name: 'list', options: {}, ids: {}, items: { option: items } });
  assert.equal(m.props('option', 'c').attrs.tabindex, '0', '고른 항목이 Tab 진입점');
  assert.equal(m.props('option', 'a').attrs.tabindex, '-1');
  assert.equal(m.props('option', 'b').attrs.tabindex, undefined, '꺼진 항목은 Tab 순서를 건드리지 않는다');
  const e = fire(m, 'option', 'keydown', ev({ key: 'ArrowUp' }), info(), 'c');
  assert.ok(e.prevented);
  let fx = m.takeEffects();
  assert.deepEqual(fx, [{ type: 'focus', target: { $part: 'option', key: 'a' } }], '꺼진 b 를 건너뛴다');
  fire(m, 'option', 'keydown', ev({ key: 'ArrowUp' }), info(), 'a');
  assert.equal(m.takeEffects()[0].target.key, 'a', '끝에서 멈춘다');
  assert.equal(m.props('option', 'c').attrs['aria-selected'], 'true', '초점 이동은 고르지 않는다');
  fire(m, 'option', 'keydown', ev({ key: 'Enter' }), info(), 'a');
  fx = m.takeEffects();
  assert.equal(fx[0].name, 'cherrie-list:select');
  assert.equal(fx[0].detail.value, 'all');
  assert.equal(m.props('option', 'a').attrs['aria-selected'], 'true');
  assert.equal(m.props('option', 'a').attrs['data-selected'], true);
  assert.equal(m.props('option', 'c').attrs['aria-selected'], 'false');
  m.api.select('m');
  assert.equal(m.props('option', 'c').attrs['aria-selected'], 'true', 'API select(value)');
});

test('RowList: 행 누르기·Enter 는 cherrie-row-list:open, 행 안 링크·단추를 거친 누르기와 행이 아닌 대상의 Enter 는 열지 않는다', () => {
  const m = rowList.create({ name: 'row-list', options: {}, ids: {}, items: { row: [{ key: 'r1', dataKey: 't-0' }] } });
  fire(m, 'row', 'click', ev(), info({ targetParts: ['row'] }), 'r1');
  let fx = m.takeEffects();
  assert.equal(fx[0].name, 'cherrie-row-list:open');
  assert.deepEqual(fx[0].detail, { key: 't-0', row: { $part: 'row', key: 'r1' } });
  fire(m, 'row', 'click', ev(), info({ targetParts: ['action', 'row'] }), 'r1');
  assert.deepEqual(m.takeEffects(), []);
  const e = fire(m, 'row', 'keydown', ev({ key: ' ' }), info({ self: true }), 'r1');
  assert.ok(e.prevented);
  assert.equal(m.takeEffects().length, 1);
  fire(m, 'row', 'keydown', ev({ key: 'Enter' }), info({ self: false }), 'r1');
  assert.deepEqual(m.takeEffects(), []);
});

test('TreeList: 보이는 항목 사이 이동, → 펼치기·첫 자식, ← 접기·부모, 글자 찾기, 묶음 숨김', () => {
  // 프로젝트(가지, 펼침) > src(가지, 접힘) > App ; README
  const items = [
    { key: 'p', depth: 0, expanded: 'true', text: '프로젝트', value: 'p' },
    { key: 's', depth: 1, expanded: 'false', text: 'src', value: 's' },
    { key: 'a', depth: 2, expanded: null, text: 'App.tsx', value: 'a' },
    { key: 'r', depth: 1, expanded: null, text: 'README.md', value: 'r', selected: true }
  ];
  const m = treeList.create({ name: 'tree-list', options: {}, ids: {}, items: { item: items, group: [{ key: 'gp' }, { key: 'gs' }] } });
  assert.equal(m.props('item', 'r').attrs.tabindex, '0', '고른 항목이 Tab 진입점');
  assert.equal(m.props('item', 'a').attrs['aria-expanded'], null, '끝 항목에는 aria-expanded 가 없다');
  assert.equal(m.props('item', 's').attrs['aria-label'], 'src', '이름표 글자를 aria-label 로');
  assert.equal(m.props('group', 'gs').attrs.hidden, true, '접힌 가지의 묶음은 숨는다');
  assert.equal(m.props('group', 'gp').attrs.hidden, false);
  const key = (k, at) => { fire(m, 'item', 'keydown', ev({ key: k }), info({ self: true }), at); return m.takeEffects(); };
  assert.equal(key('ArrowDown', 's')[0].target.key, 'r', '접힌 src 의 자식(App)은 건너뛴다');
  assert.deepEqual(types(key('ArrowRight', 's')), ['emit'], '→ 는 접힌 가지를 펼친다');
  assert.equal(m.props('group', 'gs').attrs.hidden, false);
  assert.equal(key('ArrowRight', 's')[0].target.key, 'a', '→ 다시 누르면 첫 자식');
  assert.equal(key('ArrowLeft', 'a')[0].target.key, 's', '← 끝 항목은 부모로');
  key('ArrowLeft', 's');
  assert.equal(m.props('item', 's').attrs['aria-expanded'], 'false', '← 펼친 가지는 접는다');
  const fx = key('r', 'p');
  assert.equal(fx.find(f => f.type === 'focus').target.key, 'r', '글자 r 로 README');
  assert.equal(fx.find(f => f.type === 'timer').ms, 700);
  const sel = key('Enter', 's');
  assert.equal(sel[0].name, 'cherrie-tree-list:select');
  assert.equal(m.props('item', 's').attrs['aria-selected'], 'true');
  assert.equal(m.props('item', 'r').attrs['aria-selected'], 'false');
  fire(m, 'item', 'click', ev(), info({ targetParts: ['caret', 'item'] }), 'p');
  assert.equal(m.props('item', 'p').attrs['aria-expanded'], 'false', '갈매기는 펼침만 바꾼다');
  assert.equal(m.props('item', 'p').attrs['aria-selected'], 'false');
  fire(m, 'item', 'click', ev(), info({ targetParts: ['item', 'group', 'item'] }), 'p');
  assert.equal(m.props('item', 'p').attrs['aria-selected'], 'false', '자식 항목을 누른 것은 부모가 받지 않는다');
});

test('List 제어 값: 제어하면 누르기는 요청만(고름·:select 없음, 초점은 옮김), $control 은 사건 없이 바꾼다', () => {
  const items = [{ key: 'a', value: 'all' }, { key: 'b', value: 'm', selected: true }, { key: 'c', value: 'u', disabled: true }];
  const m = list.create({ name: 'list', options: {}, ids: {}, items: { option: items } });
  assert.equal(list.controls.value.get(m.getState()), 'm');
  m.send({ type: '$controlled', name: 'value', on: true });
  fire(m, 'option', 'click', ev(), info(), 'a');
  assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 'all' }]);
  assert.deepEqual(m.takeEffects(), [{ type: 'focus', target: { $part: 'option', key: 'a' } }], '초점 이동은 남고 :select 는 내지 않는다');
  assert.equal(m.props('option', 'b').attrs['aria-selected'], 'true', '승인 전에는 그대로');
  assert.equal(m.props('option', 'a').attrs.tabindex, '0', 'Tab 진입점은 누른 항목');
  m.send({ type: '$control', name: 'value', value: 'all' });
  assert.equal(m.props('option', 'a').attrs['aria-selected'], 'true');
  assert.equal(m.props('option', 'b').attrs['aria-selected'], 'false');
  assert.deepEqual(m.takeEffects(), [], '바깥이 정한 값은 사건을 내지 않는다');
  const before = m.getState();
  m.send({ type: '$control', name: 'value', value: 'all' });
  assert.equal(m.getState(), before, '같은 값은 상태를 바꾸지 않는다(다시 그리지 않는다)');
  m.send({ type: '$control', name: 'value', value: null });
  assert.equal(list.controls.value.get(m.getState()), null, 'null 은 모두 푼다');
  assert.equal(m.props('option', 'c').attrs['aria-selected'], 'false', '꺼진 항목은 마크업 그대로');
  m.send({ type: '$controlled', name: 'value', on: false });
  fire(m, 'option', 'click', ev(), info(), 'a');
  assert.equal(m.takeEffects()[1].name, 'cherrie-list:select', '제어를 풀면 다시 스스로 고른다');
});

test('TreeList 제어 값: value·expanded 는 요청만, 막힌 접기는 초점을 올리지 않는다, 같은 내용의 펼침 목록은 같은 값', () => {
  const items = [
    { key: 'p', depth: 0, expanded: 'true', text: 'p', value: 'p' },
    { key: 's', depth: 1, expanded: 'false', text: 's', value: 's' },
    { key: 'a', depth: 2, expanded: null, text: 'a', value: 'a' },
    { key: 'r', depth: 1, expanded: null, text: 'r', value: 'r', selected: true }
  ];
  const m = treeList.create({ name: 'tree-list', options: {}, ids: {}, items: { item: items, group: [{ key: 'gp' }, { key: 'gs' }] } });
  const C = treeList.controls;
  assert.equal(C.value.get(m.getState()), 'r');
  assert.deepEqual([...C.expanded.get(m.getState())], ['p']);
  assert.ok(sameValue(C.expanded.get(m.getState()), C.expanded.normalize(['p'])), '같은 내용이면 sameValue 로 같다');
  m.send({ type: '$controlled', name: 'value', on: true });
  m.send({ type: '$controlled', name: 'expanded', on: true });
  fire(m, 'item', 'keydown', ev({ key: 'Enter' }), info({ self: true }), 's');
  assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 's' }]);
  assert.deepEqual(m.takeEffects(), [], ':select 는 내지 않는다');
  assert.equal(m.props('item', 'r').attrs['aria-selected'], 'true');
  fire(m, 'item', 'click', ev(), info({ targetParts: ['caret', 'item'] }), 'p');
  const req = m.takeRequests();
  assert.deepEqual(req.map(r => [r.name, [...r.value]]), [['expanded', []]]);
  assert.deepEqual(m.takeEffects(), [{ type: 'focus', target: { $part: 'item', key: 'p' } }], '누른 항목 초점만 남고 :toggle·초점 올리기는 없다');
  assert.equal(m.props('item', 'p').attrs['aria-expanded'], 'true', '승인 전에는 펼친 그대로');
  m.send({ type: '$control', name: 'expanded', value: ['p', 's'] });
  assert.equal(m.props('item', 's').attrs['aria-expanded'], 'true');
  assert.equal(m.props('group', 'gs').attrs.hidden, false);
  assert.deepEqual(m.takeEffects(), [], '바깥이 정한 펼침은 사건을 내지 않는다');
  const items0 = m.getState().items;
  m.send({ type: '$control', name: 'expanded', value: ['s', 'p'] });
  assert.equal(m.getState().items, items0, '같은 집합이면 항목은 그대로다');
  assert.deepEqual([...C.expanded.get(m.getState())], ['s', 'p'], '부모가 준 차례 그대로 돌려준다(되울림 없음)');
  m.send({ type: '$control', name: 'value', value: 'a' });
  assert.equal(m.props('item', 'a').attrs['aria-selected'], 'true');
  assert.equal(m.props('item', 'r').attrs['aria-selected'], 'false');
});

// 연결 층은 sameValue(normalize(prop), get(state)) 로 견준다(core/values.js). 다르면 on<값>Change 를 부르고 되돌리기를 되풀이한다(되울림)
const settles = (spec, m, name, prop) => {
  m.send({ type: '$controlled', name, on: true });
  m.send({ type: '$control', name, value: prop });
  return sameValue(spec.controls[name].get(m.getState()), spec.controls[name].normalize(prop));
};

test('제어 값 되울림 없음: MultiSelect value·TreeList expanded 를 부모가 새 배열·다른 차례·없는 값으로 줘도 get 이 그 값과 같다', () => {
  for (const v of [['go', 'ts'], ['ts', 'go'], ['zz'], ['ts', 'zz'], [], ['ts', 'ts']]) {
    assert.ok(settles(multiSelect, msInit(), 'value', v.slice()), `MultiSelect value ${JSON.stringify(v)}`);
  }
  const tree = () => treeList.create({ name: 'tree-list', options: {}, ids: {}, items: { item: [
    { key: 'a', depth: 0, expanded: 'false', text: 'a', value: 'a' },
    { key: 'x', depth: 1, expanded: null, text: 'x', value: 'x' },
    { key: 'b', depth: 0, expanded: 'false', text: 'b', value: 'b' },
    { key: 'y', depth: 1, expanded: null, text: 'y', value: 'y' }
  ], group: [{ key: 'ga' }, { key: 'gb' }] } });
  for (const v of [['a', 'b'], ['b', 'a'], ['zz'], ['b', 'zz'], []]) {
    const m = tree();
    assert.ok(settles(treeList, m, 'expanded', v.slice()), `TreeList expanded ${JSON.stringify(v)}`);
  }
  const m = tree();
  settles(treeList, m, 'expanded', ['b', 'zz']);
  assert.equal(m.props('item', 'b').attrs['aria-expanded'], 'true', '있는 값은 따른다');
  assert.equal(m.props('item', 'a').attrs['aria-expanded'], 'false');
  fire(m, 'item', 'click', ev(), info({ targetParts: ['caret', 'item'] }), 'a');
  assert.deepEqual(m.takeRequests().map(r => [...r.value]), [['a', 'b']], '사용자가 바꾸려 하면 실제 값으로 요청한다');
});

test('TreeList 체크: 부모 체크는 자손 모두, 일부면 mixed, 처음 상태도 자식으로 셈', () => {
  const items = [
    { key: 'p', depth: 0, expanded: 'true', text: 'p', checked: 'false' },
    { key: 'a', depth: 1, expanded: null, text: 'a', checked: 'true' },
    { key: 'b', depth: 1, expanded: null, text: 'b', checked: 'false' }
  ];
  const m = treeList.create({ name: 'tree-list', options: { checkable: true }, ids: {}, items: { item: items, group: [{ key: 'g' }] } });
  assert.equal(m.props('root').attrs['aria-multiselectable'], 'true');
  assert.equal(m.props('item', 'p').attrs['aria-checked'], 'mixed', '처음 상태도 자식으로 셈한다');
  assert.equal(m.props('item', 'p').attrs['data-indeterminate'], true);
  assert.equal(m.props('item', 'p').attrs['aria-selected'], null, '체크 트리는 aria-selected 를 쓰지 않는다');
  fire(m, 'item', 'click', ev(), info({ targetParts: ['label', 'item'] }), 'p');
  const fx = m.takeEffects();
  assert.equal(fx.find(f => f.type === 'emit').name, 'cherrie-tree-list:check');
  assert.equal(fx.find(f => f.type === 'emit').detail.checked, 'true');
  assert.deepEqual(['p', 'a', 'b'].map(k => m.props('item', k).attrs['aria-checked']), ['true', 'true', 'true']);
  fire(m, 'item', 'click', ev(), info({ targetParts: ['item'] }), 'b');
  assert.deepEqual(['p', 'a', 'b'].map(k => m.props('item', k).attrs['aria-checked']), ['mixed', 'true', 'false']);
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

test('HoverCard: 카드의 role=dialog 는 연결 층이 문서에서 다시 읽어 와도 계속 낸다(내다 말다 하면 React 가 끝없이 다시 그린다)', () => {
  const m = mk(hoverCard);
  assert.equal(m.props('card').attrs.role, 'dialog');
  m.send({ type: '$options', options: { role: 'dialog' } });
  assert.equal(m.props('card').attrs.role, 'dialog', '코어가 적은 dialog 를 읽어 온 뒤에도 그대로');
  m.send({ type: '$options', options: { role: 'region' } });
  assert.equal(m.props('card').attrs.role, undefined, '작성자가 준 다른 역할은 건드리지 않는다');
});

test('Sidebar: 단추에 aria-controls 가 없으면 같은 순번의 하위 목록과 짝짓고 id 를 지어 잇는다. 마크업이 가진 것은 건드리지 않는다', () => {
  const bare = navSidebar.create({ name: 'sidebar', options: {}, ids: {}, idBase: 'cherrie-r1', items: { item: [], toggle: [{ key: ':r1:' }, { key: ':r2:', expanded: true }], sub: [{ key: ':r3:' }, { key: ':r4:' }] } });
  assert.equal(bare.props('toggle', ':r1:').attrs['aria-controls'], 'cherrie-r1-sub-r3');
  assert.deepEqual(bare.props('sub', ':r3:').attrs, { id: 'cherrie-r1-sub-r3', hidden: true });
  assert.deepEqual(bare.props('sub', ':r4:').attrs, { id: 'cherrie-r1-sub-r4', hidden: false });
  fire(bare, 'toggle', 'click', ev(), info(), ':r1:');
  assert.equal(bare.props('sub', ':r3:').attrs.hidden, false, '첫 단추는 첫 목록만 편다');
  assert.equal(bare.props('sub', ':r4:').attrs.hidden, false);
  // 지은 id 를 문서에서 다시 읽어 와도 같은 값을 낸다
  bare.send({ type: '$items', part: 'toggle', items: [{ key: ':r1:', controls: 'cherrie-r1-sub-r3', expanded: true }, { key: ':r2:', controls: 'cherrie-r1-sub-r4', expanded: true }] });
  bare.send({ type: '$items', part: 'sub', items: [{ key: ':r3:', id: 'cherrie-r1-sub-r3' }, { key: ':r4:', id: 'cherrie-r1-sub-r4' }] });
  assert.equal(bare.props('toggle', ':r2:').attrs['aria-controls'], 'cherrie-r1-sub-r4');
  assert.equal(bare.props('sub', ':r4:').attrs.id, 'cherrie-r1-sub-r4');
  const own = navSidebar.create({ name: 'sidebar', options: {}, ids: {}, idBase: 'cherrie-r1', items: { item: [], toggle: [{ key: 'a', controls: 's1' }], sub: [{ key: 'x', id: 's1' }] } });
  assert.equal(own.props('toggle', 'a').attrs['aria-controls'], undefined);
  assert.deepEqual(own.props('sub', 'x').attrs, { id: undefined, hidden: true });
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
  assert.equal(m.props('measure').attrs.inert, true, '측정 상자는 inert 라 안의 단추가 초점을 받지 않는다');
  assert.equal(m.props('gauge').attrs.tabindex, undefined, '측정 단추에 Tab 자리 속성을 달지 않는다');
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

/* ── FilterBar(0.2 7단계, PR #118 반대 검토 10) ── */
const fbGroups = () => [{ key: 'a', narrow: 'sheet', pressed: 1, changed: 0, picked: 0 }, { key: 'b', narrow: 'sheet', pressed: 0, changed: 2, picked: 1 }, { key: 'c', narrow: '', pressed: 5, changed: 0, picked: 0 }];
const mkFb = (options = {}) => filterBar.create({ name: 'filter-bar', options: { sheet: '', sheetFound: true, sheetMade: true, sheetBody: 0, ...options }, ids: {}, items: { group: fbGroups() } });

test('FilterBar: 「필터 N」은 접는 묶음만 센다. 단추를 누르면 접는 묶음만 시트 몸으로 옮기고, 닫히면 되돌린다', () => {
  const m = mkFb();
  m.connect();
  const t = m.props('toggle');
  assert.equal(t.attrs['aria-pressed'], 'true');
  assert.deepEqual(m.children('toggle')[1].children, ['필터 4'], 'c(접지 않는 묶음)의 5 는 세지 않는다');
  fire(m, 'toggle', 'click', ev(), info({ items: { group: fbGroups() } }));
  const fx = m.takeEffects();
  assert.deepEqual(fx.map(f => [f.type, f.target.key]), [['move', 'a'], ['move', 'b']]);
  assert.equal(m.api.isOpen(), true);
  fire(m, 'sheet', 'close');
  assert.deepEqual(m.takeEffects().map(f => [f.type, f.target.key]), [['move-back', 'a'], ['move-back', 'b']]);
});

test('FilterBar 초기화: 첫 박자에 기억(mark)·기본 칩·처음 값·MultiSelect 지우기 부탁을 내고, 둘째 박자는 기억한 칩 가운데서만 누른다. 시계 이름은 늘 같다', () => {
  const m = mkFb();
  m.connect();
  m.api.reset();
  const fx = m.takeEffects();
  const perGroup = ['mark', 'pick', 'restore-default', 'restore-default', 'restore-default', 'request'];
  assert.deepEqual(types(fx), ['unmark', ...perGroup, ...perGroup, 'timer']);
  const req = fx.find(f => f.type === 'request');
  assert.deepEqual(req.event, { type: 'clear' });
  const mark = fx.find(f => f.type === 'mark'), timer = fx.at(-1);
  assert.equal(timer.ms, 0);
  assert.equal(timer.id, mark.id, '시계와 기억은 같은 이름');
  assert.ok(!fx.some(f => f.type === 'remember-focus' || f.type === 'restore-focus'), '초점은 건드리지 않는다');
  // 빨리 두 번: 같은 이름의 시계라 실행기가 앞 것을 갈아 끼운다
  m.api.reset();
  assert.equal(m.takeEffects().at(-1).id, timer.id);
  m.send(timer.then);
  const rest = m.takeEffects();
  assert.deepEqual(types(rest), ['pick', 'pick', 'unmark']);
  assert.ok(rest.filter(f => f.type === 'pick').every(f => f.among === mark.id), '둘째 박자는 첫 박자에 기억한 칩만 누른다(그 사이 사용자가 누른 칩은 존중)');
});

test('FilterBar: 연결 층이 적은 data-sheet(코어가 지은 id)를 다시 읽어도 작성자 값으로 보지 않는다($options 되울림)', () => {
  const m = mkFb();
  m.connect();
  const made = m.props('root').attrs['data-sheet'];
  assert.ok(made, '작성자가 주지 않으면 지은 id 를 적는다');
  const s0 = m.getState();
  m.send({ type: '$options', options: { sheet: made, sheetFound: true, sheetMade: true, sheetBody: 1 } });
  assert.equal(m.props('root').attrs['data-sheet'], made, '되울림 뒤에도 계속 적는다');
  assert.equal(m.getState().given, s0.given);
});

test('FilterBar: 작성자 시트에는 표지(data-filter-bar-sheet="author")를 달고, 몸(data-cherrie-part="body")이 없으면 열지 않고 알린다', () => {
  const ok = mkFb({ sheet: 'my', sheetMade: false, sheetBody: 1 });
  ok.connect();
  assert.equal(ok.props('sheet').attrs['data-filter-bar-sheet'], 'author');
  assert.equal(ok.props('toggle').attrs['data-cherrie-open'], 'my');
  fire(ok, 'toggle', 'click');
  assert.deepEqual(ok.takeEffects().map(f => [f.type, f.into && f.into.$part, f.into && f.into.key]), [['move', 'sheet', '[data-cherrie-part="body"]'], ['move', 'sheet', '[data-cherrie-part="body"]']]);
  const bad = mkFb({ sheet: 'my', sheetMade: false, sheetBody: 0 });
  bad.connect();
  assert.equal(bad.props('toggle').attrs['data-cherrie-open'], null, '바닥 시트 부품이 열지 않게 여는 단추 표지를 떼어 둔다');
  fire(bad, 'toggle', 'click');
  const fx = bad.takeEffects();
  assert.deepEqual(types(fx), ['warn']);
  assert.match(fx[0].message, /data-cherrie-part="body"/);
  assert.equal(bad.api.isOpen(), false);
});
// 한 뿌리에 부품을 둘 붙이면(data-cherrie="field-validate form-layout") Cherrie.get 이 두 부품의 API 를 합쳐 준다. 같은 이름의 메서드가 있으면
// 먼저 붙은 부품 것만 남으므로, 저장소 마크업이 함께 쓰는 조합마다 메서드 이름이 겹치지 않는지 본다
test('한 뿌리에 함께 붙이는 부품끼리 API 메서드 이름이 겹치지 않는다', () => {
  const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const byName = new Map(allSpecs.map(sp => [sp.name, sp]));
  const SKIP = new Set(['node_modules', 'dist', 'out', '.git', 'vendor']);
  /** @param {string} dir @returns {string[]} */
  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => (SKIP.has(e.name) ? [] : e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(html|md|js|jsx|mjs)$/.test(e.name) ? [path.join(dir, e.name)] : []));
  const combos = new Set();
  ['components', 'examples', 'src', 'docs'].flatMap(d => walk(path.join(repo, d))).forEach(f => {
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/data-cherrie="([a-z0-9-]+(?: [a-z0-9-]+)+)"/g)) {
      const names = m[1].split(' ').filter(n => byName.has(n)).sort();
      if (names.length > 1) combos.add(names.join(' '));
    }
  });
  assert.ok(combos.has('field-validate form-layout'), '저장소가 쓰는 조합을 찾는다');
  const apiNames = name => Object.keys(mk(byName.get(name)).api || {});
  combos.forEach(combo => {
    const names = combo.split(' ');
    names.forEach((a, i) => names.slice(i + 1).forEach(b => {
      const both = apiNames(a).filter(k => apiNames(b).includes(k));
      assert.deepEqual(both, [], `${a} 와 ${b} 의 API 이름이 겹친다`);
    }));
  });
});
test('MultiSelect: 값이 목록보다 먼저 오면(붙기 전의 defaultValue·value) 목록이 처음 올 때 그 값으로 고른다', () => {
  const opts = [{ key: 'a', value: 'a', label: '에이' }, { key: 'b', value: 'b', label: '비' }, { key: 'c', value: 'c', label: '씨' }];
  const mk = () => multiSelect.create({ name: 'multi-select', options: { emptyText: '', placeholder: '고릅니다' }, ids: { input: 'ms' }, items: {}, label: '' });
  const picked = m => m.getState().picked.map(x => x.label);
  const early = mk();
  early.send({ type: '$control', name: 'value', value: ['c', 'a', '없음'] });
  assert.deepEqual(picked(early), [], '목록이 없으면 고를 항목이 없다');
  early.send({ type: '$items', part: 'sourceOption', items: opts });
  assert.deepEqual(picked(early), ['씨', '에이'], '받은 차례대로, 없는 값은 뺀다');
  assert.equal(early.props('input').attrs.placeholder, '', '고른 것이 있으면 자리 글자를 비운다');
  // 먼저 받은 값은 한 번만 쓴다. 사용자가 태그를 지운 뒤 목록이 비었다가 다시 와도(다시 불러오기) 지운 항목이 되살아나지 않는다
  const reload = m => { m.send({ type: '$items', part: 'sourceOption', items: [] }); m.send({ type: '$items', part: 'sourceOption', items: opts }); m.takeEffects(); };
  early.send({ type: 'tag-remove', value: 'c' });
  early.takeEffects();
  reload(early);
  assert.deepEqual(picked(early), ['에이'], '지운 태그는 돌아오지 않는다');
  early.send({ type: 'clear' });
  reload(early);
  assert.deepEqual(picked(early), [], '모두 지운 뒤에도 돌아오지 않는다');
  // 진짜 기계의 차례(항목을 갖고 만든 뒤 기본값을 받는다)에서도 같다. 바뀐 값을 알리는 효과도 없다
  const real = multiSelect.create({ name: 'multi-select', options: { emptyText: '', placeholder: '고릅니다' }, ids: { input: 'ms' }, items: { sourceOption: opts }, label: '' });
  real.send({ type: '$control', name: 'value', value: ['a'] });
  real.send({ type: 'tag-remove', value: 'a' });
  real.takeEffects();
  real.send({ type: '$items', part: 'sourceOption', items: [] });
  real.send({ type: '$items', part: 'sourceOption', items: opts });
  assert.deepEqual(picked(real), []);
  assert.deepEqual(real.takeEffects().filter(f => f.type === 'emit'), []);
  const cleared = multiSelect.create({ name: 'multi-select', options: { emptyText: '', placeholder: '고릅니다' }, ids: { input: 'ms' }, items: { sourceOption: opts }, label: '' });
  cleared.send({ type: '$control', name: 'value', value: ['b', 'c'] });
  cleared.send({ type: 'clear' });
  reload(cleared);
  assert.deepEqual(picked(cleared), []);
  // 목록 없이 만든 기계(불러오는 중)는 받은 값을 목록이 올 때까지 쥐고 있다. 빈 목록이 먼저 와도 버리지 않는다
  const loading = mk();
  loading.send({ type: '$control', name: 'value', value: ['b'] });
  loading.send({ type: '$items', part: 'sourceOption', items: [] });
  loading.send({ type: '$items', part: 'sourceOption', items: opts });
  assert.deepEqual(picked(loading), ['비']);
  // 값이 없으면 <option selected> 를 따른다
  const marked = mk();
  marked.send({ type: '$items', part: 'sourceOption', items: opts.map(x => ({ ...x, selected: x.value === 'b' })) });
  assert.deepEqual(picked(marked), ['비']);
});

test('Select: 붙기 전 항목(selected·label·value·index 를 모른다)은 원본의 값과 항목의 글자로 고른 항목을 정한다', () => {
  const hinted = [{ key: 'a', text: '선택해  주세요', value: '' }, { key: 'b', text: ' 팀원 전체 ' }, { key: 'c', text: '초대한 사람만', disabled: true }];
  const mk = (items, sourceValue) => select.create({ name: 'select', options: { sourceValue }, ids: { source: 'se' }, items: { sourceOption: items }, label: '' });
  const shown = m => m.children('trigger')[0];
  // 제어·비제어 값(원본의 value·defaultValue): 글자가 값인 항목을 고른다
  assert.deepEqual(shown(mk(hinted, '팀원 전체')).children, ['팀원 전체']);
  // 값이 없으면 꺼지지 않은 첫 항목. 값이 빈 첫 항목은 안내 글이다
  const first = shown(mk(hinted, undefined));
  assert.deepEqual([first.children[0], first.attrs['data-placeholder']], ['선택해 주세요', true]);
  // 없는 값이면 브라우저처럼 첫 항목
  assert.deepEqual(shown(mk(hinted, '없음')).children, ['선택해 주세요']);
  assert.deepEqual(shown(mk([{ key: 'x', text: '꺼짐', disabled: true }, { key: 'y', text: '켜짐' }], undefined)).children, ['켜짐']);
  // 항목이 나중에 와도 같다($items)
  const late = mk([], '팀원 전체');
  late.send({ type: '$items', part: 'sourceOption', items: hinted });
  assert.deepEqual(shown(late).children, ['팀원 전체']);
  assert.deepEqual(late.getState().items.map(x => x.index), [0, 1, 2], '차례가 index 다');
  // 요소에서 읽은 항목(selected 를 안다)은 원본의 값을 보지 않는다
  const dom = [{ key: 'a', value: 'a', label: '에이', selected: false, index: 0 }, { key: 'b', value: 'b', label: '비', selected: true, index: 1 }];
  assert.deepEqual(shown(mk(dom, 'a')).children, ['비']);
  assert.equal(mk(dom.map(x => ({ ...x, selected: false })), 'a').getState().selKey, null);
});
console.log(`\n${passed}개 통과${failed.length ? `, ${failed.length}개 실패` : ''}`);
if (failed.length) process.exitCode = 1;
