// Vue 생성기 틀의 코어 없는 부품(대응표 "static": true) 쪽. vue.mjs 가 m.static 일 때 부른다. 규칙은 static-react.mjs 와 같다
// (태그 결정: as > 변형이 정한 태그 > 기본 태그, 기본 prop: button 이면 type, 태그 묶음 속성은 기본 태그일 때만, role·aria 는 늘).
import { TAG_BOUND, VOID_TAGS } from './attrs.mjs';
import { specExport, pascal } from './model.mjs';
import { variantClass, variantType, vueProp, VUE_SLOT_CALL } from './jsdoc.mjs';

const q = s => JSON.stringify(s);
const objCode = o => `{ ${Object.entries(o).map(([k, v]) => `${q(k)}: ${q(v)}`).join(', ')} }`;

/** shared.js 에 들어가는 글 감싸기 도우미(React 판과 같은 규칙) */
export const VUE_SHARED_EXTRA = `
/**
 * 글자 덩어리가 정확히 하나일 때만 Wrap 컴포넌트로 감싼다(바닐라 badge-text 스크립트와 같다)
 * @param {import("vue").VNode[]} nodes
 * @param {import("vue").Component} Wrap
 * @returns {import("vue").VNode[]}
 */
export function wrapText(nodes, Wrap) {
  /** @param {import("vue").VNode} n */
  const textOf = n => (typeof n === "string" ? n : n && n.type === Text ? String(n.children) : "");
  const texts = nodes.filter(n => textOf(n).trim());
  if (texts.length !== 1) return nodes;
  return nodes.map(n => (n === texts[0] ? h(Wrap, null, { default: () => [n] }) : n));
}
`;

function partCode(m, p) {
  const fn = `${m.component}${p.Name}`;
  const vprops = p.variants.map(v => v.prop);
  const classArgs = [
    ...p.classes.map(q),
    ...p.variants.map(v => (v.boolean ? `props.${v.prop} && ${q(v.map.true)}` : variantClass(v.map, `props.${v.prop}`))),
    'attrs.class'
  ].join(', ');
  // 코어 없는 부품: 빈 속성(<Button block>)이 참이 되도록 Boolean 을 앞에 둔다. as 는 태그 이름이나 컴포넌트
  const declared = [`as: ${vueProp('String, Object, Function', 'string | import("vue").Component')}`, ...p.variants.map(v => `${v.prop}: ${vueProp('Boolean, String, Number', variantType(v, true))}`)];
  const open = `const ${fn} = defineComponent({\n  name: ${q(p.main ? m.component : `${m.component}${p.Name}`)},\n  inheritAttrs: false,\n  props: { ${declared.join(', ')} },\n  setup(props, { attrs, slots }) {\n`;
  const close = `  }\n});\n`;
  if (p.asIcon) {
    return `${open}    return () => icon(${q(p.asIcon)}, ${q(p.iconWeight || 'regular')}, { ...attrs, class: cx(${classArgs}) });\n${close}`;
  }
  const cond = r => (r.boolean ? `props.${r.prop}` : `props.${r.prop} === ${q(r.value)}`);
  const vt = p.variantTags.length
    ? `      const vt = ${p.variantTags.map(r => `(${cond(r)} && ${q({ tag: r.tag, props: r.props })})`).join(' || ')} || null;\n`
    : '';
  const bound = Object.fromEntries(Object.entries(p.props).filter(([k]) => TAG_BOUND.includes(k)));
  const always = Object.fromEntries(Object.entries(p.props).filter(([k]) => !TAG_BOUND.includes(k)));
  const tagExpr = `props.as || ${p.variantTags.length ? '(vt && vt.tag) || ' : ''}${q(p.tag)}`;
  const spread = [
    `...(tag === "button" ? { "type": "button" } : {})`,
    Object.keys(bound).length ? `...(tag === ${q(p.tag)} ? ${objCode(bound)} : {})` : null,
    Object.keys(always).length ? `...${objCode(always)}` : null,
    p.variantTags.length ? '...(!props.as && vt ? vt.props : {})' : null,
    ...p.propsWhen.map(w => `...(tag === ${q(p.tag)} && attrs[${q(w.key)}] ${w.absent ? '==' : '!='} null ? ${objCode(w.props)} : {})`)
  ].filter(Boolean).join(', ');
  const nodes = VUE_SLOT_CALL;
  const text = p.wrapText ? `wrapText(${nodes}, ${m.component}${m.parts.find(x => x.name === p.wrapText.part).Name})` : nodes;
  const wrapped = p.wrapText && p.wrapText.unless ? `props.${p.wrapText.unless} ? ${nodes} : ${text}` : text;
  const own = p.icon ? `slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [icon(${q(p.icon)})]` : wrapped;
  const kids = VOID_TAGS.includes(p.tag) && !p.variantTags.length ? '' : `, ${own}`;
  const plain = `h(tag, { ${spread}, ...attrs, class: cx(${classArgs}) }${kids})`;
  if (p.behavior) {
    // 헤드리스 동작이 붙은 부위: 그 명세의 공급자 안에서 뿌리 부위로 그린다. 연결 층의 as 는 태그 이름만 받으므로 컴포넌트를 주면 동작 없이 그린다
    const B = pascal(p.behavior);
    const kidFn = kids ? `{ default: () => ${own} }` : 'null';
    const withB = `h(${B}, null, { default: () => h(${B}.Root, { ${spread}, ...attrs, as: tag, class: cx(${classArgs}) }, ${kidFn}) })`;
    // 거짓 갈래에서 tag 는 컴포넌트로 좁혀져 tag === "button" 비교가 타입 오류가 된다(늘 거짓이라 실행은 같다). 비교 자리만 넓힌 타입으로 단언한다
    const plainB = plain.replace('...(tag === "button" ?', '...(/** @type {string | import("vue").Component} */ (tag) === "button" ?');
    return `${open}    return () => {\n${vt}      const tag = ${tagExpr};\n      return typeof tag === "string" ? ${withB} : ${plainB};\n    };\n${close}`;
  }
  return `${open}    return () => {\n${vt}      const tag = ${tagExpr};\n      return ${plain};\n    };\n${close}`;
}

/**
 * @param {import('./model.mjs').ComponentModel} m
 * @param {string} headLine 생성물 머리 주석
 */
export function staticVueFile(m, headLine) {
  const main = m.parts.find(p => p.main);
  const subs = m.parts.filter(p => !p.main);
  const uses = s => m.parts.some(p => (s === 'icon' ? p.icon || p.asIcon : p.wrapText));
  const imports = ['cx', ...(uses('icon') ? ['icon'] : []), ...(uses('wrap') ? ['wrapText'] : [])];
  const behaviors = [...new Set(m.parts.map(p => p.behavior).filter(Boolean))];
  const bImports = behaviors.length
    ? `import { ${behaviors.map(b => `${specExport(b)} as ${specExport(b)}Spec`).join(', ')} } from "../headless/core/index.js";
import { createComponent } from "../headless/vue/index.js";
`
    : '';
  const bDefs = behaviors.map(b => `\n/** 헤드리스 동작 ${b}(넘침 표시 등)을 붙이는 공급자 */\nconst ${pascal(b)} = createComponent(${specExport(b)}Spec, { displayName: ${q(pascal(b))} });\n`).join('');
  return `${headLine}import { defineComponent, h } from "vue";
${bImports}import { ${imports.join(', ')} } from "./shared.js";
${bDefs}
${m.parts.map(p => partCode(m, p)).join('\n')}
${subs.length ? `export const ${m.component} = Object.assign(${m.component}${main.Name}, {
${subs.map(p => `  ${p.Name}: ${m.component}${p.Name}`).join(',\n')}
});` : `export const ${m.component} = ${m.component}${main.Name};`}
`;
}
