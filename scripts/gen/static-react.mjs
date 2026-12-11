// React 생성기 틀의 코어 없는 부품(순수 표현 부품, 대응표 "static": true) 쪽. react.mjs 가 m.static 일 때 부른다.
// 공급자·헤드리스 연결 층 없이 forwardRef 컴포넌트만 낸다. main 부위(root)가 부품 자신이고 나머지는 하위 부위(<Card.Header>)다.
// 태그 결정: as > 변형이 정한 태그(variantTags) > 기본 태그. 기본 prop 은 이렇게 붙는다.
//   - 결과 태그가 button 이면 type="button"(작성자가 type 을 주면 그것)
//   - 태그에 묶인 속성(type, scope: attrs.mjs 의 TAG_BOUND)은 그 부위의 기본 태그일 때만
//   - 그 밖의 속성(role, aria-*)은 늘(끄려면 undefined 를 준다)
//   - 조건부 기본 prop(propsWhen)은 기본 태그일 때만(<Avatar as="a" aria-label> 에 role=img 가 붙지 않는다)
import { TAG_BOUND, VOID_TAGS, reactProp } from './attrs.mjs';
import { specExport, specImport, pascal } from './model.mjs';
import { variantClass, renderDoc, variantType } from './jsdoc.mjs';

/** 동작 공급자의 이름(overflow → Overflow) @param {string} b */
const behaviorName = b => pascal(b);

const q = s => JSON.stringify(s);
const objCode = (o, rename = k => k) => `{ ${Object.entries(o).map(([k, v]) => `${q(rename(k))}: ${q(v)}`).join(', ')} }`;

/** 글자 하나뿐인 자식만 감싸는 도우미(shared.js 에 들어간다). 바닐라 badge-text 스크립트와 같은 규칙: 글자 덩어리가 정확히 하나일 때만 */
export const REACT_SHARED_EXTRA = `
/**
 * 글자 덩어리가 정확히 하나일 때만 Wrap 컴포넌트로 감싼다(바닐라 badge-text 스크립트와 같다). 글자가 요소 사이에 흩어져 있으면 그대로 둔다
 * @param {React.ReactNode} children
 * @param {React.ElementType} Wrap
 * @returns {React.ReactNode}
 */
export function wrapText(children, Wrap) {
  const list = React.Children.toArray(children);
  const texts = list.filter(n => (typeof n === "string" || typeof n === "number") && String(n).trim());
  if (texts.length !== 1) return children;
  return list.map(n => (n === texts[0] ? React.createElement(Wrap, { key: "text" }, n) : n));
}
`;

/** index.d.ts 머리에 들어가는 코어 없는 부품의 부위 타입 */
export const STATIC_DTS_HEAD = `/** 부위 태그의 요소 타입(HTML·SVG) */
export type PartElement<Tag extends string> = Tag extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[Tag] : Tag extends keyof SVGElementTagNameMap ? SVGElementTagNameMap[Tag] : Element;

/**
 * 스타일 입힌 부위(코어 없는 부품의 부위와 헤드리스 부품의 부위). 기본 태그의 속성과 변형 prop(V)을 받고(같은 이름의 네이티브 속성은 V 가 이긴다),
 * as 로 다른 태그나 컴포넌트를 고르면 고른 것의 prop 과 ref 를 받는다. 값은 React.forwardRef 가 만든 것이다.
 * React.ComponentProps<typeof Button> 은 기본 태그의 prop 이다(as 를 요구하지 않는다)
 */
export type StaticPart<Tag extends keyof React.JSX.IntrinsicElements, V = {}> =
  { <As extends React.ElementType>(props: AsProps<As, V>): React.ReactElement | null }
  & React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<Tag>, keyof V> & V & { as?: undefined } & React.RefAttributes<PartElement<Tag>>>;
`;

/** 변형 값의 타입. 값이 숫자 꼴("8")이면 숫자도 받는다(<Stack gap={8}>) */
const staticVariantType = v => variantType(v, true);

function staticType(p) {
  const fields = p.variants.map(v => `${v.prop}?: ${staticVariantType(v)} | undefined`);
  // 자식을 가질 수 없는 태그(input·hr)이고 태그를 바꾸는 변형도 없으면 타입에서 children 을 막는다
  if (VOID_TAGS.includes(p.tag) && !p.variantTags.length) fields.push('children?: never');
  return `StaticPart<${q(p.tag)}, { ${fields.join('; ')} }>`;
}

export function staticReactDts(m) {
  const main = m.parts.find(p => p.main);
  const subs = m.parts.filter(p => !p.main).map(p => `  ${p.Name}: ${staticType(p)};`).join('\n');
  return `export declare const ${m.component}: ${staticType(main)}${subs ? ` & {\n${subs}\n}` : ''};`;
}

function partCode(m, p) {
  const fn = `${m.component}${p.Name}`;
  const vprops = p.variants.map(v => v.prop);
  const classArgs = [
    ...p.classes.map(q),
    ...p.variants.map(v => (v.boolean ? `${v.prop} && ${q(v.map.true)}` : variantClass(v.map, v.prop))),
    'className'
  ].join(', ');
  const doc = [p.main ? `${m.component} 자신(${p.tag})` : `부위(${p.tag})`, p.note].filter(Boolean).join('. ');
  const fields = p.variants.map(v => `${v.prop}?: ${staticVariantType(v)} | undefined`);
  const head = `/** ${doc} */\nconst ${fn} = forwardPart(${renderDoc(fields, 'unknown')}function ${fn}({ as, className, children, ${vprops.join(', ')}${vprops.length ? ', ' : ''}...props }, ref) {\n`;
  const tail = `});\n${fn}.displayName = ${q(p.main ? m.component : `${m.component}.${p.Name}`)};\n`;
  if (p.asIcon) {
    // 부위 자신이 아이콘(svg)이다. 클래스·속성은 svg 에 얹는다
    return `${head}  return icon(${q(p.asIcon)}, ${q(p.iconWeight || 'regular')}, { ...props, ref, className: cx(${classArgs}) });\n${tail}`;
  }
  const cond = r => (r.boolean ? r.prop : `${r.prop} === ${q(r.value)}`);
  const vt = p.variantTags.length
    ? `  const vt = ${p.variantTags.map(r => `(${cond(r)} && ${q({ tag: r.tag, props: Object.fromEntries(Object.entries(r.props).map(([k, v]) => [reactProp(k), v])) })})`).join(' || ')} || null;\n`
    : '';
  const bound = Object.fromEntries(Object.entries(p.props).filter(([k]) => TAG_BOUND.includes(k)));
  const always = Object.fromEntries(Object.entries(p.props).filter(([k]) => !TAG_BOUND.includes(k)));
  const tagExpr = `as || ${p.variantTags.length ? '(vt && vt.tag) || ' : ''}${q(p.tag)}`;
  const spread = [
    `...(tag === "button" ? { "type": "button" } : {})`,
    Object.keys(bound).length ? `...(tag === ${q(p.tag)} ? ${objCode(bound, reactProp)} : {})` : null,
    Object.keys(always).length ? `...${objCode(always, reactProp)}` : null,
    p.variantTags.length ? '...(!as && vt ? vt.props : {})' : null,
    // 조건을 읽는 prop(aria-label 등)은 부위가 스스로 읽는 prop 이 아니라 요소로 가는 나머지에 있다
    ...p.propsWhen.map(w => `...(tag === ${q(p.tag)} && /** @type {Record<string, unknown>} */ (props)[${q(w.key)}] ${w.absent ? '==' : '!='} null ? ${objCode(w.props, reactProp)} : {})`)
  ].filter(Boolean).join(', ');
  const text = p.wrapText ? `wrapText(children, ${m.component}${m.parts.find(x => x.name === p.wrapText.part).Name})` : 'children';
  const wrapped = p.wrapText && p.wrapText.unless ? `${p.wrapText.unless} ? children : ${text}` : text;
  const own = p.icon ? `children === undefined ? icon(${q(p.icon)}) : ${wrapped}` : wrapped;
  const kidsArg = VOID_TAGS.includes(p.tag) && !p.variantTags.length ? '' : `, ${own}`;
  // 헤드리스 동작이 붙은 부위(behavior): 그 명세의 공급자 안에서 뿌리 부위로 그린다(태그는 as 로 넘긴다)
  const B = p.behavior && behaviorName(p.behavior);
  const body = B
    ? `h(${B}, null, h(${B}.Root, { ${spread}, ...props, as: tag, ref: /** @type {React.Ref<Element>} */ (ref), className: cx(${classArgs}) }${kidsArg}))`
    : `h(tag, { ${spread}, ...props, ref, className: cx(${classArgs}) }${kidsArg})`;
  return `${head}${vt}  const tag = ${tagExpr};\n  return ${body};\n${tail}`;
}

/**
 * @param {import('./model.mjs').ComponentModel} m
 * @param {string} headLine 생성물 머리 주석
 */
export function staticReactFile(m, headLine) {
  const main = m.parts.find(p => p.main);
  const subs = m.parts.filter(p => !p.main);
  const uses = s => m.parts.some(p => (s === 'icon' ? p.icon || p.asIcon : p.wrapText));
  const imports = ['cx', 'forwardPart', ...(uses('icon') ? ['icon'] : []), ...(uses('wrap') ? ['wrapText'] : [])];
  const behaviors = [...new Set(m.parts.map(p => p.behavior).filter(Boolean))];
  const bImports = behaviors.length
    ? `${behaviors.map(b => specImport(b, `${specExport(b)}Spec`)).join('\n')}
import { createComponent } from "../headless/react/index.js";
`
    : '';
  const bDefs = behaviors.map(b => `/** 헤드리스 동작 ${b}(넘침 표시 등)을 붙이는 공급자 */\nconst ${behaviorName(b)} = createComponent(${specExport(b)}Spec, { displayName: ${q(pascal(b))} });\n`).join('');
  return `${headLine}import * as React from "react";
${bImports}import { ${imports.join(', ')} } from "./shared.js";

const h = React.createElement;
${bDefs}
${m.parts.map(p => partCode(m, p)).join('\n')}
${subs.length ? `export const ${m.component} = Object.assign(${m.component}${main.Name}, {
${subs.map(p => `  ${p.Name}: ${m.component}${p.Name}`).join(',\n')}
});` : `export const ${m.component} = ${m.component}${main.Name};`}
`;
}
