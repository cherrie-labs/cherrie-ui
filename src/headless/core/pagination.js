/* Pagination — 쪽 넘김. DOM 을 모른다.
   뿌리(data-cherrie="pagination", <nav>)의 안을 코어가 그린다(children). 옵션은 뿌리의 data-total·data-page, 또는 건수형 data-count·data-size.
   쪽 번호형: 「이전」 · 쪽 번호 목록(처음·끝·지금 앞뒤 하나, 사이는 「…」) · 좁은 폭의 「3 / 12」 · 「다음」. 쪽이 하나뿐이면 뿌리를 숨긴다.
   건수형(data-count): 「21–40 / 1,284건」 과 이전 · 위치 · 다음. 쪽이 하나뿐이면 data-single(좁은 폭에서 건수 글자만 남긴다).
   누르면 쪽을 옮기고 cherrie-pagination:change(detail.page)를 낸다. 초점이 안에 있었으면 누른 단추(꺼졌으면 지금 쪽, 그것도 없으면 첫 단추)로 돌린다.
   앱이 data-* 를 바꾸면 이벤트 없이 따른다. 지금 쪽이 새 전체보다 크면 마지막 쪽으로 당긴다. */

import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {{ total: number, page: number, count: number | null, size: number }} PageNumbers */
/** @typedef {PageNumbers & { focusKey: string | null, optPage: number | null }} PageState */
/** 바꿀 값. 빈 칸은 지금 값을 잇는다 @typedef {{ total?: number | null, page?: number | null, count?: number | null, size?: number | null }} PagePatch */

/**
 * 명령형 API
 * @typedef {{
 *   set: (arg: number | { total?: number, page?: number, count?: number | null, size?: number, silent?: boolean }, silent?: boolean) => void,
 *   get: () => number,
 * }} PaginationApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ change: { page: number } }} PaginationEvents
 */

/** @type {import("./contract").ComponentSpec<PaginationApi, PaginationEvents>} */
export const pagination = {
  name: "pagination",
  parts: {
    root: { find: [{ self: true }], tag: "nav" }
  },
  options: {
    total: { attr: "data-total", number: true },
    page: { attr: "data-page", number: true },
    count: { attr: "data-count", number: true },
    size: { attr: "data-size", number: true }
  },
  controls: {
    page: { type: "number", get: (/** @type {PageState} */ s) => s.page, set: v => ({ type: "set", patch: { page: v }, silent: true }), normalize: v => Number(v) || 1 }
  },
  create: init => createPagination(init)
};

/** @param {number} n @param {number} lo @param {number} hi */
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
/** 정수로 읽는다. 못 읽으면 d @param {unknown} v @param {number} d */
const int = (v, d) => { const n = parseInt(String(v), 10); return Number.isNaN(n) ? d : n; };
/** @param {number} n */
const fmt = n => n.toLocaleString("en-US");

/** 보일 쪽 번호. 숫자는 쪽, null 은 「…」. 처음·끝·지금 앞뒤 하나씩 둔다
 * @param {number} total @param {number} page @returns {Array<number | null>} */
export function pageItems(total, page) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = new Set([1, total, page - 1, page, page + 1].filter(p => p >= 1 && p <= total));
  if (page <= 3) [2, 3, 4].forEach(p => keep.add(p));
  if (page >= total - 2) [total - 1, total - 2, total - 3].forEach(p => keep.add(p));
  /** @type {Array<number | null>} */
  const out = [];
  let last = 0;
  [...keep].sort((a, b) => a - b).forEach(p => { if (p - last > 1) out.push(null); out.push(p); last = p; });
  return out;
}

/**
 * 옵션(마크업)에서 상태를 만든다. 지금 상태(prev)가 있으면 빈 칸은 그것을 잇는다
 * @param {Record<string, unknown>} o @param {PageNumbers | null} prev @returns {PageNumbers}
 */
function fromOptions(o, prev) {
  const count = o.count == null ? null : Math.max(0, int(o.count, 0));
  const size = Math.max(1, int(o.size, prev ? prev.size : 20));
  const total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, int(o.total, 1));
  const page = clamp(int(o.page, prev ? prev.page : 1), 1, total);
  return { total, page, count, size };
}

/** @param {import("./contract").MachineInit} init */
function createPagination(init) {
  const base = idFor(init, "pagination");
  /** @param {string} k */
  const idOf = k => `${base}-${k}`;
  // optPage: 마지막으로 본 data-page(옵션) 값. 옵션의 쪽은 값이 바뀔 때만 따른다(아래 $options).
  // 옵션이 없으면 코어가 처음 적을 값(처음 쪽)을 본 것으로 둔다
  const first = fromOptions(init.options, null);
  /** @type {PageState} */
  const initial = { ...first, focusKey: /** @type {string | null} */ (null), optPage: /** @type {number | null} */ (first.page) };

  /** 상태를 바꾼다. 쪽이 달라졌고 조용하지 않으면 change 를 낸다. 초점이 안에 있었으면 focusKey 단추로 돌린다
   * @param {PageState} s @param {PagePatch} patch @param {Effect[]} fx
   * @param {{ silent?: boolean, focusKey?: string | null, always?: boolean, pressed?: boolean }} [how]
   * @returns {PageState} */
  function apply(s, patch, fx, { silent = false, focusKey = null, always = false, pressed = false } = {}) {
    const count = "count" in patch && patch.count !== undefined ? patch.count : s.count;
    const size = patch.size != null ? Math.max(1, patch.size) : s.size;
    const total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, patch.total != null ? patch.total : s.total);
    const page = clamp(patch.page != null ? patch.page : s.page, 1, total);
    if (page === s.page && total === s.total && count === s.count && size === s.size && !always) return s;
    const next = { ...s, total, page, count, size, focusKey: focusKey || String(page) };
    const target = focusTarget(next, next.focusKey);
    // 누른 단추가 다시 그려져 사라지면 초점이 body 로 떨어진다. 사용자가 누른 경우엔 그때도 돌린다
    if (target) fx.push({ type: "focus", target: ref("root", idOf(target)), onlyIfFocusIn: [ref("root")], orBody: pressed });
    if (page !== s.page && !silent) {
      fx.push(/** @satisfies {import("./contract").Emit<PaginationEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { page } }));
    }
    return next;
  }

  /** 초점을 돌릴 단추: 누른 것(꺼졌으면 빼고) → 지금 쪽 → 첫 켜진 단추
   * @param {PageState} s @param {string} key @returns {string | null} */
  function focusTarget(s, key) {
    const compact = s.count != null;
    const off = (/** @type {string} */ k) => (k === "prev" && s.page <= 1) || (k === "next" && s.page >= s.total);
    const buttons = compact ? ["prev", "next"] : ["prev", ...pageItems(s.total, s.page).filter(p => p !== null).map(p => `p${p}`), "next"];
    const want = key === "prev" || key === "next" ? key : `p${key}`;
    if (buttons.includes(want) && !off(want)) return want;
    if (!compact) return `p${s.page}`;
    return buttons.find(k => !off(k)) || null;
  }

  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "go": {
          const to = e.key === "prev" ? s.page - 1 : e.key === "next" ? s.page + 1 : /** @type {number} */ (e.key);
          if (to === s.page || to < 1 || to > s.total) return s;
          return apply(s, { page: to }, fx, { focusKey: String(e.key), always: true, pressed: true });
        }
        case "set": {
          const p = /** @type {Record<string, unknown>} */ (e.patch || {});
          /** @type {PagePatch} */
          const clean = {};
          /** @type {Array<"total" | "page" | "size">} */ (["total", "page", "size"]).forEach(k => { if (p[k] != null) { const n = parseInt(String(p[k]), 10); if (!Number.isNaN(n)) clean[k] = n; } });
          if ("count" in p) clean.count = p.count == null ? null : Math.max(0, parseInt(String(p.count), 10) || 0);
          return apply(s, clean, fx, { silent: !!e.silent });
        }
        case "$options": {
          // 앱이 data-* 를 바꾸면 이벤트 없이 따른다. data-page 는 코어도 적으므로 값이 바뀌었을 때만 따른다.
          // React 처럼 제어 값(defaultPage)이 먼저 오고, 아직 옛 쪽을 적은 문서를 읽는 경우에 그 옛 값으로 되돌리지 않는다
          const o = /** @type {Record<string, unknown>} */ (e.options);
          /** @type {PagePatch} */
          const patch = { count: o.count == null ? null : Math.max(0, int(o.count, 0)) };
          if (o.size != null) patch.size = int(o.size, 20);
          if (patch.count == null) patch.total = int(o.total, 1);
          const seen = o.page == null ? null : int(o.page, 1);
          if (seen != null && seen !== s.optPage) patch.page = seen;
          const r = apply(s, patch, fx, { silent: true });
          return r.optPage === seen ? r : { ...r, optPage: seen };
        }
        default:
          return s;
      }
    },
    props(s, part) {
      if (part !== "root") return bundle();
      const compact = s.count != null;
      return bundle({
        hidden: !compact && s.total <= 1,
        "data-single": flag(compact && s.total <= 1),
        "data-page": String(s.page),
        "data-total": compact ? undefined : String(s.total)
      });
    },
    children(s, part, send) {
      if (part !== "root") return undefined;
      const compact = s.count != null;
      /** @param {string} k @param {string} label @param {string} icon @param {boolean} first @param {Record<string, string>} mark */
      const button = (k, label, icon, first, mark) => /** @type {VNode} */ ({
        tag: "button", key: k,
        attrs: { type: "button", id: idOf(k), ...mark, disabled: k === "prev" ? s.page <= 1 : s.page >= s.total },
        on: { click: () => send({ type: "go", key: k }) },
        children: first ? [iconSlot(icon), label] : [label, iconSlot(icon)]
      });
      /** @param {string} k @param {string} text */
      const sr = (k, text) => /** @type {VNode} */ ({ tag: "span", key: k, attrs: { "data-cherrie-part": "sr-only" }, children: [text] });
      const prev = button("prev", "이전", "caret-left", true, { "data-cherrie-part": "prev" });
      const next = button("next", "다음", "caret-right", false, { "data-cherrie-part": "next" });
      // 「3 / 60」 위치는 좁은 폭에서 쪽 번호 목록(또는 건수 요약) 대신 보인다
      /** @type {VNode} */
      const position = {
        tag: "span", key: "position", attrs: { "data-cherrie-part": "position" },
        children: [sr("of", `${s.total}쪽 중 `), String(s.page), { tag: "span", key: "slash", attrs: { "aria-hidden": "true" }, children: [` / ${fmt(s.total)}`] }, sr("unit", "쪽")]
      };
      if (compact) {
        const from = (s.page - 1) * s.size + 1;
        const to = Math.min(s.page * s.size, /** @type {number} */ (s.count));
        return [
          { tag: "span", key: "range", attrs: { "data-cherrie-part": "range" }, children: [`${fmt(from)}–${fmt(to)} / ${fmt(/** @type {number} */ (s.count))}건`] },
          { tag: "span", key: "nav", attrs: { "data-cherrie-part": "nav" }, children: [prev, position, next] }
        ];
      }
      const items = pageItems(s.total, s.page).map((p, i) => /** @type {VNode} */ ({
        tag: "li", key: p === null ? `gap${i}` : `li${p}`,
        children: [p === null
          ? { tag: "span", key: "gap", attrs: { "data-cherrie-part": "gap", "aria-hidden": "true" }, children: ["…"] }
          : {
            tag: "button", key: `p${p}`,
            attrs: {
              type: "button", id: idOf(`p${p}`), "data-cherrie-part": "page", "aria-label": `${p}쪽`,
              "aria-current": p === s.page ? "page" : null, "data-current": flag(p === s.page)
            },
            on: { click: () => send({ type: "go", key: p }) },
            children: [String(p)]
          }]
      }));
      return [prev, { tag: "ul", key: "list", attrs: { "data-cherrie-part": "list" }, children: items }, position, next];
    },
    controls: pagination.controls,
    /** @param {(e: import("./contract").MachineEvent) => void} send @param {() => PageState} get */
    api: (send, get) => /** @satisfies {PaginationApi} */ ({
      /** set(3) · set(3, true)(조용히) · set({ total, page, count, size, silent }) */
      set: (/** @type {number | { total?: number; page?: number; count?: number | null; size?: number; silent?: boolean; }} */ arg, /** @type {boolean | undefined} */ silent) => {
        const obj = typeof arg === "object" && arg;
        send({ type: "set", patch: obj ? arg : { page: arg }, silent: obj ? !!arg.silent : !!silent });
      },
      get: () => get().page
    })
  });
}
