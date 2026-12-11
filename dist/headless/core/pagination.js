/* 생성물 — 고치지 않는다. 원천: src/headless/core/pagination.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";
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
    page: { type: "number", get: (s) => s.page, set: (v) => ({ type: "set", patch: { page: v }, silent: true }), normalize: (v) => Number(v) || 1 }
  },
  create: (init) => createPagination(init)
};
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const int = (v, d) => {
  const n = parseInt(String(v), 10);
  return Number.isNaN(n) ? d : n;
};
const fmt = (n) => n.toLocaleString("en-US");
export function pageItems(total, page) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total));
  if (page <= 3) [2, 3, 4].forEach((p) => keep.add(p));
  if (page >= total - 2) [total - 1, total - 2, total - 3].forEach((p) => keep.add(p));
  const out = [];
  let last = 0;
  [...keep].sort((a, b) => a - b).forEach((p) => {
    if (p - last > 1) out.push(null);
    out.push(p);
    last = p;
  });
  return out;
}
function fromOptions(o, prev) {
  const count = o.count == null ? null : Math.max(0, int(o.count, 0));
  const size = Math.max(1, int(o.size, prev ? prev.size : 20));
  const total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, int(o.total, 1));
  const page = clamp(int(o.page, prev ? prev.page : 1), 1, total);
  return { total, page, count, size };
}
function createPagination(init) {
  const base = idFor(init, "pagination");
  const idOf = (k) => `${base}-${k}`;
  const first = fromOptions(init.options, null);
  const initial = { ...first, focusKey: (
    /** @type {string | null} */
    null
  ), optPage: (
    /** @type {number | null} */
    first.page
  ) };
  function apply(s, patch, fx, { silent = false, focusKey = null, always = false, pressed = false } = {}) {
    const count = "count" in patch && patch.count !== void 0 ? patch.count : s.count;
    const size = patch.size != null ? Math.max(1, patch.size) : s.size;
    const total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, patch.total != null ? patch.total : s.total);
    const page = clamp(patch.page != null ? patch.page : s.page, 1, total);
    if (page === s.page && total === s.total && count === s.count && size === s.size && !always) return s;
    const next = { ...s, total, page, count, size, focusKey: focusKey || String(page) };
    const target = focusTarget(next, next.focusKey);
    if (target) fx.push({ type: "focus", target: ref("root", idOf(target)), onlyIfFocusIn: [ref("root")], orBody: pressed });
    if (page !== s.page && !silent) {
      fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { page } });
    }
    return next;
  }
  function focusTarget(s, key) {
    const compact = s.count != null;
    const off = (k) => k === "prev" && s.page <= 1 || k === "next" && s.page >= s.total;
    const buttons = compact ? ["prev", "next"] : ["prev", ...pageItems(s.total, s.page).filter((p) => p !== null).map((p) => `p${p}`), "next"];
    const want = key === "prev" || key === "next" ? key : `p${key}`;
    if (buttons.includes(want) && !off(want)) return want;
    if (!compact) return `p${s.page}`;
    return buttons.find((k) => !off(k)) || null;
  }
  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "go": {
          const to = e.key === "prev" ? s.page - 1 : e.key === "next" ? s.page + 1 : (
            /** @type {number} */
            e.key
          );
          if (to === s.page || to < 1 || to > s.total) return s;
          return apply(s, { page: to }, fx, { focusKey: String(e.key), always: true, pressed: true });
        }
        case "set": {
          const p = (
            /** @type {Record<string, unknown>} */
            e.patch || {}
          );
          const clean = {};
          ["total", "page", "size"].forEach((k) => {
            if (p[k] != null) {
              const n = parseInt(String(p[k]), 10);
              if (!Number.isNaN(n)) clean[k] = n;
            }
          });
          if ("count" in p) clean.count = p.count == null ? null : Math.max(0, parseInt(String(p.count), 10) || 0);
          return apply(s, clean, fx, { silent: !!e.silent });
        }
        case "$options": {
          const o = (
            /** @type {Record<string, unknown>} */
            e.options
          );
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
        "data-total": compact ? void 0 : String(s.total)
      });
    },
    children(s, part, send) {
      if (part !== "root") return void 0;
      const compact = s.count != null;
      const button = (k, label, icon, first2, mark) => (
        /** @type {VNode} */
        {
          tag: "button",
          key: k,
          attrs: { type: "button", id: idOf(k), ...mark, disabled: k === "prev" ? s.page <= 1 : s.page >= s.total },
          on: { click: () => send({ type: "go", key: k }) },
          children: first2 ? [iconSlot(icon), label] : [label, iconSlot(icon)]
        }
      );
      const sr = (k, text) => (
        /** @type {VNode} */
        { tag: "span", key: k, attrs: { "data-cherrie-part": "sr-only" }, children: [text] }
      );
      const prev = button("prev", "이전", "caret-left", true, { "data-cherrie-part": "prev" });
      const next = button("next", "다음", "caret-right", false, { "data-cherrie-part": "next" });
      const position = {
        tag: "span",
        key: "position",
        attrs: { "data-cherrie-part": "position" },
        children: [sr("of", `${s.total}쪽 중 `), String(s.page), { tag: "span", key: "slash", attrs: { "aria-hidden": "true" }, children: [` / ${fmt(s.total)}`] }, sr("unit", "쪽")]
      };
      if (compact) {
        const from = (s.page - 1) * s.size + 1;
        const to = Math.min(
          s.page * s.size,
          /** @type {number} */
          s.count
        );
        return [
          { tag: "span", key: "range", attrs: { "data-cherrie-part": "range" }, children: [`${fmt(from)}–${fmt(to)} / ${fmt(
            /** @type {number} */
            s.count
          )}건`] },
          { tag: "span", key: "nav", attrs: { "data-cherrie-part": "nav" }, children: [prev, position, next] }
        ];
      }
      const items = pageItems(s.total, s.page).map((p, i) => (
        /** @type {VNode} */
        {
          tag: "li",
          key: p === null ? `gap${i}` : `li${p}`,
          children: [p === null ? { tag: "span", key: "gap", attrs: { "data-cherrie-part": "gap", "aria-hidden": "true" }, children: ["…"] } : {
            tag: "button",
            key: `p${p}`,
            attrs: {
              type: "button",
              id: idOf(`p${p}`),
              "data-cherrie-part": "page",
              "aria-label": `${p}쪽`,
              "aria-current": p === s.page ? "page" : null,
              "data-current": flag(p === s.page)
            },
            on: { click: () => send({ type: "go", key: p }) },
            children: [String(p)]
          }]
        }
      ));
      return [prev, { tag: "ul", key: "list", attrs: { "data-cherrie-part": "list" }, children: items }, position, next];
    },
    controls: pagination.controls,
    api: (send, get) => ({
      /** set(3) · set(3, true)(조용히) · set({ total, page, count, size, silent }) */
      set: (arg, silent) => {
        const obj = typeof arg === "object" && arg;
        send({ type: "set", patch: obj ? arg : { page: arg }, silent: obj ? !!arg.silent : !!silent });
      },
      get: () => get().page
    })
  });
}
