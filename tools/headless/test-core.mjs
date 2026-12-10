// 헤드리스 코어 단위 시험. 브라우저 없이 node 로 돈다: node tools/headless/test-core.mjs
// 코어가 DOM 을 쓰지 않는다는 것(전역 document·window 가 없어도 돈다)도 함께 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dialog, drawer, menu, combobox } from '../../src/headless/core/index.js';
import { splitHit, particle, filterOptions } from '../../src/headless/core/text.js';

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
const test = (name, fn) => { fn(); passed++; console.log(`PASS: ${name}`); };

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

test('Dialog: role=alertdialog 면 첫 초점이 발의 닫는 단추', () => {
  const m = dialog.create(dlgInit({ options: { variant: 'dialog', alert: true } }));
  m.api.open();
  const f = m.takeEffects().find(x => x.type === 'focus-initial');
  assert.deepEqual(f.strategies[1], { match: 'ref', ref: { $part: 'closer' }, within: { $part: 'footer' }, exclude: [{ $part: 'close' }] });
});

/* ── Drawer(같은 기계의 변형) ── */
test('Drawer: 세 단까지 쌓이고, 아래 단은 data-under, 둘째 단부터 돌아가기 단추', () => {
  const a = drawer.create({ ...dlgInit({ name: 'drawer', label: '프로젝트 설정' }), options: { variant: 'drawer' } });
  const b = drawer.create({ ...dlgInit({ name: 'drawer', label: '권한 설정' }), options: { variant: 'drawer' } });
  const c = drawer.create({ ...dlgInit({ name: 'drawer', label: '셋째' }), options: { variant: 'drawer' } });
  const d = drawer.create({ ...dlgInit({ name: 'drawer', label: '넷째' }), options: { variant: 'drawer' } });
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
  assert.deepEqual(fx.find(f => f.type === 'emit').detail, { q: '대' });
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

console.log(`\n${passed}개 통과`);
