/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/accordion.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, bundle } from "./machine.js";
const normalize = (v) => {
  const list = Array.isArray(v) ? v : String(v == null ? "" : v).split(/\s+/);
  return list.map(String).filter(Boolean).sort().join(" ");
};
export const accordion = { name: "accordion", parts: { root: { find: [{ self: true }], tag: "div" }, item: { find: [{ native: "details" }], many: true, tag: "details", read: { open: { attr: "open", present: true }, value: { attr: "data-value" }, id: { attr: "id" } } }, trigger: { find: [{ native: "summary" }], many: true, tag: "summary" } }, controls: { value: { type: "string", get: (s) => normalize(s.items.filter((it) => it.open).map((it) => it.value)), set: (v) => ({ type: "set-open", values: normalize(v) }), normalize } }, create: (init) => {
  const toItems = (list) => list.map((it, i) => ({ key: it.key, open: !!it.open, value: String(it.value || it.id || i) }));
  const initial = { items: toItems(init.items.item || []), wanted: null };
  const openBy = (items, values) => {
    const set = new Set(values.split(" ").filter(Boolean));
    return items.map((it) => it.open === set.has(it.value) ? it : { ...it, open: set.has(it.value) });
  };
  const toggleOne = (s, it, force) => {
    if (!it) return s;
    const open = typeof force === "boolean" ? force : !it.open;
    return it.open === open ? s : { ...s, items: s.items.map((x) => x === it ? { ...x, open } : x) };
  };
  return createMachine({ initial, facts: ["native-toggle"], controls: accordion.controls, transition(s, e) {
    switch (e.type) {
      case "toggle": {
        const it = typeof e.index === "number" ? s.items[e.index] : s.items.find((x) => x.key === e.key);
        return toggleOne(s, it, typeof e.force === "boolean" ? e.force : void 0);
      }
      case "native-toggle":
        return toggleOne(s, s.items.find((x) => x.key === e.key), typeof e.force === "boolean" ? e.force : void 0);
      case "set-open": {
        const values = e.values;
        if (!s.items.length) return { ...s, wanted: values };
        return { ...s, items: openBy(s.items, values), wanted: null };
      }
      case "$items": {
        if (e.part !== "item") return s;
        const items = toItems(e.items);
        return s.wanted != null && items.length ? { items: openBy(items, s.wanted), wanted: null } : { ...s, items };
      }
      default:
        return s;
    }
  }, props(s, part, key, send) {
    if (part !== "item") return bundle();
    const it = s.items.find((x) => x.key === key);
    return it ? bundle({ open: it.open, "data-open": flag(it.open) }, { click: (ev, info) => {
      if (!info.targetParts.includes("trigger")) return;
      ev.preventDefault();
      send({ type: "toggle", key: it.key });
    }, toggle: (ev) => {
      if (ev.newState) send({ type: "native-toggle", key: it.key, force: ev.newState === "open" });
    } }) : bundle();
  }, api: (send) => ({ toggle: (index, force) => send({ type: "toggle", index, force }) }) });
} };
