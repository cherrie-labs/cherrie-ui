// 부위 대응표(src/partmap/*.json) + 헤드리스 코어 명세 → 프레임워크와 무관한 부품 모형.
// 생성기 틀(react.mjs, vue.mjs …)은 이 모형만 보고 코드를 쓴다. 틀은 부품 이름으로 갈라지지 않는다.
// 대응표가 코어와 어긋나면(코어 부위가 대응표에 없음, 만들어 넣는 부위의 기준을 대응표 나무에서 못 찾음) 여기서 멈춘다.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { RESERVED, NATIVE, SIZE_NATIVE_TAGS } from './attrs.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const pascal = s => s.replace(/(^|[-_])([a-z])/g, (_, __, c) => c.toUpperCase());
/** 코어가 명세를 내보내는 이름(src/headless/core/index.js). data-cherrie 이름의 낙타 꼴: hover-card → hoverCard @param {string} headless */
export function specExport(headless) {
  return headless.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

/**
 * 코어가 내보내는 이름 → 그 명세를 정의한 모듈(src/headless/core 의 파일)과 그 안의 이름.
 * 생성 부품은 core/index.js 대신 이 모듈에서 명세를 바로 가져온다. index.js 는 명세 전부를 specs 에 담으므로
 * 거기서 가져오면 부품 하나만 쓰는 앱의 묶음에 코어 전체가 딸려 온다
 * @returns {Promise<Record<string, { file: string, name: string }>>}
 */
async function readSpecSources() {
  const text = await fs.readFile(path.join(root, 'src/headless/core/index.js'), 'utf8');
  /** @type {Record<string, { file: string, name: string }>} */
  const local = {};
  for (const m of text.matchAll(/^import \{([^}]+)\} from "\.\/([a-z0-9-]+\.js)";$/gm)) {
    m[1].split(',').map(s => s.trim()).filter(Boolean).forEach(n => { local[n] = { file: m[2], name: n }; });
  }
  const out = { ...local };
  // 다른 이름으로도 내보내는 것(export { tableOfContents as toc })
  for (const m of text.matchAll(/^export \{([^}]+)\};$/gm)) {
    for (const item of m[1].split(',')) {
      const [from, to] = item.trim().split(/\s+as\s+/);
      if (to && local[from]) out[to] = local[from];
    }
  }
  return out;
}
const SPEC_SOURCES = await readSpecSources();

/**
 * 명세 하나를 그 정의 모듈에서 가져오는 import 줄
 * @param {string} headless 명세 이름(data-cherrie 값)
 * @param {string} as 가져와 부를 이름
 */
export function specImport(headless, as) {
  const src = SPEC_SOURCES[specExport(headless)];
  if (!src) throw new Error(`코어 index.js 에서 명세 ${headless}(${specExport(headless)})의 정의 모듈을 찾지 못했다. import { 이름 } from "./파일.js"; 꼴로 가져와 내보내는지 본다`);
  return `import { ${src.name} as ${as} } from "../headless/core/${src.file}";`;
}

/** @returns {Promise<Array<{ file: string, map: any }>>} */
export async function readPartmaps() {
  const dir = path.join(root, 'src/partmap');
  const files = (await fs.readdir(dir)).filter(f => f.endsWith('.json')).sort();
  return Promise.all(files.map(async f => ({ file: `src/partmap/${f}`, map: JSON.parse(await fs.readFile(path.join(dir, f), 'utf8')) })));
}

/** 대응표에 쓸 수 있는 칸. 오타(「clas」)는 조용히 무시되지 않고 실패한다 */
export const TOP_KEYS = ['component', 'headless', 'static', 'parts', 'iconSlots', 'designExports', 'unpublished'];
/** 코어 없는 부품의 부위(또는 헤드리스 부품의 디자인만의 부위)에 붙일 수 있는 헤드리스 동작(behavior). 값은 코어 명세 이름이고, 생성 부품이 그 명세의 뿌리 부위로 그 부위를 그린다 */
export const BEHAVIORS = ['overflow'];
export const PART_KEYS = ['name', 'class', 'in', 'design', 'vnode', 'tag', 'props', 'icon', 'variants', 'states', 'note', 'main', 'markers', 'variantTags', 'propsWhen', 'asIcon', 'iconWeight', 'wrapText', 'allowNative', 'behavior', 'of', 'attrs'];
export const SLOT_KEYS = ['part', 'icon', 'note'];

/**
 * 대응표의 꼴을 본다. 문제 목록을 돌려준다(빈 목록이면 통과)
 * @param {string} file @param {any} map
 */
export function schemaProblems(file, map) {
  const out = [];
  const unknown = (where, obj, keys) => Object.keys(obj || {}).filter(k => !keys.includes(k)).forEach(k => out.push(`${file}: ${where}에 알 수 없는 칸 "${k}"(쓸 수 있는 칸: ${keys.join(', ')})`));
  unknown('맨 위', map, TOP_KEYS);
  if (typeof map.component !== 'string' || (!map.static && typeof map.headless !== 'string')) out.push(`${file}: component·headless 가 없다`);
  if (!map.parts || typeof map.parts !== 'object') { out.push(`${file}: parts 가 없다`); return out; }
  // 코어 없는 부품(순수 표현 부품): "static": true. 코어 명세가 없으니 headless 를 달지 않고, 부위는 모두 태그 하나(design)이며, 부품 자신인 부위 root 에 "main": true 를 단다
  if (map.static) {
    if (map.headless !== undefined) out.push(`${file}: static 부품에 headless 가 있다`);
    const mains = Object.entries(map.parts).filter(([, p]) => p.main);
    if (mains.length !== 1 || mains[0][0] !== 'root') out.push(`${file}: static 부품은 main 부위가 root 하나여야 한다`);
    for (const [name, p] of Object.entries(map.parts)) {
      // 변형 이름과 값의 규칙: 예약 이름·네이티브 속성 이름 금지(allowNative 로 허용), 값은 참·거짓(키 true 하나)이거나 글자 값뿐이다
      for (const [prop, vmap] of Object.entries(p.variants || {})) {
        if (RESERVED.includes(prop)) out.push(`${file}: 부위 ${name} 의 변형 이름 ${prop} 은 생성 코드가 쓰는 예약 이름이다`);
        if (NATIVE.includes(prop) && !(p.allowNative || []).includes(prop)) out.push(`${file}: 부위 ${name} 의 변형 이름 ${prop} 은 네이티브 HTML 속성 이름이다(꼭 필요하면 allowNative)`);
        if (prop === 'size' && SIZE_NATIVE_TAGS.includes(p.tag) && !(p.allowNative || []).includes('size')) out.push(`${file}: 부위 ${name} 의 변형 size 가 ${p.tag} 의 네이티브 size 와 겹친다(allowNative 에 적는다)`);
        const keys = Object.keys(vmap);
        if ((keys.includes('true') || keys.includes('false')) && keys.join() !== 'true') out.push(`${file}: 부위 ${name} 의 변형 ${prop} 이 참·거짓과 글자 값을 섞었다(참·거짓이면 키 true 하나만)`);
      }
      for (const [prop, vals] of Object.entries(p.variantTags || {})) {
        for (const [val, spec] of Object.entries(vals)) {
          if (!p.variants || !p.variants[prop] || !(val in p.variants[prop])) out.push(`${file}: 부위 ${name} 의 variantTags ${prop}=${val} 이 variants 에 없다`);
          if (!spec || typeof spec.tag !== 'string') out.push(`${file}: 부위 ${name} 의 variantTags ${prop}=${val} 에 tag 가 없다`);
        }
      }
      if (p.wrapText && (!map.parts[p.wrapText.part] || (p.wrapText.unless && !(p.variants || {})[p.wrapText.unless]))) out.push(`${file}: 부위 ${name} 의 wrapText 가 없는 부위·변형을 가리킨다`);
      if (p.vnode) out.push(`${file}: static 부품의 부위 ${name} 에 vnode 를 달 수 없다`);
      if (p.behavior !== undefined && !BEHAVIORS.includes(p.behavior)) out.push(`${file}: 부위 ${name} 의 behavior ${p.behavior} 는 모르는 동작이다(${BEHAVIORS.join('·')})`);
      if (p.main && p.name !== undefined) out.push(`${file}: main 부위 root 는 name 을 달지 않는다(부품 이름이 곧 이름이다)`);
    }
    if (map.iconSlots) out.push(`${file}: static 부품에 iconSlots 가 있다`);
  } else if (Object.values(map.parts).some(p => p.main)) out.push(`${file}: main 은 static 부품에서만 쓴다`);
  for (const [name, p] of Object.entries(map.parts)) {
    unknown(`부위 ${name}`, p, PART_KEYS);
    if (p.vnode && !p.in) out.push(`${file}: vnode 부위 ${name} 에 기준 부위(in)가 없다`);
    if (p.vnode && p.design) out.push(`${file}: 부위 ${name} 가 vnode 와 design 을 함께 단다`);
    // 헤드리스 부품에서는 디자인만의 부위에만 동작을 붙인다(코어 부위는 이미 그 코어의 동작을 가진다)
    if (!map.static && p.behavior !== undefined && (!p.design || !BEHAVIORS.includes(p.behavior))) out.push(`${file}: 부위 ${name} 의 behavior 는 디자인만의 부위(design)에만, 아는 동작(${BEHAVIORS.join('·')})으로 단다`);
    // 표시(marker) 클래스: CSS 규칙 없이 마크업에만 다는 클래스. 부위의 class·변형 클래스 안에 있어야 하고, 클래스 존재 검사에서 빠진다
    if (p.markers) {
      const all = [...(p.class || '').split(/\s+/), ...Object.values(p.variants || {}).flatMap(v => Object.values(v))];
      p.markers.filter(c => !all.includes(c)).forEach(c => out.push(`${file}: 부위 ${name} 의 표시 클래스 ${c} 가 class·변형 클래스에 없다`));
    }
    if (p.in && !map.parts[p.in]) out.push(`${file}: 부위 ${name} 의 in(${p.in}) 이 대응표에 없다`);
    if (p.of !== undefined && (p.design || p.vnode || !map.parts[p.of] || map.parts[p.of].of)) out.push(`${file}: 부위 ${name} 의 of(${p.of}) 는 대응표의 다른 코어 부위여야 하고, design·vnode 와 함께 달 수 없다`);
    if (p.name !== undefined && !/^[A-Z][A-Za-z0-9]*$/.test(p.name)) out.push(`${file}: 부위 ${name} 의 name(${p.name}) 은 대문자로 시작하는 낙타 이름이어야 한다`);
  }
  // 프레임워크용 이름은 부품 안에서 겹치지 않는다(vnode 부위는 컴포넌트가 아니다)
  const used = new Map();
  for (const [name, p] of Object.entries(map.parts)) {
    if (p.vnode) continue;
    const n = p.name || pascal(name);
    if (used.has(n)) out.push(`${file}: 부위 ${used.get(n)} 와 ${name} 의 프레임워크용 이름이 ${n} 로 겹친다`);
    used.set(n, name);
  }
  (map.iconSlots || []).forEach((sl, i) => unknown(`iconSlots[${i}]`, sl, SLOT_KEYS));
  // 디자인 층 함수를 React 묶음에서 함께 내보낼 때: [{ from: src/design 의 파일, names: [내보낼 이름] }]. 타입은 그 파일 옆 .d.ts 가 맡는다
  (map.designExports || []).forEach((d, i) => {
    unknown(`designExports[${i}]`, d, ['from', 'names']);
    if (typeof d.from !== 'string' || !/^[a-z0-9-]+\.js$/.test(d.from) || !Array.isArray(d.names) || !d.names.length) out.push(`${file}: designExports[${i}] 는 { from: "<src/design 의 파일>.js", names: [이름…] } 꼴이어야 한다`);
  });
  // 공개 묶음(src/react/index.js·d.ts)에서 뺀다. 값은 까닭(글자)
  if (map.unpublished !== undefined && (typeof map.unpublished !== 'string' || !map.unpublished.trim())) out.push(`${file}: unpublished 는 빼는 까닭(글자)이어야 한다`);
  return out;
}

export async function coreSpecs() {
  const core = await import(pathToFileURL(path.join(root, 'src/headless/core/index.js')).href);
  return Object.fromEntries(core.specs.map(s => [s.name, s]));
}

/**
 * @typedef {{
 *   name: string, Name: string, HName: string, kind: 'headless' | 'design' | 'vnode',
 *   tag: string, retag: boolean, classes: string[], props: Record<string, unknown>, icon: string | null,
 *   variants: Array<{ prop: string, boolean: boolean, map: Record<string, string> }>,
 *   optionAttrs?: Array<{ prop: string, attr: string }>,
 *   propAttrs?: Array<{ prop: string, attr: string }>,
 *   many: boolean, ahead?: boolean, generated: boolean, also: string[],
 *   prepend: Slot[], append: Slot[], before: Slot[], after: Slot[],
 *   scope: Record<string, number>,
 *   states: string[], note: string, behavior?: string | null,
 * }} PartModel
 * 만들어 넣는 부위(generated)는 공개 부위로 내보내지 않는다. 생성 부품이 그 자리(Slot)에 스스로 그린다.
 * @typedef {{ name: string, rank: number, multi: boolean }} Slot
 *   rank 는 코어 generate 의 자리(0)와 fallback(1…) 순위. multi 면 자리 후보가 여럿이라 가장 앞선 후보 하나만 그린다(연결 층의 Slot)
 * @typedef {{ component: string, headless: string, specExport: string, apiMethods: string[], file: string, parts: PartModel[], options: string[], controls: string[], controlTypes: Record<string, string>, controlNullable: string[], optionTypes: Record<string, string>, iconSlots: any[], designExports: Array<{ from: string, names: string[] }>, unpublished: string, nested: string[], specParts: string[] }} ComponentModel
 */

/**
 * 변형 중 코어 옵션을 이 부위의 속성 값으로 읽는 것(참·거짓 변형, 있음·같음·여럿·조상·숫자 읽기는 뺀다).
 * 옵션은 part 를 적지 않으면 뿌리(root)에서 읽는다
 * @returns {Array<{ prop: string, attr: string }>}
 */
function optionAttrsOf(spec, core, variants) {
  return Object.entries(variants || {}).flatMap(([prop, vmap]) => {
    const rs = spec.options && spec.options[prop];
    if (!rs || Object.keys(vmap).join() === 'true' || typeof rs.attr !== 'string') return [];
    if (rs.present || rs.equals !== undefined || rs.any || rs.ancestor || rs.number) return [];
    return (rs.part || 'root') === core ? [{ prop, attr: rs.attr }] : [];
  });
}

/**
 * 옵션의 타입을 읽는 방법에서 정한다. 있음·같음 → 참·거짓, number → 수, DOM 참·거짓 prop → 참·거짓, 그 밖 → 글자.
 * 여럿 중 하나(any)는 갈래들의 타입을 모은다(갈래가 모두 글자면 글자, 섞이면 합친 꼴).
 * propType 이 있으면 그것이다(읽은 값 말고도 받는 꼴: Timestamp now 의 Date)
 * @param {any} rs
 * @returns {string}
 */
export function optionType(rs) {
  if (rs.propType) return rs.propType;
  if (rs.any) return [...new Set(rs.any.map(optionType))].join(' | ');
  if (rs.present || rs.equals !== undefined) return 'boolean';
  if (rs.number) return 'number';
  return ['disabled', 'readOnly', 'checked', 'open', 'required', 'hidden'].includes(rs.prop) ? 'boolean' : 'string';
}

/**
 * 명령형 API 의 이름들. 빈 처음 값으로 기계를 하나 만들어 api 의 열쇠를 읽고 버린다(코어는 DOM 을 모르니 node 에서 돈다)
 * @param {any} spec
 * @returns {string[]}
 */
export function apiMethods(spec) {
  const m = spec.create({ name: spec.name, options: {}, ids: {}, items: {}, label: '' });
  const names = Object.keys(m.api || {});
  m.destroy();
  return names;
}

/** @returns {Promise<ComponentModel[]>} */
export async function buildModels() {
  const specs = await coreSpecs();
  const out = [];
  for (const { file, map } of await readPartmaps()) {
    if (map.static) { out.push(buildStaticModel(file, map)); continue; }
    const spec = specs[map.headless];
    if (!spec) throw new Error(`${file}: 코어 명세 ${map.headless} 가 없다`);
    const fail = msg => { throw new Error(`${file}: ${msg}`); };
    const bad = schemaProblems(file, map);
    if (bad.length) throw new Error(bad.join('\n'));
    for (const p of Object.keys(spec.parts)) if (!map.parts[p]) fail(`코어 부위 ${p} 가 대응표에 없다`);
    // 생성 부품은 낙타 꼴 이름으로 명세를 가져온다. 코어가 그 이름으로 같은 명세를 내보내는지 본다
    const core = await import(pathToFileURL(path.join(root, 'src/headless/core/index.js')).href);
    if (core[specExport(map.headless)] !== spec) fail(`코어가 명세 ${map.headless} 를 낙타 꼴 이름으로 내보내지 않는다`);
    /** @type {Record<string, PartModel>} */
    const parts = {};
    for (const [name, p] of Object.entries(map.parts)) {
      // of: 같은 코어 부위를 다른 클래스로 그리는 두 번째 이름(사이드바의 하위 링크 SubItem 은 코어의 item 이다)
      const core = p.of || name;
      const ps = spec.parts[core];
      const kind = p.vnode ? 'vnode' : p.design ? 'design' : ps ? 'headless' : fail(`부위 ${name} 는 코어에 없다. 디자인만의 부위면 "design": true, 코어가 그리는 VNode 면 "vnode": true 를 단다`);
      parts[name] = {
        // Name: 프레임워크용 이름(대응표 name, 없으면 부위 이름의 낙타 대문자). 생성 부품이 <Dialog.Trigger> 처럼 이 이름으로 낸다
        // HName: 헤드리스 연결 층의 부위 컴포넌트 이름(코어 부위 이름의 낙타 대문자, createComponent 가 단다)
        name, Name: p.name || pascal(name), HName: pascal(core), kind,
        tag: p.tag || (ps && (ps.tag || (ps.generate && ps.generate.tag))) || 'div',
        // 대응표가 코어의 기본 태그와 다른 태그를 고르면(서랍 상자는 section) 생성 부품이 as 로 넘긴다
        retag: !!(p.tag && ps && p.tag !== (ps.tag || (ps.generate && ps.generate.tag) || 'div')),
        classes: (p.class || '').split(/\s+/).filter(Boolean),
        props: p.props || {},
        icon: p.icon || null,
        variants: Object.entries(p.variants || {}).map(([prop, vmap]) => ({ prop, boolean: Object.keys(vmap).join() === 'true', map: vmap })),
        // 변형 이름이 코어 옵션 이름과 같고 그 옵션을 이 부위의 속성 값 그대로 읽으면, 변형 값을 그 속성으로도 낸다.
        // 연결 층이 그린 뒤 문서에서 옵션을 다시 읽으므로 <Tabs.Root variant="segmented"> 만으로 코어 옵션이 닿는다(공급자 prop 이 있으면 그쪽이 먼저)
        optionAttrs: ps ? optionAttrsOf(spec, core, p.variants) : [],
        // 대응표의 attrs: 글자 prop 을 그 부위의 속성으로 옮겨 적는다(Tabs.Panel 의 value → data-value. div 는 value 속성이 없다)
        propAttrs: Object.entries(p.attrs || {}).map(([prop, attr]) => ({ prop, attr: String(attr) })),
        many: !!(ps && ps.many),
        ahead: !!(ps && ps.many && ps.ahead),
        generated: !p.of && !!(ps && ps.generate),
        also: (ps && ps.also) || [],
        prepend: [], append: [], before: [], after: [],
        scope: {},
        states: p.states || [],
        behavior: p.behavior || null,
        note: p.note || ''
      };
    }
    // 만들어 넣는 부위의 자리: 코어의 generate(near·up·where)와 fallback 을 대응표 나무(in)에서 찾는다.
    // 같은 자리는 한 번만 둔다. 자리 후보가 여럿이면 순위를 매기고, 앞선 후보가 아래 후보를 감싸면 그 순위를 아래로 알린다(scope)
    for (const [name, ps] of Object.entries(spec.parts)) {
      // 항목마다 만드는 부위(generate.each)는 생성 부품에 자리를 두지 않는다. 바닐라는 항목마다 만들고, React·Vue 연결 층은 항목 요소 바로 뒤에 그린다(계약 변경 0.2 7단계 input)
      if (!ps.generate || ps.generate.each) continue;
      const seen = new Set();
      const places = [];
      for (const at of [ps.generate, ...(ps.generate.fallback || [])]) {
        let base = at.near;
        if (!map.parts[base]) fail(`만들어 넣는 부위 ${name}: 자리 기준 ${base} 가 대응표에 없다`);
        for (let i = 0; i < (at.up || 0); i++) {
          const up = map.parts[base] && map.parts[base].in;
          if (!up) fail(`만들어 넣는 부위 ${name}: ${base} 의 in 이 없어 ${at.up} 단계 위를 못 찾는다`);
          base = up;
        }
        // body(문서 body 끝)에 만드는 부위는 기준 부위 안 끝에 그린다. 요소를 그리는 연결 층이 포털로 옮긴다(계약 변경 0.2 7단계 FilterBar)
        const where = at.where === 'body' ? 'append' : at.where;
        const k = `${base}/${where}`;
        if (seen.has(k)) continue;
        seen.add(k);
        places.push({ base, where });
      }
      const multi = places.length > 1;
      places.forEach(({ base, where }, rank) => {
        parts[base][where].push({ name, rank, multi });
        // 자리 후보가 자식을 감싸면(prepend·append) 그 안의 뒤 순위 후보는 그리지 않는다. 앞뒤(before·after)는 자식을 감싸지 않는다
        if (multi) parts[base].scope[name] = rank;
      });
    }
    out.push({
      component: map.component, headless: map.headless, file,
      // core/index.js 가 내보내는 이름: 명세 이름(tree-list)을 낮은 낙타 꼴(treeList)로
      specExport: specExport(map.headless),
      apiMethods: apiMethods(spec),
      parts: Object.values(parts),
      // 공개 옵션(prop). 연결 층이 쓰는 안쪽 값(internal: Chart 의 count·drawn)은 prop 이 아니다
      options: Object.entries(spec.options || {}).filter(([, rs]) => !rs.internal).map(([k]) => k),
      controls: Object.keys(spec.controls || {}),
      // 옵션의 타입: optionType 이 읽는 방법에서 정한다(여럿 중 하나는 갈래 타입을 모은다. Sidebar sync 는 글자, Dialog alert 는 참·거짓)
      optionTypes: Object.fromEntries(Object.entries(spec.options || {}).map(([k, rs]) => [k, optionType(rs)])),
      controlNullable: Object.entries(spec.controls || {}).filter(([, c]) => c.nullable).map(([k]) => k),
      controlTypes: Object.fromEntries(Object.entries(spec.controls || {}).map(([k, c]) => [k, c.type || 'unknown'])),
      iconSlots: map.iconSlots || [],
      designExports: map.designExports || [],
      unpublished: map.unpublished || '',
      // 코어 부위 이름 전부. 헤드리스 부품(<부품>.Headless)의 부위 컴포넌트 타입을 이 이름으로 적는다
      specParts: Object.keys(spec.parts),
      // 중첩 부품(명세의 nested)의 이름. 생성 부품이 그 부품의 클래스 표도 함께 읽는다(Toolbar 더보기의 Menu)
      nested: (spec.nested || []).map(s => s.name)
    });
  }
  return out;
}

/**
 * 코어 없는 부품(순수 표현 부품)의 모형. 코어 명세가 없어 부위는 모두 태그 하나(kind 'design')이고, main 부위 root 가 부품 자신이다.
 * 생성 틀은 같은 모형을 읽고 부품 이름으로 갈라지지 않는다
 * @returns {ComponentModel}
 */
function buildStaticModel(file, map) {
  const bad = schemaProblems(file, map);
  if (bad.length) throw new Error(bad.join('\n'));
  const parts = Object.entries(map.parts).map(([name, p]) => ({
    name, Name: p.main ? 'Root' : p.name || pascal(name), HName: pascal(name), kind: 'design', main: !!p.main,
    tag: p.tag || 'div', retag: false,
    classes: (p.class || '').split(/\s+/).filter(Boolean),
    props: p.props || {}, icon: p.icon || null,
    variants: Object.entries(p.variants || {}).map(([prop, vmap]) => ({ prop, boolean: Object.keys(vmap).join() === 'true', map: vmap })),
    many: false, generated: false, also: [],
    prepend: [], append: [], before: [], after: [], scope: {},
    states: p.states || [], note: p.note || '',
    // 코어 없는 부품만의 칸: 변형이 태그·속성을 정함, 조건부 기본 prop, 부위 자신이 아이콘, 글자 감싸기, 허용한 네이티브 이름
    variantTags: Object.entries(p.variantTags || {}).flatMap(([prop, vals]) => Object.entries(vals).map(([value, spec]) => ({ prop, value, boolean: value === 'true', tag: spec.tag, props: spec.props || {} }))),
    propsWhen: Object.entries(p.propsWhen || {}).map(([k, props]) => ({ key: k.replace(/^!/, ''), absent: k.startsWith('!'), props })),
    asIcon: p.asIcon || null, iconWeight: p.iconWeight || null, wrapText: p.wrapText || null, allowNative: p.allowNative || [],
    behavior: p.behavior || null
  }));
  return { component: map.component, headless: "", specExport: "", apiMethods: [], static: true, file, parts, options: [], controls: [], optionTypes: {}, controlTypes: {}, iconSlots: [], designExports: [], unpublished: "", nested: [], specParts: [] };
}

/** 대응표가 부르는 아이콘(부위의 icon, 아이콘 자리). "*" 는 앱이 등록한다 */
export function iconNames(models) {
  const set = new Set();
  models.forEach(m => {
    m.parts.forEach(p => { if (p.icon) set.add(p.icon); if (p.asIcon) set.add(p.asIcon); });
    m.iconSlots.forEach(s => { if (s.icon !== '*') set.add(s.icon); });
  });
  return [...set].sort();
}

/** 이름 → 더 넣을 굵기(부위의 iconWeight). 기본 regular·bold 에 더한다 */
export function extraIconWeights(models) {
  const out = {};
  models.forEach(m => m.parts.forEach(p => { if (p.asIcon && p.iconWeight) (out[p.asIcon] = out[p.asIcon] || new Set()).add(p.iconWeight); }));
  return out;
}
