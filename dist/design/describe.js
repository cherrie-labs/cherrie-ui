/* 생성물 — 고치지 않는다. 원천: src/design/describe.js. 다시 만들기: node scripts/build_packages.mjs */
import { iconInner, iconWeight } from "./icons.js";
export function describeWith(lookup, { component, part, tag, attrs }, iconSource) {
  const out = {};
  const p = lookup(component, part);
  const cls = p && p.class || null;
  if (cls) out.className = cls;
  const vars = p && p.variants || {};
  Object.entries(vars).forEach(([prop, vmap]) => {
    const v = (
      /** @type {string | undefined} */
      attrs[`data-${prop}`]
    );
    if (v !== void 0 && vmap[v]) out.className = [out.className, vmap[v]].filter(Boolean).join(" ");
  });
  if (tag === "svg" && attrs["data-icon"]) {
    const name = (
      /** @type {string} */
      attrs["data-icon"]
    );
    const given = (
      /** @type {string | undefined} */
      attrs["data-weight"]
    );
    const weight = iconWeight(name, given);
    let html = iconInner(name, weight);
    let w = weight;
    if (html === null && iconSource) {
      html = iconSource(name, given);
      w = given || "regular";
    }
    if (html !== null && html !== void 0) {
      out.html = html;
      out.attrs = { "data-weight": w };
      out.className = [out.className, "cherrie-icon"].filter(Boolean).join(" ");
    }
  }
  return out;
}
export function createDescribe(maps) {
  const lookup = (component, part) => {
    const map = maps[component];
    return map && map[part];
  };
  return (args, iconSource) => describeWith(lookup, args, iconSource);
}
export function createElementDecorator(describe, opts = {}) {
  return ({ component, part, element }) => {
    const attrs = {};
    for (const a of element.attributes) attrs[a.name] = a.value;
    const d = describe({ component, part, tag: element.localName, attrs }, opts.iconSource);
    if (d.className) element.classList.add(...d.className.split(" "));
    if (d.html !== void 0) element.innerHTML = d.html;
    Object.entries(d.attrs || {}).forEach(([k, v]) => element.setAttribute(k, v));
  };
}
