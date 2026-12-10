/* DataTable 그리기 — 헤드리스 코어(datatable)가 낸 상태대로 표의 행·발·빈 행·불러오는 중 행을 그린다.
   정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키보드 이동은 코어가 맡는다. 코어가 상태를 바꿀 때마다 cherrie-datatable:view 를 내면
   이 파일이 그 차례(keys)대로 tbody 의 행을 다시 놓는다. 행 자료(열마다 글자·정렬값)는 처음 붙을 때와 setRows 마다 코어에 넘긴다.
   옛 스크립트(datatable.js)가 있는 묶음에서는 아무것도 하지 않는다: 코어가 없으면 view 사건이 오지 않고, Cherrie.datatable 은 옛 스크립트가 덮는다.
   좁은 폭 자리(data-narrow·data-label·data-empty), 짧은 열 폭 잠금, 펼친 하위 표의 열 맞추기, 정렬 단추 만들기, 행 높이 탭, 「한 줄」의 보조 줄 title,
   열 보이기 메뉴는 옛 스크립트와 같은 규칙이다. */
(() => {
  const CHEV_L = '<i class="cherrie-icon" data-icon="caret-left"></i>';
  const CHEV_R = '<i class="cherrie-icon" data-icon="caret-right"></i>';
  const SEARCH = '<i class="cherrie-icon" data-icon="magnifying-glass"></i>';
  const INBOX = '<i class="cherrie-icon" data-icon="tray"></i>';
  const ROW_HEIGHT = { single: ["cherrie-table--compact", "cherrie-table--single"], comfortable: ["cherrie-table--comfortable"] };
  const LEGACY_ROW_HEIGHT = { compact: "single" };
  const ROW_VALUES = ["single", "default", "comfortable"];
  const NARROW = ["title", "end", "meta", "hide"];
  const EMPTY = /^[\s—–\-]*$/;
  const draws = new WeakMap();

  const fmt = n => n.toLocaleString("en-US");
  const num = (v, d) => { const n = parseInt(v, 10); return isNaN(n) ? d : n; };
  const clean = s => String(s).replace(/\s+/g, " ").trim();
  const q1 = (el, sel) => el.querySelector(sel);

  function migrateRowTab(tab) {
    if (tab.hasAttribute("data-density")) {
      if (!tab.hasAttribute("data-rows")) tab.setAttribute("data-rows", tab.getAttribute("data-density"));
      tab.removeAttribute("data-density");
    }
    const v = tab.getAttribute("data-rows");
    if (LEGACY_ROW_HEIGHT[v]) tab.setAttribute("data-rows", LEGACY_ROW_HEIGHT[v]);
    else if (ROW_VALUES.indexOf(v) < 0 && window.console) console.warn(`Cherrie.DataTable: 행 높이 탭의 data-rows="${v}" 는 모르는 값이다. single·default·comfortable 중 하나를 쓴다`);
    return tab.getAttribute("data-rows");
  }

  function pageItems(total, page) {
    if (total <= 7) {
      const all = [];
      for (let i = 1; i <= total; i++) all.push(i);
      return all;
    }
    const keep = {};
    [1, total, page - 1, page, page + 1].forEach(p => { if (p >= 1 && p <= total) keep[p] = true; });
    if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
    if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
    const out = [];
    let last = 0;
    Object.keys(keep).map(Number).sort((a, b) => a - b).forEach(p => {
      if (p - last > 1) out.push(null);
      out.push(p);
      last = p;
    });
    return out;
  }

  /** 헤드리스 코어의 API. 아직 붙지 않았으면 null */
  function coreOf(root) {
    const H = window.CherrieHeadless;
    const api = H && H.get ? H.get(root) : null;
    return api && api.sync ? api : null;
  }

  function create(root) {
    const table = q1(root, "table.cherrie-table");
    if (!table) return null;
    const thead = table.tHead || q1(table, "thead");
    const tbody = table.tBodies[0] || q1(table, "tbody");
    const wrap = table.closest(".cherrie-table-wrap");
    const pagerEl = q1(root, "[data-dt=pagination]");
    const rangeEl = q1(root, "[data-dt=range]");
    const server = root.getAttribute("data-mode") === "server";
    const d = {
      rows: [], map: {}, hiddenCols: new Set(),
      view: null, pending: { loading: undefined, current: undefined, total: undefined, page: undefined, say: "" },
      locked: {}, lockedAt: 0, fontWait: false
    };

    const ths = () => Array.prototype.slice.call(thead.querySelectorAll("th"));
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
      if (th.hasAttribute("data-label")) return th.getAttribute("data-label");
      return (th.textContent || "").replace(/\s+/g, " ").trim();
    });
    function applyNarrow(tr) {
      Array.prototype.forEach.call(tr.cells, (cell, i) => {
        if (narrowRoles[i] && !cell.hasAttribute("data-narrow")) cell.setAttribute("data-narrow", narrowRoles[i]);
        if (narrowLabels[i] && cell.getAttribute("data-narrow") === "meta" && !cell.hasAttribute("data-label")) cell.setAttribute("data-label", narrowLabels[i]);
        if (cell.getAttribute("data-narrow") === "meta" && !cell.querySelector("img, svg, .cherrie-icon, input, button")) {
          if (EMPTY.test(cell.textContent || "")) cell.setAttribute("data-empty", ""); else cell.removeAttribute("data-empty");
        }
      });
    }

    /* ── 읽어 들이기 ── */
    function ingest(trs) {
      const rows = [], map = {}, details = [];
      const shortCols = new Set(Array.prototype.map.call(thead ? thead.querySelectorAll('th[data-col][data-type="number"], th[data-col][data-type="date"]') : [], th => th.getAttribute("data-col")));
      Array.prototype.forEach.call(trs, tr => {
        if (tr.classList.contains("cherrie-table__detail")) { details.push(tr); return; }
        const key = tr.getAttribute("data-key");
        if (key == null) return;
        const cells = {};
        Array.prototype.forEach.call(tr.querySelectorAll("td[data-col]"), td => {
          const text = clean(td.textContent);
          if (shortCols.has(td.getAttribute("data-col"))) td.classList.add("cherrie-table__nowrap");
          cells[td.getAttribute("data-col")] = { text, value: td.hasAttribute("data-value") ? td.getAttribute("data-value") : text };
        });
        const row = { key, el: tr, cells, detail: null, index: rows.length };
        rows.push(row);
        map[key] = row;
      });
      details.forEach(dt => {
        const r = map[dt.getAttribute("data-detail-for")];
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
          const row = d.map[key];
          if (!row || !tbody.contains(row.el)) return;
          const t = idx < 0 ? row.el : row.el.querySelectorAll(Cherrie.focus.selector)[idx];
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

    function emptyRow(q) {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__empty";
      const td = document.createElement("td");
      td.colSpan = Math.max(1, visibleCols());
      const searching = !!q;
      td.innerHTML = `<div class="cherrie-empty cherrie-empty--compact"><span class="cherrie-empty__mark">${searching ? SEARCH : INBOX}</span><p class="cherrie-empty__title"></p><p class="cherrie-empty__text"></p></div>`;
      const title = q1(td, ".cherrie-empty__title"), text = q1(td, ".cherrie-empty__text");
      if (searching) {
        title.textContent = `‘${q}’와 맞는 항목이 없습니다`;
        text.textContent = "철자를 확인하거나 다른 낱말로 찾아 보세요.";
        const actions = document.createElement("div");
        actions.className = "cherrie-empty__actions";
        actions.innerHTML = '<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-dt="clear-search">검색 지우기</button>';
        q1(td, ".cherrie-empty").appendChild(actions);
      } else {
        title.textContent = "표시할 항목이 없습니다";
        text.textContent = "조건을 바꾸거나 새 항목을 추가해 보세요.";
      }
      tr.appendChild(td);
      return tr;
    }

    function applyHidden(scope) {
      d.hiddenCols.forEach(k => {
        Array.prototype.forEach.call(scope.querySelectorAll(`[data-col="${k}"]`), c => { c.hidden = true; });
      });
    }
    function openable(tr) { return tr.hasAttribute("data-href") || tr.hasAttribute("data-open") || root.hasAttribute("data-row-open"); }
    /* 행 모양만 맞춘다. aria-selected·aria-current·tabindex·체크 상자·aria-expanded 는 코어가 단다 */
    function syncRow(row) {
      const tr = row.el;
      if (openable(tr)) {
        tr.classList.add("cherrie-table__row--interactive");
        if (!tr.hasAttribute("tabindex")) tr.tabIndex = -1;
      }
      applyNarrow(tr);
    }
    function applyDetailSpan(dt) {
      const td = q1(dt, "td");
      if (td) td.colSpan = Math.max(1, visibleCols());
    }

    function pageCount(v) { return Math.max(1, Math.ceil(v.total / v.size)); }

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

    function render(v) {
      const restore = captureFocus();
      // 서버 모드의 쪽 넘김만 다시 그릴 때: 쪽을 옮긴 때만 초점을 되살린다(정렬·쪽당 개수는 옛 스크립트도 되살리지 않았다)
      if (v.part === "foot") { updateFoot(v); if (v.reason === "page") restore(); scrollBack(v); return; }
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
      ths().forEach(th => { th.hidden = d.hiddenCols.has(th.getAttribute("data-col")); });
      updateFoot(v);
      syncAllDetails();
      if (!v.loading && pageRows.length) lockShortCols();
      syncSubTitles();
      restore();
      scrollBack(v);
    }
    /* 쪽을 넘기면 표 감싸개를 맨 위로 */
    function scrollBack(v) { if (v.reason === "page" && wrap) wrap.scrollTop = 0; }

    /* 펼치기만 바뀌었으면 상세 행만 넣고 뺀다(옛 스크립트도 표를 다시 그리지 않았다) */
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

    function syncDetailCols(dt) {
      const inner = q1(dt, ":scope > td > .cherrie-table");
      if (!inner || !dt.isConnected) return;
      if (getComputedStyle(table).display !== "table") return;
      const headRow = (inner.tHead && inner.tHead.rows[0]) || inner.rows[0];
      if (!headRow) return;
      const outer = ths().filter(th => !th.hidden).map(th => th.getBoundingClientRect().width);
      const m = headRow.cells.length, n = outer.length;
      if (!m || m > n || outer.some(w => !w)) return;
      const widths = [];
      for (let i = 1; i < m; i++) widths.unshift(outer[n - i]);
      widths.unshift(outer.slice(0, n - m + 1).reduce((a, b) => a + b, 0));
      let cg = q1(inner, ":scope > colgroup[data-dt-sync]");
      if (!cg) {
        cg = document.createElement("colgroup");
        cg.setAttribute("data-dt-sync", "");
        inner.insertBefore(cg, inner.firstChild && inner.firstChild.tagName === "CAPTION" ? inner.firstChild.nextSibling : inner.firstChild);
      }
      cg.innerHTML = widths.map(w => `<col style="width:${w.toFixed(2)}px">`).join("");
      let lead = 0;
      const row = dt.previousElementSibling;
      const cell = row && Array.prototype.filter.call(row.cells, c => !c.hidden)[n - m];
      if (cell) {
        const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, { acceptNode: t => t.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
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
      Array.prototype.forEach.call(thead.querySelectorAll("th[aria-sort]"), th => {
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
    function onMenuSelect(e) {
      const trg = e.target;
      if (!trg.hasAttribute || !trg.hasAttribute("data-dt-columns")) return;
      const item = e.detail.item, col = item.getAttribute("data-value");
      const show = item.getAttribute("aria-checked") === "true";
      const api = coreOf(root);
      if (!show) {
        const left = ths().filter(th => th.hasAttribute("data-col") && !th.hidden && th.getAttribute("data-col") !== col);
        if (!left.length) { item.setAttribute("aria-checked", "true"); if (api) api.announce("열을 모두 숨길 수는 없습니다"); return; }
        d.hiddenCols.add(col);
      } else {
        d.hiddenCols.delete(col);
        d.rows.forEach(r => {
          Array.prototype.forEach.call(r.el.querySelectorAll(`[data-col="${col}"]`), c => { c.hidden = false; });
        });
      }
      if (api) {
        api.setHidden(Array.from(d.hiddenCols));
        api.announce(`${clean(item.textContent)} 열 ${show ? "보임" : "숨김"}`);
      }
    }

    /* ── 행 높이 탭 ── */
    function onRowHeight(e) {
      const tab = e.detail && e.detail.tab;
      if (!tab || !(tab.hasAttribute("data-rows") || tab.hasAttribute("data-density"))) return;
      setRowHeight(migrateRowTab(tab));
    }
    function setRowHeight(r) {
      table.classList.remove("cherrie-table--compact", "cherrie-table--comfortable", "cherrie-table--single");
      if (ROW_HEIGHT[r]) ROW_HEIGHT[r].forEach(c => table.classList.add(c));
      syncSubTitles();
    }
    function syncSubTitles() {
      const single = table.classList.contains("cherrie-table--single");
      Array.prototype.forEach.call(tbody.querySelectorAll("td, th"), cell => {
        const subs = cell.querySelectorAll(".cherrie-table__sub");
        if (single && subs.length) {
          if (!cell.hasAttribute("data-dt-title")) cell.setAttribute("data-dt-title", cell.getAttribute("title") || "");
          cell.title = Array.prototype.map.call(subs, s => clean(s.textContent)).filter(Boolean).join(" · ");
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
    Array.prototype.forEach.call(root.querySelectorAll("[data-dt-columns]"), trg => {
      const menu = Cherrie.byId(trg.getAttribute("aria-controls"));
      if (!menu) return;
      Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemcheckbox"][aria-checked="false"]'), it => {
        if (it.getAttribute("data-value")) d.hiddenCols.add(it.getAttribute("data-value"));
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
      setRows(html, opts) {
        opts ??= {};
        const t = document.createElement("template");
        t.innerHTML = html;
        ingest(t.content.querySelectorAll("tr"));
        const api = coreOf(root);
        if (api) { api.setRows(rowData(), opts); return; }
        // 코어가 붙기 전(쪽을 읽는 중에 부른 예시 스크립트): 붙을 때 넘긴다
        d.pending.loading = false;
        if (server) {
          d.pending.total = opts.total != null ? opts.total : d.rows.length;
          if (opts.page != null) d.pending.page = opts.page;
          if (opts.announce !== false) d.pending.say = `${fmt(d.pending.total)}건`;
        }
      },
      setLoading(on) {
        const api = coreOf(root);
        if (api) { api.setLoading(on); return; }
        d.pending.loading = !!on;
        if (on) d.pending.say = "불러오는 중입니다";
      },
      getSelection() { const api = coreOf(root); return api ? api.getSelection() : []; },
      clearSelection() { const api = coreOf(root); if (api) api.clearSelection(); },
      setCurrent(key) { const api = coreOf(root); if (api) api.setCurrent(key); else d.pending.current = key == null ? null : String(key); },
      refresh() { const api = coreOf(root); if (api) api.refresh(); }
    };
  }

  /** 그 표의 그리기. 처음 부르면 만든다(코어의 첫 뷰나 API 가 먼저 오는 쪽) */
  function drawOf(idOrEl) {
    const root = Cherrie.byId(idOrEl);
    if (!root) return null;
    if (!draws.has(root)) draws.set(root, create(root));
    return draws.get(root);
  }

  document.addEventListener("cherrie-datatable:view", e => {
    const dr = drawOf(e.target);
    if (dr) dr.onView(e.detail || {});
  });

  /* 옛 스크립트(datatable.js)가 같은 묶음에 있으면 그 API 가 이것을 덮는다 */
  Cherrie.datatable = {
    setRows(el, html, opts) { const dr = drawOf(el); if (dr) dr.setRows(html, opts); },
    setLoading(el, on) { const dr = drawOf(el); if (dr) dr.setLoading(on); },
    getSelection(el) { const dr = drawOf(el); return dr ? dr.getSelection() : []; },
    clearSelection(el) { const dr = drawOf(el); if (dr) dr.clearSelection(); },
    setCurrent(el, key) { const dr = drawOf(el); if (dr) dr.setCurrent(key); },
    refresh(el) { const dr = drawOf(el); if (dr) dr.refresh(); }
  };
})();
