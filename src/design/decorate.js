/* Cherrie 디자인 묶음의 꾸미기 — 헤드리스 연결 층이 만들어 넣은 요소에 부위 대응표(src/partmap)의 클래스를 달고, 아이콘 자리(빈 svg[data-icon])를 그림으로 채운다.
   헤드리스는 클래스를 모른다. 만든 요소에는 data-cherrie-part 만 있고, 여기서 대응표를 보고 디자인을 더한다. 의존은 디자인 → 헤드리스 한쪽이다.
   describe 는 프레임워크와 무관하다(태그·속성 → 더할 클래스·그림). 바닐라는 createDecorator 로 요소에 적고, React·Vue 연결 층은 describe 를 그대로 받는다. */

import { partmap } from "./partmap.js";
import { iconInner, iconWeight } from "./icons.js";

/**
 * @typedef {{ parts: Record<string, { name?: string, vnode?: boolean, class?: string | null, variants?: Record<string, Record<string, string | null>> }> }} PartEntry
 *   대응표(partmap.js) 한 부품의 꼴 중 여기서 읽는 것
 */

/**
 * 부품(헤드리스 이름)·부위 → 디자인 클래스. 없으면 null
 * @param {string} component @param {string} part
 */
export function classOf(component, part) {
  const map = /** @type {Record<string, PartEntry | undefined>} */ (partmap)[component];
  const p = map && map.parts[part];
  return (p && p.class) || null;
}

/**
 * 헤드리스가 만든 요소 하나에 디자인이 더할 것
 * @param {{ component: string, part: string, tag: string, attrs: Record<string, any> }} args
 * @param {(name: string, weight?: string) => string | null} [iconSource] 등록부에 없는 아이콘을 받아 올 곳
 * @returns {{ className?: string, html?: string, attrs?: Record<string, string> }}
 */
export function describe({ component, part, tag, attrs }, iconSource) {
  /** @type {{ className?: string, html?: string, attrs?: Record<string, string> }} */
  const out = {};
  const cls = classOf(component, part);
  if (cls) out.className = cls;
  // 코어가 그린 VNode 의 변형: 대응표 variants 의 prop 마다 data-<prop> 값에 맞는 클래스(토스트 data-tone="success" → cherrie-toast--success)
  const map = /** @type {Record<string, PartEntry | undefined>} */ (partmap)[component];
  const vars = (map && map.parts[part] && map.parts[part].variants) || {};
  Object.entries(vars).forEach(([prop, vmap]) => {
    const v = attrs[`data-${prop}`];
    if (v !== undefined && vmap[v]) out.className = [out.className, vmap[v]].filter(Boolean).join(" ");
  });
  if (tag === "svg" && attrs["data-icon"]) {
    const name = attrs["data-icon"];
    const weight = iconWeight(name, attrs["data-weight"]);
    let html = iconInner(name, weight);
    let w = weight;
    if (html === null && iconSource) { html = iconSource(name, attrs["data-weight"]); w = attrs["data-weight"] || "regular"; }
    if (html !== null && html !== undefined) {
      out.html = html;
      out.attrs = { "data-weight": w };
      out.className = [out.className, "cherrie-icon"].filter(Boolean).join(" ");
    }
  }
  return out;
}

/**
 * 바닐라 연결 층의 decorate 갈고리. start(specs, { decorate: createDecorator() })
 * @param {{ iconSource?: (name: string, weight?: string) => string | null }} [opts]
 */
export function createDecorator(opts = {}) {
  return /** @param {import("../headless/vanilla/index.js").DecorateArgs} args */ ({ component, part, element }) => {
    /** @type {Record<string, string>} */
    const attrs = {};
    for (const a of element.attributes) attrs[a.name] = a.value;
    const d = describe({ component, part, tag: element.localName, attrs }, opts.iconSource);
    if (d.className) element.classList.add(...d.className.split(" "));
    if (d.html !== undefined) element.innerHTML = d.html;
    Object.entries(d.attrs || {}).forEach(([k, v]) => element.setAttribute(k, v));
  };
}
