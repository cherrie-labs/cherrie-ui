/* DataTable — 데이터 표의 정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키보드 이동. DOM 을 모르고 행을 옮기지 않는다.
   행 자료(열마다 글자·정렬값)는 그리기가 API setRows·sync 로 준다(React 는 같은 꼴을 앱이 준다). 코어는 그것으로 행 차례(거르고 찾고 정렬한 행 key)와
   지금 쪽의 범위를 상태로 셈하고, 바뀔 때마다 cherrie-datatable:view { keys, order, from, to, total, page, pages, size, loading, q, expanded, selected, part, reason, ready } 를 낸다.
   그리기(바닐라 src/js/datatable-draw.js, React 는 앱)가 그 상태대로 행을 그린다. 쪽 넘김 단추·빈 행·불러오는 중 행·좁은 폭 자리·열 폭 잠금도 그리기 몫이다.
   코어가 다는 것: 정렬 머리 aria-sort, 거르기 단추 aria-pressed, 행 aria-selected·aria-current·tabindex(열 수 있는 행 하나만 0), 행 고르기 칸 checked,
   전체 고르기 칸 checked·indeterminate·disabled, 펼치기 단추 aria-expanded, 쪽당 개수 value, 검색 칸 value, 선택 수 글자, 뿌리 data-bulk, 도구 막대·일괄 막대 inert.
   알림 칸 글은 옛 스크립트처럼 비웠다가 30ms 뒤에 적는다. 검색은 친 뒤 150ms 를 기다린다(Enter 는 바로).
   제어 값(요청-승인): sort("name"·"-name"·""), selected·expanded(행 key 배열, 같은 내용이면 같은 참조), page(수),
   search(적용된 검색어. 앞뒤 빈칸을 뗀 글자. 칸에 치는 글자는 150ms 뒤 적용될 때 요청이 된다), pageSize(쪽당 개수).
   옵션 search·pageSize 는 제어 값과 이름이 같아 prop 이 아니라 마크업(검색 칸 value, 뿌리 data-size)에서만 읽는다.
   쪽당 개수의 공개 prop 은 제어 값 pageSize·defaultPageSize 하나다. data-size 는 그 처음 값을 마크업에서 읽는 자리일 뿐이다. */

import { createMachine, bundle, flag, ariaBool, ref } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").ItemData} ItemData */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").VNode} VNode */

/** 칸 하나: 보이는 글자와 정렬·거르기 값(data-value, 없으면 글자) @typedef {{ text: string, value: string }} Cell */
/** 행 하나 @typedef {{ key: string, cells: Record<string, Cell> }} RowData */
/** @typedef {"none" | "ascending" | "descending"} SortDir */
/** @typedef {{ key: string | null, dir: SortDir }} Sort */
/** 머리 칸(thead th). sortable: 정렬 머리(aria-sort 가 있다) @typedef {{ key: string, col: string, type: string, label: string, dir: string, sortable: boolean }} HeadItem */
/** @typedef {{ key: string, col: string }} SortItem */
/** @typedef {{ key: string, col: string, value: string, pressed: boolean }} FilterItem */
/** @typedef {{ key: string, row: string, href: string, open: boolean }} RowItem */
/** @typedef {{ key: string, row: string }} RowPartItem */
/** @typedef {{ key: string, pg: string }} PageItem */
/** @typedef {{ key: string, action: string }} ActionItem */

/**
 * @typedef {{
 *   server: boolean, rowOpen: boolean, ready: boolean, reqId: number,
 *   rows: readonly RowData[], hidden: readonly string[], given: number,
 *   heads: readonly HeadItem[], sorts: readonly SortItem[], filterItems: readonly FilterItem[], rowItems: readonly RowItem[],
 *   selects: readonly RowPartItem[], expands: readonly RowPartItem[], pages: readonly PageItem[], actions: readonly ActionItem[],
 *   sort: Sort, sortSeen: boolean, text: string, q: string, filters: Readonly<Record<string, readonly string[]>>, filtersSeen: boolean,
 *   page: number, size: number, loading: boolean,
 *   selected: readonly string[], expanded: readonly string[], focusKey: string | null, current: string | null,
 *   order: readonly string[], total: number, pageCount: number, keys: readonly string[],
 *   viewSeq: number, viewPart: "all" | "foot", viewReason: string, bulkEver: boolean,
 *   locked: Readonly<Record<string, number>>, lockedAt: number, lockWanted: boolean, lockTable: boolean, lockAtNow: number
 * }} State
 */

/** 같은 내용의 글자 배열은 같은 참조(제어 값을 === 로 견주는 연결 층을 위해). 오래된 것부터 버린다 */
const INTERN = new Map();
const INTERN_MAX = 512;
/** @type {readonly string[]} */
const EMPTY = Object.freeze([]);
/**
 * @param {readonly unknown[]} list
 * @returns {readonly string[]}
 */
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
/** 바깥에서 받은 key 목록: 글자로, 겹친 것은 처음 것만 @param {unknown} v */
const keyList = v => {
  if (!Array.isArray(v)) return EMPTY;
  /** @type {string[]} */
  const out = [];
  v.forEach(k => { if (k !== null && k !== undefined && !out.includes(String(k))) out.push(String(k)); });
  return intern(out);
};

const fmt = (/** @type {number} */ n) => n.toLocaleString("en-US");
const clamp = (/** @type {number} */ n, /** @type {number} */ lo, /** @type {number} */ hi) => Math.min(hi, Math.max(lo, n));
/** @param {unknown} v @param {number} d */
const num = (v, d) => { const n = parseInt(String(v), 10); return Number.isNaN(n) ? d : n; };
/** @param {unknown} v */
const toNumber = v => (v === "" || v === null || v === undefined ? NaN : Number(String(v).replace(/,/g, "")));
/** @param {unknown} s */
const clean = s => String(s ?? "").replace(/\s+/g, " ").trim();

/** 정렬 제어 값의 글자 꼴: "name"(오름차순)·"-name"(내림차순)·""(정렬 없음) @param {Sort} s */
export const sortString = s => (!s.key || s.dir === "none" ? "" : s.dir === "descending" ? `-${s.key}` : s.key);
/** @param {unknown} v @returns {Sort} */
export function parseSort(v) {
  const t = String(v ?? "").trim();
  if (!t) return { key: null, dir: "none" };
  return t.startsWith("-") ? { key: t.slice(1), dir: "descending" } : { key: t, dir: "ascending" };
}

/**
 * 명령형 API
 * @typedef {{
 *   setRows: (rows: ReadonlyArray<{ key: string | number, cells?: Record<string, unknown> }>, opts?: { total?: number, page?: number, announce?: boolean, id?: number }) => void,
 *   isLatest: (id: number | null | undefined) => boolean,
 *   sync: (data: { rows?: ReadonlyArray<{ key: string | number, cells?: Record<string, unknown> }>, hidden?: readonly string[], loading?: boolean, total?: number, page?: number, selected?: readonly string[], expanded?: readonly string[], current?: string | null }) => void,
 *   setHidden: (cols: readonly string[]) => void,
 *   setLoading: (on: boolean) => void,
 *   getSelection: () => string[],
 *   clearSelection: () => void,
 *   setCurrent: (key: string | null) => void,
 *   refresh: () => void,
 *   relock: () => void,
 *   announce: (text: string) => void,
 * }} DatatableApi
 */
/**
 * 사건(cherrie-datatable:<사건>)과 detail. 서버 모드의 sort·search·page·filter 는 detail.id(요청 번호)를 setRows 의 opts.id 로 돌려준다
 * @typedef {{
 *   select: { keys: string[] },
 *   open: { key: string, row: Element | null, href: string | null },
 *   bulk: { action: string, keys: string[] },
 *   page: { page: number, size: number, id: number },
 *   sort: { key: string, dir: "asc" | "desc" | "none", id: number },
 *   search: { q: string, id: number },
 *   filter: { filters: Record<string, string[]>, id: number },
 *   view: {
 *     keys: string[], order: string[], from: number, to: number, total: number, page: number, pages: number, size: number,
 *     loading: boolean, q: string, expanded: string[], selected: string[], current: string | null,
 *     part: "all" | "foot", reason: string, ready: boolean,
 *   },
 * }} DatatableEvents
 */

/** @type {import("./contract").ComponentSpec<DatatableApi, DatatableEvents>} */
export const datatable = {
  name: "datatable",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    toolbar: { find: [{ part: true }], tag: "div" },
    bulk: { find: [{ part: true }], tag: "div" },
    search: { find: [{ native: 'input[data-dt="search"]' }], tag: "input" },
    filter: { find: [{ attr: "data-dt-filter" }], tag: "button", many: true,
      read: { col: { attr: "data-col", default: "" }, value: { attr: "data-value", default: "" }, pressed: { attr: "aria-pressed", equals: "true" } } },
    action: { find: [{ attr: "data-action" }], within: "bulk", tag: "button", many: true, read: { action: { attr: "data-action", default: "" } } },
    clear: { find: [{ native: '[data-dt="clear"]' }], tag: "button" },
    count: { find: [{ native: '[data-dt="count"]' }], tag: "span" },
    // 머리 칸 모두. 정렬 머리는 aria-sort 를 단 것(sortable) 또는 정렬 단추가 든 것. 나머지는 열 폭 잠그기에만 쓴다(data-col 이 있으면 잠그고, 남는 폭 열을 찾는다)
    head: { find: [{ native: "thead th" }], tag: "th", many: true,
      read: { col: { attr: "data-col", default: "" }, type: { attr: "data-type", default: "" }, label: { text: true, default: "" }, dir: { attr: "aria-sort", default: "none" }, sortable: { attr: "aria-sort", present: true } } },
    sort: { find: [{ native: "thead th[aria-sort] button" }], tag: "button", many: true, read: { col: { ancestor: "th", attr: "data-col", default: "" } } },
    "select-all": { find: [{ native: 'thead input[type="checkbox"]' }], tag: "input" },
    body: { find: [{ native: "tbody" }], tag: "tbody" },
    row: { find: [{ native: ":scope > tr[data-key]" }], within: "body", tag: "tr", many: true,
      read: { row: { attr: "data-key", default: "" }, href: { attr: "data-href", default: "" }, open: { attr: "data-open", present: true } } },
    select: { find: [{ native: ':scope > tr[data-key] > td input[type="checkbox"]' }], within: "body", tag: "input", many: true,
      read: { row: { ancestor: "tr", attr: "data-key", default: "" } } },
    expand: { find: [{ native: ":scope > tr[data-key] > td > button[aria-expanded]" }], within: "body", tag: "button", many: true,
      read: { row: { ancestor: "tr", attr: "data-key", default: "" } } },
    "clear-search": { find: [{ native: '[data-dt="clear-search"]' }], within: "body", tag: "button" },
    page: { find: [{ attr: "data-pg" }], tag: "button", many: true, read: { pg: { attr: "data-pg", default: "" } } },
    size: { find: [{ native: 'select[data-dt="size"]' }], tag: "select" },
    live: { find: [{ native: '[data-dt="live"]' }, { role: ["status"] }], tag: "div" }
  },
  options: {
    mode: { attr: "data-mode", default: "", propType: '"" | "server"' },
    pageSize: { attr: "data-size", number: true },
    total: { attr: "data-total", number: true },
    rowOpen: { attr: "data-row-open", present: true },
    search: { part: "search", prop: "value", default: "" }
  },
  controls: {
    sort: {
      type: "string",
      get: (/** @type {State} */ s) => sortString(s.sort),
      set: v => ({ type: "$set-sort", value: v }),
      normalize: v => sortString(parseSort(v))
    },
    selected: {
      type: "string[]",
      get: (/** @type {State} */ s) => s.selected,
      set: v => ({ type: "$set-selected", keys: v }),
      normalize: keyList
    },
    expanded: {
      type: "string[]",
      get: (/** @type {State} */ s) => s.expanded,
      set: v => ({ type: "$set-expanded", keys: v }),
      normalize: keyList
    },
    search: {
      type: "string",
      get: (/** @type {State} */ s) => s.q,
      set: v => ({ type: "$set-search", value: v }),
      normalize: v => String(v ?? "").trim()
    },
    pageSize: {
      type: "number",
      get: (/** @type {State} */ s) => s.size,
      set: v => ({ type: "$set-page-size", value: v }),
      normalize: v => Math.max(1, num(v, 20))
    },
    page: {
      type: "number",
      get: (/** @type {State} */ s) => s.page,
      set: v => ({ type: "$set-page", page: v }),
      normalize: v => Math.max(1, num(v, 1)),
      // 바깥이 쪽을 쥐어도 정렬·검색·거르기·쪽당 개수는 받는다. 쪽만 되돌린다(1쪽으로 돌아가는 요청은 따로 간다).
      // 쪽만 옮기려던 조작(쪽 넘김 단추·쪽 제어 값)은 통째로 버린다(알림·사건도 내지 않는다)
      keep: (next, prev, fx) => {
        const n = /** @type {State} */ (next), p = /** @type {State} */ (prev);
        const onlyPage = n.sort === p.sort && n.q === p.q && n.filters === p.filters && n.size === p.size && n.rows === p.rows && n.hidden === p.hidden;
        return onlyPage ? [p, []] : [derive({ ...n, page: p.page }), fx];
      }
    }
  },
  create: init => createDataTable(init)
};

/**
 * 행 차례와 쪽 범위를 셈한다. 행·정렬·검색·거르기·숨긴 열이 그대로면 차례를 다시 셈하지 않는다
 * @param {State} s
 * @returns {State}
 */
function derive(s) {
  const order = s.server ? s.rows.map(r => r.key) : orderOf(s);
  const total = s.server ? s.given : order.length;
  const pageCount = Math.max(1, Math.ceil(total / s.size));
  // 행을 받기 전에는 쪽을 자르지 않는다(처음 쪽 defaultPage 를 지킨다)
  const page = s.ready ? clamp(s.page, 1, pageCount) : Math.max(1, s.page);
  const keys = s.server ? order : order.slice((page - 1) * s.size, page * s.size);
  const same = (/** @type {readonly string[]} */ a, /** @type {readonly string[]} */ b) => a.length === b.length && a.every((k, i) => k === b[i]);
  return {
    ...s,
    order: same(order, s.order) ? s.order : Object.freeze(order.slice()),
    keys: same(keys, s.keys) ? s.keys : Object.freeze(keys.slice()),
    total, pageCount, page
  };
}

/** @type {WeakMap<object, { s: State, order: string[] }>} 같은 입력이면 같은 차례 */
const orderMemo = new WeakMap();
/** @param {State} s @returns {string[]} */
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
      const hay = Object.keys(r.cells).filter(k => !hidden.has(k)).map(k => r.cells[k].text).join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const key = s.sort.key;
  if (key && s.sort.dir !== "none") {
    const head = s.heads.find(h => h.col === key);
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
  const order = list.map(x => x.r.key);
  orderMemo.set(s.rows, { s, order });
  return order;
}

/** 그리기·앱이 주는 행 자료를 코어의 꼴로 @param {unknown} list @returns {readonly RowData[]} */
function rowsOf(list) {
  if (!Array.isArray(list)) return EMPTY_ROWS;
  return Object.freeze(list.filter(r => r && r.key !== undefined && r.key !== null).map(r => {
    /** @type {Record<string, Cell>} */
    const cells = {};
    Object.entries(r.cells || {}).forEach(([k, c]) => {
      const text = clean(c && typeof c === "object" ? /** @type {any} */ (c).text : c);
      const value = c && typeof c === "object" && /** @type {any} */ (c).value !== undefined && /** @type {any} */ (c).value !== null ? String(/** @type {any} */ (c).value) : text;
      cells[k] = { text, value };
    });
    return { key: String(r.key), cells };
  }));
}
/** @type {readonly RowData[]} */
const EMPTY_ROWS = Object.freeze([]);

/** @param {import("./contract").MachineInit} init */
function createDataTable(init) {
  const o = /** @type {Record<string, unknown>} */ (init.options);
  const items = init.items || {};
  const heads = headsOf(items.head);
  const filterItems = filtersOf(items.filter);
  const query = String(o.search ?? "");
  // 처음 정렬: 마크업에서 aria-sort 가 오름·내림차순인 첫 열(옛 스크립트와 같다)
  const first = heads.find(h => h.col && (h.dir === "ascending" || h.dir === "descending"));
  /** @type {Record<string, string[]>} */
  const filters = {};
  filterItems.forEach(f => { if (f.pressed) (filters[f.col] = filters[f.col] || []).push(f.value); });
  const server = o.mode === "server";
  /** @type {State} */
  const initial = derive({
    server, rowOpen: !!o.rowOpen, ready: false, reqId: 0,
    rows: EMPTY_ROWS, hidden: EMPTY, given: server ? num(o.total, 0) : 0,
    heads, sorts: sortsOf(items.sort), filterItems, rowItems: rowItemsOf(items.row),
    selects: rowPartsOf(items.select), expands: rowPartsOf(items.expand), pages: pagesOf(items.page), actions: actionsOf(items.action),
    sort: first ? { key: first.col, dir: /** @type {SortDir} */ (first.dir) } : { key: null, dir: "none" }, sortSeen: heads.length > 0,
    text: query, q: query.trim(), filters, filtersSeen: filterItems.length > 0,
    page: 1, size: Math.max(1, num(o.pageSize, 20)), loading: false,
    selected: EMPTY, expanded: EMPTY, focusKey: null, current: null,
    order: EMPTY, total: 0, pageCount: 1, keys: EMPTY,
    viewSeq: 0, viewPart: "all", viewReason: "", bulkEver: false,
    locked: Object.freeze({}), lockedAt: 0, lockWanted: false, lockTable: false, lockAtNow: 0
  });

  const root = { $part: "root" };
  const live = { $part: "live" };

  /** 알림: 옛 스크립트처럼 비우고 30ms 뒤에 적는다(같은 문장도 다시 읽힌다) @param {Effect[]} fx @param {string} text */
  function say(fx, text) {
    fx.push({ type: "announce", target: live, text: "" }, { type: "timer", id: "live", ms: 30, then: { type: "say", text } });
  }
  /**
   * @template {keyof DatatableEvents} K
   * @param {Effect[]} fx @param {K} name @param {import("./contract").EmitDetail<DatatableEvents[K]>} detail @param {{ cancelable?: boolean, then?: MachineEvent }} [more]
   */
  function emit(fx, name, detail, more) {
    fx.push(/** @satisfies {import("./contract").Emit<DatatableEvents, K>} */ ({ type: "emit", target: root, name: `cherrie-datatable:${name}`, detail, ...more }));
  }
  /** 응답 id 가 마지막 요청의 것인가(id 를 주지 않았거나 클라이언트 모드면 늘 참) @param {State} s @param {unknown} id */
  const latest = (s, id) => !s.server || id === undefined || id === null || num(id, -1) === s.reqId;
  /**
   * 서버 모드 요청 사건(sort·search·page·filter): 요청 번호를 하나 올려 detail.id 로 단다. 앱이 setRows(rows, { id }) 로 돌려주면
   * 마지막 요청의 응답만 받는다(늦게 온 옛 응답은 버린다. Combobox setOptions 의 meta.id 와 같은 꼴)
   * @template {"page" | "sort" | "search" | "filter"} K
   * @param {State} n @param {Effect[]} fx @param {K} name @param {Omit<DatatableEvents[K], "id">} detail @returns {State}
   */
  function request(n, fx, name, detail) {
    const id = n.reqId + 1;
    emit(fx, name, /** @type {import("./contract").EmitDetail<DatatableEvents[K]>} */ ({ ...detail, id }));
    return { ...n, reqId: id };
  }
  /**
   * 열 폭 잠그기: 짧은 열의 폭이 쪽·정렬·검색마다 출렁이지 않게, 본 가장 넓은 폭을 머리 칸의 min-width 로 잡는다.
   * 남는 폭을 갖는 열(디자인 CSS 가 머리 칸에 --_fill: 1 을 둔다)은 잠그지 않고, 그런 열이 없는 표는 잠그지 않는다.
   * 뿌리 폭(lock-at), 표 몸(tbody)의 배치(lock-body: 좁은 폭에서 카드로 쌓으면 표 꼴이 아니다), 머리 칸(lock-cols)을 차례로 잰다.
   * 표 꼴이고 남는 폭 열이 있을 때만 잠근다. 뿌리 폭이 잠근 때와 다르면 잠근 것을 풀고 머리 칸을 한 번 더 잰다(옛 그리기와 같다).
   * 잠근 폭은 머리 칸의 style 로 낸다
   * @param {Effect[]} fx
   */
  const measureLock = fx => { fx.push({ type: "measure", target: root, then: { type: "lock-at" } }); };
  /** 그리기에 다시 그리라고 한다(뷰는 상태가 정해진 뒤 after 에서 낸다) @param {State} s @param {"all" | "foot"} part @param {string} reason @returns {State} */
  const redraw = (s, part, reason) => ({ ...s, viewSeq: s.viewSeq + 1, viewPart: part, viewReason: reason });

  /** 지금 쪽에 그려진 행(불러오는 중이면 없다) @param {State} s */
  const pageKeys = s => (s.loading ? EMPTY : s.keys);
  /** 열 수 있는 행인가(행에 data-href·data-open, 또는 뿌리에 data-row-open) @param {State} s @param {RowItem} it */
  const openable = (s, it) => !!it.href || it.open || s.rowOpen;
  /** 지금 문서에 있는 열 수 있는 행(문서 차례) @param {State} s */
  const focusable = s => s.rowItems.filter(it => it.row && openable(s, it));
  /** roving: 탭 차례에 드는 행. 초점을 둔 행, 없으면 상세가 열린 행, 없으면 첫 행 @param {State} s */
  function activeRow(s) {
    const list = focusable(s);
    return list.find(it => it.row === s.focusKey) || list.find(it => it.row === s.current) || list[0] || null;
  }

  /** @param {State} s @param {Effect[]} fx */
  function announceSelect(s, fx) {
    emit(fx, "select", { keys: s.selected.slice() });
    say(fx, `${fmt(s.total)}건 중 ${fmt(s.selected.length)}개 선택됨`);
  }
  /** @param {State} s @param {readonly string[]} keys @param {boolean} on */
  function withSelected(s, keys, on) {
    const list = s.selected.slice();
    keys.forEach(k => {
      const i = list.indexOf(k);
      if (on && i < 0) list.push(k);
      if (!on && i >= 0) list.splice(i, 1);
    });
    return { ...s, selected: intern(list) };
  }

  /** @param {State} s @param {number} p @param {Effect[]} fx */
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

  /** @param {State} s @param {string} key @param {SortDir} dir @param {Effect[]} fx */
  function setSort(s, key, dir, fx) {
    let n = derive({ ...s, sort: { key: dir === "none" ? null : key, dir }, page: 1 });
    const head = s.heads.find(h => h.col === key);
    const label = head ? clean(head.label) : key;
    say(fx, dir === "none" ? `${label} 정렬 해제` : `${label + (dir === "ascending" ? " 오름차순" : " 내림차순")} 정렬`);
    if (s.server) {
      n = request(redraw(n, "foot", "sort"), fx, "sort", { key, dir: dir === "ascending" ? "asc" : dir === "descending" ? "desc" : "none" });
    } else n = redraw(n, "all", "sort");
    return n;
  }

  /** @param {State} s @param {string} text @param {Effect[]} fx */
  function applySearch(s, text, fx) {
    const q = text.trim();
    if (q === s.q) return s;
    let n = derive({ ...s, q, page: 1 });
    if (s.server) return request(n, fx, "search", { q });
    n = redraw(n, "all", "search");
    say(fx, q ? `검색 결과 ${fmt(n.total)}건` : "검색을 지웠습니다");
    return n;
  }

  /** @param {State} s @param {readonly string[]} keys @param {Effect[]} fx */
  function setExpanded(s, keys, fx) {
    void fx;
    return keys === s.expanded ? s : redraw({ ...s, expanded: keys }, "all", "expand");
  }

  /** 행 열기: cherrie-datatable:open(취소할 수 있다). 막지 않았고 data-href 가 있으면 그 주소로 간다 @param {State} s @param {RowItem} it @param {Effect[]} fx */
  function openRow(s, it, fx) {
    emit(fx, "open", { key: it.row, row: ref("row", it.key), href: it.href || null },
      { cancelable: true, then: it.href ? { type: "navigate", href: it.href } : undefined });
  }

  /**
   * @param {State} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {State}
   */
  function step(s, e, fx) {
    // 행을 받기 전에 바깥이 정한 값(처음 맞추는 default<값>·제어 값)은 마크업에 처음부터 적힌 값과 같다:
    // 상태만 바꾸고 사건(서버 모드의 sort·search·page)·알림을 내지 않는다. 쪽은 행을 받은 뒤 범위로 자른다(derive)
    if (!s.ready && typeof e.type === "string" && e.type.startsWith("$set-")) {
      if (e.type === "$set-page") return { ...s, page: Math.max(1, num(e.page, 1)) };
      // 같은 처리를 효과를 버리는 칸에서 돌린다(ready 를 잠시 켜야 이 갈래로 다시 들어오지 않는다).
      // 버린 요청 사건은 나가지 않았으므로 요청 번호(reqId)도 되돌린다. 올려 두면 첫 응답(id 1)을 늦게 온 옛 응답으로 버린다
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
          keys: pageKeys(s).slice(), order: s.order.slice(), from: s.server ? 0 : (s.page - 1) * s.size, to: s.server ? s.keys.length : Math.min(s.page * s.size, s.total),
          total: s.total, page: s.page, pages: s.pageCount, size: s.size, loading: s.loading, q: s.q,
          expanded: s.expanded.slice(), selected: s.selected.slice(), current: s.current,
          part: s.viewPart, reason: s.viewReason, ready: s.ready
        });
        // 행을 다시 그린 뒤 열 폭을 잠근다. 바닐라 그리기는 view 사건 안에서 바로 그려 지금 잰다.
        // 앱이 그리는 쪽(React)은 그린 행을 연결 층이 다시 읽을 때($items row) 한 번 더 잰다
        if (s.viewPart !== "foot" && s.viewReason !== "expand" && !s.loading && s.keys.length) {
          measureLock(fx);
          return { ...s, lockWanted: true };
        }
        return s;
      }
      case "lock-at": {
        const box = /** @type {{ clientWidth?: number }[]} */ (e.boxes || [])[0];
        const at = box ? Number(box.clientWidth) || 0 : 0;
        fx.push({ type: "measure", target: { $part: "body" }, css: ["display"], then: { type: "lock-body" } });
        fx.push({ type: "measure", target: { $part: "head" }, css: ["--_fill"], then: { type: "lock-cols" } });
        return at === s.lockAtNow ? s : { ...s, lockAtNow: at };
      }
      case "lock-body": {
        const box = /** @type {{ css?: Record<string, string> }[]} */ (e.boxes || [])[0];
        const table = !!(box && box.css && box.css.display === "table-row-group");
        return table === s.lockTable ? s : { ...s, lockTable: table };
      }
      case "lock-cols": {
        const boxes = /** @type {{ rect?: { width?: number }, css?: Record<string, string> }[]} */ (e.boxes || []);
        const fill = (/** @type {number} */ i) => !!(boxes[i] && boxes[i].css && boxes[i].css["--_fill"] === "1");
        // 남는 폭을 갖는 열이 없는 표, 표 꼴이 아닌 배치(좁은 폭에서 행을 카드로 쌓을 때)는 잠그지 않는다
        if (!s.lockTable || !s.heads.some((_h, i) => fill(i))) return s;
        if (s.lockAtNow !== s.lockedAt) {
          // 폭이 바뀌었다: 잠근 것을 풀고(그린 뒤) 머리 칸을 다시 잰다
          fx.push({ type: "measure", target: { $part: "head" }, css: ["--_fill"], then: { type: "lock-cols" } });
          return { ...s, locked: Object.freeze({}), lockedAt: s.lockAtNow };
        }
        /** @type {Record<string, number>} */
        const next = { ...s.locked };
        let grew = false;
        s.heads.forEach((h, i) => {
          if (!h.col || fill(i) || s.hidden.includes(h.col)) return;
          // 소수 폭 그대로(num 은 정수로 자른다)
          const w = boxes[i] && boxes[i].rect ? Number(boxes[i].rect.width) || 0 : 0;
          if (w > (next[h.col] || 0) + 0.5) { next[h.col] = w; grew = true; }
        });
        return grew ? { ...s, locked: Object.freeze(next) } : s;
      }
      case "lock-resize":
        // 표 상자의 폭이 바뀌었다: 한 번 잠근 뒤면 다시 잰다(폭이 다르면 lock-at 이 잠근 것을 푼다)
        return s.lockedAt && !s.loading && s.keys.length ? (measureLock(fx), s) : s;
      case "relock":
        // 글꼴을 다 받은 뒤처럼 칸 폭이 바뀌었을 때: 잠근 것을 풀고 다시 잰다(잠근 폭을 모르는 값으로 두면 lock-cols 가 푼다)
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
        const opts = /** @type {{ total?: unknown, page?: unknown, announce?: unknown, id?: unknown }} */ (e.opts || {});
        // 응답 짝짓기: opts.id 를 주면 마지막 요청(reqId)과 같을 때만 받는다. 늦게 온 옛 응답은 버리고 불러오는 중을 그대로 둔다
        if (!latest(s, opts.id)) return s;
        let n = { ...s, rows: rowsOf(e.rows), loading: false, ready: true };
        if (s.server) {
          n.given = opts.total !== undefined && opts.total !== null ? num(opts.total, n.rows.length) : n.rows.length;
          if (opts.page !== undefined && opts.page !== null) n.page = num(opts.page, s.page);
        }
        n = redraw(derive(n), "all", "rows");
        if (s.server && opts.announce !== false) say(fx, n.q ? `검색 결과 ${fmt(n.total)}건` : `${fmt(n.total)}건`);
        return n;
      }
      case "sync": {
        // 그리기가 처음 붙을 때(또는 문서에서 빠졌다 다시 붙은 표) 넘기는 자료와 이어받을 상태
        const d = /** @type {Record<string, unknown>} */ (e.data || {});
        /** @type {State} */
        let n = { ...s, rows: rowsOf(d.rows), hidden: keyList(d.hidden), ready: true };
        if (typeof d.loading === "boolean") n.loading = d.loading;
        if (s.server && d.total !== undefined && d.total !== null) n.given = num(d.total, n.given);
        if (d.page !== undefined && d.page !== null) n.page = num(d.page, n.page);
        if (Array.isArray(d.selected)) n.selected = keyList(d.selected.filter(k => n.rows.some(r => r.key === String(k))));
        if (Array.isArray(d.expanded)) n.expanded = keyList(d.expanded.filter(k => n.rows.some(r => r.key === String(k))));
        if (d.current !== undefined) n.current = d.current === null ? null : String(d.current);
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
        return { ...s, current: e.key === null || e.key === undefined ? null : String(e.key) };
      case "refresh":
        return redraw(s, "all", "refresh");
      case "clear-selection":
        if (!s.selected.length) return s;
        {
          const n = { ...s, selected: EMPTY };
          emit(fx, "select", { keys: [] });
          say(fx, "선택을 해제했습니다");
          // 사용자가 「선택 해제」를 눌렀으면 검색 칸으로 초점을 옮긴다(검색 칸이 없으면 실행기가 건너뛴다)
          if (e.user) fx.push({ type: "focus", target: { $part: "search" } });
          return n;
        }

      /* ── 사용자 조작 ── */
      case "sort-click": {
        const head = s.heads.find(h => h.col === e.col);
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
        if (on) list.push(val); else list.splice(list.indexOf(val), 1);
        let n = derive({ ...s, filters: { ...s.filters, [col]: Object.freeze(list) }, page: 1 });
        if (s.server) {
          /** @type {Record<string, string[]>} */
          const copy = {};
          Object.entries(n.filters).forEach(([k, v]) => { copy[k] = v.slice(); });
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
        const n0 = keys.filter(k => s.selected.includes(k)).length;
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
        if (!s.rows.some(r => r.key === key)) return s;
        const list = s.expanded.includes(key) ? s.expanded.filter(k => k !== key) : s.expanded.concat([key]);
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
        const it = s.rowItems.find(x => x.key === e.item);
        if (it && openable(s, it)) openRow(s, it, fx);
        return s;
      }
      case "row-focus": {
        const it = s.rowItems.find(x => x.key === e.item);
        if (!it || !openable(s, it) || it.row === s.focusKey) return s;
        return { ...s, focusKey: it.row };
      }
      case "row-move": {
        const list = focusable(s);
        const i = list.findIndex(x => x.key === e.item);
        if (i < 0) return s;
        const j = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : clamp(i + (e.key === "ArrowDown" ? 1 : -1), 0, list.length - 1);
        if (j === i) return s;
        const to = list[j];
        // 상세가 열려 있으면(aria-current 행이 지금 쪽에 있으면) 옮겨 간 행으로 상세를 바꾼다
        const follow = s.current !== null && s.rowItems.some(x => x.row === s.current);
        let n = { ...s, focusKey: to.row };
        fx.push({ type: "focus", target: { $part: "row", key: to.key } });
        if (follow) { n = { ...n, current: to.row }; openRow(n, to, fx); }
        return n;
      }

      /* ── 바깥이 정한(승인한) 제어 값 ── */
      case "$set-sort": {
        const want = parseSort(e.value);
        if (sortString(want) === sortString(s.sort)) return s;
        return want.key ? setSort(s, want.key, want.dir, fx) : setSort(s, /** @type {string} */ (s.sort.key), "none", fx);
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
        // 칸의 글자가 이미 그 검색어면(뒤에 친 빈칸) 칸은 그대로 둔다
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
        const got = /** @type {ItemData[] | undefined} */ (e.items);
        switch (e.part) {
          case "head": {
            const list = headsOf(got);
            // 처음 정렬은 정렬 머리가 처음 보일 때 한 번만 마크업에서 읽는다. 그 뒤 aria-sort 는 코어가 적은 값이다
            if (!s.sortSeen && list.length) {
              const f = list.find(h => h.col && (h.dir === "ascending" || h.dir === "descending"));
              return derive({ ...s, heads: list, sortSeen: true, sort: f ? { key: f.col, dir: /** @type {SortDir} */ (f.dir) } : s.sort });
            }
            return derive({ ...s, heads: list });
          }
          case "sort": return { ...s, sorts: sortsOf(got) };
          case "filter": {
            const list = filtersOf(got);
            if (!s.filtersSeen && list.length) {
              /** @type {Record<string, string[]>} */
              const f = {};
              list.forEach(x => { if (x.pressed) (f[x.col] = f[x.col] || []).push(x.value); });
              return derive({ ...s, filterItems: list, filtersSeen: true, filters: f });
            }
            return { ...s, filterItems: list };
          }
          case "row": {
            // 앱이 그린 행을 다시 읽었다: 열 폭 잠그기를 기다리던 중이면 이제 잰다
            if (s.lockWanted && got && got.length) { measureLock(fx); return { ...s, rowItems: rowItemsOf(got), lockWanted: false }; }
            return { ...s, rowItems: rowItemsOf(got) };
          }
          case "select": return { ...s, selects: rowPartsOf(got) };
          case "expand": return { ...s, expands: rowPartsOf(got) };
          case "page": return { ...s, pages: pagesOf(got) };
          case "action": return { ...s, actions: actionsOf(got) };
          default: return s;
        }
      }
      case "$options": {
        const opt = /** @type {Record<string, unknown>} */ (e.options || {});
        const rowOpen = !!opt.rowOpen;
        return rowOpen === s.rowOpen ? s : { ...s, rowOpen };
      }
      default:
        return s;
    }
  }

  /**
   * @param {State} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   * @returns {PropBundle}
   */
  function props(s, part, key, send) {
    const bulk = s.selected.length > 0;
    switch (part) {
      case "root":
        // 옛 스크립트처럼 처음 고를 때까지는 달지 않는다. 그 뒤로는 "true"·"false"
        return bundle({ "data-bulk": bulk ? "true" : s.bulkEver ? "false" : undefined });
      case "toolbar":
        return bundle({ inert: flag(bulk) });
      case "bulk":
        return bundle({ inert: flag(!bulk) });
      case "search":
        return bundle({ value: s.text }, {
          input: (_ev, info) => send({ type: "type", text: info.value ?? "" }),
          keydown: ev => { if (ev.key === "Enter") send({ type: "search-now" }); }
        });
      case "clear-search":
        return bundle({}, { click: () => send({ type: "clear-search" }) });
      case "filter": {
        const it = s.filterItems.find(x => x.key === key);
        if (!it) return bundle();
        const on = (s.filters[it.col] || EMPTY).includes(it.value);
        return bundle({ "aria-pressed": ariaBool(on), "data-pressed": flag(on) }, { click: () => send({ type: "filter", col: it.col, value: it.value }) });
      }
      case "action": {
        const it = s.actions.find(x => x.key === key);
        return it ? bundle({}, { click: () => send({ type: "bulk", action: it.action }) }) : bundle();
      }
      case "clear":
        return bundle({}, { click: () => send({ type: "clear" }) });
      case "head": {
        const it = s.heads.find(x => x.key === key);
        if (!it) return bundle();
        const w = it.col ? s.locked[it.col] : 0;
        // 정렬 머리: 마크업에 aria-sort 가 있거나(바닐라) 안에 정렬 단추가 있다(React 는 작성자 prop 만 읽으므로 단추로 안다)
        const sortable = it.sortable || (!!it.col && s.sorts.some(x => x.col === it.col));
        const sort = !sortable ? null : it.col && it.col === s.sort.key ? s.sort.dir : "none";
        return bundle({ "aria-sort": sort }, {}, { "min-width": w ? `${w.toFixed(2)}px` : null });
      }
      case "sort": {
        const it = s.sorts.find(x => x.key === key);
        return it ? bundle({}, { click: () => send({ type: "sort-click", col: it.col }) }) : bundle();
      }
      case "select-all": {
        const keys = pageKeys(s);
        const n = keys.filter(k => s.selected.includes(k)).length;
        return bundle({ checked: keys.length > 0 && n === keys.length, indeterminate: n > 0 && n < keys.length, disabled: keys.length === 0 }, {
          input: () => send({ type: "select-page" })
        });
      }
      case "row": {
        const it = s.rowItems.find(x => x.key === key);
        if (!it) return bundle();
        const sel = s.selected.includes(it.row);
        const open = openable(s, it);
        const active = open ? activeRow(s) : null;
        return bundle({
          "aria-selected": sel ? "true" : null, "data-selected": flag(sel),
          "aria-current": s.current !== null && it.row === s.current ? "true" : null,
          tabindex: open ? (active && active.key === it.key ? 0 : -1) : undefined
        }, {
          click: (_ev, info) => { if (!info.interactive) send({ type: "row-open", item: it.key }); },
          focusin: () => send({ type: "row-focus", item: it.key }),
          keydown: (ev, info) => {
            if (!info.self || !open) return;
            if (ev.key === "Enter") { ev.preventDefault(); send({ type: "row-open", item: it.key }); return; }
            if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(ev.key || "") || ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
            ev.preventDefault();
            send({ type: "row-move", item: it.key, key: ev.key });
          }
        });
      }
      case "select": {
        const it = s.selects.find(x => x.key === key);
        // 아직 읽지 않은 칸도 checked 와 (빈) 듣개를 준다(React 가 처음부터 제어되는 칸으로 그린다. 읽으면 그 행의 값으로 바뀐다)
        if (!it) return bundle({ checked: false }, { input: () => {} });
        return bundle({ checked: s.selected.includes(it.row) }, { input: () => send({ type: "select-row", row: it.row }) });
      }
      case "expand": {
        const it = s.expands.find(x => x.key === key);
        if (!it) return bundle();
        const on = s.expanded.includes(it.row);
        return bundle({ "aria-expanded": ariaBool(on), "data-expanded": flag(on) }, { click: () => send({ type: "expand", row: it.row }) });
      }
      case "page": {
        const it = s.pages.find(x => x.key === key);
        return it ? bundle({}, { click: () => send({ type: "pg", pg: it.pg }) }) : bundle();
      }
      case "size":
        return bundle({ value: String(s.size) }, { input: (_ev, info) => send({ type: "size", value: info.value }) });
      default:
        return bundle();
    }
  }

  /**
   * @param {State} s
   * @param {string} part
   * @returns {Array<VNode | string> | undefined}
   */
  function children(s, part) {
    return part === "count" ? [fmt(s.selected.length)] : undefined;
  }

  const machine = createMachine({
    initial,
    transition: /** @type {any} */ ((/** @type {State} */ s, /** @type {MachineEvent} */ e, /** @type {Effect[]} */ fx) => { const n = step(s, e, fx); return n.selected.length && !n.bulkEver ? { ...n, bulkEver: true } : n; }),
    props: /** @type {any} */ (props),
    children: /** @type {any} */ (children),
    controls: datatable.controls,
    // 그리기·앱이 주는 자료와 타이머가 되부르는 사건은 사용자 조작이 아니다(제어 값 관문을 지나지 않는다)
    facts: ["connect", "say", "announce", "navigate", "rows", "sync", "hidden", "loading", "current", "refresh", "clear-selection", "lock-at", "lock-body", "lock-cols", "lock-resize", "relock"],
    after: (prev, next, send) => { if (next.viewSeq !== prev.viewSeq) send({ type: "$view" }); },
    /** @param {(e: MachineEvent) => void} send @param {() => State} get */
    api: (send, get) => /** @satisfies {DatatableApi} */ ({
      /** 행 자료를 통째로 바꾼다(불러오는 중을 푼다). 서버 모드는 opts.total·page, 알림을 끄려면 announce: false. opts.id(요청 사건의 detail.id)를 주면 마지막 요청의 응답만 받는다 */
      setRows: (/** @type {ReadonlyArray<{ key: string | number, cells?: Record<string, unknown> }>} */ rows, /** @type {{ total?: number, page?: number, announce?: boolean, id?: number }=} */ opts) => send({ type: "rows", rows, opts }),
      /** 이 응답 id(요청 사건의 detail.id)가 마지막 요청의 것인가. setRows 가 받을지 미리 본다(그리기·앱이 옛 응답의 행을 들이지 않게) */
      isLatest: (/** @type {number | null | undefined} */ id) => latest(/** @type {State} */ (get()), id),
      /** 그리기가 처음 붙을 때 자료와 이어받을 상태를 넘긴다 */
      sync: (/** @type {{ rows?: ReadonlyArray<{ key: string | number, cells?: Record<string, unknown> }>, hidden?: readonly string[], loading?: boolean, total?: number, page?: number, selected?: readonly string[], expanded?: readonly string[], current?: string | null }} */ data) => send({ type: "sync", data }),
      /** 숨긴 열(검색에서 뺀다) */
      setHidden: (/** @type {readonly string[]} */ cols) => send({ type: "hidden", cols }),
      setLoading: (/** @type {boolean} */ on) => send({ type: "loading", on: !!on }),
      getSelection: () => /** @type {State} */ (get()).selected.slice(),
      clearSelection: () => send({ type: "clear-selection", user: false }),
      /** 상세가 열린 행을 표시한다(aria-current). 지우려면 null */
      setCurrent: (/** @type {string | null} */ key) => send({ type: "current", key }),
      refresh: () => send({ type: "refresh" }),
      /** 칸 폭이 바뀐 뒤(글꼴을 다 받은 뒤 등) 잠근 열 폭을 풀고 다시 잰다 */
      relock: () => send({ type: "relock" }),
      announce: (/** @type {string} */ text) => send({ type: "announce", text })
    }),
    onConnect: send => { send({ type: "connect" }); return () => {}; }
  });
  return machine;
}

/* ── 연결 층이 읽은 항목을 코어의 꼴로 ── */
/** @param {ItemData[] | undefined} list @returns {readonly HeadItem[]} */
function headsOf(list) {
  return Object.freeze((list || []).map(i => ({ key: i.key, col: String(i.col ?? ""), type: String(i.type ?? ""), label: clean(i.label), dir: String(i.dir ?? "none"), sortable: i.sortable !== false })));
}
/** @param {ItemData[] | undefined} list @returns {readonly SortItem[]} */
function sortsOf(list) { return Object.freeze((list || []).map(i => ({ key: i.key, col: String(i.col ?? "") }))); }
/** @param {ItemData[] | undefined} list @returns {readonly FilterItem[]} */
function filtersOf(list) { return Object.freeze((list || []).map(i => ({ key: i.key, col: String(i.col ?? ""), value: String(i.value ?? ""), pressed: !!i.pressed }))); }
/** @param {ItemData[] | undefined} list @returns {readonly RowItem[]} */
function rowItemsOf(list) { return Object.freeze((list || []).map(i => ({ key: i.key, row: String(i.row ?? ""), href: String(i.href ?? ""), open: !!i.open }))); }
/** @param {ItemData[] | undefined} list @returns {readonly RowPartItem[]} */
function rowPartsOf(list) { return Object.freeze((list || []).map(i => ({ key: i.key, row: String(i.row ?? "") }))); }
/** @param {ItemData[] | undefined} list @returns {readonly PageItem[]} */
function pagesOf(list) { return Object.freeze((list || []).map(i => ({ key: i.key, pg: String(i.pg ?? "") }))); }
/** @param {ItemData[] | undefined} list @returns {readonly ActionItem[]} */
function actionsOf(list) { return Object.freeze((list || []).map(i => ({ key: i.key, action: String(i.action ?? "") }))); }
