/* Cherrie 디자인 묶음의 꾸미기(대응표를 밖에서 받는 쪽) — 헤드리스 연결 층이 만들어 넣은 요소에 부위의 클래스를 달고, 아이콘 자리(빈 svg[data-icon])를 그림으로 채운다.
   어느 대응표를 읽을지는 부르는 쪽이 정한다. 생성 부품은 제 부품의 표(src/design/classes/<이름>.js)만 넘겨서, 부품 하나만 가져온 앱의 묶음에 다른 부품의 표가 딸려 오지 않는다.
   대응표 전체를 읽는 쪽(바닐라, Vue)은 ./decorate.js 를 쓴다. 두 쪽이 같은 함수를 쓴다 */

import { iconInner, iconWeight } from "./icons.js";

/**
 * 부위 하나에서 꾸미기가 읽는 것: 클래스와 변형 클래스(prop → 값 → 클래스)
 * @typedef {{ class?: string | null, variants?: Record<string, Record<string, string | null>> }} PartClass
 */
/** 부품 하나의 표: 부위 이름 → PartClass @typedef {Record<string, PartClass>} PartClasses */
/** 부품(헤드리스 이름)·부위 → PartClass. 없으면 undefined @typedef {(component: string, part: string) => PartClass | undefined} Lookup */
/** 꾸미기가 받는 것: 헤드리스가 만든 요소 하나의 부품·부위·태그·속성 @typedef {{ component: string, part: string, tag: string, attrs: Record<string, unknown> }} DescribeArgs */
/** 꾸미기가 돌려주는 것: 더할 클래스, svg 안 그림, 더할 속성 @typedef {{ className?: string, html?: string, attrs?: Record<string, string> }} Described */
/** 등록부에 없는 아이콘을 받아 올 곳 @typedef {(name: string, weight?: string) => string | null} IconSource */

/**
 * 헤드리스가 만든 요소 하나에 디자인이 더할 것
 * @param {Lookup} lookup
 * @param {DescribeArgs} args
 * @param {IconSource} [iconSource]
 * @returns {Described}
 */
export function describeWith(lookup, { component, part, tag, attrs }, iconSource) {
  /** @type {Described} */
  const out = {};
  const p = lookup(component, part);
  const cls = (p && p.class) || null;
  if (cls) out.className = cls;
  // 코어가 그린 VNode 의 변형: 대응표 variants 의 prop 마다 data-<prop> 값에 맞는 클래스(토스트 data-tone="success" → cherrie-toast--success)
  const vars = (p && p.variants) || {};
  Object.entries(vars).forEach(([prop, vmap]) => {
    const v = /** @type {string | undefined} */ (attrs[`data-${prop}`]);
    if (v !== undefined && vmap[v]) out.className = [out.className, vmap[v]].filter(Boolean).join(" ");
  });
  if (tag === "svg" && attrs["data-icon"]) {
    const name = /** @type {string} */ (attrs["data-icon"]);
    const given = /** @type {string | undefined} */ (attrs["data-weight"]);
    const weight = iconWeight(name, given);
    let html = iconInner(name, weight);
    let w = weight;
    if (html === null && iconSource) { html = iconSource(name, given); w = given || "regular"; }
    if (html !== null && html !== undefined) {
      out.html = html;
      out.attrs = { "data-weight": w };
      out.className = [out.className, "cherrie-icon"].filter(Boolean).join(" ");
    }
  }
  return out;
}

/**
 * 부품별 표 묶음({ 헤드리스 이름: 표 })만 읽는 꾸미기. React 연결 층의 decorate 갈고리에 그대로 넘긴다
 * @param {Record<string, PartClasses | undefined>} maps
 * @returns {(args: DescribeArgs, iconSource?: IconSource) => Described}
 */
export function createDescribe(maps) {
  /** @type {Lookup} */
  const lookup = (component, part) => { const map = maps[component]; return map && map[part]; };
  return (args, iconSource) => describeWith(lookup, args, iconSource);
}

/**
 * 꾸미기 함수 하나로 만드는 바닐라 꼴 갈고리(요소에 직접 적는다). start(specs, { decorate }) 와 중첩 부품의 decorateElement 가 받는다
 * @param {(args: DescribeArgs, iconSource?: IconSource) => Described} describe
 * @param {{ iconSource?: IconSource }} [opts]
 * @returns {(args: { component: string, part: string, element: Element }) => void}
 */
export function createElementDecorator(describe, opts = {}) {
  return ({ component, part, element }) => {
    /** @type {Record<string, string>} */
    const attrs = {};
    for (const a of element.attributes) attrs[a.name] = a.value;
    const d = describe({ component, part, tag: element.localName, attrs }, opts.iconSource);
    if (d.className) element.classList.add(...d.className.split(" "));
    if (d.html !== undefined) element.innerHTML = d.html;
    Object.entries(d.attrs || {}).forEach(([k, v]) => element.setAttribute(k, v));
  };
}
