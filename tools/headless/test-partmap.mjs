// 부위 대응표(src/partmap/*.json)가 디자인 CSS·헤드리스 코어와 맞는가. 대응표는 손으로 쓰는 원천이라, 어긋나도 생성기는 조용히 낡은 클래스를 붙인다.
//   node tools/headless/test-partmap.mjs
// 1. 대응표의 클래스(부위 class, 변형 클래스)가 src/css 에 선택자로 있다. CSS 규칙 없이 옛 스크립트가 다는 표시 클래스(.cherrie-listbox__groupbox)는 src/js 에 있으면 된다
// 2. 코어 부위가 모두 대응표에 있고(생성기 모형이 멈추지 않는다), 대응표의 "vnode" 부위는 코어가 data-cherrie-part 로 낸다
// 3. 대응표가 부르는 아이콘이 vendor/phosphor 에 있다
// 4. 꼴: 알 수 없는 칸(오타), 기준 부위(in) 없는 vnode 부위는 실패다(생성기도 같은 검사로 멈춘다)
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { root, readPartmaps, buildModels, iconNames, schemaProblems } from '../../scripts/gen/model.mjs';

const cssDir = path.join(root, 'src/css');
const css = (await Promise.all((await fs.readdir(cssDir)).filter(f => f.endsWith('.css')).map(f => fs.readFile(path.join(cssDir, f), 'utf8')))).join('\n');
const jsDir = path.join(root, 'src/js');
const js = (await Promise.all((await fs.readdir(jsDir)).filter(f => f.endsWith('.js')).map(f => fs.readFile(path.join(jsDir, f), 'utf8')))).join('\n');
const coreDir = path.join(root, 'src/headless/core');
const core = (await Promise.all((await fs.readdir(coreDir)).filter(f => f.endsWith('.js')).map(f => fs.readFile(path.join(coreDir, f), 'utf8')))).join('\n');

const hasClass = c => new RegExp(`\\.${c.replace(/[-_]/g, m => `\\${m}`)}(?![\\w-])`).test(css);
const problems = [];
let classes = 0, vnodes = 0;
for (const { file, map } of await readPartmaps()) {
  problems.push(...schemaProblems(file, map));
  for (const [name, p] of Object.entries(map.parts)) {
    const list = [...(p.class || '').split(/\s+/), ...Object.values(p.variants || {}).flatMap(v => Object.values(v))].filter(Boolean);
    for (const c of list) { classes++; if (!hasClass(c) && !js.includes(`"${c}"`)) problems.push(`${file}: 부위 ${name} 의 클래스 .${c} 가 src/css·src/js 에 없다`); }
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
assert.equal(hasClass('cherrie-dialog'), true);
assert.equal(hasClass('cherrie-dialog__nope'), false);
assert.deepEqual(problems, []);
console.log(`PASS: 대응표 ${models.length}개 — 꼴(알 수 없는 칸·기준 없는 vnode 부위 없음)이 맞고, 클래스 ${classes}개가 src/css(표시 클래스는 src/js)에 있고, vnode 부위 ${vnodes}개를 코어가 내고, 코어 부위가 모두 대응표에 있고, 아이콘 ${icons.length}개가 vendor 에 있다`);
