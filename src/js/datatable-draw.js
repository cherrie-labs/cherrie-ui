/* DataTable 그리기 — 헤드리스 코어(datatable)가 낸 상태대로 표의 행·발·빈 행·불러오는 중 행을 그린다.
   정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키보드 이동은 코어가 맡는다. 코어가 상태를 바꿀 때마다 cherrie-datatable:view 를 내면
   이 파일이 그 차례(keys)대로 tbody 의 행을 다시 놓는다. 행 자료(열마다 글자·정렬값)는 처음 붙을 때와 setRows 마다 코어에 넘긴다.
   묶음(components/bundle.js, dist/)에는 싣지 않는다(scripts/js_sources.py 의 HEADLESS_DRAW). 헤드리스 시험 서버와 React 시범만 싣는다.
   옛 스크립트(datatable.js)를 지우는 전환 PR 에서 묶음에 들어간다.
   좁은 폭 자리(data-narrow·data-label·data-empty), 짧은 열 폭 잠금, 펼친 하위 표의 열 맞추기, 정렬 단추 만들기, 행 높이 탭, 「한 줄」의 보조 줄 title,
   열 보이기 메뉴는 옛 스크립트와 같은 규칙이다. */

/** 코어가 낸 cherrie-datatable:view 의 detail
 * @typedef {{
 *   ready?: boolean, keys: string[], order: string[], from: number, to: number, total: number, page: number, pages: number, size: number,
 *   loading: boolean, q: string, expanded: string[], selected: string[], current: string | null, part: "all" | "foot", reason: string
 * }} DataTableView
 */
/** 칸 하나의 보이는 글자와 정렬·거르기 값 @typedef {{ text: string, value: string }} DrawCell */
/** 그리기가 읽어 둔 행 @typedef {{ key: string, el: HTMLTableRowElement, cells: Record<string, DrawCell>, detail: HTMLTableRowElement | null, index: number }} DrawRow */
/** setRows 의 선택 칸(서버 모드). id 는 요청 사건의 detail.id: 주면 마지막 요청의 응답만 받는다 @typedef {{ total?: number | null, page?: number | null, announce?: boolean, id?: number | null }} SetRowsOptions */
/** 코어에 넘기는 자료와 이어받을 상태 @typedef {{ rows: { key: string, cells: Record<string, DrawCell> }[], hidden: string[], page?: number, loading?: boolean, selected?: string[], expanded?: string[], current?: string | null, total?: number }} SyncData */
/** 코어가 붙기 전에 받아 둔 값 @typedef {{ loading: boolean | undefined, current: string | null | undefined, total: number | undefined, page: number | undefined, say: string }} Pending */
/**
 * 헤드리스 코어 datatable 의 API(연결 층이 CherrieHeadless.get 으로 내놓는다)
 * @typedef {{
 *   sync(data: SyncData): void, setRows(rows: SyncData["rows"], opts?: SetRowsOptions): void, isLatest(id: unknown): boolean, setHidden(cols: string[]): void,
 *   setLoading(on: unknown): void, getSelection(): string[], clearSelection(): void, setCurrent(key: unknown): void,
 *   refresh(): void, announce(text: string): void
 * }} DataTableCore
 */
/** 표 하나의 그리기 @typedef {{ onView(v: DataTableView): void, setRows(html: string, opts?: SetRowsOptions | null): void, setLoading(on: unknown): void, getSelection(): string[], clearSelection(): void, setCurrent(key: unknown): void, refresh(): void }} DataTableDraw */
/** 공개 API Cherrie.datatable @typedef {{ setRows(el: string | Element, html: string, opts?: SetRowsOptions | null): void, setLoading(el: string | Element, on: unknown): void, getSelection(el: string | Element): string[], clearSelection(el: string | Element): void, setCurrent(el: string | Element, key: unknown): void, refresh(el: string | Element): void }} DataTableApi */
/** 이 파일이 쓰는 전역 Cherrie(00-core.js)의 부분 @typedef {{ focus: { selector: string }, byId(idOrEl: string | Element | null): HTMLElement | null, datatable: DataTableApi }} CherrieGlobal */
/** 헤드리스 연결 층 전역의 부분 @typedef {{ get?(el: Element): Partial<DataTableCore> | null | undefined }} CherrieHeadlessGlobal */

(() => {
  // 00-core.js 의 전역 Cherrie(window.Cherrie 와 같은 객체). 타입 검사가 전역 선언을 모르므로 이름을 이 안에서 다시 묶는다
  const Cherrie = /** @type {CherrieGlobal} */ (/** @type {{ Cherrie: unknown }} */ (/** @type {unknown} */ (window)).Cherrie);
  const CHEV_L = '<i class="cherrie-icon" data-icon="caret-left"></i>';
  const CHEV_R = '<i class="cherrie-icon" data-icon="caret-right"></i>';
  const SEARCH = '<i class="cherrie-icon" data-icon="magnifying-glass"></i>';
  const INBOX = '<i class="cherrie-icon" data-icon="tray"></i>';
  /** @type {Record<string, string[]>} */
  const ROW_HEIGHT = { single: ["cherrie-table--compact", "cherrie-table--single"], comfortable: ["cherrie-table--comfortable"] };
  /** @type {Record<string, string>} */
  const LEGACY_ROW_HEIGHT = { compact: "single" };
  /** @type {readonly (string | null)[]} */
  const ROW_VALUES = ["single", "default", "comfortable"];
  /** @type {readonly (string | null)[]} */
  const NARROW = ["title", "end", "meta", "hide"];
  const EMPTY = /^[\s—–\-]*$/;
  /** @type {WeakMap<Element, DataTableDraw | null>} */
  const draws = new WeakMap();

  const fmt = (/** @type {number} */ n) => n.toLocaleString("en-US");
  /** @param {string | null} v @param {number} d */
  const num = (v, d) => { const n = parseInt(/** @type {string} */ (v), 10); return isNaN(n) ? d : n; };
  const clean = (/** @type {unknown} */ s) => String(s).replace(/\s+/g, " ").trim();
  /** @param {ParentNode} el @param {string} sel */
  const q1 = (el, sel) => /** @type {HTMLElement | null} */ (el.querySelector(sel));

  /** @param {Element} tab @returns {string | null} */
  function migrateRowTab(tab) {
    if (tab.hasAttribute("data-density")) {
      if (!tab.hasAttribute("data-rows")) tab.setAttribute("data-rows", /** @type {string} */ (tab.getAttribute("data-density")));
      tab.removeAttribute("data-density");
    }
    const v = tab.getAttribute("data-rows");
    if (LEGACY_ROW_HEIGHT[/** @type {string} */ (v)]) tab.setAttribute("data-rows", LEGACY_ROW_HEIGHT[/** @type {string} */ (v)]);
    else if (ROW_VALUES.indexOf(v) < 0 && window.console) console.warn(`Cherrie.DataTable: 행 높이 탭의 data-rows="${v}" 는 모르는 값이다. single·default·comfortable 중 하나를 쓴다`);
    return tab.getAttribute("data-rows");
  }

  /** @param {number} total @param {number} page @returns {(number | null)[]} */
  function pageItems(total, page) {
    if (total <= 7) {
      /** @type {number[]} */
      const all = [];
      for (let i = 1; i <= total; i++) all.push(i);
      return all;
    }
    /** @type {Record<number, boolean>} */
    const keep = {};
    [1, total, page - 1, page, page + 1].forEach(p => { if (p >= 1 && p <= total) keep[p] = true; });
    if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
    if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
    /** @type {(number | null)[]} */
    const out = [];
    let last = 0;
    Object.keys(keep).map(Number).sort((a, b) => a - b).forEach(p => {
      if (p - last > 1) out.push(null);
      out.push(p);
      last = p;
    });
    return out;
  }

  /** 헤드리스 코어의 API. 아직 붙지 않았으면 null @param {Element} root @returns {DataTableCore | null} */
  function coreOf(root) {
    const H = /** @type {{ CherrieHeadless?: CherrieHeadlessGlobal }} */ (/** @type {unknown} */ (window)).CherrieHeadless;
    const api = H && H.get ? H.get(root) : null;
    return api && api.sync ? /** @type {DataTableCore} */ (api) : null;
  }

  /** @param {HTMLElement} root @returns {DataTableDraw | null} */
  function create(root) {
    // 없으면 아래에서 바로 돌아간다(안쪽 함수가 쓰는 table 은 늘 있다)
    const table = /** @type {HTMLTableElement} */ (q1(root, "table.cherrie-table"));
    if (!table) return null;
    const thead = /** @type {HTMLTableSectionElement} */ (table.tHead || q1(table, "thead"));
    const tbody = /** @type {HTMLTableSectionElement} */ (table.tBodies[0] || q1(table, "tbody"));
    const wrap = table.closest(".cherrie-table-wrap");
    const pagerEl = q1(root, "[data-dt=pagination]");
    const rangeEl = q1(root, "[data-dt=range]");
    const server = root.getAttribute("data-mode") === "server";
    /** @type {{ rows: DrawRow[], map: Record<string, DrawRow>, hiddenCols: Set<string>, view: DataTableView | null, pending: Pending, locked: Record<string, number>, lockedAt: number, fontWait: boolean }} */
    const d = {
      rows: [], map: {}, hiddenCols: new Set(),
      view: null, pending: { loading: undefined, current: undefined, total: undefined, page: undefined, say: "" },
      locked: {}, lockedAt: 0, fontWait: false
    };

    const ths = () => /** @type {HTMLTableCellElement[]} */ (Array.prototype.slice.call(thead.querySelectorAll("th")));
    const visibleCols = () => ths().filter(th => !th.hidden).length;

    /* ── 좁은 폭 배치 ── */
    const stackLayout = root.getAttribute("data-narrow-layout") !== "scroll" && !root.classList.contains("cherrie-datatable--scroll");
    if (stackLayout) {
      table.classList.add("cherrie-table--stack");
      if (wrap) wrap.classList.add("cherrie-table-wrap--stack");
    } else {
      root.classList.add("cherrie-datatable--scroll");
    }
    const narrowRoles = (() => {
      const list = ths();
      const hasTitle = list.some(th => th.getAttribute("data-narrow") === "title");
      const titleAt = hasTitle ? -1 : list.findIndex(th => th.hasAttribute("data-col") && !th.classList.contains("cherrie-table__num") && !th.hasAttribute("data-narrow"));
      return list.map((th, i) => {
        const given = th.getAttribute("data-narrow");
        if (NARROW.includes(given)) return given;
        if (th.classList.contains("cherrie-table__select")) return null;
        if (i === titleAt) return "title";
        if (th.classList.contains("cherrie-table__actions") || !th.hasAttribute("data-col")) return "end";
        return "meta";
      });
    })();
    const narrowLabels = ths().map(th => {
      if (!th.classList.contains("cherrie-table__num") || !th.hasAttribute("data-col")) return "";
      if (th.hasAttribute("data-label")) return /** @type {string} */ (th.getAttribute("data-label"));
      return (th.textContent || "").replace(/\s+/g, " ").trim();
    });
    /** @param {HTMLTableRowElement} tr */
    function applyNarrow(tr) {
      Array.prototype.forEach.call(tr.cells, (/** @type {HTMLTableCellElement} */ cell, /** @type {number} */ i) => {
        if (narrowRoles[i] && !cell.hasAttribute("data-narrow")) cell.setAttribute("data-narrow", narrowRoles[i]);
        if (narrowLabels[i] && cell.getAttribute("data-narrow") === "meta" && !cell.hasAttribute("data-label")) cell.setAttribute("data-label", narrowLabels[i]);
        if (cell.getAttribute("data-narrow") === "meta" && !cell.querySelector("img, svg, .cherrie-icon, input, button")) {
          if (EMPTY.test(cell.textContent || "")) cell.setAttribute("data-empty", ""); else cell.removeAttribute("data-empty");
        }
      });
    }

    /* ── 읽어 들이기 ── */
    /** @param {ArrayLike<HTMLTableRowElement>} trs */
    function ingest(trs) {
      /** @type {DrawRow[]} */
      const rows = [];
      /** @type {Record<string, DrawRow>} */
      const map = {};
      /** @type {HTMLTableRowElement[]} */
      const details = [];
      const shortCols = new Set(Array.prototype.map.call(thead ? thead.querySelectorAll('th[data-col][data-type="number"], th[data-col][data-type="date"]') : [], (/** @type {Element} */ th) => th.getAttribute("data-col")));
      Array.prototype.forEach.call(trs, (/** @type {HTMLTableRowElement} */ tr) => {
        if (tr.classList.contains("cherrie-table__detail")) { details.push(tr); return; }
        const key = tr.getAttribute("data-key");
        if (key == null) return;
        /** @type {Record<string, DrawCell>} */
        const cells = {};
        Array.prototype.forEach.call(tr.querySelectorAll("td[data-col]"), (/** @type {HTMLTableCellElement} */ td) => {
          const text = clean(td.textContent);
          if (shortCols.has(td.getAttribute("data-col"))) td.classList.add("cherrie-table__nowrap");
          cells[/** @type {string} */ (td.getAttribute("data-col"))] = { text, value: td.hasAttribute("data-value") ? /** @type {string} */ (td.getAttribute("data-value")) : text };
        });
        const row = { key, el: tr, cells, detail: null, index: rows.length };
        rows.push(row);
        map[key] = row;
      });
      details.forEach(dt => {
        const r = map[/** @type {string} */ (dt.getAttribute("data-detail-for"))];
        if (r) r.detail = dt;
      });
      d.rows = rows;
      d.map = map;
    }
    const rowData = () => d.rows.map(r => ({ key: r.key, cells: r.cells }));

    /* ── 포커스 보존 ── */
    function captureFocus() {
      const a = document.activeElement;
      if (!a || a === document.body || !root.contains(a)) return () => {};
      const pg = a.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg)) {
        const k = pg.getAttribute("data-pg");
        return () => {
          const t = q1(pagerEl, `[data-pg="${k}"]:not(:disabled)`) || q1(pagerEl, '[aria-current="page"]') || q1(pagerEl, "button:not(:disabled)");
          if (t) t.focus();
        };
      }
      const tr = a.closest("tbody tr");
      if (tr && tbody.contains(tr)) {
        const key = tr.getAttribute("data-key") || tr.getAttribute("data-detail-for");
        const idx = a === tr ? -1 : Array.prototype.indexOf.call(tr.querySelectorAll(Cherrie.focus.selector), a);
        return () => {
          const row = d.map[/** @type {string} */ (key)];
          if (!row || !tbody.contains(row.el)) return;
          const t = idx < 0 ? row.el : /** @type {HTMLElement | undefined} */ (row.el.querySelectorAll(Cherrie.focus.selector)[idx]);
          if (t) t.focus();
        };
      }
      return () => {};
    }

    /* ── 그리기 ── */
    function skeletonRow() {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__loading";
      tr.setAttribute("aria-hidden", "true");
      ths().forEach((th, i) => {
        const td = document.createElement("td");
        td.setAttribute("data-narrow", narrowRoles[i] || "hide");
        if (th.hidden) td.hidden = true;
        if (th.classList.contains("cherrie-table__num")) td.className = "cherrie-table__num";
        if (th.hasAttribute("data-col")) td.innerHTML = '<span class="cherrie-skeleton cherrie-skeleton--text"></span>';
        tr.appendChild(td);
      });
      return tr;
    }

    /** @param {string} q */
    function emptyRow(q) {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__empty";
      const td = document.createElement("td");
      td.colSpan = Math.max(1, visibleCols());
      const searching = !!q;
      td.innerHTML = `<div class="cherrie-empty cherrie-empty--compact"><span class="cherrie-empty__mark">${searching ? SEARCH : INBOX}</span><p class="cherrie-empty__title"></p><p class="cherrie-empty__text"></p></div>`;
      const title = /** @type {HTMLElement} */ (q1(td, ".cherrie-empty__title")), text = /** @type {HTMLElement} */ (q1(td, ".cherrie-empty__text"));
      if (searching) {
        title.textContent = `‘${q}’와 맞는 항목이 없습니다`;
        text.textContent = "철자를 확인하거나 다른 낱말로 찾아 보세요.";
        const actions = document.createElement("div");
        actions.className = "cherrie-empty__actions";
        actions.innerHTML = '<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-dt="clear-search">검색 지우기</button>';
        /** @type {HTMLElement} */ (q1(td, ".cherrie-empty")).appendChild(actions);
      } else {
        title.textContent = "표시할 항목이 없습니다";
        text.textContent = "조건을 바꾸거나 새 항목을 추가해 보세요.";
      }
      tr.appendChild(td);
      return tr;
    }

    /** @param {Element} scope */
    function applyHidden(scope) {
      d.hiddenCols.forEach(k => {
        Array.prototype.forEach.call(scope.querySelectorAll(`[data-col="${k}"]`), (/** @type {HTMLElement} */ c) => { c.hidden = true; });
      });
    }
    /** @param {Element} tr */
    function openable(tr) { return tr.hasAttribute("data-href") || tr.hasAttribute("data-open") || root.hasAttribute("data-row-open"); }
    /* 행 모양만 맞춘다. aria-selected·aria-current·tabindex·체크 상자·aria-expanded 는 코어가 단다 */
    /** @param {DrawRow} row */
    function syncRow(row) {
      const tr = row.el;
      if (openable(tr)) {
        tr.classList.add("cherrie-table__row--interactive");
        if (!tr.hasAttribute("tabindex")) tr.tabIndex = -1;
      }
      applyNarrow(tr);
    }
    /** @param {HTMLTableRowElement} dt */
    function applyDetailSpan(dt) {
      const td = /** @type {HTMLTableCellElement | null} */ (q1(dt, "td"));
      if (td) td.colSpan = Math.max(1, visibleCols());
    }

    /** @param {DataTableView} v */
    function pageCount(v) { return Math.max(1, Math.ceil(v.total / v.size)); }

    /** @param {DataTableView} v */
    function updateFoot(v) {
      const total = v.total, pages = pageCount(v);
      if (rangeEl) {
        if (!total) rangeEl.textContent = "0건";
        else {
          const from = (v.page - 1) * v.size + 1, to = Math.min(v.page * v.size, total);
          rangeEl.textContent = `${fmt(from)}–${fmt(to)} / ${fmt(total)}건`;
        }
      }
      if (pagerEl) {
        const prev = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="prev"${v.page <= 1 ? " disabled" : ""}>${CHEV_L}이전</button>`;
        const next = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="next"${v.page >= pages ? " disabled" : ""}>다음${CHEV_R}</button>`;
        const items = pageItems(pages, v.page).map(p => {
          if (p === null) return '<li><span class="cherrie-pagination__gap" aria-hidden="true">…</span></li>';
          return `<li><button type="button" class="cherrie-pagination__page" data-pg="${p}" aria-label="${p}쪽"${p === v.page ? ' aria-current="page"' : ""}>${p}</button></li>`;
        }).join("");
        const position = `<span class="cherrie-pagination__summary cherrie-pagination__position"><span class="cherrie-sr-only">${pages}쪽 중 </span>${v.page}<span aria-hidden="true"> / ${fmt(pages)}</span><span class="cherrie-sr-only">쪽</span></span>`;
        pagerEl.innerHTML = `${prev}<ul class="cherrie-pagination__list">${items}</ul>${position}${next}`;
        pagerEl.hidden = pages <= 1;
      }
    }

    /** @param {DataTableView} v */
    function render(v) {
      const restore = captureFocus();
      // 서버 모드의 쪽 넘김만 다시 그릴 때: 쪽을 옮긴 때만 초점을 되살린다(정렬·쪽당 개수는 옛 스크립트도 되살리지 않았다)
      if (v.part === "foot") { updateFoot(v); if (v.reason === "page") restore(); scrollBack(v); return; }
      /** @type {HTMLTableRowElement[]} */
      const nodes = [];
      const expanded = new Set(v.expanded);
      const pageRows = v.keys.map(k => d.map[k]).filter(Boolean);
      if (v.loading) {
        const n = Math.min(v.size, 10);
        for (let i = 0; i < n; i++) nodes.push(skeletonRow());
      } else if (!pageRows.length) {
        nodes.push(emptyRow(v.q));
      } else {
        pageRows.forEach(row => {
          syncRow(row);
          applyHidden(row.el);
          nodes.push(row.el);
          if (row.detail && expanded.has(row.key)) { applyDetailSpan(row.detail); nodes.push(row.detail); }
        });
      }
      while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
      const frag = document.createDocumentFragment();
      nodes.forEach(n2 => { frag.appendChild(n2); });
      tbody.appendChild(frag);
      if (v.loading) tbody.setAttribute("aria-busy", "true"); else tbody.removeAttribute("aria-busy");
      ths().forEach(th => { th.hidden = d.hiddenCols.has(/** @type {string} */ (th.getAttribute("data-col"))); });
      updateFoot(v);
      syncAllDetails();
      if (!v.loading && pageRows.length) lockShortCols();
      syncSubTitles();
      restore();
      scrollBack(v);
    }
    /* 쪽을 넘기면 표 감싸개를 맨 위로 */
    /** @param {DataTableView} v */
    function scrollBack(v) { if (v.reason === "page" && wrap) wrap.scrollTop = 0; }

    /* 펼치기만 바뀌었으면 상세 행만 넣고 뺀다(옛 스크립트도 표를 다시 그리지 않았다) */
    /** @param {DataTableView} v */
    function renderExpand(v) {
      const expanded = new Set(v.expanded);
      v.keys.forEach(k => {
        const row = d.map[k];
        if (!row || !row.detail || !tbody.contains(row.el)) return;
        const open = expanded.has(k);
        if (open && row.detail.parentNode !== tbody) {
          applyDetailSpan(row.detail); applyHidden(row.detail);
          tbody.insertBefore(row.detail, row.el.nextSibling);
          syncDetailCols(row.detail);
        } else if (!open && row.detail.parentNode) row.detail.parentNode.removeChild(row.detail);
      });
    }

    function lockShortCols() {
      if (!q1(thead, "th.cherrie-table__primary") || getComputedStyle(table).display !== "table") return;
      if (document.fonts && document.fonts.status === "loading" && !d.fontWait) {
        d.fontWait = true;
        document.fonts.ready.then(() => { d.lockedAt = -1; if (d.view && !d.view.loading && !q1(tbody, ".cherrie-table__empty")) lockShortCols(); });
      }
      const at = table.parentElement ? table.parentElement.clientWidth : 0;
      if (at !== d.lockedAt) {
        Object.keys(d.locked).forEach(k => { delete d.locked[k]; });
        ths().forEach(th => { th.style.minWidth = ""; });
        d.lockedAt = at;
      }
      ths().forEach(th => {
        const k = th.getAttribute("data-col");
        if (!k || th.hidden || th.classList.contains("cherrie-table__primary")) return;
        const w = th.getBoundingClientRect().width;
        if (w > (d.locked[k] || 0) + 0.5) { d.locked[k] = w; th.style.minWidth = `${w.toFixed(2)}px`; }
      });
    }

    /** @param {HTMLTableRowElement} dt */
    function syncDetailCols(dt) {
      const inner = /** @type {HTMLTableElement | null} */ (q1(dt, ":scope > td > .cherrie-table"));
      if (!inner || !dt.isConnected) return;
      if (getComputedStyle(table).display !== "table") return;
      const headRow = (inner.tHead && inner.tHead.rows[0]) || inner.rows[0];
      if (!headRow) return;
      const outer = ths().filter(th => !th.hidden).map(th => th.getBoundingClientRect().width);
      const m = headRow.cells.length, n = outer.length;
      if (!m || m > n || outer.some(w => !w)) return;
      /** @type {number[]} */
      const widths = [];
      for (let i = 1; i < m; i++) widths.unshift(outer[n - i]);
      widths.unshift(outer.slice(0, n - m + 1).reduce((a, b) => a + b, 0));
      let cg = q1(inner, ":scope > colgroup[data-dt-sync]");
      if (!cg) {
        cg = document.createElement("colgroup");
        cg.setAttribute("data-dt-sync", "");
        inner.insertBefore(cg, inner.firstChild && /** @type {Element} */ (inner.firstChild).tagName === "CAPTION" ? inner.firstChild.nextSibling : inner.firstChild);
      }
      cg.innerHTML = widths.map(w => `<col style="width:${w.toFixed(2)}px">`).join("");
      let lead = 0;
      const row = /** @type {HTMLTableRowElement | null} */ (dt.previousElementSibling);
      const cell = row && /** @type {HTMLTableCellElement | undefined} */ (Array.prototype.filter.call(row.cells, (/** @type {HTMLTableCellElement} */ c) => !c.hidden)[n - m]);
      if (cell) {
        const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, { acceptNode: t => /** @type {string} */ (t.textContent).trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        const t = walker.nextNode();
        if (t) {
          const range = document.createRange(); range.selectNodeContents(t);
          const r = range.getClientRects()[0];
          const first = headRow.cells[0];
          const box = first ? parseFloat(getComputedStyle(first).paddingLeft) - (parseFloat(inner.style.getPropertyValue("--_indent")) || 0) : 0;
          if (r) lead = Math.max(0, r.left - cell.getBoundingClientRect().left - box);
        }
      }
      inner.style.setProperty("--_indent", `${(outer.slice(0, n - m).reduce((a, b) => a + b, 0) + lead).toFixed(2)}px`);
      inner.classList.add("cherrie-table--fixed");
      dt.setAttribute("data-dt-synced", "");
    }
    function syncAllDetails() {
      Array.prototype.forEach.call(tbody.querySelectorAll(":scope > tr.cherrie-table__detail"), syncDetailCols);
    }

    function upgradeSortHeads() {
      Array.prototype.forEach.call(thead.querySelectorAll("th[aria-sort]"), (/** @type {HTMLTableCellElement} */ th) => {
        if (q1(th, ".cherrie-table__sort")) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cherrie-table__sort";
        while (th.firstChild) btn.appendChild(th.firstChild);
        btn.insertAdjacentHTML("beforeend", ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>');
        th.appendChild(btn);
      });
    }

    /* ── 열 보이기 메뉴 ── */
    /** @param {Event} e */
    function onMenuSelect(e) {
      const trg = /** @type {Element} */ (e.target);
      if (!trg.hasAttribute || !trg.hasAttribute("data-dt-columns")) return;
      const item = /** @type {CustomEvent<{ item: Element }>} */ (e).detail.item, col = /** @type {string} */ (item.getAttribute("data-value"));
      const show = item.getAttribute("aria-checked") === "true";
      const api = coreOf(root);
      if (!show) {
        const left = ths().filter(th => th.hasAttribute("data-col") && !th.hidden && th.getAttribute("data-col") !== col);
        if (!left.length) { item.setAttribute("aria-checked", "true"); if (api) api.announce("열을 모두 숨길 수는 없습니다"); return; }
        d.hiddenCols.add(col);
      } else {
        d.hiddenCols.delete(col);
        d.rows.forEach(r => {
          Array.prototype.forEach.call(r.el.querySelectorAll(`[data-col="${col}"]`), (/** @type {HTMLElement} */ c) => { c.hidden = false; });
        });
      }
      if (api) {
        api.setHidden(Array.from(d.hiddenCols));
        api.announce(`${clean(item.textContent)} 열 ${show ? "보임" : "숨김"}`);
      }
    }

    /* ── 행 높이 탭 ── */
    /** @param {Event} e */
    function onRowHeight(e) {
      const tab = /** @type {CustomEvent<{ tab?: Element } | null>} */ (e).detail && /** @type {CustomEvent<{ tab?: Element }>} */ (e).detail.tab;
      if (!tab || !(tab.hasAttribute("data-rows") || tab.hasAttribute("data-density"))) return;
      setRowHeight(migrateRowTab(tab));
    }
    /** @param {string | null} r */
    function setRowHeight(r) {
      table.classList.remove("cherrie-table--compact", "cherrie-table--comfortable", "cherrie-table--single");
      if (ROW_HEIGHT[/** @type {string} */ (r)]) ROW_HEIGHT[/** @type {string} */ (r)].forEach(c => table.classList.add(c));
      syncSubTitles();
    }
    function syncSubTitles() {
      const single = table.classList.contains("cherrie-table--single");
      Array.prototype.forEach.call(tbody.querySelectorAll("td, th"), (/** @type {HTMLTableCellElement} */ cell) => {
        const subs = cell.querySelectorAll(".cherrie-table__sub");
        if (single && subs.length) {
          if (!cell.hasAttribute("data-dt-title")) cell.setAttribute("data-dt-title", cell.getAttribute("title") || "");
          cell.title = Array.prototype.map.call(subs, (/** @type {Element} */ s) => clean(s.textContent)).filter(Boolean).join(" · ");
        } else if (cell.hasAttribute("data-dt-title")) {
          const was = cell.getAttribute("data-dt-title");
          if (was) cell.title = was; else cell.removeAttribute("title");
          cell.removeAttribute("data-dt-title");
        }
      });
    }

    /* ── 코어와 잇기 ── */
    /* 코어에 자료와 이어받을 상태를 넘긴다. 문서에서 빠졌다 다시 붙은 표는 마지막 뷰의 쪽·불러오는 중·고른 행·펼친 행을 이어받는다 */
    function push() {
      const api = coreOf(root);
      if (!api) return;
      const was = d.view, p = d.pending;
      /** @type {SyncData} */
      const data = { rows: rowData(), hidden: Array.from(d.hiddenCols) };
      if (was) Object.assign(data, { page: was.page, loading: was.loading, selected: was.selected, expanded: was.expanded, current: was.current });
      if (p.loading !== undefined) data.loading = p.loading;
      if (p.page !== undefined) data.page = p.page;
      if (p.current !== undefined) data.current = p.current;
      if (server) data.total = p.total !== undefined ? p.total : was ? was.total : num(root.getAttribute("data-total"), d.rows.length);
      const say = p.say;
      d.pending = { loading: undefined, current: undefined, total: undefined, page: undefined, say: "" };
      api.sync(data);
      if (say) api.announce(say);
    }
    /** @param {DataTableView} v */
    function onView(v) {
      if (!v.ready) {
        // 코어가 막 붙었다. 연결 층이 API 를 내놓은 뒤(같은 작업 안)에 자료를 넘긴다
        if (coreOf(root)) push(); else queueMicrotask(push);
        return;
      }
      d.view = v;
      if (v.reason === "expand") renderExpand(v); else render(v);
    }

    /* ── 시작 ── */
    upgradeSortHeads();
    ingest(tbody.querySelectorAll("tr"));
    Array.prototype.forEach.call(root.querySelectorAll("[data-dt-columns]"), (/** @type {Element} */ trg) => {
      const menu = Cherrie.byId(trg.getAttribute("aria-controls"));
      if (!menu) return;
      Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemcheckbox"][aria-checked="false"]'), (/** @type {Element} */ it) => {
        if (it.getAttribute("data-value")) d.hiddenCols.add(/** @type {string} */ (it.getAttribute("data-value")));
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll("[role=tab][data-rows],[role=tab][data-density]"), migrateRowTab);
    const selTab = q1(root, "[role=tab][aria-selected=true][data-rows]");
    if (selTab) setRowHeight(selTab.getAttribute("data-rows"));
    root.addEventListener("cherrie-menu:select", onMenuSelect);
    root.addEventListener("cherrie-tabs:change", onRowHeight);
    const colRO = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
      if (d.lockedAt && table.parentElement && table.parentElement.clientWidth !== d.lockedAt && !(d.view && d.view.loading)) lockShortCols();
      syncAllDetails();
    }) : null;
    if (colRO) colRO.observe(table);

    return {
      onView,
      /** @param {string} html @param {SetRowsOptions | null} [opts] */
      setRows(html, opts) {
        opts ??= {};
        const api = coreOf(root);
        // 늦게 온 옛 응답(opts.id 가 마지막 요청이 아니다)은 행을 들이지 않는다. 코어도 버린다
        if (api && !api.isLatest(opts.id)) return;
        const t = document.createElement("template");
        t.innerHTML = html;
        ingest(t.content.querySelectorAll("tr"));
        if (api) { api.setRows(rowData(), opts); return; }
        // 코어가 붙기 전(쪽을 읽는 중에 부른 예시 스크립트): 붙을 때 넘긴다
        d.pending.loading = false;
        if (server) {
          d.pending.total = opts.total != null ? opts.total : d.rows.length;
          if (opts.page != null) d.pending.page = opts.page;
          if (opts.announce !== false) d.pending.say = `${fmt(d.pending.total)}건`;
        }
      },
      /** @param {unknown} on */
      setLoading(on) {
        const api = coreOf(root);
        if (api) { api.setLoading(on); return; }
        d.pending.loading = !!on;
        if (on) d.pending.say = "불러오는 중입니다";
      },
      getSelection() { const api = coreOf(root); return api ? api.getSelection() : []; },
      clearSelection() { const api = coreOf(root); if (api) api.clearSelection(); },
      /** @param {unknown} key */
      setCurrent(key) { const api = coreOf(root); if (api) api.setCurrent(key); else d.pending.current = key == null ? null : String(key); },
      refresh() { const api = coreOf(root); if (api) api.refresh(); }
    };
  }

  /** 그 표의 그리기. 처음 부르면 만든다(코어의 첫 뷰나 API 가 먼저 오는 쪽) */
  /** @param {string | Element | null} idOrEl @returns {DataTableDraw | null} */
  function drawOf(idOrEl) {
    const root = Cherrie.byId(idOrEl);
    if (!root) return null;
    if (!draws.has(root)) draws.set(root, create(root));
    return /** @type {DataTableDraw | null} */ (draws.get(root));
  }

  document.addEventListener("cherrie-datatable:view", e => {
    const dr = drawOf(/** @type {Element | null} */ (e.target));
    if (dr) dr.onView(/** @type {DataTableView} */ (/** @type {CustomEvent<DataTableView | null>} */ (e).detail || {}));
  });

  /* 옛 스크립트(datatable.js)와는 한 묶음에 싣지 않는다(scripts/js_sources.py). 둘이 함께 있으면 나중 파일의 API 가 남는다 */
  Cherrie.datatable = {
    setRows(el, html, opts) { const dr = drawOf(el); if (dr) dr.setRows(html, opts); },
    setLoading(el, on) { const dr = drawOf(el); if (dr) dr.setLoading(on); },
    getSelection(el) { const dr = drawOf(el); return dr ? dr.getSelection() : []; },
    clearSelection(el) { const dr = drawOf(el); if (dr) dr.clearSelection(); },
    setCurrent(el, key) { const dr = drawOf(el); if (dr) dr.setCurrent(key); },
    refresh(el) { const dr = drawOf(el); if (dr) dr.refresh(); }
  };
})();
