// 입력 부품 묶음(0.2 7단계 input)의 React 견주기가 동어반복이 아닌지 본다. tools/react/test-react.mjs 가 부른다.
// 견주기(scenarios)는 React 쪽 화면이 미리보기와 같은지만 본다. React 쪽 파일이 대응표가 낼 클래스를 손으로 적으면 대응표가 틀려도 통과한다.
// 그래서 세 가지를 더 본다.
//   1. 손으로 적은 클래스: React 쪽 파일(tools/react/pages/input/<부품>.jsx)의 글자에 그 부품 대응표의 클래스가 나오면 실패다.
//   2. 설명 못 하는 클래스: 그린 React 쪽에서 부품 뿌리 안의 cherrie- 클래스는 모두 어떤 대응표에 있거나, 미리보기에서 부품 뿌리 밖(쪽 틀)에 쓰인 것이어야 한다.
//   3. 양성 대조: 그린 쪽에서 뿌리 부위의 대응표 클래스를 지우면 캡처가 달라진다(견주기의 캡처가 대응표의 빠짐을 잡는다).
//      그리고 1·2 의 검사 함수에 일부러 틀린 입력을 넣어 실제로 잡는지 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, readPartmaps } from '../../scripts/gen/model.mjs';
import { decodePNG } from '../capture/png.mjs';

/** 대응표 하나의 클래스(부위 class, 변형 클래스) */
export function partmapClasses(map) {
  return Object.values(map.parts).flatMap(p => [...(p.class || '').split(/\s+/), ...Object.values(p.variants || {}).flatMap(v => Object.values(v))]).filter(Boolean);
}

/** 글자 안에서 손으로 적은 대응표 클래스(따옴표나 공백으로 끊긴 낱말) */
export function handwritten(src, classes) {
  return [...new Set(classes.filter(c => new RegExp(`(^|["'\`\\s])${c.replace(/[-_]/g, m => `\\${m}`)}(?=["'\`\\s])`).test(src)))];
}

/** 설명 못 하는 클래스 */
export function unexplained(found, allowed) {
  return [...new Set(found.filter(c => c.startsWith('cherrie-') && !allowed.has(c)))];
}

/**
 * 아직 이 갈래에 대응표가 없는 정적 부품의 클래스 → 그 대응표가 있는 갈래. 그 갈래가 cherrie/0.2 에 합쳐지면 이 표에서 지운다.
 * 표에 있어도 지금 대응표가 설명하면 기다림으로 세지 않는다
 */
const PENDING = {
  'cherrie-check': 'cherrie/port-static checkbox.json',
  'cherrie-check__box': 'cherrie/port-static checkbox.json',
  'cherrie-check__tick': 'cherrie/port-static checkbox.json',
  'cherrie-check__dash': 'cherrie/port-static checkbox.json',
  'cherrie-stack': 'cherrie/port-static stack.json',
  'cherrie-stack--16': 'cherrie/port-static stack.json',
  'cherrie-btn--primary': 'cherrie/port-static button.json'
};

function visibleDiff(a, b) {
  const ia = decodePNG(a), ib = decodePNG(b);
  if (ia.width !== ib.width || ia.height !== ib.height) return Infinity;
  let n = 0;
  for (let i = 0; i < ia.data.length; i += 4) {
    if (Math.abs(ia.data[i] - ib.data[i]) > 2 || Math.abs(ia.data[i + 1] - ib.data[i + 1]) > 2 || Math.abs(ia.data[i + 2] - ib.data[i + 2]) > 2) n++;
  }
  return n;
}

/**
 * @param {{ open: Function, components: string[], fail: (msg: string) => void, pass: (msg: string) => void }} env
 * components: 부품 폴더 이름(React 쪽이 있는 입력 부품)
 */
export async function auditInput({ open, components, fail, pass }) {
  // 검사 함수가 실제로 잡는가(양성 대조)
  assert.deepEqual(handwritten('<div className="cherrie-x cherrie-y__a">', ['cherrie-y__a', 'cherrie-z']), ['cherrie-y__a']);
  assert.deepEqual(handwritten('<div className="cherrie-y__ab">', ['cherrie-y__a']), []);
  assert.deepEqual(unexplained(['cherrie-a', 'cherrie-b', 'app-c'], new Set(['cherrie-a'])), ['cherrie-b']);

  const maps = (await readPartmaps()).map(x => x.map);
  // 대응표의 아이콘 자리(iconSlots)는 디자인 층(src/design/decorate.js)이 cherrie-icon 으로 그린다. 그 클래스도 대응표가 설명한다
  const all = new Set([...maps.flatMap(partmapClasses), ...(maps.some(m => (m.iconSlots || []).length) ? ['cherrie-icon'] : [])]);
  const byFolder = Object.fromEntries(maps.map(m => [m.component, m]));
  // 부품 폴더 이름과 대응표 이름이 다른 것
  const FOLDER = { TextField: 'FieldValidate', FileUpload: 'Upload' };
  for (const folder of components) {
    const map = byFolder[FOLDER[folder] || folder];
    if (!map) { fail(`${folder}: 대응표가 없다`); continue; }
    const own = partmapClasses(map);
    const name = map.headless;
    // 미리보기에서 이 부품 뿌리 밖(쪽 틀)에 쓰인 클래스
    const before = await open(`/components/${folder}/preview.html`);
    const chrome = await before.page.evaluate(n => [...document.querySelectorAll('[class]')]
      .filter(e => !e.closest(`[data-cherrie~="${n}"]`)).flatMap(e => [...e.classList]), name);
    await before.page.close();

    const src = await fs.readFile(path.join(root, 'tools/react/pages/input', `${folder}.jsx`), 'utf8');
    // 미리보기가 부품 뿌리 밖에 정적 마크업으로 쓰는 클래스는 React 쪽도 손으로 적는다(TextField 의 정적 오류 칸 견본이 폼 검사의 오류 칸 클래스를 쓴다)
    const hand = handwritten(src, own.filter(c => !chrome.includes(c)));
    if (hand.length) fail(`${folder}: React 쪽 파일이 대응표의 클래스를 손으로 적었다(${hand.join(', ')})`);

    const rootClasses = (map.parts.root && map.parts.root.class || '').split(/\s+/).filter(Boolean);
    const rootClass = rootClasses.find(c => c.includes(name)) || rootClasses[0];
    // 뿌리에 대응표 클래스가 없는 부품(폼 검사: 모양은 작성자가 고른다)은 data-cherrie 표시로 뿌리를 찾는다
    const rootSel = rootClass ? `.${rootClass}` : `[data-cherrie~="${name}"]`;
    const allowed = new Set([...all, ...chrome, ...Object.keys(PENDING)]);
    const after = await open(`/components/${folder}/react.html`, { ready: 'html[data-react-ready]' });
    const p = after.page;
    const inRoot = sel => p.evaluate(rs => [...document.querySelectorAll(rs)].flatMap(r => [r, ...r.querySelectorAll('[class]')]).flatMap(e => [...e.classList]), sel);
    const found = await inRoot(rootSel);
    const odd = unexplained(found, allowed);
    if (odd.length) fail(`${folder}: 부품 안에 대응표로 설명 못 하는 클래스(${odd.join(', ')})`);
    const roots = await p.evaluate(rs => document.querySelectorAll(rs).length, rootSel);
    if (!roots) fail(`${folder}: React 쪽에 뿌리 ${rootSel} 가 없다`);
    const pending = [...new Set(found.filter(c => PENDING[c] && !all.has(c) && !chrome.includes(c)))];

    // 양성 대조: 대응표 클래스를 지우면 화면이 달라진다. 뿌리 클래스가 있으면 그것, 없으면 뿌리 안의 이 부품 대응표 클래스 모두.
    // 처음 화면에 그 클래스가 없으면(오류 칸) 시험 자료의 auditProbe(제출 등)로 보이게 한 뒤 지운다
    const data = await import(pathToFileURL(path.join(root, 'tools/headless/input', `${folder}.mjs`)).href);
    if (!rootClass && data.auditProbe) { await data.auditProbe(p); await p.waitForTimeout(300); }
    const ownIn = [...new Set((await inRoot(rootSel)).filter(c => own.includes(c)))];
    await p.mouse.move(0, 0);
    const a = await p.screenshot({ fullPage: true });
    /** cs 를 지우고 찍어 처음 화면과 견준다 @param {string[]} cs */
    const strip = async cs => {
      await p.evaluate(list => list.forEach(c => document.querySelectorAll(`.${c}`).forEach(e => e.classList.remove(c))), cs);
      await p.waitForTimeout(50);
      return cs.length ? visibleDiff(a, await p.screenshot({ fullPage: true })) : 0;
    };
    // 뿌리 클래스만 지워 본다. 그것이 이 화면에서 보이는 일을 하지 않으면(DateTimeInput 뿌리는 긴 시간 글자의 오른쪽 여백만 맡는다.
    // 전환을 끈 끝 상태에서는 화면이 같다) 뿌리 안의 이 부품 대응표 클래스를 모두 지운다
    let targets = rootClass ? [rootClass] : ownIn;
    let n = await strip(targets);
    if (!(n > 0) && rootClass && ownIn.length) { targets = [rootClass, ...ownIn.filter(c => c !== rootClass)]; n = await strip(targets); }
    await p.close();
    const what = targets.length ? targets.map(c => `.${c}`).join(', ') : '(대응표 클래스 없음)';
    if (!(n > 0)) fail(`${folder}: ${what} 를 지워도 캡처가 같다(견주기가 대응표의 빠짐을 못 잡는다)`);
    if (pending.length) console.log(`  ${folder}: 다른 갈래의 대응표를 기다리는 클래스 ${pending.map(c => `${c}(${PENDING[c]})`).join(', ')}`);
    if (!hand.length && !odd.length && n > 0) pass(`${folder}: 손으로 적은 대응표 클래스 0, 설명 못 하는 클래스 0, ${what} 를 지우면 다른 화소 ${n === Infinity ? '크기 달라짐' : n}`);
  }
}
