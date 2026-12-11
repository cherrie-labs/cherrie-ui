// React 생성기 틀 — 부품 모형(model.mjs)에서 스타일 입힌 React 부품을 쓴다. 부품 이름으로 갈라지지 않는다.
// 부위마다 forwardRef 컴포넌트 하나: 대응표의 클래스·변형 클래스·기본 prop·기본 아이콘을 얹고,
// 헤드리스 연결 층이 만들어 넣는 부위(지우기 단추, 돌아가기 단추 …)를 그 기준 부위 안팎에 놓는다.
// 다른 프레임워크는 이 파일과 같은 꼴의 틀 하나(files(models) → { 경로: 내용 })를 더한다.
// 생성 JS 에는 JSDoc 타입(jsdoc.mjs)을 달아 tsc --allowJs --checkJs --strict 를 오류 없이 지나게 한다. 주석과 단언 괄호만 더하므로 압축 결과는 같다.

import { staticReactFile, staticReactDts, STATIC_DTS_HEAD, REACT_SHARED_EXTRA } from './static-react.mjs';
import { TAG_BOUND } from './attrs.mjs';
import { specExport, specImport, pascal } from './model.mjs';
import { variantClass, renderDoc, variantType } from './jsdoc.mjs';

const HEAD = src => `/* 생성물 — 고치지 않는다. 원천: ${src} + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */\n`;
const q = s => JSON.stringify(s);


/** @param {import('./model.mjs').PartModel} p */
function partCode(m, p) {
  const fn = `${m.component}${p.Name}`;
  const variantProps = [...p.variants.map(v => v.prop), ...(p.propAttrs || []).map(a => a.prop)];
  // 디자인만의 부위는 태그를 직접 그리므로 as 를 여기서 받는다(헤드리스 부위는 연결 층이 받는다)
  const destructure = [...(p.kind === 'design' ? ['as'] : []), 'className', 'children', ...variantProps].join(', ');
  const classArgs = [
    ...p.classes.map(q),
    ...p.variants.map(v => (v.boolean ? `${v.prop} && ${q(v.map.true)}` : variantClass(v.map, v.prop))),
    'className'
  ].join(', ');
  const coreTarget = `H.${p.HName}`;
  // 기본 prop(코어 없는 부품과 같은 규칙, static-react.mjs): 디자인만의 부위는 결과 태그가 button 이면 type="button",
  // 태그에 묶인 속성(type·scope)은 기본 태그일 때만, role·aria 는 as 를 바꿔도 늘 붙는다
  const design = p.kind === 'design';
  const bound = design ? Object.fromEntries(Object.entries(p.props).filter(([k]) => TAG_BOUND.includes(k))) : {};
  const always = Object.fromEntries(Object.entries({ ...(p.retag ? { as: p.tag } : {}), ...p.props }).filter(([k]) => !(k in bound)));
  const defaults = [
    design ? `...((as || ${q(p.tag)}) === "button" ? { "type": "button" } : {}), ` : '',
    Object.keys(bound).length ? `...(as ? {} : { ${Object.entries(bound).map(([k, v]) => `${q(k)}: ${q(v)}`).join(', ')} }), ` : '',
    Object.entries(always).map(([k, v]) => `${q(k)}: ${q(v)}, `).join(''),
    // 코어 옵션을 읽는 속성(variant → data-variant). 작성자가 그 속성을 직접 주면 그쪽이 이긴다
    [...(p.optionAttrs || []), ...(p.propAttrs || [])].map(o => `${q(o.attr)}: ${o.prop}, `).join('')
  ].join('');
  // 헤드리스 부위 컴포넌트는 as 에 따라 prop 이 바뀌는 꼴이다(types.d.ts 의 PartComponent). 여기서는 대응표의 기본 prop(HTML 속성 글자)과
  // 작성자 prop 을 그대로 넘기므로 prop 을 가리지 않는 꼴(React.ElementType)로 부른다. 없는 부위(H.Nope)는 그 앞에서 타입 오류다.
  // 작성자가 받는 타입은 공개 선언(<부품>.d.ts)이 부위마다 적는다
  const target = design ? `as || ${q(p.tag)}` : `/** @type {React.ElementType} */ (${coreTarget})`;
  const own = p.icon ? `children === undefined ? icon(${q(p.icon)}) : children` : 'children';
  // 자리 후보가 여럿인 생성 부위를 감싸면 그 순위를 아래로 알린다
  // (자식이 없으면 감싸지 않는다. 입력 칸 같은 빈 요소는 자식을 가질 수 없다)
  const kids = Object.keys(p.scope).length ? `children == null ? ${own} : h(H.Scope, { ranks: ${q(p.scope)} }, ${own})` : own;
  const gen = sl => (sl.multi
    ? `h(H.Slot, { part: ${q(sl.name)}, rank: ${sl.rank}, render: ${m.component}${pascalOf(m, sl.name)} })`
    : `h(${m.component}${pascalOf(m, sl.name)})`);
  const inner = [...p.prepend.map(gen), kids, ...p.append.map(gen)].join(', ');
  // 헤드리스 동작이 붙은 디자인만의 부위(behavior): 코어 없는 부품과 같이 그 명세의 공급자 안에서 뿌리 부위로 그린다(태그는 as 로 넘긴다)
  let body = design && p.behavior
    ? `h(${pascal(p.behavior)}, null, h(/** @type {React.ElementType} */ (${pascal(p.behavior)}.Root), { ${defaults}...props, as: as || ${q(p.tag)}, ref, className: cx(${classArgs}) }, ${inner}))`
    : `h(${target}, { ${defaults}...props, ref, className: cx(${classArgs}) }, ${inner})`;
  if (p.before.length || p.after.length) {
    body = `h(React.Fragment, null, ${[...p.before.map(gen), body, ...p.after.map(gen)].join(', ')})`;
  }
  const doc = [p.kind === 'design' ? `디자인만의 부위(${p.tag})` : `헤드리스 부위 ${p.name}`, p.note].filter(Boolean).join('. ');
  const fields = [...p.variants.map(v => `${v.prop}?: ${variantType(v)} | undefined`), ...(p.propAttrs || []).map(a => `${a.prop}?: string | undefined`)];
  return `/** ${doc} */\nconst ${fn} = forwardPart(${renderDoc(fields, 'unknown')}function ${fn}({ ${destructure}, ...props }, ref) {\n  return ${body};\n});\n${fn}.displayName = ${q(`${m.component}.${p.Name}`)};\n${p.ahead ? `// 붙기 전에 공급자가 자식에서 이 부위의 항목을 미리 훑는다(명세의 ahead)\nH.alias(${fn}, ${q(p.name)});\n` : ''}`;
}

const pascalOf = (m, name) => m.parts.find(p => p.name === name).Name;

/** 제어 값의 타입(코어 ControlSpec.type). 받는 값은 null 도 되고(값 없음) 읽기 전용 배열도 된다. 알리는 값은 코어의 꼴이고 배열은 고칠 수 있는 배열이다(setState 에 바로 넣는다) */
const ctlType = t => (t === 'boolean' ? 'boolean' : t === 'string' ? 'string' : t === 'number' ? 'number' : t === 'string[]' ? 'string[]' : 'unknown');
const ctlIn = t => (t === 'string' ? 'string | null' : t === 'number' ? 'number | null' : t === 'string[]' ? 'readonly string[] | null' : ctlType(t));

/** 명세의 타입 이름(src/headless/core/spec-types.d.ts 의 <이름>Spec). 명령형 API·사건 표·부위 표·옵션 표·제어 값 표를 싣는다. build.mjs 가 모형에 적어 준다 */
const specType = m => {
  if (!m.specType) throw new Error(`${m.component}: 명세 ${m.specExport} 의 타입 이름이 없다(scripts/gen/spec-types.mjs)`);
  return m.specType;
};

/** 공급자가 공통 prop 에 더해 받는 것(옵션과 제어 값). 생성 JS 의 JSDoc 과 공개 선언이 같은 식을 쓴다 */
const ownProps = m => [
  // 제어 값과 이름이 같은 옵션(Dialog 의 open)은 제어 값으로만 적는다
  // 선택 prop 은 undefined 도 받는다(exactOptionalPropertyTypes 를 켠 앱이 선택 prop 을 그대로 넘길 수 있게)
  ...m.options.filter(o => !m.controls.includes(o)).map(o => `${o}?: ${m.optionTypes[o]} | undefined`),
  ...m.controls.flatMap(c => {
    const t = m.controlTypes[c];
    const C = `${c[0].toUpperCase()}${c.slice(1)}`;
    // 알리는 값이 null 일 수 있으면(ControlSpec.nullable) 인자 타입에 null 을 더한다
    const out = m.controlNullable.includes(c) ? `${ctlType(t)} | null` : ctlType(t);
    return [`${c}?: ${ctlIn(t)} | undefined`, `default${C}?: ${ctlIn(t)} | undefined`, `on${C}Change?: ((${c}: ${out}) => void) | undefined`];
  })
].join('; ');

/**
 * 부위마다 이름 붙은 내보내기(<부품><부위>: DialogTrigger). <Dialog.Trigger> 와 같은 값이다.
 * 서버 구성요소 파일에서는 클라이언트 모듈의 속성(점 표기)을 읽을 수 없어서, 그 파일이 부위를 가져올 길은 이름 붙은 내보내기뿐이다.
 * 만들어 넣는 부위와 부품 자신(main)은 내보내지 않는다
 * @param {import('./model.mjs').ComponentModel} m
 * @returns {Array<{ part: string, name: string }>}
 */
export const partExports = m => m.parts
  .filter(p => p.kind !== 'vnode' && !p.generated && !p.main)
  .map(p => ({ part: p.Name, name: `${m.component}${p.Name}` }));

/** 이름 붙은 내보내기가 부품 이름이나 다른 부품의 내보내기와 겹치면 멈춘다(Button 의 Group 부위와 ButtonGroup 부품 같은 겹침) */
function assertNoExportClash(models) {
  const owner = new Map(models.map(m => [m.component, `부품 ${m.component}`]));
  const clashes = [];
  models.forEach(m => partExports(m).forEach(({ part, name }) => {
    if (owner.has(name)) clashes.push(`${name}: ${m.component}.${part} ↔ ${owner.get(name)}`);
    else owner.set(name, `${m.component}.${part}`);
  }));
  if (clashes.length) throw new Error(`이름 붙은 내보내기가 겹친다. 대응표의 부위 이름(name)을 바꾼다:\n  ${clashes.join('\n  ')}`);
}

/** 부품 파일 끝의 이름 붙은 내보내기 줄 */
const partExportCode = m => {
  const list = partExports(m);
  return list.length ? `// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<${m.component}.${list[0].part}>) 대신 이 이름을 가져다 쓴다\nexport { ${list.map(e => e.name).join(', ')} };\n` : '';
};
const partExportDts = m => partExports(m).map(e => `/** \`<${m.component}.${e.part}>\` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */\nexport declare const ${e.name}: (typeof ${m.component})[${q(e.part)}];\n`).join('');
/** index 의 다시 내보내기 줄(index.js 와 index.d.ts 가 같다) */
const indexLine = m => `export { ${[m.component, ...partExports(m).map(e => e.name)].join(', ')} } from "./${m.component}.js";`;

/** 클래스 표를 부르는 이름(중첩 부품의 표는 그 부품 이름을 앞에 단다: menuClasses) */
const classesName = name => `${specExport(name)}Classes`;

/** @param {import('./model.mjs').ComponentModel} m */
function componentFile(m) {
  if (m.static) return `${staticReactFile(m, HEAD(m.file))}${partExportCode(m)}`;
  const parts = m.parts.filter(p => p.kind !== 'vnode');
  // 만들어 넣는 부위를 쓰는 부위보다 먼저 선언한다
  const order = [...parts.filter(p => p.generated), ...parts.filter(p => !p.generated)];
  const behaviors = [...new Set(parts.filter(p => p.kind === 'design').map(p => p.behavior).filter(Boolean))];
  const bImports = behaviors.map(b => `${specImport(b, `${specExport(b)}Spec`)}\n`).join('');
  const bDefs = behaviors.map(b => `/** 헤드리스 동작 ${b}(넘침 표시 등)을 붙이는 공급자 */\nconst ${pascal(b)} = createComponent(${specExport(b)}Spec, { displayName: ${q(pascal(b))} });\n`).join('');
  // 꾸미기가 읽는 표: 이 부품과 중첩 부품(명세의 nested)의 것만. 대응표 전체를 읽지 않아 부품 하나만 쓰는 앱의 묶음이 작다
  const nestedImports = m.nested.map(n => `import { classes as ${classesName(n)} } from "../design/classes/${n}.js";\n`).join('');
  const maps = [`${q(m.headless)}: classes`, ...m.nested.map(n => `${q(n)}: ${classesName(n)}`)].join(', ');
  // decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다. 중첩 부품이 없으면 부를 일이 없다
  const nestedOpt = m.nested.length ? ' decorateElement: createElementDecorator(describe),' : '';
  return `${HEAD(m.file)}import * as React from "react";
${specImport(m.headless, 'spec')}
${bImports}import { createComponent } from "../headless/react/index.js";
import { createDescribe${m.nested.length ? ', createElementDecorator' : ''} } from "../design/describe.js";
import { classes } from "../design/classes/${m.headless}.js";
${nestedImports}import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품${m.nested.length ? `과 중첩 부품(${m.nested.join(', ')})` : ''}의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ ${maps} });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").${specType(m)}} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe,${nestedOpt} displayName: ${q(m.component)} });
${bDefs}
${order.map(p => partCode(m, p)).join('\n')}
// 만들어 넣는 부위(${parts.filter(p => p.generated).map(p => p.Name).join(', ') || '없음'})는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const ${m.component} = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(${m.options.join(', ') || '없음'})·제어 값(${m.controls.join(', ') || '없음'})·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { ${ownProps(m)} }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: ${q(m.component)},
${parts.filter(p => !p.generated).map(p => `  ${p.Name}: ${m.component}${p.Name},`).join('\n')}
  useApi: H.useApi,
  Headless: H
});
${partExportCode(m)}`;
}

function sharedFile() {
  return `${HEAD('src/design/icons.js')}import * as React from "react";
import { iconInner, iconWeight } from "../design/icons.js";

/**
 * 생성 부위 컴포넌트가 스스로 읽는 prop. 태그 바꾸기(as)·클래스·자식 말고는 요소에 그대로 간다(그 요소의 속성 타입은 공개 선언 <부품>.d.ts 가 부위마다 적는다)
 * @typedef {{ as?: React.ElementType, className?: string, children?: React.ReactNode }} PartProps
 */

/**
 * 코어 없는 부품의 부위를 만든다. React.forwardRef 가 돌려준 값 그대로이고, 타입에 「그리기 함수가 요소(또는 null)를 돌려주면 만든 컴포넌트도 그것을 돌려준다」만 더한다.
 * React 의 forwardRef 타입은 돌려주는 값을 ReactNode 로 넓혀서 공개 선언(StaticPart)의 as 호출 꼴과 견줄 수 없다
 * @template P
 * @param {(props: P, ref: React.ForwardedRef<unknown>) => React.ReactElement | null} render
 * @returns {React.ForwardRefExoticComponent<React.PropsWithoutRef<P> & React.RefAttributes<unknown>> & ((props: P & React.RefAttributes<unknown>) => React.ReactElement | null)}
 */
export function forwardPart(render) {
  // 그리기 함수는 ref 가 없는 prop 을 받는다(P 에 ref 가 없으므로 PropsWithoutRef<P> 는 P 와 같다. 제네릭이라 검사기는 그것을 풀지 못한다)
  const part = React.forwardRef(/** @type {(props: React.PropsWithoutRef<P>, ref: React.ForwardedRef<unknown>) => React.ReactElement | null} */ (render));
  return /** @type {typeof part & ((props: P & React.RefAttributes<unknown>) => React.ReactElement | null)} */ (part);
}

/**
 * 클래스 이름 잇기(빈 값과 겹친 이름은 뺀다. 두 부품의 부위를 as 로 한 요소에 겹치면 같은 클래스가 두 번 온다)
 * @type {(...list: unknown[]) => string | undefined}
 */
export const cx = (...list) => [...new Set(list.filter(Boolean).join(" ").split(/\\s+/).filter(Boolean))].join(" ") || undefined;

/** 같은 그림이면 같은 { __html } 객체. React 는 이 prop 의 객체가 바뀌면 innerHTML 을 다시 써서(글자가 같아도) 아이콘을 다시 그린다 @type {Map<string, { __html: string }>} */
const HTML = new Map();
/** @param {string} s @returns {{ __html: string }} */
const html = s => { if (!HTML.has(s)) HTML.set(s, { __html: s }); return /** @type {{ __html: string }} */ (HTML.get(s)); };

/**
 * 아이콘 하나. 바닐라 아이콘 런타임(<i class="cherrie-icon" data-icon>)이 만드는 svg 와 같은 꼴이다. extra 는 svg 에 더하는 속성(className 은 합친다)
 * @param {string} name
 * @param {"regular" | "bold" | "fill"} [weight]
 * @param {{ className?: string, [attr: string]: unknown }} [extra]
 * @returns {React.ReactElement}
 */
export function icon(name, weight, extra) {
  const w = iconWeight(name, weight);
  const { className, ...rest } = extra || {};
  return React.createElement("svg", {
    viewBox: "0 0 256 256", fill: "currentColor", "data-icon": name, "data-weight": w, "aria-hidden": "true", ...rest,
    className: cx("cherrie-icon", className),
    dangerouslySetInnerHTML: html(iconInner(name, w) || "")
  });
}
${REACT_SHARED_EXTRA}`;
}

/** 공개 묶음에 넣는 부품(대응표의 unpublished 가 없는 것) */
const published = models => models.filter(m => !m.unpublished);
/** 대응표의 designExports: 디자인 층 함수 다시 내보내기. index.js 와 index.d.ts 가 같은 줄을 쓴다(타입은 그 파일 옆 .d.ts) */
const designExportLines = models => published(models).flatMap(m => m.designExports.map(d => `export { ${d.names.join(', ')} } from "../design/${d.from}";\n`)).join('');

function indexFile(models) {
  const unpub = models.filter(m => m.unpublished).map(m => `// ${m.component}: 공개하지 않는다. ${m.unpublished}\n`).join('');
  return `${HEAD('src/partmap/*.json')}${published(models).map(indexLine).join('\n')}
export { icon } from "./shared.js";
export { addIcons } from "../design/icons.js";
export { createComponent, CherrieRoot } from "../headless/react/index.js";
${designExportLines(models)}${unpub}`;
}

/** 헤드리스 부품 하나의 공개 선언(<부품>.d.ts 의 몸) */
function headlessDts(m) {
  // 부위의 타입은 코어 없는 부품과 같은 꼴(StaticPart)이다: 기본 태그의 속성 + 변형 prop, as 로 고른 태그·컴포넌트의 prop 과 ref.
  // ref 는 부위 태그의 요소다(Dialog.Overlay → HTMLDialogElement). 변형 이름이 네이티브 속성과 겹치면(select 의 size) 변형이 이긴다
  const partType = p => `StaticPart<${q(p.tag)}, { ${[...p.variants.map(v => `${v.prop}?: ${variantType(v)} | undefined`), ...(p.propAttrs || []).map(a => `${a.prop}?: string | undefined`)].join('; ')} }>`;
  const parts = m.parts.filter(p => p.kind !== 'vnode' && !p.generated).map(p => `  ${p.Name}: ${partType(p)};`).join('\n');
  const S = specType(m);
  return `export declare const ${m.component}: ((props: ProviderProps<SpecApi<${S}>, SpecEvents<${S}>> & { ${ownProps(m)} }) => React.ReactElement) & {\n${parts}\n  useApi(): SpecApi<${S}> | null;\n  Headless: HeadlessOf<${S}>;\n};`;
}

/** 부품 하나의 공개 선언 파일(src/react/<부품>.d.ts). 구현(<부품>.js)과 맞는지는 tools/types/check-dts.mjs 가 본다 */
function componentDts(m) {
  if (m.static) return `${HEAD(m.file)}import type * as React from "react";\nimport type { StaticPart } from "./types.js";\n\n${staticReactDts(m)}\n${partExportDts(m)}`;
  return `${HEAD(m.file)}import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ${specType(m)} } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

${headlessDts(m)}
${partExportDts(m)}`;
}

/** 생성 부품이 함께 쓰는 타입(src/react/types.d.ts). 구현의 JSDoc 과 부품별 공개 선언이 이 파일 하나를 함께 읽는다 */
function typesDts() {
  return `${HEAD('scripts/gen/react.mjs')}import type * as React from "react";
import type { AsProps, EventProps } from "../headless/react/types.js";

/**
 * 공급자 공통 prop. Api 는 그 부품의 명령형 API, Events 는 사건 표(사건 이름 → detail)다. 둘 다 코어 명세에서 온다.
 * on<사건> 은 코어가 내는 cherrie-<부품>:<사건> 을 (detail, event) 로 받는다(select → onSelect):
 * 표에 없는 이름(오타)은 타입 오류이고, 줄 안에 쓴 처리 함수의 detail 은 추론된다
 */
export type ProviderProps<Api = Record<string, (...args: unknown[]) => unknown>, Events = {}> = {
  children?: React.ReactNode;
  /** 부위 id 를 정해 줄 때(작성자 id 가 필요한 부위: Menu 의 content 등) */
  ids?: Record<string, string> | undefined;
  /** 명령형 API(open, close, setOptions …)를 받는 ref */
  apiRef?: React.Ref<Api | null> | undefined;
  /** 처음 항목({ 부위: 항목[] }). 코어가 목록을 그리는 부위(Upload 의 처음 행)에 마크업 대신 준다 */
  defaultItems?: Record<string, Array<Record<string, unknown>>> | undefined;
} & EventProps<Events>;

/** 부품의 명령형 API 타입: React.useRef<ApiOf<typeof Dialog> | null>(null) 로 apiRef 에 준다 */
export type ApiOf<C> = C extends { useApi(): infer A } ? NonNullable<A> : never;

${STATIC_DTS_HEAD}`;
}

function dtsFile(models) {
  return `${HEAD('src/partmap/*.json')}import type * as React from "react";

export type { ProviderProps, ApiOf, StaticPart } from "./types.js";
${published(models).map(indexLine).join('\n')}
export declare function icon(name: string, weight?: "regular" | "bold" | "fill", extra?: Record<string, unknown>): React.ReactElement;
export declare function addIcons(data: Record<string, Partial<Record<"regular" | "bold" | "fill", string>>>): void;
export { createComponent, CherrieRoot } from "../headless/react/index.js";
${designExportLines(models)}`;
}

/** @param {import('./model.mjs').ComponentModel[]} models */
export function files(models) {
  assertNoExportClash(published(models));
  const out = { 'src/react/shared.js': sharedFile(), 'src/react/index.js': indexFile(models), 'src/react/index.d.ts': dtsFile(models), 'src/react/types.d.ts': typesDts() };
  models.forEach(m => {
    out[`src/react/${m.component}.js`] = componentFile(m);
    out[`src/react/${m.component}.d.ts`] = componentDts(m);
  });
  return out;
}
