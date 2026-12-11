/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/dom/attr-merge.js. 다시 만들기: node scripts/build_packages.mjs */
const ariaOn = (v) => v === "true" || v === true;
const presentOn = (v) => v === true || v === "" || v === "true";
export const ANY_TRUE = /* @__PURE__ */ new Map([["aria-invalid", ariaOn], ["data-invalid", presentOn]]);
export function stackAttr(name, prev, v) {
  const on = ANY_TRUE.get(name);
  return on && on(prev) ? prev : v;
}
export function keepAuthorTrue(out, author) {
  const extra = {};
  ANY_TRUE.forEach((on, k) => {
    if (on(author[k]) && !on(out[k])) extra[k] = author[k];
  });
  return Object.keys(extra).length ? { ...out, ...extra } : out;
}
