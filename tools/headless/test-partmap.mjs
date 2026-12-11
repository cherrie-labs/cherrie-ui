// 부위 대응표(src/partmap/*.json)가 디자인 CSS·헤드리스 코어와 맞는가. 대응표는 손으로 쓰는 원천이라, 어긋나도 생성기는 조용히 낡은 클래스를 붙인다.
//   node tools/headless/test-partmap.mjs
// 1. 대응표의 클래스(부위 class, 변형 클래스)가 src/css 에 선택자로 있다. CSS 규칙 없이 옛 스크립트가 달던 표시 클래스(.cherrie-listbox__groupbox)는 얼린 기준(legacy.mjs, 태그의 옛 묶음)에 있으면 된다
// 2. 코어 부위가 모두 대응표에 있고(생성기 모형이 멈추지 않는다), 대응표의 "vnode" 부위는 코어가 data-cherrie-part 로 낸다
// 3. 대응표가 부르는 아이콘이 vendor/phosphor 에 있다
// 4. 꼴: 알 수 없는 칸(오타), 기준 부위(in) 없는 vnode 부위는 실패다(생성기도 같은 검사로 멈춘다)
// 코어 없는 부품("static": true)은 코어 명세 대신 main 부위 root 하나를 두고, 1·3·4 를 같게 본다(코어 부위·vnode 검사는 해당 없음)
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { root, readPartmaps, buildModels, iconNames, schemaProblems } from '../../scripts/gen/model.mjs';
import { legacyRoot } from './legacy.mjs';

const cssDir = path.join(root, 'src/css');
const css = (await Promise.all((await fs.readdir(cssDir)).filter(f => f.endsWith('.css')).map(f => fs.readFile(path.join(cssDir, f), 'utf8')))).join('\n');
// 옛 행동 스크립트는 작업 트리에 없다. 옛 스크립트가 달던 표시 클래스는 얼린 기준의 옛 묶음(components/bundle.js)에서 찾는다
const js = await fs.readFile(path.join(await legacyRoot(), 'components/bundle.js'), 'utf8');
const coreDir = path.join(root, 'src/headless/core');
const core = (await Promise.all((await fs.readdir(coreDir)).filter(f => f.endsWith('.js')).map(f => fs.readFile(path.join(coreDir, f), 'utf8')))).join('\n');

const hasClass = c => new RegExp(`\\.${c.replace(/[-_]/g, m => `\\${m}`)}(?![\\w-])`).test(css);
const problems = [];
let classes = 0, vnodes = 0;
for (const { file, map } of await readPartmaps()) {
  problems.push(...schemaProblems(file, map));
  for (const [name, p] of Object.entries(map.parts)) {
    const list = [...(p.class || '').split(/\s+/), ...Object.values(p.variants || {}).flatMap(v => Object.values(v))].filter(Boolean);
    for (const c of list) { classes++; if ((p.markers || []).includes(c)) continue; if (!hasClass(c) && !js.includes(`"${c}"`)) problems.push(`${file}: 부위 ${name} 의 클래스 .${c} 가 src/css·얼린 기준의 옛 묶음에 없다`); }
    if (p.vnode) { vnodes++; if (!core.includes(`"data-cherrie-part": "${name}"`)) problems.push(`${file}: vnode 부위 ${name} 를 코어가 내지 않는다`); }
  }
}
const models = await buildModels(); // 코어 부위가 대응표에 없으면 여기서 멈춘다
const icons = iconNames(models);
for (const n of icons) {
  for (const w of ['regular', 'bold']) await fs.access(path.join(root, 'vendor/phosphor', w, `${n}.svg`)).catch(() => problems.push(`아이콘 ${n}(${w}) 이 vendor/phosphor 에 없다`));
}
// 검사가 실제로 잡는가: 칸 이름 오타, 기준 부위 없는 vnode 부위, 없는 클래스
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: { clas: 'y' } } }).length, 1);
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: { vnode: true } } }).length, 1);
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: { in: 'b' } } }).length, 1);
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: { class: 'y' } }, extra: 1 }).length, 1);
assert.deepEqual(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: { class: 'y' } } }), []);
// of 는 대응표의 다른 코어 부위를 가리킨다(없는 부위·별칭의 별칭·디자인 부위는 막는다)
assert.deepEqual(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: { class: 'y' }, b: { of: 'a' } } }), []);
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { b: { of: 'a' } } }).length, 1);
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: {}, b: { of: 'a' }, c: { of: 'b' } } }).length, 1);
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { a: {}, b: { of: 'a', design: true } } }).length, 1);
assert.equal(hasClass('cherrie-dialog'), true);
assert.equal(hasClass('cherrie-dialog__nope'), false);
// 코어 없는 부품(static): main 부위 root 하나, headless 없음, vnode 없음
const st = parts => ({ component: 'X', static: true, parts });
assert.deepEqual(schemaProblems('t', st({ root: { main: true, tag: 'div' } })), []);
assert.equal(schemaProblems('t', st({ root: { tag: 'div' } })).length, 1);
assert.equal(schemaProblems('t', st({ other: { main: true } })).length, 1);
assert.equal(schemaProblems('t', { ...st({ root: { main: true } }), headless: 'x' }).length, 1);
assert.equal(schemaProblems('t', st({ root: { main: true }, v: { vnode: true, in: 'root' } })).length, 1);
assert.equal(schemaProblems('t', { component: 'X', headless: 'x', parts: { root: { main: true } } }).length, 1);
assert.equal(schemaProblems('t', st({ root: { main: true, name: 'Foo' } })).length, 1);
// 표시 클래스는 부위의 클래스 안에 있어야 한다
assert.deepEqual(schemaProblems('t', st({ root: { main: true, class: 'a b', markers: ['b'] } })), []);
assert.equal(schemaProblems('t', st({ root: { main: true, class: 'a', markers: ['zz'] } })).length, 1);
// 5. 완전성(코어 없는 부품): 부품 줄기(cherrie-btn, cherrie-table …)를 가진 클래스가 src/css·components/*/preview.html·README 에 나오면 대응표에 있어야 한다.
//    대응표를 지우거나 빠뜨려도 시험이 통과하는 순환(대응표에서 prop 을 풀어 견주기)을 끊는다. 일부러 뺀 것은 COMPLETE_IGNORE 에 까닭과 함께 적는다
const COMPLETE_IGNORE = {
  // 'cherrie-xxx__yyy': '까닭'
};
export function completeness(staticMaps, sources) {
  const stemOf = c => c.split(/__|--/)[0];
  const owned = new Map(); // 줄기 → 부품
  const known = new Set();
  for (const m of staticMaps) for (const p of Object.values(m.parts)) {
    for (const c of [...(p.class || '').split(/\s+/), ...Object.values(p.variants || {}).flatMap(v => Object.values(v)), ...(p.markers || [])].filter(Boolean)) { known.add(c); owned.set(stemOf(c), m.component); }
  }
  const out = [];
  for (const [where, text] of Object.entries(sources)) {
    for (const c of new Set(text.match(/cherrie-[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?(?![\w*-])/g) || [])) {
      if (!owned.has(stemOf(c)) || known.has(c) || COMPLETE_IGNORE[c]) continue;
      out.push(`${owned.get(stemOf(c))}: .${c} 가 ${where} 에 있는데 대응표에 없다`);
    }
  }
  return out;
}
{
  const staticMaps = (await readPartmaps()).map(r => r.map).filter(m => m.static);
  const readMany = async (dir, name) => (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).filter(d => d.isDirectory()).map(d => fs.readFile(path.join(dir, d.name, name), 'utf8').catch(() => '')))).join('\n');
  const sources = { 'src/css': css, 'components 미리보기': await readMany(path.join(root, 'components'), 'preview.html'), 'components README': await readMany(path.join(root, 'components'), 'README.md') };
  const miss = completeness(staticMaps, sources);
  problems.push(...miss);
  // 양성 대조: 대응표에서 부위·변형 하나를 지우면 이 검사가 잡는다
  const clone = structuredClone(staticMaps);
  delete clone.find(m => m.component === 'Button').parts.root.variants.variant.danger;
  assert.ok(completeness(clone, sources).some(x => /cherrie-btn--danger/.test(x)), '완전성 검사가 지운 변형을 못 잡는다');
  const clone2 = structuredClone(staticMaps);
  delete clone2.find(m => m.component === 'Tag').parts.remove;
  assert.ok(completeness(clone2, sources).some(x => /cherrie-tag__remove/.test(x)), '완전성 검사가 지운 부위를 못 잡는다');
  // 변형 이름 규칙의 반례
  const bad = v => schemaProblems('t', { component: 'X', static: true, parts: { root: { main: true, tag: 'div', variants: v } } }).length;
  assert.equal(bad({ as: { a: 'x' } }), 1);       // 예약 이름
  assert.equal(bad({ title: { a: 'x' } }), 1);    // 네이티브 속성 이름
  assert.equal(bad({ tone: { true: 'a', b: 'c' } }), 1); // 참·거짓과 글자 값을 섞음
  assert.equal(bad({ tone: { a: 'x' }, flag: { true: 'y' } }), 0);
  assert.equal(schemaProblems('t', { component: 'X', static: true, parts: { root: { main: true, tag: 'input', variants: { size: { sm: 'x' } } } } }).length, 1); // input 의 size
  assert.equal(schemaProblems('t', { component: 'X', static: true, parts: { root: { main: true, tag: 'input', allowNative: ['size'], variants: { size: { sm: 'x' } } } } }).length, 0);
}

// 6. 완전성(코어 있는 부품, 7단계 묶음 E): 같은 검사를 data 묶음 부품에도 건다. 부품 줄기는 그 부품이 처음 갖는 줄기만이다
//    (MetadataList.Copy 가 함께 다는 cherrie-btn 은 Button 의 줄기라 빌린 것). 그리기 층(src/js)이 SVG·그림 안에 만드는 클래스는
//    대응표 부위가 아니므로 DRAWN 에 까닭과 함께 적고, 그 파일에 실제로 있는지 본다(목록이 낡지 않게)
{
  const DATA = ['Timestamp', 'Stat', 'MetadataList', 'Timer', 'CodeBlock', 'Chat', 'Composer', 'ChatPanel', 'Chart', 'Mermaid', 'Popover', 'Tooltip', 'HoverCard', 'Banner', 'Toast', 'InlineConfirm', 'CopyButton', 'BottomSheet', 'OverflowList', 'DataTable'];
  const BORROWED = { 'cherrie-tabs': 'Tabs 부품의 클래스. Mermaid 보기 탭이 빌려 쓴다', 'cherrie-icon': 'Icon 부품의 클래스. Banner 앞머리 아이콘이 빌려 쓴다' };
  // DataTable 이 빌려 쓰는 다른 부품의 클래스(그 부품들은 대응표의 뿌리 줄기가 달라 others 에 안 잡힌다)
  Object.assign(BORROWED, { 'cherrie-input-wrap': 'Input 의 아이콘 감싸개. DataTable 검색 칸이 빌려 쓴다', 'cherrie-select': 'Select 의 클래스. DataTable 쪽당 개수가 빌려 쓴다', 'cherrie-table-wrap': 'Table.Wrap 의 클래스. DataTable 이 표를 감쌀 때 빌려 쓴다' });
  /** @type {Record<string, { file: string, why: string, classes: string[] }>} */
  const DRAWN = {
    Chart: { file: 'src/js/chart.js', why: '그리기가 SVG 안에 만드는 축·선·막대·점·도움말 칸', classes: ['cherrie-chart--texture', 'cherrie-chart__area', 'cherrie-chart__bar', 'cherrie-chart__cross', 'cherrie-chart__dot', 'cherrie-chart__empty', 'cherrie-chart__gridline', 'cherrie-chart__gridline--base', 'cherrie-chart__hit', 'cherrie-chart__label', 'cherrie-chart__line', 'cherrie-chart__mark--partial', 'cherrie-chart__note', 'cherrie-chart__note--danger', 'cherrie-chart__note--info', 'cherrie-chart__note--success', 'cherrie-chart__note--warning', 'cherrie-chart__pattern-bg', 'cherrie-chart__pattern-ink', 'cherrie-chart__switch', 'cherrie-chart__tick', 'cherrie-chart__tick--cat', 'cherrie-chart__tip-exact', 'cherrie-chart__tip-key', 'cherrie-chart__tip-label', 'cherrie-chart__tip-row', 'cherrie-chart__tip-row--on', 'cherrie-chart__tip-title', 'cherrie-chart__tip-value'] },
    Mermaid: { file: 'src/js/mermaid.js', why: '그리기가 Mermaid 그림 둘레에 만드는 칸(그림·원문 줄·오류·기다림)', classes: ['cherrie-mermaid--captioned', 'cherrie-mermaid__error', 'cherrie-mermaid__excerpt', 'cherrie-mermaid__ln', 'cherrie-mermaid__msg', 'cherrie-mermaid__overflow-hint', 'cherrie-mermaid__rendered', 'cherrie-mermaid__sep', 'cherrie-mermaid__sizer', 'cherrie-mermaid__wait'] }
  };
  const drawnSrc = Object.fromEntries(await Promise.all(Object.entries(DRAWN).map(async ([k, d]) => [k, await fs.readFile(path.join(root, d.file), 'utf8')])));
  for (const [k, d] of Object.entries(DRAWN)) for (const c of d.classes) {
    const short = c.replace(/^cherrie-[a-z]+(?:-[a-z]+)*?(?=__|--)/, '');
    // 갈래 끝을 값으로 잇는 꼴(`cherrie-chart__note--${tone}`)도 만든 것으로 본다
    if (![c, short, c.replace(/--[a-z]+$/, '--$')].some(x => drawnSrc[k].includes(x))) problems.push(`DRAWN ${k}: .${c} 를 ${d.file} 가 만들지 않는다(목록이 낡았다)`);
  }
  const all = (await readPartmaps()).map(r => r.map);
  const rootStem = m => ((m.parts.root || Object.values(m.parts).find(p => p.main) || {}).class || '').split(/\s+/)[0].split(/__|--/)[0];
  const others = new Set(all.filter(m => !DATA.includes(m.component)).map(rootStem).filter(Boolean));
  /** @param {any[]} maps @param {Record<string, string>} sources */
  const coreComplete = (maps, sources) => {
    const stemOf = c => c.split(/__|--/)[0];
    const owned = new Map(), known = new Set();
    for (const m of maps) {
      for (const p of Object.values(m.parts)) for (const c of [...(p.class || '').split(/\s+/), ...Object.values(p.variants || {}).flatMap(v => Object.values(v)), ...(p.markers || [])].filter(Boolean)) {
        known.add(c);
        const s = stemOf(c);
        if (!others.has(s) && !BORROWED[s] && s !== 'cherrie-sr-only') owned.set(s, m.component);
      }
      for (const c of DRAWN[m.component]?.classes || []) known.add(c);
    }
    const out = [];
    for (const [where, text] of Object.entries(sources)) {
      for (const c of new Set(text.match(/cherrie-[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?(?![\w*-])/g) || [])) {
        if (!owned.has(stemOf(c)) || known.has(c)) continue;
        out.push(`${owned.get(stemOf(c))}: .${c} 가 ${where} 에 있는데 대응표·DRAWN 에 없다`);
      }
    }
    return out;
  };
  const dataMaps = all.filter(m => DATA.includes(m.component));
  assert.equal(dataMaps.length, DATA.length, 'data 묶음 대응표가 모자란다');
  const readMany = async (dir, name) => (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).filter(d => d.isDirectory()).map(d => fs.readFile(path.join(dir, d.name, name), 'utf8').catch(() => '')))).join('\n');
  const sources = { 'src/css': css, 'components 미리보기': await readMany(path.join(root, 'components'), 'preview.html'), 'components README': await readMany(path.join(root, 'components'), 'README.md') };
  problems.push(...coreComplete(dataMaps, sources));
  // 양성 대조: 부위 하나(Stat.Spark), 변형 하나(Chart spark), DRAWN 한 줄을 빼면 잡는다
  const c1 = structuredClone(dataMaps); delete c1.find(m => m.component === 'Stat').parts.spark;
  assert.ok(coreComplete(c1, sources).some(x => /cherrie-stat__spark/.test(x)), '완전성 검사(코어 부품)가 지운 부위를 못 잡는다');
  const c2 = structuredClone(dataMaps); delete c2.find(m => m.component === 'Chart').parts.root.variants.variant.spark;
  assert.ok(coreComplete(c2, sources).some(x => /cherrie-chart--spark/.test(x)), '완전성 검사(코어 부품)가 지운 변형을 못 잡는다');
  const saved = DRAWN.Mermaid.classes; DRAWN.Mermaid.classes = saved.filter(c => c !== 'cherrie-mermaid__wait');
  assert.ok(coreComplete(dataMaps, sources).some(x => /cherrie-mermaid__wait/.test(x)), '완전성 검사(코어 부품)가 DRAWN 에서 뺀 클래스를 못 잡는다');
  DRAWN.Mermaid.classes = saved;
  // DataTable: 부위(Range)나 변형(scroll)을 빼도 잡는다
  const cd3 = structuredClone(dataMaps); delete cd3.find(m => m.component === 'DataTable').parts.range;
  assert.ok(coreComplete(cd3, sources).some(x => /cherrie-datatable__range/.test(x)), '완전성 검사가 DataTable 에서 지운 부위를 못 잡는다');
  const cd4 = structuredClone(dataMaps); delete cd4.find(m => m.component === 'DataTable').parts.root.variants;
  assert.ok(coreComplete(cd4, sources).some(x => /cherrie-datatable--scroll/.test(x)), '완전성 검사가 DataTable 에서 지운 변형을 못 잡는다');
  // 양성 대조: 부위 하나(Banner.Icon), 변형 하나(Banner tone success), 측정 상자(OverflowList.Measure)를 빼면 잡는다
  const c4 = structuredClone(dataMaps); delete c4.find(m => m.component === 'Banner').parts.icon;
  assert.ok(coreComplete(c4, sources).some(x => /cherrie-banner__icon/.test(x)), '완전성 검사(코어 부품)가 지운 부위를 못 잡는다');
  const c5 = structuredClone(dataMaps); delete c5.find(m => m.component === 'Banner').parts.root.variants.tone.success;
  assert.ok(coreComplete(c5, sources).some(x => /cherrie-banner--success/.test(x)), '완전성 검사(코어 부품)가 지운 변형을 못 잡는다');
  const c6 = structuredClone(dataMaps); delete c6.find(m => m.component === 'OverflowList').parts.measure;
  assert.ok(coreComplete(c6, sources).some(x => /cherrie-overflow__measure/.test(x)), '완전성 검사(코어 부품)가 지운 측정 상자를 못 잡는다');
}

// 7. 공개 묶음 칸(7단계 검토 반영): 생성기는 부품 이름으로 갈라지지 않고 대응표 칸(designExports·unpublished)을 따른다
{
  /** designExports 의 이름이 그 디자인 파일(js)에서 내보내지고 옆 .d.ts 에 선언됐나 */
  const exportProblems = async list => {
    const out = [];
    for (const m of list) {
      for (const d of m.designExports) {
        const mod = await import(path.join(root, 'src/design', d.from));
        const dts = await fs.readFile(path.join(root, 'src/design', d.from.replace(/\.js$/, '.d.ts')), 'utf8').catch(() => '');
        d.names.filter(n => typeof mod[n] !== 'function').forEach(n => out.push(`${m.component}: designExports 의 ${n} 이 src/design/${d.from} 에 없다`));
        d.names.filter(n => !new RegExp(`export declare function ${n}\\b`).test(dts)).forEach(n => out.push(`${m.component}: designExports 의 ${n} 이 ${d.from.replace(/\.js$/, '.d.ts')} 에 선언되지 않았다`));
      }
    }
    return out;
  };
  problems.push(...await exportProblems(models));
  // 양성 대조: 없는 이름은 잡는다
  const fake = [{ component: 'X', designExports: [{ from: 'code-lines.js', names: ['codeLinez'] }] }];
  assert.equal((await exportProblems(fake)).length, 2, 'designExports 검사가 없는 이름을 못 잡는다');
  // 공개 묶음: unpublished 부품은 index.js·index.d.ts 에 없고, 나머지는 있다
  const idx = await fs.readFile(path.join(root, 'src/react/index.js'), 'utf8');
  const dts = await fs.readFile(path.join(root, 'src/react/index.d.ts'), 'utf8');
  for (const m of models) {
    // index 줄은 부품과 그 부위의 이름 붙은 내보내기를 함께 낸다: export { Dialog, DialogTrigger, … } from "./Dialog.js";
    const inJs = new RegExp(`^export \\{ ${m.component}[,\\s]`, 'm').test(idx);
    // 선언은 부품마다 한 파일이다(<부품>.d.ts 가 선언하고 index.d.ts 가 다시 내보낸다)
    const own = await fs.readFile(path.join(root, `src/react/${m.component}.d.ts`), 'utf8').catch(() => '');
    const inDts = new RegExp(`^export \\{ ${m.component}[,\\s][^}]*\\} from "\\./${m.component}\\.js"`, 'm').test(dts) && new RegExp(`^export declare const ${m.component}\\b`, 'm').test(own);
    if (m.unpublished && (inJs || inDts)) problems.push(`${m.component}: unpublished 인데 공개 묶음에 있다`);
    if (!m.unpublished && !(inJs && inDts)) problems.push(`${m.component}: 공개 묶음(index.js·d.ts)에 없다`);
  }
  assert.ok(models.some(m => m.unpublished), 'unpublished 부품이 하나도 없다(Chart·Mermaid)');
  // 생성기에 부품 이름 분기가 없다(m.component === '…')
  for (const f of ['react.mjs', 'vue.mjs', 'static-react.mjs', 'static-vue.mjs', 'model.mjs']) {
    const src = await fs.readFile(path.join(root, 'scripts/gen', f), 'utf8');
    const hit = src.match(/\.component\s*===\s*['"][A-Z]/g);
    if (hit) problems.push(`scripts/gen/${f}: 부품 이름 분기(${hit.join(', ')})가 있다. 대응표 칸으로 옮긴다`);
  }
}

assert.deepEqual(problems, []);
console.log(`PASS: 대응표 ${models.length}개 — 꼴(알 수 없는 칸·기준 없는 vnode 부위 없음)이 맞고, 클래스 ${classes}개가 src/css(표시 클래스는 얼린 기준의 옛 묶음)에 있고, vnode 부위 ${vnodes}개를 코어가 내고, 코어 부위가 모두 대응표에 있고, 코어 없는 부품의 클래스(src/css·미리보기·README)가 모두 대응표에 있고, 아이콘 ${icons.length}개가 vendor 에 있고, 공개 묶음이 대응표 칸(designExports·unpublished)을 따른다`);
