/* RowList — 행 전체가 눌리는 목록. DOM 을 모른다.
   뿌리(data-cherrie="row-list") 안의 role=button 이 행이다. 행을 누르거나 행에 초점을 둔 채 Enter·Space 를 누르면
   cherrie-row-list:open { key, row } 이 난다. 행 안의 링크·단추·입력 칸(action 부위)은 행보다 먼저 받으므로 행을 열지 않는다.
   이동하는 행은 <a> 로 쓴다(이 부품이 붙잡지 않는다). */

import { createMachine, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {(e: MachineEvent) => void} Send */
/** @typedef {{ rows: Array<{ key: string, id: string | null }> }} RowState */

/** 행 안에서 스스로 눌리는 요소. 이 부위를 거쳐 온 누르기는 행을 열지 않는다 */
const ACTIONS = "a[href], button, input, select, textarea, summary";

/** 명령형 API. 없다 @typedef {import("./contract").NoApi} RowListApi */
/**
 * 사건(cherrie-row-list:<사건>)과 detail. key 는 앱이 행에 단 data-key
 * @typedef {{ open: { key: string | null, row: Element | null } }} RowListEvents
 */

/** @type {import("./contract").ComponentSpec<RowListApi, RowListEvents>} */
export const rowList = {
  name: "row-list",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    row: { find: [{ role: ["button"] }], tag: "li", many: true, read: { dataKey: { attr: "data-key" } } },
    action: { find: [{ native: ACTIONS }], tag: "a", within: "root", many: true }
  },
  create: init => createRowList(init)
};

/** @param {MachineInit} init */
export function createRowList(init) {
  /** @param {import("./contract").ItemData[]} list */
  const toRows = list => list.map(r => ({ key: r.key, id: /** @type {string | null} */ (r.dataKey ?? null) }));
  /** @type {RowState} */
  const initial = { rows: toRows(init.items.row || []) };

  /** 행 열쇠 → 앱이 단 data-key @param {RowState} s @param {string} k */
  const keyOf = (s, k) => {
    const r = s.rows.find(x => x.key === k);
    return r ? r.id : null;
  };

  /** @param {RowState} s @param {MachineEvent} e @param {Effect[]} fx @returns {RowState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "open":
        fx.push(/** @satisfies {import("./contract").Emit<RowListEvents, "open">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:open`, detail: { key: keyOf(s, /** @type {string} */ (e.key)), row: ref("row", /** @type {string} */ (e.key)) } }));
        return s;
      case "$items":
        return e.part === "row" ? { ...s, rows: toRows(/** @type {any[]} */ (e.items)) } : s;
      default:
        return s;
    }
  }

  /** @param {RowState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    if (part !== "row") return bundle();
    return bundle({}, {
      click: (ev, info) => {
        // 행 안의 링크·단추가 받은 누르기는 그쪽 몫이다
        if (info.targetParts.includes("action")) return;
        send({ type: "open", key });
      },
      keydown: (ev, info) => {
        if ((ev.key !== "Enter" && ev.key !== " ") || !info.self) return;
        ev.preventDefault();
        send({ type: "open", key });
      }
    });
  }

  return createMachine({ initial, transition, props });
}
