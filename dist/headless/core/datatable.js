/* 생성물 — 고치지 않는다. 원천: src/headless/core/datatable.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, flag, ariaBool, ref } from "./machine.js";
const INTERN = /* @__PURE__ */ new Map();
const INTERN_MAX = 512;
const EMPTY = Object.freeze([]);
export function intern(list) {
  if (!list.length) return EMPTY;
  const arr = list.map(String);
  const sig = JSON.stringify(arr);
  const hit = INTERN.get(sig);
  if (hit) return hit;
  if (INTERN.size >= INTERN_MAX) INTERN.delete(INTERN.keys().next().value);
  const frozen = Object.freeze(arr);
  INTERN.set(sig, frozen);
  return frozen;
}
const keyList = (v) => {
  if (!Array.isArray(v)) return EMPTY;
  const out = [];
  v.forEach((k) => {
    if (k !== null && k !== void 0 && !out.includes(String(k))) out.push(String(k));
  });
  return intern(out);
};
const fmt = (n) => n.toLocaleString("en-US");
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const num = (v, d) => {
  const n = parseInt(String(v), 10);
  return Number.isNaN(n) ? d : n;
};
const toNumber = (v) => v === "" || v === null || v === void 0 ? NaN : Number(String(v).replace(/,/g, ""));
const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
export const sortString = (s) => !s.key || s.dir === "none" ? "" : s.dir === "descending" ? `-${s.key}` : s.key;
export function parseSort(v) {
  const t = String(v ?? "").trim();
  if (!t) return { key: null, dir: "none" };
  return t.startsWith("-") ? { key: t.slice(1), dir: "descending" } : { key: t, dir: "ascending" };
}
export const datatable = {
  name: "datatable",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    toolbar: { find: [{ part: true }], tag: "div" },
    bulk: { find: [{ part: true }], tag: "div" },
    search: { find: [{ native: 'input[data-dt="search"]' }], tag: "input" },
    filter: {
      find: [{ attr: "data-dt-filter" }],
      tag: "button",
      many: true,
      read: { col: { attr: "data-col", default: "" }, value: { attr: "data-value", default: "" }, pressed: { attr: "aria-pressed", equals: "true" } }
    },
    action: { find: [{ attr: "data-action" }], within: "bulk", tag: "button", many: true, read: { action: { attr: "data-action", default: "" } } },
    clear: { find: [{ native: '[data-dt="clear"]' }], tag: "button" },
    count: { find: [{ native: '[data-dt="count"]' }], tag: "span" },
    // 머리 칸 모두. 정렬 머리는 aria-sort 를 단 것(sortable) 또는 정렬 단추가 든 것. 나머지는 열 폭 잠그기에만 쓴다(data-col 이 있으면 잠그고, 남는 폭 열을 찾는다)
    head: {
      find: [{ native: "thead th" }],
      tag: "th",
      many: true,
      read: { col: { attr: "data-col", default: "" }, type: { attr: "data-type", default: "" }, label: { text: true, default: "" }, dir: { attr: "aria-sort", default: "none" }, sortable: { attr: "aria-sort", present: true } }
    },
    sort: { find: [{ native: "thead th[aria-sort] button" }], tag: "button", many: true, read: { col: { ancestor: "th", attr: "data-col", default: "" } } },
    "select-all": { find: [{ native: 'thead input[type="checkbox"]' }], tag: "input" },
    body: { find: [{ native: "tbody" }], tag: "tbody" },
    row: {
      find: [{ native: ":scope > tr[data-key]" }],
      within: "body",
      tag: "tr",
      many: true,
      read: { row: { attr: "data-key", default: "" }, href: { attr: "data-href", default: "" }, open: { attr: "data-open", present: true } }
    },
    select: {
      find: [{ native: ':scope > tr[data-key] > td input[type="checkbox"]' }],
      within: "body",
      tag: "input",
      many: true,
      read: { row: { ancestor: "tr", attr: "data-key", default: "" } }
    },
    expand: {
      find: [{ native: ":scope > tr[data-key] > td > button[aria-expanded]" }],
      within: "body",
      tag: "button",
      many: true,
      read: { row: { ancestor: "tr", attr: "data-key", default: "" } }
    },
    "clear-search": { find: [{ native: '[data-dt="clear-search"]' }], within: "body", tag: "button" },
    page: { find: [{ attr: "data-pg" }], tag: "button", many: true, read: { pg: { attr: "data-pg", default: "" } } },
    size: { find: [{ native: 'select[data-dt="size"]' }], tag: "select" },
    live: { find: [{ native: '[data-dt="live"]' }, { role: ["status"] }], tag: "div" }
  },
  options: {
    mode: { attr: "data-mode", default: "" },
    pageSize: { attr: "data-size", number: true },
    total: { attr: "data-total", number: true },
    rowOpen: { attr: "data-row-open", present: true },
    search: { part: "search", prop: "value", default: "" }
  },
  controls: {
    sort: {
      type: "string",
      get: (s) => sortString(s.sort),
      set: (v) => ({ type: "$set-sort", value: v }),
      normalize: (v) => sortString(parseSort(v))
    },
    selected: {
      type: "string[]",
      get: (s) => s.selected,
      set: (v) => ({ type: "$set-selected", keys: v }),
      normalize: keyList
    },
    expanded: {
      type: "string[]",
      get: (s) => s.expanded,
      set: (v) => ({ type: "$set-expanded", keys: v }),
      normalize: keyList
    },
    search: {
      type: "string",
      get: (s) => s.q,
      set: (v) => ({ type: "$set-search", value: v }),
      normalize: (v) => String(v ?? "").trim()
    },
    pageSize: {
      type: "number",
      get: (s) => s.size,
      set: (v) => ({ type: "$set-page-size", value: v }),
      normalize: (v) => Math.max(1, num(v, 20))
    },
    page: {
      type: "number",
      get: (s) => s.page,
      set: (v) => ({ type: "$set-page", page: v }),
      normalize: (v) => Math.max(1, num(v, 1)),
      // 바깥이 쪽을 쥐어도 정렬·검색·거르기·쪽당 개수는 받는다. 쪽만 되돌린다(1쪽으로 돌아가는 요청은 따로 간다).
      // 쪽만 옮기려던 조작(쪽 넘김 단추·쪽 제어 값)은 통째로 버린다(알림·사건도 내지 않는다)
      keep: (next, prev, fx) => {
        const n = (
          /** @type {State} */
          next
        ), p = (
          /** @type {State} */
          prev
        );
        const onlyPage = n.sort === p.sort && n.q === p.q && n.filters === p.filters && n.size === p.size && n.rows === p.rows && n.hidden === p.hidden;
        return onlyPage ? [p, []] : [derive({ ...n, page: p.page }), fx];
      }
    }
  },
  create: (init) => createDataTable(init)
};
function derive(s) {
  const order = s.server ? s.rows.map((r) => r.key) : orderOf(s);
  const total = s.server ? s.given : order.length;
  const pageCount = Math.max(1, Math.ceil(total / s.size));
  const page = s.ready ? clamp(s.page, 1, pageCount) : Math.max(1, s.page);
  const keys = s.server ? order : order.slice((page - 1) * s.size, page * s.size);
  const same = (a, b) => a.length === b.length && a.every((k, i) => k === b[i]);
  return {
    ...s,
    order: same(order, s.order) ? s.order : Object.freeze(order.slice()),
    keys: same(keys, s.keys) ? s.keys : Object.freeze(keys.slice()),
    total,
    pageCount,
    page
  };
}
const orderMemo = /* @__PURE__ */ new WeakMap();
function orderOf(s) {
  const memo = orderMemo.get(s.rows);
  if (memo && memo.s.sort === s.sort && memo.s.q === s.q && memo.s.filters === s.filters && memo.s.hidden === s.hidden && memo.s.heads === s.heads) return memo.order;
  const hidden = new Set(s.hidden);
  const q = s.q.toLowerCase();
  const cols = Object.keys(s.filters);
  const list = s.rows.map((r, index) => ({ r, index })).filter(({ r }) => {
    for (const col of cols) {
      const vals = s.filters[col];
      if (!vals.length) continue;
      const c = r.cells[col];
      if (!c || !vals.includes(c.value)) return false;
    }
    if (q) {
      const hay = Object.keys(r.cells).filter((k) => !hidden.has(k)).map((k) => r.cells[k].text).join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const key = s.sort.key;
  if (key && s.sort.dir !== "none") {
    const head = s.heads.find((h) => h.col === key);
    const type = head ? head.type : "";
    let numeric = type === "number" || type === "date";
    if (!type) numeric = list.length > 0 && list.every(({ r }) => r.cells[key] && !Number.isNaN(toNumber(r.cells[key].value)));
    const sign = s.sort.dir === "descending" ? -1 : 1;
    list.sort((a, b) => {
      const av = a.r.cells[key] ? a.r.cells[key].value : "", bv = b.r.cells[key] ? b.r.cells[key].value : "";
      let r;
      if (numeric) {
        const an = toNumber(av), bn = toNumber(bv);
        if (Number.isNaN(an) && Number.isNaN(bn)) r = 0;
        else if (Number.isNaN(an)) return 1;
        else if (Number.isNaN(bn)) return -1;
        else r = an - bn;
      } else {
        r = String(av).localeCompare(String(bv), "ko");
      }
      return r * sign || a.index - b.index;
    });
  }
  const order = list.map((x) => x.r.key);
  orderMemo.set(s.rows, { s, order });
  return order;
}
function rowsOf(list) {
  if (!Array.isArray(list)) return EMPTY_ROWS;
  return Object.freeze(list.filter((r) => r && r.key !== void 0 && r.key !== null).map((r) => {
    const cells = {};
    Object.entries(r.cells || {}).forEach(([k, c]) => {
      const text = clean(c && typeof c === "object" ? (
        /** @type {any} */
        c.text
      ) : c);
      const value = c && typeof c === "object" && /** @type {any} */
      c.value !== void 0 && /** @type {any} */
      c.value !== null ? String(
        /** @type {any} */
        c.value
      ) : text;
      cells[k] = { text, value };
    });
    return { key: String(r.key), cells };
  }));
}
const EMPTY_ROWS = Object.freeze([]);
function createDataTable(init) {
  const o = (
    /** @type {Record<string, unknown>} */
    init.options
  );
  const items = init.items || {};
  const heads = headsOf(items.head);
  const filterItems = filtersOf(items.filter);
  const query = String(o.search ?? "");
  const first = heads.find((h) => h.col && (h.dir === "ascending" || h.dir === "descending"));
  const filters = {};
  filterItems.forEach((f) => {
    if (f.pressed) (filters[f.col] = filters[f.col] || []).push(f.value);
  });
  const server = o.mode === "server";
  const initial = derive({
    server,
    rowOpen: !!o.rowOpen,
    ready: false,
    reqId: 0,
    rows: EMPTY_ROWS,
    hidden: EMPTY,
    given: server ? num(o.total, 0) : 0,
    heads,
    sorts: sortsOf(items.sort),
    filterItems,
    rowItems: rowItemsOf(items.row),
    selects: rowPartsOf(items.select),
    expands: rowPartsOf(items.expand),
    pages: pagesOf(items.page),
    actions: actionsOf(items.action),
    sort: first ? { key: first.col, dir: (
      /** @type {SortDir} */
      first.dir
    ) } : { key: null, dir: "none" },
    sortSeen: heads.length > 0,
    text: query,
    q: query.trim(),
    filters,
    filtersSeen: filterItems.length > 0,
    page: 1,
    size: Math.max(1, num(o.pageSize, 20)),
    loading: false,
    selected: EMPTY,
    expanded: EMPTY,
    focusKey: null,
    current: null,
    order: EMPTY,
    total: 0,
    pageCount: 1,
    keys: EMPTY,
    viewSeq: 0,
    viewPart: "all",
    viewReason: "",
    bulkEver: false,
    locked: Object.freeze({}),
    lockedAt: 0,
    lockWanted: false,
    lockTable: false,
    lockAtNow: 0
  });
  const root = { $part: "root" };
  const live = { $part: "live" };
  function say(fx, text) {
    fx.push({ type: "announce", target: live, text: "" }, { type: "timer", id: "live", ms: 30, then: { type: "say", text } });
  }
  function emit(fx, name, detail, more) {
    fx.push({ type: "emit", target: root, name: `cherrie-datatable:${name}`, detail, ...more });
  }
  const latest = (s, id) => !s.server || id === void 0 || id === null || num(id, -1) === s.reqId;
  function request(n, fx, name, detail) {
    const id = n.reqId + 1;
    emit(fx, name, { ...detail, id });
    return { ...n, reqId: id };
  }
  const measureLock = (fx) => {
    fx.push({ type: "measure", target: root, then: { type: "lock-at" } });
  };
  const redraw = (s, part, reason) => ({ ...s, viewSeq: s.viewSeq + 1, viewPart: part, viewReason: reason });
  const pageKeys = (s) => s.loading ? EMPTY : s.keys;
  const openable = (s, it) => !!it.href || it.open || s.rowOpen;
  const focusable = (s) => s.rowItems.filter((it) => it.row && openable(s, it));
  function activeRow(s) {
    const list = focusable(s);
    return list.find((it) => it.row === s.focusKey) || list.find((it) => it.row === s.current) || list[0] || null;
  }
  function announceSelect(s, fx) {
    emit(fx, "select", { keys: s.selected.slice() });
    say(fx, `${fmt(s.total)}건 중 ${fmt(s.selected.length)}개 선택됨`);
  }
  function withSelected(s, keys, on) {
    const list = s.selected.slice();
    keys.forEach((k) => {
      const i = list.indexOf(k);
      if (on && i < 0) list.push(k);
      if (!on && i >= 0) list.splice(i, 1);
    });
    return { ...s, selected: intern(list) };
  }
  function goPage(s, p, fx) {
    const next = clamp(p, 1, s.pageCount);
    if (next === s.page) return s;
    let n = derive({ ...s, page: next });
    if (s.server) {
      n = request(redraw(n, "foot", "page"), fx, "page", { page: n.page, size: n.size });
    } else n = redraw(n, "all", "page");
    say(fx, `${n.page}쪽`);
    return n;
  }
  function setSort(s, key, dir, fx) {
    let n = derive({ ...s, sort: { key: dir === "none" ? null : key, dir }, page: 1 });
    const head = s.heads.find((h) => h.col === key);
    const label = head ? clean(head.label) : key;
    say(fx, dir === "none" ? `${label} 정렬 해제` : `${label + (dir === "ascending" ? " 오름차순" : " 내림차순")} 정렬`);
    if (s.server) {
      n = request(redraw(n, "foot", "sort"), fx, "sort", { key, dir: dir === "ascending" ? "asc" : dir === "descending" ? "desc" : "none" });
    } else n = redraw(n, "all", "sort");
    return n;
  }
  function applySearch(s, text, fx) {
    const q = text.trim();
    if (q === s.q) return s;
    let n = derive({ ...s, q, page: 1 });
    if (s.server) return request(n, fx, "search", { q });
    n = redraw(n, "all", "search");
    say(fx, q ? `검색 결과 ${fmt(n.total)}건` : "검색을 지웠습니다");
    return n;
  }
  function setExpanded(s, keys, fx) {
    void fx;
    return keys === s.expanded ? s : redraw({ ...s, expanded: keys }, "all", "expand");
  }
  function openRow(s, it, fx) {
    emit(
      fx,
      "open",
      { key: it.row, row: ref("row", it.key), href: it.href || null },
      { cancelable: true, then: it.href ? { type: "navigate", href: it.href } : void 0 }
    );
  }
  function step(s, e, fx) {
    if (!s.ready && typeof e.type === "string" && e.type.startsWith("$set-")) {
      if (e.type === "$set-page") return { ...s, page: Math.max(1, num(e.page, 1)) };
      const t = { ...s, ready: true };
      const n = step(t, e, []);
      return n === t ? s : { ...n, ready: false, reqId: s.reqId };
    }
    switch (e.type) {
      case "connect":
        fx.push({ type: "observe", id: "lock", on: "resize", target: root, then: { type: "lock-resize" } });
        return redraw(s, "all", "connect");
      case "$view": {
        emit(fx, "view", {
          keys: pageKeys(s).slice(),
          order: s.order.slice(),
          from: s.server ? 0 : (s.page - 1) * s.size,
          to: s.server ? s.keys.length : Math.min(s.page * s.size, s.total),
          total: s.total,
          page: s.page,
          pages: s.pageCount,
          size: s.size,
          loading: s.loading,
          q: s.q,
          expanded: s.expanded.slice(),
          selected: s.selected.slice(),
          current: s.current,
          part: s.viewPart,
          reason: s.viewReason,
          ready: s.ready
        });
        if (s.viewPart !== "foot" && s.viewReason !== "expand" && !s.loading && s.keys.length) {
          measureLock(fx);
          return { ...s, lockWanted: true };
        }
        return s;
      }
      case "lock-at": {
        const box = (
          /** @type {{ clientWidth?: number }[]} */
          (e.boxes || [])[0]
        );
        const at = box ? Number(box.clientWidth) || 0 : 0;
        fx.push({ type: "measure", target: { $part: "body" }, css: ["display"], then: { type: "lock-body" } });
        fx.push({ type: "measure", target: { $part: "head" }, css: ["--_fill"], then: { type: "lock-cols" } });
        return at === s.lockAtNow ? s : { ...s, lockAtNow: at };
      }
      case "lock-body": {
        const box = (
          /** @type {{ css?: Record<string, string> }[]} */
          (e.boxes || [])[0]
        );
        const table = !!(box && box.css && box.css.display === "table-row-group");
        return table === s.lockTable ? s : { ...s, lockTable: table };
      }
      case "lock-cols": {
        const boxes = (
          /** @type {{ rect?: { width?: number }, css?: Record<string, string> }[]} */
          e.boxes || []
        );
        const fill = (i) => !!(boxes[i] && boxes[i].css && boxes[i].css["--_fill"] === "1");
        if (!s.lockTable || !s.heads.some((_h, i) => fill(i))) return s;
        if (s.lockAtNow !== s.lockedAt) {
          fx.push({ type: "measure", target: { $part: "head" }, css: ["--_fill"], then: { type: "lock-cols" } });
          return { ...s, locked: Object.freeze({}), lockedAt: s.lockAtNow };
        }
        const next = { ...s.locked };
        let grew = false;
        s.heads.forEach((h, i) => {
          if (!h.col || fill(i) || s.hidden.includes(h.col)) return;
          const w = boxes[i] && boxes[i].rect ? Number(boxes[i].rect.width) || 0 : 0;
          if (w > (next[h.col] || 0) + 0.5) {
            next[h.col] = w;
            grew = true;
          }
        });
        return grew ? { ...s, locked: Object.freeze(next) } : s;
      }
      case "lock-resize":
        return s.lockedAt && !s.loading && s.keys.length ? (measureLock(fx), s) : s;
      case "relock":
        if (!s.ready || s.loading || !s.keys.length) return s;
        measureLock(fx);
        return { ...s, lockedAt: -1 };
      case "say":
        fx.push({ type: "announce", target: live, text: String(e.text ?? "") });
        return s;
      case "announce":
        say(fx, String(e.text ?? ""));
        return s;
      case "navigate":
        fx.push({ type: "navigate", href: String(e.href) });
        return s;
      /* ── 그리기·앱이 주는 자료(사실) ── */
      case "rows": {
        const opts = (
          /** @type {{ total?: unknown, page?: unknown, announce?: unknown, id?: unknown }} */
          e.opts || {}
        );
        if (!latest(s, opts.id)) return s;
        let n = { ...s, rows: rowsOf(e.rows), loading: false, ready: true };
        if (s.server) {
          n.given = opts.total !== void 0 && opts.total !== null ? num(opts.total, n.rows.length) : n.rows.length;
          if (opts.page !== void 0 && opts.page !== null) n.page = num(opts.page, s.page);
        }
        n = redraw(derive(n), "all", "rows");
        if (s.server && opts.announce !== false) say(fx, n.q ? `검색 결과 ${fmt(n.total)}건` : `${fmt(n.total)}건`);
        return n;
      }
      case "sync": {
        const d = (
          /** @type {Record<string, unknown>} */
          e.data || {}
        );
        let n = { ...s, rows: rowsOf(d.rows), hidden: keyList(d.hidden), ready: true };
        if (typeof d.loading === "boolean") n.loading = d.loading;
        if (s.server && d.total !== void 0 && d.total !== null) n.given = num(d.total, n.given);
        if (d.page !== void 0 && d.page !== null) n.page = num(d.page, n.page);
        if (Array.isArray(d.selected)) n.selected = keyList(d.selected.filter((k) => n.rows.some((r) => r.key === String(k))));
        if (Array.isArray(d.expanded)) n.expanded = keyList(d.expanded.filter((k) => n.rows.some((r) => r.key === String(k))));
        if (d.current !== void 0) n.current = d.current === null ? null : String(d.current);
        return redraw(derive(n), "all", "sync");
      }
      case "hidden": {
        const hidden = keyList(e.cols);
        return redraw(derive({ ...s, hidden }), "all", "columns");
      }
      case "loading": {
        const n = redraw({ ...s, loading: !!e.on }, "all", "loading");
        if (e.on) say(fx, "불러오는 중입니다");
        return n;
      }
      case "current":
        return { ...s, current: e.key === null || e.key === void 0 ? null : String(e.key) };
      case "refresh":
        return redraw(s, "all", "refresh");
      case "clear-selection":
        if (!s.selected.length) return s;
        {
          const n = { ...s, selected: EMPTY };
          emit(fx, "select", { keys: [] });
          say(fx, "선택을 해제했습니다");
          if (e.user) fx.push({ type: "focus", target: { $part: "search" } });
          return n;
        }
      /* ── 사용자 조작 ── */
      case "sort-click": {
        const head = s.heads.find((h) => h.col === e.col);
        if (!e.col || !head) return s;
        const cur = s.sort.key === e.col ? s.sort.dir : "none";
        return setSort(s, String(e.col), cur === "none" ? "ascending" : cur === "ascending" ? "descending" : "none", fx);
      }
      case "type":
        fx.push({ type: "timer", id: "search", ms: 150, then: { type: "search-apply" } });
        return { ...s, text: String(e.text ?? "") };
      case "search-apply":
        return applySearch(s, s.text, fx);
      case "search-now":
        fx.push({ type: "cancel-timer", id: "search" });
        return applySearch(s, s.text, fx);
      case "clear-search": {
        fx.push({ type: "focus", target: { $part: "search" } }, { type: "cancel-timer", id: "search" });
        return applySearch({ ...s, text: "" }, "", fx);
      }
      case "filter": {
        const col = String(e.col), val = String(e.value);
        const list = (s.filters[col] || EMPTY).slice();
        const on = !list.includes(val);
        if (on) list.push(val);
        else list.splice(list.indexOf(val), 1);
        let n = derive({ ...s, filters: { ...s.filters, [col]: Object.freeze(list) }, page: 1 });
        if (s.server) {
          const copy = {};
          Object.entries(n.filters).forEach(([k, v]) => {
            copy[k] = v.slice();
          });
          return request(n, fx, "filter", { filters: copy });
        }
        n = redraw(n, "all", "filter");
        say(fx, `필터 적용, ${fmt(n.total)}건`);
        return n;
      }
      case "select-row": {
        const key = String(e.row);
        const n = withSelected(s, [key], !s.selected.includes(key));
        announceSelect(n, fx);
        return n;
      }
      case "select-page": {
        const keys = pageKeys(s);
        const n0 = keys.filter((k) => s.selected.includes(k)).length;
        const n = withSelected(s, keys, !(keys.length > 0 && n0 === keys.length));
        announceSelect(n, fx);
        return n;
      }
      case "clear":
        return step(s, { type: "clear-selection", user: true }, fx);
      case "bulk":
        emit(fx, "bulk", { action: String(e.action), keys: s.selected.slice() });
        return s;
      case "expand": {
        const key = String(e.row);
        if (!s.rows.some((r) => r.key === key)) return s;
        const list = s.expanded.includes(key) ? s.expanded.filter((k) => k !== key) : s.expanded.concat([key]);
        return setExpanded(s, intern(list), fx);
      }
      case "pg": {
        const k = String(e.pg);
        return goPage(s, k === "prev" ? s.page - 1 : k === "next" ? s.page + 1 : num(k, s.page), fx);
      }
      case "size": {
        const size = Math.max(1, num(e.value, s.size));
        if (size === s.size) return s;
        let n = derive({ ...s, size, page: 1 });
        if (s.server) {
          n = request(redraw(n, "foot", "size"), fx, "page", { page: 1, size: n.size });
        } else n = redraw(n, "all", "size");
        say(fx, `쪽당 ${n.size}개`);
        return n;
      }
      case "row-open": {
        const it = s.rowItems.find((x) => x.key === e.item);
        if (it && openable(s, it)) openRow(s, it, fx);
        return s;
      }
      case "row-focus": {
        const it = s.rowItems.find((x) => x.key === e.item);
        if (!it || !openable(s, it) || it.row === s.focusKey) return s;
        return { ...s, focusKey: it.row };
      }
      case "row-move": {
        const list = focusable(s);
        const i = list.findIndex((x) => x.key === e.item);
        if (i < 0) return s;
        const j = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : clamp(i + (e.key === "ArrowDown" ? 1 : -1), 0, list.length - 1);
        if (j === i) return s;
        const to = list[j];
        const follow = s.current !== null && s.rowItems.some((x) => x.row === s.current);
        let n = { ...s, focusKey: to.row };
        fx.push({ type: "focus", target: { $part: "row", key: to.key } });
        if (follow) {
          n = { ...n, current: to.row };
          openRow(n, to, fx);
        }
        return n;
      }
      /* ── 바깥이 정한(승인한) 제어 값 ── */
      case "$set-sort": {
        const want = parseSort(e.value);
        if (sortString(want) === sortString(s.sort)) return s;
        return want.key ? setSort(s, want.key, want.dir, fx) : setSort(
          s,
          /** @type {string} */
          s.sort.key,
          "none",
          fx
        );
      }
      case "$set-selected": {
        const keys = keyList(e.keys);
        if (keys === s.selected) return s;
        const n = { ...s, selected: keys };
        announceSelect(n, fx);
        return n;
      }
      case "$set-expanded":
        return setExpanded(s, keyList(e.keys), fx);
      case "$set-search": {
        const q = String(e.value ?? "").trim();
        const text = s.text.trim() === q ? s.text : q;
        fx.push({ type: "cancel-timer", id: "search" });
        return applySearch({ ...s, text }, text, fx);
      }
      case "$set-page-size":
        return step(s, { type: "size", value: e.value }, fx);
      case "$set-page":
        return goPage(s, Math.max(1, num(e.page, 1)), fx);
      /* ── 연결 층이 다시 읽은 문서 ── */
      case "$items": {
        const got = (
          /** @type {ItemData[] | undefined} */
          e.items
        );
        switch (e.part) {
          case "head": {
            const list = headsOf(got);
            if (!s.sortSeen && list.length) {
              const f = list.find((h) => h.col && (h.dir === "ascending" || h.dir === "descending"));
              return derive({ ...s, heads: list, sortSeen: true, sort: f ? { key: f.col, dir: (
                /** @type {SortDir} */
                f.dir
              ) } : s.sort });
            }
            return derive({ ...s, heads: list });
          }
          case "sort":
            return { ...s, sorts: sortsOf(got) };
          case "filter": {
            const list = filtersOf(got);
            if (!s.filtersSeen && list.length) {
              const f = {};
              list.forEach((x) => {
                if (x.pressed) (f[x.col] = f[x.col] || []).push(x.value);
              });
              return derive({ ...s, filterItems: list, filtersSeen: true, filters: f });
            }
            return { ...s, filterItems: list };
          }
          case "row": {
            if (s.lockWanted && got && got.length) {
              measureLock(fx);
              return { ...s, rowItems: rowItemsOf(got), lockWanted: false };
            }
            return { ...s, rowItems: rowItemsOf(got) };
          }
          case "select":
            return { ...s, selects: rowPartsOf(got) };
          case "expand":
            return { ...s, expands: rowPartsOf(got) };
          case "page":
            return { ...s, pages: pagesOf(got) };
          case "action":
            return { ...s, actions: actionsOf(got) };
          default:
            return s;
        }
      }
      case "$options": {
        const opt = (
          /** @type {Record<string, unknown>} */
          e.options || {}
        );
        const rowOpen = !!opt.rowOpen;
        return rowOpen === s.rowOpen ? s : { ...s, rowOpen };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    const bulk = s.selected.length > 0;
    switch (part) {
      case "root":
        return bundle({ "data-bulk": bulk ? "true" : s.bulkEver ? "false" : void 0 });
      case "toolbar":
        return bundle({ inert: flag(bulk) });
      case "bulk":
        return bundle({ inert: flag(!bulk) });
      case "search":
        return bundle({ value: s.text }, {
          input: (_ev, info) => send({ type: "type", text: info.value ?? "" }),
          keydown: (ev) => {
            if (ev.key === "Enter") send({ type: "search-now" });
          }
        });
      case "clear-search":
        return bundle({}, { click: () => send({ type: "clear-search" }) });
      case "filter": {
        const it = s.filterItems.find((x) => x.key === key);
        if (!it) return bundle();
        const on = (s.filters[it.col] || EMPTY).includes(it.value);
        return bundle({ "aria-pressed": ariaBool(on), "data-pressed": flag(on) }, { click: () => send({ type: "filter", col: it.col, value: it.value }) });
      }
      case "action": {
        const it = s.actions.find((x) => x.key === key);
        return it ? bundle({}, { click: () => send({ type: "bulk", action: it.action }) }) : bundle();
      }
      case "clear":
        return bundle({}, { click: () => send({ type: "clear" }) });
      case "head": {
        const it = s.heads.find((x) => x.key === key);
        if (!it) return bundle();
        const w = it.col ? s.locked[it.col] : 0;
        const sortable = it.sortable || !!it.col && s.sorts.some((x) => x.col === it.col);
        const sort = !sortable ? null : it.col && it.col === s.sort.key ? s.sort.dir : "none";
        return bundle({ "aria-sort": sort }, {}, { "min-width": w ? `${w.toFixed(2)}px` : null });
      }
      case "sort": {
        const it = s.sorts.find((x) => x.key === key);
        return it ? bundle({}, { click: () => send({ type: "sort-click", col: it.col }) }) : bundle();
      }
      case "select-all": {
        const keys = pageKeys(s);
        const n = keys.filter((k) => s.selected.includes(k)).length;
        return bundle({ checked: keys.length > 0 && n === keys.length, indeterminate: n > 0 && n < keys.length, disabled: keys.length === 0 }, {
          input: () => send({ type: "select-page" })
        });
      }
      case "row": {
        const it = s.rowItems.find((x) => x.key === key);
        if (!it) return bundle();
        const sel = s.selected.includes(it.row);
        const open = openable(s, it);
        const active = open ? activeRow(s) : null;
        return bundle({
          "aria-selected": sel ? "true" : null,
          "data-selected": flag(sel),
          "aria-current": s.current !== null && it.row === s.current ? "true" : null,
          tabindex: open ? active && active.key === it.key ? 0 : -1 : void 0
        }, {
          click: (_ev, info) => {
            if (!info.interactive) send({ type: "row-open", item: it.key });
          },
          focusin: () => send({ type: "row-focus", item: it.key }),
          keydown: (ev, info) => {
            if (!info.self || !open) return;
            if (ev.key === "Enter") {
              ev.preventDefault();
              send({ type: "row-open", item: it.key });
              return;
            }
            if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(ev.key || "") || ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
            ev.preventDefault();
            send({ type: "row-move", item: it.key, key: ev.key });
          }
        });
      }
      case "select": {
        const it = s.selects.find((x) => x.key === key);
        if (!it) return bundle({ checked: false }, { input: () => {
        } });
        return bundle({ checked: s.selected.includes(it.row) }, { input: () => send({ type: "select-row", row: it.row }) });
      }
      case "expand": {
        const it = s.expands.find((x) => x.key === key);
        if (!it) return bundle();
        const on = s.expanded.includes(it.row);
        return bundle({ "aria-expanded": ariaBool(on), "data-expanded": flag(on) }, { click: () => send({ type: "expand", row: it.row }) });
      }
      case "page": {
        const it = s.pages.find((x) => x.key === key);
        return it ? bundle({}, { click: () => send({ type: "pg", pg: it.pg }) }) : bundle();
      }
      case "size":
        return bundle({ value: String(s.size) }, { input: (_ev, info) => send({ type: "size", value: info.value }) });
      default:
        return bundle();
    }
  }
  function children(s, part) {
    return part === "count" ? [fmt(s.selected.length)] : void 0;
  }
  const machine = createMachine({
    initial,
    transition: (
      /** @type {any} */
      ((s, e, fx) => {
        const n = step(s, e, fx);
        return n.selected.length && !n.bulkEver ? { ...n, bulkEver: true } : n;
      })
    ),
    props: (
      /** @type {any} */
      props
    ),
    children: (
      /** @type {any} */
      children
    ),
    controls: datatable.controls,
    // 그리기·앱이 주는 자료와 타이머가 되부르는 사건은 사용자 조작이 아니다(제어 값 관문을 지나지 않는다)
    facts: ["connect", "say", "announce", "navigate", "rows", "sync", "hidden", "loading", "current", "refresh", "clear-selection", "lock-at", "lock-body", "lock-cols", "lock-resize", "relock"],
    after: (prev, next, send) => {
      if (next.viewSeq !== prev.viewSeq) send({ type: "$view" });
    },
    api: (send, get) => ({
      /** 행 자료를 통째로 바꾼다(불러오는 중을 푼다). 서버 모드는 opts.total·page, 알림을 끄려면 announce: false. opts.id(요청 사건의 detail.id)를 주면 마지막 요청의 응답만 받는다 */
      setRows: (rows, opts) => send({ type: "rows", rows, opts }),
      /** 이 응답 id(요청 사건의 detail.id)가 마지막 요청의 것인가. setRows 가 받을지 미리 본다(그리기·앱이 옛 응답의 행을 들이지 않게) */
      isLatest: (id) => latest(
        /** @type {State} */
        get(),
        id
      ),
      /** 그리기가 처음 붙을 때 자료와 이어받을 상태를 넘긴다 */
      sync: (data) => send({ type: "sync", data }),
      /** 숨긴 열(검색에서 뺀다) */
      setHidden: (cols) => send({ type: "hidden", cols }),
      setLoading: (on) => send({ type: "loading", on: !!on }),
      getSelection: () => (
        /** @type {State} */
        get().selected.slice()
      ),
      clearSelection: () => send({ type: "clear-selection", user: false }),
      /** 상세가 열린 행을 표시한다(aria-current). 지우려면 null */
      setCurrent: (key) => send({ type: "current", key }),
      refresh: () => send({ type: "refresh" }),
      /** 칸 폭이 바뀐 뒤(글꼴을 다 받은 뒤 등) 잠근 열 폭을 풀고 다시 잰다 */
      relock: () => send({ type: "relock" }),
      announce: (text) => send({ type: "announce", text })
    }),
    onConnect: (send) => {
      send({ type: "connect" });
      return () => {
      };
    }
  });
  return machine;
}
function headsOf(list) {
  return Object.freeze((list || []).map((i) => ({ key: i.key, col: String(i.col ?? ""), type: String(i.type ?? ""), label: clean(i.label), dir: String(i.dir ?? "none"), sortable: i.sortable !== false })));
}
function sortsOf(list) {
  return Object.freeze((list || []).map((i) => ({ key: i.key, col: String(i.col ?? "") })));
}
function filtersOf(list) {
  return Object.freeze((list || []).map((i) => ({ key: i.key, col: String(i.col ?? ""), value: String(i.value ?? ""), pressed: !!i.pressed })));
}
function rowItemsOf(list) {
  return Object.freeze((list || []).map((i) => ({ key: i.key, row: String(i.row ?? ""), href: String(i.href ?? ""), open: !!i.open })));
}
function rowPartsOf(list) {
  return Object.freeze((list || []).map((i) => ({ key: i.key, row: String(i.row ?? "") })));
}
function pagesOf(list) {
  return Object.freeze((list || []).map((i) => ({ key: i.key, pg: String(i.pg ?? "") })));
}
function actionsOf(list) {
  return Object.freeze((list || []).map((i) => ({ key: i.key, action: String(i.action ?? "") })));
}
