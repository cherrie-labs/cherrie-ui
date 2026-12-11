// 부위 대응표에서 만드는 파일을 모두 쓴다.
//   node scripts/gen/build.mjs
// 만드는 것
//   src/design/partmap.js  대응표 묶음(바닐라 디자인 묶음과 Vue 생성 부품이 읽는다)
//   src/design/classes/*   부품별 클래스 표(생성 React 부품이 제 부품의 것만 읽는다)
//   src/design/icons.js    대응표가 부르는 아이콘의 그림(vendor/phosphor 에서)
//   src/react/*            스타일 입힌 React 부품(React 틀 scripts/gen/react.mjs)
//   src/vue/*              스타일 입힌 Vue 부품(Vue 틀 scripts/gen/vue.mjs, 시범: Dialog)
//   src/headless/core/spec-types.d.ts 와 index.d.ts 의 명세 선언 줄(scripts/gen/spec-types.mjs)
// 틀은 프레임워크마다 하나이고 files(models) → { 경로: 내용 } 꼴이다. 새 프레임워크는 TEMPLATES 에 하나를 더한다.
import fs from 'node:fs/promises';
import path from 'node:path';
import { root, readPartmaps, buildModels, iconNames, extraIconWeights } from './model.mjs';
import * as react from './react.mjs';
import * as vue from './vue.mjs';
import * as specTypes from './spec-types.mjs';

const TEMPLATES = [react, vue];
const HEAD = '/* 생성물 — 고치지 않는다. 원천: src/partmap/*.json. 다시 만들기: node scripts/gen/build.mjs */\n';

const models = await buildModels();

/** @type {Record<string, string>} */
const out = {};

const maps = await readPartmaps();
out['src/design/partmap.js'] = `${HEAD}/** 헤드리스 부품 이름 → 부위 대응표 */\nexport const partmap = ${JSON.stringify(Object.fromEntries(maps.filter(({ map }) => !map.static).map(({ map }) => [map.headless, map])), null, 2)};\n\n/** 코어 없는 부품(순수 표현 부품) 이름 → 부위 대응표 */\nexport const staticPartmap = ${JSON.stringify(Object.fromEntries(maps.filter(({ map }) => map.static).map(({ map }) => [map.component, map])), null, 2)};\n`;

// 부품별 클래스 표: 꾸미기(src/design/describe.js)가 읽는 것(부위의 class·variants)만 부품마다 한 파일로 낸다.
// 생성 React 부품은 대응표 전체(partmap.js) 대신 제 부품의 표만 가져온다. 부품 하나만 쓰는 앱의 묶음에 다른 부품의 표가 딸려 오지 않는다
for (const { file, map } of maps.filter(({ map }) => !map.static)) {
  const classes = Object.fromEntries(Object.entries(map.parts)
    .map(([name, p]) => [name, { ...(p.class ? { class: p.class } : {}), ...(p.variants ? { variants: p.variants } : {}) }])
    .filter(([, p]) => Object.keys(p).length));
  out[`src/design/classes/${map.headless}.js`] = `/* 생성물 — 고치지 않는다. 원천: ${file}. 다시 만들기: node scripts/gen/build.mjs */\n/** ${map.component} 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */\nexport const classes = ${JSON.stringify(classes, null, 1)};\n`;
}

const WEIGHTS = ['regular', 'bold'];
const icons = {};
const extra = extraIconWeights(models);
for (const name of iconNames(models)) {
  icons[name] = {};
  for (const w of [...WEIGHTS, ...(extra[name] || [])]) {
    const svg = await fs.readFile(path.join(root, 'vendor/phosphor', w, `${name}.svg`), 'utf8');
    icons[name][w] = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  }
}
out['src/design/icons.js'] = `${HEAD}/* 아이콘 등록부. 대응표가 부르는 아이콘(${Object.keys(icons).join(', ')})이 들어 있고, 앱이 쓰는 아이콘은 addIcons 로 더한다.
   그림은 Phosphor(MIT, vendor/phosphor)다. 굵기는 regular·bold 와 대응표 iconWeight 가 부른 것(blockquote 의 fill)만 넣는다 */
/** 이름 → 굵기 → svg 안 그림 @type {Record<string, Record<string, string>>} */
const ICONS = ${JSON.stringify(icons, null, 1)};

/**
 * 아이콘 더하기: { 이름: { regular, bold, fill } } (dist/parts/icons/*.min.js 의 Cherrie.iconData 와 같은 꼴)
 * @param {Record<string, Partial<Record<"regular" | "bold" | "fill", string>>>} data
 */
export function addIcons(data) {
  Object.entries(data || {}).forEach(([name, set]) => { ICONS[name] = { ...(ICONS[name] || {}), ...set }; });
}

/**
 * 있는 굵기(없으면 regular)
 * @param {string} name
 * @param {string | null} [weight]
 * @returns {string}
 */
export function iconWeight(name, weight) {
  const set = ICONS[name] || {};
  return weight && set[weight] ? weight : "regular";
}

/**
 * svg 안에 넣을 그림. 없는 아이콘이면 null
 * @param {string} name
 * @param {string | null} [weight]
 * @returns {string | null}
 */
export function iconInner(name, weight) {
  const set = ICONS[name];
  return set ? set[iconWeight(name, weight)] || null : null;
}
`;

// 코어 명세의 타입(명령형 API·사건·부위·옵션·제어 값)을 공개 선언으로. 생성 부품은 제 명세의 타입 이름(<이름>Spec)을 쓴다
const spec = await specTypes.specTypes();
const specTypeOf = Object.fromEntries(spec.specs.map(s => [s.name, s.type]));
const typed = models.map(m => ({ ...m, specType: specTypeOf[m.specExport] }));
Object.assign(out, await specTypes.files(spec));
for (const t of TEMPLATES) Object.assign(out, t.files(typed));

// 폴더째 만드는 곳에서 이번에 만들지 않은 파일은 지운다(대응표를 지우거나 이름을 바꾼 부품의 낡은 생성물)
for (const dir of ['src/design/classes']) {
  for (const f of await fs.readdir(path.join(root, dir)).catch(() => [])) {
    if (!(`${dir}/${f}` in out)) await fs.rm(path.join(root, dir, f));
  }
}
for (const [rel, text] of Object.entries(out)) {
  const file = path.join(root, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, text);
}
console.log(`부위 대응표 ${models.length}개 → 파일 ${Object.keys(out).length}개`);
