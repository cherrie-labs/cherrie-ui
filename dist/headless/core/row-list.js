/* 생성물 — 고치지 않는다. 원천: src/headless/core/row-list.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, ref, bundle } from "./machine.js";
const ACTIONS = "a[href], button, input, select, textarea, summary";
export const rowList = {
  name: "row-list",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    row: { find: [{ role: ["button"] }], tag: "li", many: true, read: { dataKey: { attr: "data-key" } } },
    action: { find: [{ native: ACTIONS }], tag: "a", within: "root", many: true }
  },
  create: (init) => createRowList(init)
};
export function createRowList(init) {
  const toRows = (list) => list.map((r) => ({ key: r.key, id: (
    /** @type {string | null} */
    r.dataKey ?? null
  ) }));
  const initial = { rows: toRows(init.items.row || []) };
  const keyOf = (s, k) => {
    const r = s.rows.find((x) => x.key === k);
    return r ? r.id : null;
  };
  function transition(s, e, fx) {
    switch (e.type) {
      case "open":
        fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:open`, detail: { key: keyOf(
          s,
          /** @type {string} */
          e.key
        ), row: ref(
          "row",
          /** @type {string} */
          e.key
        ) } });
        return s;
      case "$items":
        return e.part === "row" ? { ...s, rows: toRows(
          /** @type {any[]} */
          e.items
        ) } : s;
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    if (part !== "row") return bundle();
    return bundle({}, {
      click: (ev, info) => {
        if (info.targetParts.includes("action")) return;
        send({ type: "open", key });
      },
      keydown: (ev, info) => {
        if (ev.key !== "Enter" && ev.key !== " " || !info.self) return;
        ev.preventDefault();
        send({ type: "open", key });
      }
    });
  }
  return createMachine({ initial, transition, props });
}
