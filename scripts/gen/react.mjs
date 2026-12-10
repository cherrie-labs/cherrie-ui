// React 생성기 틀 — 부품 모형(model.mjs)에서 스타일 입힌 React 부품을 쓴다. 부품 이름으로 갈라지지 않는다.
// 부위마다 forwardRef 컴포넌트 하나: 대응표의 클래스·변형 클래스·기본 prop·기본 아이콘을 얹고,
// 헤드리스 연결 층이 만들어 넣는 부위(지우기 단추, 돌아가기 단추 …)를 그 기준 부위 안팎에 놓는다.
// 다른 프레임워크는 이 파일과 같은 꼴의 틀 하나(files(models) → { 경로: 내용 })를 더한다.

const HEAD = src => `/* 생성물 — 고치지 않는다. 원천: ${src} + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */\n`;
const q = s => JSON.stringify(s);

/** @param {import('./model.mjs').PartModel} p */
function partCode(m, p) {
  const fn = `${m.component}${p.Name}`;
  const variantProps = p.variants.map(v => v.prop);
  const destructure = ['className', 'children', ...variantProps].join(', ');
  const classArgs = [
    ...p.classes.map(q),
    ...p.variants.map(v => (v.boolean ? `${v.prop} && ${q(v.map.true)}` : `${q(v.map)}[${v.prop}]`)),
    'className'
  ].join(', ');
  const target = p.kind === 'design' ? q(p.tag) : `H.${p.Name}`;
  const defaults = Object.entries({ ...(p.retag ? { as: p.tag } : {}), ...p.props }).map(([k, v]) => `${q(k)}: ${q(v)}, `).join('');
  const kids = p.icon ? `children === undefined ? icon(${q(p.icon)}) : children` : 'children';
  const inner = [...p.prepend.map(n => `h(${m.component}${pascalOf(m, n)})`), kids, ...p.append.map(n => `h(${m.component}${pascalOf(m, n)})`)].join(', ');
  let body = `h(${target}, { ${defaults}...props, ref, className: cx(${classArgs}) }, ${inner})`;
  if (p.before.length || p.after.length) {
    body = `h(React.Fragment, null, ${[...p.before.map(n => `h(${m.component}${pascalOf(m, n)})`), body, ...p.after.map(n => `h(${m.component}${pascalOf(m, n)})`)].join(', ')})`;
  }
  const doc = [p.kind === 'design' ? `디자인만의 부위(${p.tag})` : `헤드리스 부위 ${p.name}`, p.note].filter(Boolean).join('. ');
  return `/** ${doc} */\nconst ${fn} = React.forwardRef(function ${fn}({ ${destructure}, ...props }, ref) {\n  return ${body};\n});\n${fn}.displayName = ${q(`${m.component}.${p.Name}`)};\n`;
}

const pascalOf = (m, name) => m.parts.find(p => p.name === name).Name;

/** @param {import('./model.mjs').ComponentModel} m */
function componentFile(m) {
  const parts = m.parts.filter(p => p.kind !== 'vnode');
  // 만들어 넣는 부위를 쓰는 부위보다 먼저 선언한다
  const order = [...parts.filter(p => p.generated), ...parts.filter(p => !p.generated)];
  return `${HEAD(m.file)}import * as React from "react";
import { ${m.headless} as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
const H = createComponent(spec, { decorate: describe, displayName: ${q(m.component)} });

${order.map(p => partCode(m, p)).join('\n')}
/** 공급자. DOM 을 그리지 않는다. 옵션(${m.options.join(', ') || '없음'})·제어 값(${m.controls.join(', ') || '없음'})·on<사건> 을 prop 으로 받는다 */
export function ${m.component}(props) {
  return h(H, props);
}
Object.assign(${m.component}, {
${parts.map(p => `  ${p.Name}: ${m.component}${p.Name},`).join('\n')}
  useApi: H.useApi,
  Headless: H
});
`;
}

function sharedFile() {
  return `${HEAD('src/design/icons.js')}import * as React from "react";
import { iconInner, iconWeight } from "../design/icons.js";

/** 클래스 이름 잇기(빈 값은 뺀다) */
export const cx = (...list) => list.filter(Boolean).join(" ") || undefined;

/** 아이콘 하나. 바닐라 아이콘 런타임(<i class="cherrie-icon" data-icon>)이 만드는 svg 와 같은 꼴이다 */
export function icon(name, weight) {
  const w = iconWeight(name, weight);
  return React.createElement("svg", {
    viewBox: "0 0 256 256", fill: "currentColor", className: "cherrie-icon", "data-icon": name, "data-weight": w, "aria-hidden": "true",
    dangerouslySetInnerHTML: { __html: iconInner(name, w) || "" }
  });
}
`;
}

function indexFile(models) {
  return `${HEAD('src/partmap/*.json')}${models.map(m => `export { ${m.component} } from "./${m.component}.js";`).join('\n')}
export { icon } from "./shared.js";
export { addIcons } from "../design/icons.js";
export { createComponent, CherrieRoot } from "../headless/react/index.js";
`;
}

const ELEMENT = tag => (tag === 'hr' ? 'hr' : tag);

function dtsFile(models) {
  const partType = (m, p) => {
    const variants = p.variants.map(v => `${v.prop}?: ${v.boolean ? 'boolean' : Object.keys(v.map).map(q).join(' | ')}`);
    const extra = ['as?: React.ElementType', ...variants].join('; ');
    return `React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<${q(ELEMENT(p.tag))}> & { ${extra} } & React.RefAttributes<any>>`;
  };
  const comp = m => {
    const own = [
      // 제어 값과 이름이 같은 옵션(Dialog 의 open)은 제어 값으로만 적는다
      ...m.options.filter(o => !m.controls.includes(o)).map(o => `${o}?: any`),
      ...m.controls.flatMap(c => [`${c}?: any`, `default${c[0].toUpperCase()}${c.slice(1)}?: any`, `on${c[0].toUpperCase()}${c.slice(1)}Change?: (value: any) => void`])
    ].join('; ');
    const parts = m.parts.filter(p => p.kind !== 'vnode').map(p => `  ${p.Name}: ${partType(m, p)};`).join('\n');
    return `export declare const ${m.component}: ((props: ProviderProps & { ${own} }) => React.ReactElement) & {\n${parts}\n  useApi(): Record<string, (...args: any[]) => any> | null;\n  Headless: any;\n};`;
  };
  return `${HEAD('src/partmap/*.json')}import type * as React from "react";

/** 공급자 공통 prop. on<사건> 은 코어가 내는 cherrie-<부품>:<사건> 을 받는다(onSelect, onQuery, onCreate …) */
export interface ProviderProps {
  children?: React.ReactNode;
  /** 부위 id 를 정해 줄 때(작성자 id 가 필요한 부위: Menu 의 content 등) */
  ids?: Record<string, string>;
  /** 명령형 API(open, close, setOptions …)를 받는 ref */
  apiRef?: React.Ref<Record<string, (...args: any[]) => any> | null>;
  [event: \`on\${string}\`]: ((...args: any[]) => void) | undefined;
}

${models.map(comp).join('\n\n')}

export declare function icon(name: string, weight?: "regular" | "bold" | "fill"): React.ReactElement;
export declare function addIcons(data: Record<string, Partial<Record<"regular" | "bold" | "fill", string>>>): void;
export { createComponent, CherrieRoot } from "../headless/react/index.js";
`;
}

/** @param {import('./model.mjs').ComponentModel[]} models */
export function files(models) {
  const out = { 'src/react/shared.js': sharedFile(), 'src/react/index.js': indexFile(models), 'src/react/index.d.ts': dtsFile(models) };
  models.forEach(m => { out[`src/react/${m.component}.js`] = componentFile(m); });
  return out;
}
