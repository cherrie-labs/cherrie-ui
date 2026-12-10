// Vue 생성기 틀(증명판) — 부품 모형(model.mjs)에서 스타일 입힌 Vue 부품을 쓴다. React 틀(react.mjs)과 같은 모형을 읽고, 부품 이름으로 갈라지지 않는다.
// 지금은 Dialog 와 FilterBar(바닥 시트를 body 로 Teleport), 그 장면이 쓰는 MultiSelect 만 낸다(VUE_COMPONENTS). 틀 자체는 모든 부품에 같은 규칙을 쓴다.
// 생성 JS 에는 JSDoc 타입(jsdoc.mjs)을 달아 tsc --allowJs --checkJs --strict 를 오류 없이 지나게 한다.

import { staticVueFile, VUE_SHARED_EXTRA } from './static-vue.mjs';
import { specExport, pascal } from './model.mjs';
import { variantClass, variantType, vueProp, VUE_SLOT_CALL } from './jsdoc.mjs';

const HEAD = src => `/* 생성물 — 고치지 않는다. 원천: ${src} + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */\n`;
const q = s => JSON.stringify(s);
/** 증명으로 내는 부품 */
const VUE_COMPONENTS = ['Dialog', 'FilterBar', 'MultiSelect'];

const pascalOf = (m, name) => m.parts.find(p => p.name === name).Name;

/** @param {import('./model.mjs').PartModel} p */
function partCode(m, p) {
  const fn = `${m.component}${p.Name}`;
  const variantProps = p.variants.map(v => v.prop);
  const classArgs = [
    ...p.classes.map(q),
    ...p.variants.map(v => (v.boolean ? `props.${v.prop} && ${q(v.map.true)}` : variantClass(v.map, `props.${v.prop}`))),
    'attrs.class'
  ].join(', ');
  const target = p.kind === 'design' ? q(p.tag) : `H.${p.HName}`;
  const defaults = Object.entries({ ...(p.retag ? { as: p.tag } : {}), ...p.props }).map(([k, v]) => `${q(k)}: ${q(v)}, `).join('')
    // 코어 옵션을 읽는 속성(variant → data-variant). 작성자가 그 속성을 직접 주면 그쪽이 이긴다
    + (p.optionAttrs || []).map(o => `${q(o.attr)}: props.${o.prop}, `).join('');
  const own = p.icon ? `slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [icon(${q(p.icon)})]` : VUE_SLOT_CALL;
  const gen = sl => (sl.multi
    ? `h(H.Slot, { part: ${q(sl.name)}, rank: ${sl.rank}, render: ${m.component}${pascalOf(m, sl.name)} })`
    : `h(${m.component}${pascalOf(m, sl.name)})`);
  // 자리 후보가 여럿인 생성 부위를 감싸면 그 순위를 아래로 알린다
  // (자식이 없으면 감싸지 않는다. 입력 칸 같은 빈 요소는 자식을 가질 수 없다)
  const scoped = Object.keys(p.scope).length ? `(slots.default ? [h(H.Scope, { ranks: ${q(p.scope)} }, { default: () => ${own} })] : ${own})` : own;
  const kids = p.prepend.length || p.append.length ? `[${[...p.prepend.map(gen), `...(${scoped})`, ...p.append.map(gen)].join(', ')}]` : scoped;
  // 헤드리스 부위 컴포넌트는 기본 슬롯 함수로, 태그(디자인만의 부위)는 자식 배열로 넘긴다
  const children = p.kind === 'design' ? kids : `{ default: () => ${kids} }`;
  // 헤드리스 동작이 붙은 디자인만의 부위(behavior): 그 명세의 공급자 안에서 뿌리 부위로 그린다(코어 없는 부품과 같은 규칙)
  let body = p.kind === 'design' && p.behavior
    ? `h(${pascal(p.behavior)}, null, { default: () => h(${pascal(p.behavior)}.Root, { ${defaults}...attrs, as: ${q(p.tag)}, class: cx(${classArgs}) }, { default: () => ${kids} }) })`
    : `h(${target}, { ${defaults}...attrs, class: cx(${classArgs}) }, ${children})`;
  if (p.before.length || p.after.length) body = `[${[...p.before.map(gen), body, ...p.after.map(gen)].join(', ')}]`;
  const propsDecl = variantProps.length ? `\n  props: { ${p.variants.map(v => `${v.prop}: ${vueProp('String, Boolean', variantType(v))}`).join(', ')} },` : '';
  return `const ${fn} = defineComponent({
  name: ${q(`${m.component}${p.Name}`)},
  inheritAttrs: false,${propsDecl}
  setup(props, { attrs, slots }) {
    return () => ${body};
  }
});
`;
}

/** @param {import('./model.mjs').ComponentModel} m */
function componentFile(m) {
  if (m.static) return staticVueFile(m, HEAD(m.file));
  const parts = m.parts.filter(p => p.kind !== 'vnode');
  const order = [...parts.filter(p => p.generated), ...parts.filter(p => !p.generated)];
  const behaviors = [...new Set(parts.filter(p => p.kind === 'design').map(p => p.behavior).filter(Boolean))];
  const bSpecs = behaviors.map(b => `, ${specExport(b)} as ${specExport(b)}Spec`).join('');
  const bDefs = behaviors.map(b => `const ${pascal(b)} = createComponent(${specExport(b)}Spec, { displayName: ${q(pascal(b))} });\n`).join('');
  return `${HEAD(m.file)}import { defineComponent, h } from "vue";
import { ${m.specExport} as spec${bSpecs} } from "../headless/core/index.js";
import { createComponent } from "../headless/vue/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: ${q(m.component)} });
${bDefs}
${order.map(p => partCode(m, p)).join('\n')}
/** 공급자. DOM 을 그리지 않는다. 옵션(${m.options.join(', ') || '없음'})·v-model 값(${m.controls.join(', ') || '없음'})·on<사건> 을 받는다 */
export const ${m.component} = defineComponent({
  name: ${q(m.component)},
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(H, attrs, slots);
  }
});
// 만들어 넣는 부위(${parts.filter(p => p.generated).map(p => p.Name).join(', ') || '없음'})는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다
Object.assign(${m.component}, {
${parts.filter(p => !p.generated).map(p => `  ${p.Name}: ${m.component}${p.Name},`).join('\n')}
  Headless: H
});
`;
}

function sharedFile() {
  return `${HEAD('src/design/icons.js')}import { h, Text } from "vue";
import { iconInner, iconWeight } from "../design/icons.js";

/**
 * 클래스 이름 잇기(빈 값과 겹친 이름은 뺀다. 두 부품의 부위를 as 로 한 요소에 겹치면 같은 클래스가 두 번 온다)
 * @type {(...list: unknown[]) => string | undefined}
 */
export const cx = (...list) => [...new Set(list.filter(Boolean).join(" ").split(/\\s+/).filter(Boolean))].join(" ") || undefined;

/**
 * 아이콘 하나. 바닐라 아이콘 런타임이 만드는 svg 와 같은 꼴이다. extra 는 svg 에 더하는 속성(class 는 합친다)
 * @param {string} name
 * @param {"regular" | "bold" | "fill"} [weight]
 * @param {{ class?: unknown, [attr: string]: unknown }} [extra]
 * @returns {import("vue").VNode}
 */
export function icon(name, weight, extra) {
  const w = iconWeight(name, weight);
  const { class: cls, ...rest } = extra || {};
  return h("svg", {
    viewBox: "0 0 256 256", fill: "currentColor", "data-icon": name, "data-weight": w, "aria-hidden": "true", ...rest,
    class: cx("cherrie-icon", cls),
    innerHTML: iconInner(name, w) || ""
  });
}
${VUE_SHARED_EXTRA}`;
}

/** @param {import('./model.mjs').ComponentModel[]} models */
export function files(models) {
  const picked = models.filter(m => m.static || VUE_COMPONENTS.includes(m.component));
  /** @type {Record<string, string>} */
  const out = {
    'src/vue/shared.js': sharedFile(),
    'src/vue/index.js': `${HEAD('src/partmap/*.json')}${picked.map(m => `export { ${m.component} } from "./${m.component}.js";`).join('\n')}\nexport { icon } from "./shared.js";\nexport { addIcons } from "../design/icons.js";\nexport { createComponent, CherrieRoot } from "../headless/vue/index.js";\n`
  };
  picked.forEach(m => { out[`src/vue/${m.component}.js`] = componentFile(m); });
  return out;
}
