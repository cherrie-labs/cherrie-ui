/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/dom/baseline.js. 다시 만들기: node scripts/build_packages.mjs */
const firsts = /* @__PURE__ */ new WeakMap();
function current(el) {
  const ctl = el;
  return { value: "value" in el ? String(ctl.value) : "", checked: "checked" in el ? !!ctl.checked : false, selected: "selectedOptions" in el ? [...ctl.options].map((o) => o.selected) : [] };
}
export function noteFirst(el) {
  if (!firsts.has(el)) firsts.set(el, current(el));
}
export function baselineOf(el, mode) {
  if (mode === "first") {
    noteFirst(el);
    return firsts.get(el);
  }
  const ctl = el;
  return { value: "defaultValue" in el ? String(ctl.defaultValue) : "", checked: "defaultChecked" in el ? !!ctl.defaultChecked : false, selected: "selectedOptions" in el ? [...ctl.options].map((o) => o.defaultSelected) : [] };
}
export function isChanged(el, mode) {
  if ("selectedOptions" in el) {
    const s = el;
    const base2 = baselineOf(el, mode).selected;
    return !s.disabled && [...s.options].some((o, i2) => o.selected !== !!base2[i2]);
  }
  if (!("defaultValue" in el)) return false;
  const i = el;
  const base = baselineOf(el, mode);
  if (i.type === "checkbox" || i.type === "radio") return i.checked && !base.checked;
  return !i.disabled && i.value !== base.value;
}
