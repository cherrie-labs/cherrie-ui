/* DataTable — 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표.
   <div class="cherrie-datatable" data-cherrie="datatable" [data-mode="server"] [data-size="20"] [data-total="1284"]
        [data-narrow-layout="stack|scroll"] [data-narrow-select]>
   좁은 폭(640px 미만): 기본(stack)은 행을 2~3줄 목록 모양으로 쌓는다. 열 머리 th[data-narrow] 로 칸 자리를 고른다
   (title · end · meta · hide). scroll 은 이전처럼 표를 가로로 민다. */
(() => {
  const CHEV_L = '<i class="cherrie-icon" data-icon="caret-left"></i>';
  const CHEV_R = '<i class="cherrie-icon" data-icon="caret-right"></i>';
  const SEARCH = '<i class="cherrie-icon" data-icon="magnifying-glass"></i>';
  const INBOX = '<i class="cherrie-icon" data-icon="tray"></i>';
  const INTERACTIVE = "a,button,input,select,textarea,label,summary,[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio],.cherrie-menu-anchor";
  /* 행 높이 탭(data-rows): single(한 줄) · default(기본) · comfortable(넉넉). 기본은 변형 없이 사이트 밀도를 따른다.
     single 은 compact 세로 값(cherrie-table--compact)에 보조 줄 숨김(cherrie-table--single, 화면에서만 숨기고 640px 미만 쌓기에서는 보인다)을 더한다.
     숨긴 보조 줄 글은 그 칸의 title 로도 옮긴다 */
  const ROW_HEIGHT = { single: ["cherrie-table--compact", "cherrie-table--single"], comfortable: ["cherrie-table--comfortable"] };
  /* 2026-12-07 전의 탭 속성 data-density 와 값 compact 도 읽는다. 지우는 날은 CHANGELOG.md 「복사해 간 제품이 고칠 것」에 적는다.
     옛 속성은 시작할 때 data-rows 로 바꿔 쓰고 지운다. 탭 단추에 data-density 가 남으면 밀도 선택자([data-density])가
     그 단추 하나에 밀도 역할 토큰을 다시 선언한다. 새 속성에 옛 값(data-rows="compact")을 적은 경우도 같은 값으로 읽는다 */
  const LEGACY_ROW_HEIGHT = { compact: "single" };
  const ROW_VALUES = ["single", "default", "comfortable"];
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
  const NARROW = ["title", "end", "meta", "hide"];
  const ROW_KEYS = ["ArrowDown", "ArrowUp", "Home", "End"];
  const kept = new WeakMap(); // 문서에서 빠질 때의 쪽·고른 행 등. 다시 붙으면 이어받는다

  function fmt(n) { return n.toLocaleString("en-US"); }
  function num(v, d) { const n = parseInt(v, 10); return isNaN(n) ? d : n; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function toNumber(v) { return v === "" || v == null ? NaN : Number(String(v).replace(/,/g, "")); }
  function clean(s) { return String(s).replace(/\s+/g, " ").trim(); }
  function q1(el, sel) { return el.querySelector(sel); }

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

  function setup(root) {
    const table = q1(root, "table.cherrie-table");
    if (!table) return null;
    const thead = table.tHead || q1(table, "thead");
    const tbody = table.tBodies[0] || q1(table, "tbody");
    const wrap = table.closest(".cherrie-table-wrap");
    const live = q1(root, "[data-dt=live]");
    const searchInput = q1(root, "[data-dt=search]");
    const pagerEl = q1(root, "[data-dt=pagination]");
    const rangeEl = q1(root, "[data-dt=range]");
    const sizeSel = q1(root, "[data-dt=size]");
    const countEl = q1(root, "[data-dt=count]");
    const headBar = q1(root, ".cherrie-datatable__toolbar");
    const bulkBar = q1(root, ".cherrie-datatable__bulk");

    const st = {
      server: root.getAttribute("data-mode") === "server",
      rows: [], map: {},
      sort: { key: null, dir: "none" },
      q: "", filters: {},
      page: 1, size: num(root.getAttribute("data-size"), sizeSel ? num(sizeSel.value, 20) : 20),
      total: 0,
      selected: new Set(), expanded: new Set(), hiddenCols: new Set(),
      loading: false, timer: 0, liveTimer: 0,
      focusKey: null, current: null
    };
    if (sizeSel) sizeSel.value = String(st.size);

    /* ── 좁은 폭 배치 ── */
    const stackLayout = root.getAttribute("data-narrow-layout") !== "scroll" && !root.classList.contains("cherrie-datatable--scroll");
    if (stackLayout) {
      table.classList.add("cherrie-table--stack");
      if (wrap) wrap.classList.add("cherrie-table-wrap--stack");
    } else {
      root.classList.add("cherrie-datatable--scroll");
    }
    /* 열마다 좁은 폭에서의 자리. 머리의 data-narrow 가 먼저이고, 없으면 첫 글자 열이 title,
       동작 열·이름 없는 열(펼침)이 end, 나머지(숫자 열 포함)가 meta 다. 선택 열은 CSS 가 따로 다룬다(null).
       숫자 열은 머리 없이 1행 끝에 「3」만 남으면 무엇인지 알 수 없어, meta 로 보내고 머리 글자를 이름표(data-label)로 붙인다(「프로젝트 3」) */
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
    /* 숫자 열의 이름표: 머리 글자(정렬 단추·숨은 글자 빼고). 머리에 data-label 을 달면 그 값이 먼저다 */
    const narrowLabels = ths().map(th => {
      if (!th.classList.contains("cherrie-table__num") || !th.hasAttribute("data-col")) return "";
      if (th.hasAttribute("data-label")) return th.getAttribute("data-label");
      return (th.textContent || "").replace(/\s+/g, " ").trim();
    });
    /* 빈 값(비었거나 줄표 하나)인 meta 칸은 쌓인 행에서 숨긴다(data-empty). 「초대 대기 · —」처럼 줄표만 남지 않는다 */
    const EMPTY = /^[\s\u2014\u2013\-]*$/;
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
      /* 숫자·날짜 열(data-type)은 짧은 열이다. 칸이 낱말 폭까지 줄어 「12-07 / 20:56」처럼 감기지 않게 칸에 cherrie-table__nowrap 을 단다(table.css 짧은 열 규칙) */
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
      details.forEach(d => {
        const r = map[d.getAttribute("data-detail-for")];
        if (r) r.detail = d;
      });
      st.rows = rows;
      st.map = map;
    }

    function ths() { return Array.prototype.slice.call(thead.querySelectorAll("th")); }
    function visibleCols() { return ths().filter(th => !th.hidden).length; }
    function colHead(key) { return q1(thead, `th[data-col="${key}"]`); }

    /* ── 보이는 목록 ── */
    function matches(row) {
      const cols = Object.keys(st.filters);
      for (let i = 0; i < cols.length; i++) {
        const vals = st.filters[cols[i]];
        if (!vals.length) continue;
        const c = row.cells[cols[i]];
        if (!c || !vals.includes(c.value)) return false;
      }
      if (st.q) {
        const hay = Object.keys(row.cells).filter(k => !st.hiddenCols.has(k))
          .map(k => row.cells[k].text).join(" ").toLowerCase();
        if (!hay.includes(st.q.toLowerCase())) return false;
      }
      return true;
    }

    function sortRows(list) {
      const key = st.sort.key;
      if (!key || st.sort.dir === "none") return list;
      const th = colHead(key);
      const type = th && th.getAttribute("data-type");
      let numeric = type === "number" || type === "date";
      if (!type) {
        numeric = list.length > 0 && list.every(r => {
          const c = r.cells[key];
          return c && !isNaN(toNumber(c.value));
        });
      }
      const sign = st.sort.dir === "descending" ? -1 : 1;
      return list.slice().sort((a, b) => {
        const av = a.cells[key] ? a.cells[key].value : "", bv = b.cells[key] ? b.cells[key].value : "";
        let r;
        if (numeric) {
          const an = toNumber(av), bn = toNumber(bv);
          if (isNaN(an) && isNaN(bn)) r = 0;
          else if (isNaN(an)) return 1;
          else if (isNaN(bn)) return -1;
          else r = an - bn;
        } else {
          r = String(av).localeCompare(String(bv), "ko");
        }
        return r * sign || a.index - b.index;
      });
    }

    /* ── 포커스 보존 ── */
    function captureFocus() {
      const a = document.activeElement;
      if (!a || a === document.body || !root.contains(a)) return () => {};
      const pg = a.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg)) {
        const k = pg.getAttribute("data-pg");
        return () => {
          if (!pagerEl) return;
          const t = q1(pagerEl, `[data-pg="${k}"]:not(:disabled)`) || q1(pagerEl, '[aria-current="page"]') || q1(pagerEl, "button:not(:disabled)");
          if (t) t.focus();
        };
      }
      const tr = a.closest("tbody tr");
      if (tr && tbody.contains(tr)) {
        const key = tr.getAttribute("data-key") || tr.getAttribute("data-detail-for");
        const idx = a === tr ? -1 : Array.prototype.indexOf.call(tr.querySelectorAll(Cherrie.focus.selector), a);
        return () => {
          const row = st.map[key];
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
        if (th.hasAttribute("data-col")) {
          td.innerHTML = '<span class="cherrie-skeleton cherrie-skeleton--text"></span>';
        }
        tr.appendChild(td);
      });
      return tr;
    }

    function emptyRow() {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__empty";
      const td = document.createElement("td");
      td.colSpan = Math.max(1, visibleCols());
      const searching = !!st.q;
      td.innerHTML = `<div class="cherrie-empty cherrie-empty--compact"><span class="cherrie-empty__mark">${searching ? SEARCH : INBOX}</span><p class="cherrie-empty__title"></p><p class="cherrie-empty__text"></p></div>`;
      const title = q1(td, ".cherrie-empty__title"), text = q1(td, ".cherrie-empty__text");
      if (searching) {
        title.textContent = `‘${st.q}’와 맞는 항목이 없습니다`;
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
      st.hiddenCols.forEach(k => {
        Array.prototype.forEach.call(scope.querySelectorAll(`[data-col="${k}"]`), c => { c.hidden = true; });
      });
    }

    function syncRow(row) {
      const tr = row.el, sel = st.selected.has(row.key);
      const cb = q1(tr, "td.cherrie-table__select input[type=checkbox]");
      if (cb) cb.checked = sel;
      if (sel) tr.setAttribute("aria-selected", "true"); else tr.removeAttribute("aria-selected");
      if (st.current != null) {
        if (row.key === st.current) tr.setAttribute("aria-current", "true"); else tr.removeAttribute("aria-current");
      }
      const ex = q1(tr, ".cherrie-table__expand");
      if (ex) ex.setAttribute("aria-expanded", st.expanded.has(row.key) ? "true" : "false");
      if (openable(tr)) {
        tr.classList.add("cherrie-table__row--interactive");
        // 행 초점은 하나만 탭 순서에 든다(roving). 어느 행이 0 인지는 그린 뒤 syncRoving 이 정한다
        if (!tr.hasAttribute("tabindex")) tr.tabIndex = -1;
      }
      applyNarrow(tr);
    }

    /* ── 행 사이 키보드 이동(roving tabindex) ── */
    function focusableRows() {
      return Array.prototype.filter.call(tbody.querySelectorAll(":scope > tr[data-key]"), tr => openable(tr));
    }
    function currentRow() { return q1(tbody, ':scope > tr[data-key][aria-current="true"]'); }
    function syncRoving() {
      const rows = focusableRows();
      if (!rows.length) return;
      const active = rows.find(r => r.getAttribute("data-key") === st.focusKey) || currentRow() || rows[0];
      rows.forEach(r => { r.tabIndex = r === active ? 0 : -1; });
    }
    function setCurrent(key) {
      Array.prototype.forEach.call(tbody.querySelectorAll(':scope > tr[aria-current="true"]'), tr => { tr.removeAttribute("aria-current"); });
      st.current = key == null ? null : String(key);
      const row = st.current != null ? st.map[st.current] : null;
      if (row) row.el.setAttribute("aria-current", "true");
    }
    /* 상세가 열려 있으면(aria-current="true" 행이 있으면) 초점이 옮겨 간 행으로 상세를 바꾼다 */
    function moveRowFocus(tr) {
      const follow = !!currentRow();
      st.focusKey = tr.getAttribute("data-key");
      syncRoving();
      tr.focus();
      if (follow) { setCurrent(st.focusKey); openRow(tr); }
    }

    function openable(tr) { return tr.hasAttribute("data-href") || tr.hasAttribute("data-open") || root.hasAttribute("data-row-open"); }

    function pageCount() { return Math.max(1, Math.ceil(st.total / st.size)); }

    function render() {
      const restore = captureFocus();
      let pageRows;
      if (st.server) {
        st.total = st.total || 0;
        pageRows = st.rows;
      } else {
        const list = sortRows(st.rows.filter(matches));
        st.total = list.length;
        st.page = clamp(st.page, 1, pageCount());
        pageRows = list.slice((st.page - 1) * st.size, st.page * st.size);
      }
      st.page = clamp(st.page, 1, pageCount());
      // 머리 칸의 숨김을 먼저 맞춘다: 상세 행·빈 행의 colSpan 이 보이는 열 수(머리 칸)로 셈한다
      ths().forEach(th => { th.hidden = st.hiddenCols.has(th.getAttribute("data-col")); });
      const nodes = [];
      if (st.loading) {
        const n = Math.min(st.size, 10);
        for (let i = 0; i < n; i++) nodes.push(skeletonRow());
      } else if (!pageRows.length) {
        nodes.push(emptyRow());
      } else {
        pageRows.forEach(row => {
          syncRow(row);
          applyHidden(row.el);
          nodes.push(row.el);
          if (row.detail && st.expanded.has(row.key)) { applyDetailSpan(row.detail); nodes.push(row.detail); }
        });
      }
      while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
      const frag = document.createDocumentFragment();
      nodes.forEach(n2 => { frag.appendChild(n2); });
      tbody.appendChild(frag);
      if (st.loading) tbody.setAttribute("aria-busy", "true"); else tbody.removeAttribute("aria-busy");
      updateFoot();
      updateSelectState();
      syncAllDetails();
      if (!st.loading && pageRows.length) lockShortCols();
      syncRoving();
      syncSubTitles();
      restore();
    }

    /* 짧은 열 폭 잠그기: 남는 폭을 가질 열(th.cherrie-table__primary)이 있는 표에서, 다른 열은 거르기·쪽·탭을 바꿔도 한 번 넓어진 폭 아래로 줄지 않는다.
       행이 바뀔 때마다 내용 폭이 달라 상태·결제 수단 열이 몇 px씩 출렁이던 것을 막는다. 남는 폭은 이름 열이 받는다.
       표 감싸개 폭이 바뀌면(창 크기) 잠근 폭을 풀고 다시 잰다. 쌓기 모양에서는 열이 없어 재지 않는다 */
    const locked = {};
    let lockedAt = 0, fontWait = false;
    function lockShortCols() {
      if (!q1(thead, "th.cherrie-table__primary") || getComputedStyle(table).display !== "table") return;
      // 글꼴을 받는 중이면 대체 글꼴 폭(마감일 열이 8px 넓다)을 잠그지 않게, 글꼴이 다 오면 잠금을 풀고 다시 잰다
      if (document.fonts && document.fonts.status === "loading" && !fontWait) {
        fontWait = true;
        document.fonts.ready.then(() => { lockedAt = -1; if (!st.loading && !q1(tbody, ".cherrie-table__empty")) lockShortCols(); });
      }
      const at = table.parentElement ? table.parentElement.clientWidth : 0;
      if (at !== lockedAt) {
        Object.keys(locked).forEach(k => { delete locked[k]; });
        ths().forEach(th => { th.style.minWidth = ""; });
        lockedAt = at;
      }
      ths().forEach(th => {
        const k = th.getAttribute("data-col");
        if (!k || th.hidden || th.classList.contains("cherrie-table__primary")) return;
        const w = th.getBoundingClientRect().width;
        if (w > (locked[k] || 0) + 0.5) { locked[k] = w; th.style.minWidth = `${w.toFixed(2)}px`; }
      });
    }

    function applyDetailSpan(d) {
      const td = q1(d, "td");
      if (td) td.colSpan = Math.max(1, visibleCols());
    }

    /* 펼친 상세 행 안의 하위 표(td > .cherrie-table)는 부모 표의 열 폭을 쓴다.
       하위 표의 열을 부모의 보이는 열에 끝에서부터 하나씩 맞추고(숫자 열이 끝에 있다), 남은 앞쪽 부모 열은 하위 표 첫 열로 합친다.
       그래서 가격·재고·판매 같은 숫자 열의 오른쪽 끝이 위아래로 맞는다 */
    function syncDetailCols(d) {
      const inner = q1(d, ":scope > td > .cherrie-table");
      if (!inner || !d.isConnected) return;
      // 쌓기 모양(좁은 폭)에서는 부모 열이 없으므로 맞추지 않는다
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
      // 하위 표 첫 칸 글자는 부모의 이름 열 글자 시작선에 맞춘다(앞의 펼침·선택 열만큼 들여 쓰고,
      // 이름 칸이 글자 앞에 썸네일·아바타를 두면 그 폭만큼 더 들인다. 옵션 행 「18cm」가 상품 이름과 같은 x 에서 시작한다)
      let lead = 0;
      const row = d.previousElementSibling;
      const cell = row && Array.prototype.filter.call(row.cells, c => !c.hidden)[n - m];
      if (cell) {
        const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, { acceptNode: t => t.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        const t = walker.nextNode();
        if (t) {
          const range = document.createRange(); range.selectNodeContents(t);
          const r = range.getClientRects()[0];
          // 하위 표 첫 칸의 안쪽 여백은 pad-box-inline(부모 첫 칸과 같다)이고, 이름 칸의 안쪽 여백은 칸 사이 16 이다. 그 차이도 뺀다
          const first = headRow.cells[0];
          const box = first ? parseFloat(getComputedStyle(first).paddingLeft) - (parseFloat(inner.style.getPropertyValue("--_indent")) || 0) : 0;
          if (r) lead = Math.max(0, r.left - cell.getBoundingClientRect().left - box);
        }
      }
      inner.style.setProperty("--_indent", `${(outer.slice(0, n - m).reduce((a, b) => a + b, 0) + lead).toFixed(2)}px`);
      inner.classList.add("cherrie-table--fixed");
      d.setAttribute("data-dt-synced", "");
    }
    function syncAllDetails() {
      Array.prototype.forEach.call(tbody.querySelectorAll(":scope > tr.cherrie-table__detail"), syncDetailCols);
    }

    /* 정렬할 수 있는 머리(aria-sort)에 정렬 단추가 없으면 만든다. 위·아래 화살표는 aria-sort 를 따라 보인다 */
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

    function updateFoot() {
      const total = st.total, pages = pageCount();
      if (rangeEl) {
        if (!total) rangeEl.textContent = "0건";
        else {
          const from = (st.page - 1) * st.size + 1, to = Math.min(st.page * st.size, total);
          rangeEl.textContent = `${fmt(from)}–${fmt(to)} / ${fmt(total)}건`;
        }
      }
      if (pagerEl) {
        const prev = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="prev"${st.page <= 1 ? " disabled" : ""}>${CHEV_L}이전</button>`;
        const next = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="next"${st.page >= pages ? " disabled" : ""}>다음${CHEV_R}</button>`;
        const items = pageItems(pages, st.page).map(p => {
          if (p === null) return '<li><span class="cherrie-pagination__gap" aria-hidden="true">…</span></li>';
          return `<li><button type="button" class="cherrie-pagination__page" data-pg="${p}" aria-label="${p}쪽"${p === st.page ? ' aria-current="page"' : ""}>${p}</button></li>`;
        }).join("");
        const position = `<span class="cherrie-pagination__summary cherrie-pagination__position"><span class="cherrie-sr-only">${pages}쪽 중 </span>${st.page}<span aria-hidden="true"> / ${fmt(pages)}</span><span class="cherrie-sr-only">쪽</span></span>`;
        pagerEl.innerHTML = `${prev}<ul class="cherrie-pagination__list">${items}</ul>${position}${next}`;
        // 쪽이 하나뿐이면 넘길 곳이 없으니 쪽 넘김을 숨긴다(건수 요약은 남는다)
        pagerEl.hidden = pages <= 1;
      }
    }

    /* ── 선택 ── */
    function pageRowObjs() {
      return Array.prototype.map.call(tbody.querySelectorAll("tr[data-key]"), tr => st.map[tr.getAttribute("data-key")]).filter(Boolean);
    }

    function updateSelectState() {
      const all = q1(thead, "th.cherrie-table__select input[type=checkbox]");
      if (all) {
        const rows = pageRowObjs(), n = rows.filter(r => st.selected.has(r.key)).length;
        all.checked = rows.length > 0 && n === rows.length;
        all.indeterminate = n > 0 && n < rows.length;
        all.disabled = rows.length === 0;
      }
      const size = st.selected.size;
      if (countEl) countEl.textContent = fmt(size);
      const on = size > 0;
      if ((root.getAttribute("data-bulk") === "true") !== on) root.setAttribute("data-bulk", on ? "true" : "false");
      if (headBar) headBar.inert = on;
      if (bulkBar) bulkBar.inert = !on;
    }

    function emitSelect() {
      const keys = Array.from(st.selected);
      emit("select", { keys });
      announce(`${fmt(st.total)}건 중 ${fmt(keys.length)}개 선택됨`);
    }

    function setSelected(keys, on) {
      let changed = false;
      keys.forEach(k => {
        if (on && !st.selected.has(k)) { st.selected.add(k); changed = true; }
        if (!on && st.selected.has(k)) { st.selected.delete(k); changed = true; }
      });
      pageRowObjs().forEach(syncRow);
      updateSelectState();
      return changed;
    }

    /* ── 알림 · 이벤트 ── */
    function emit(name, detail) {
      return root.dispatchEvent(new CustomEvent(`cherrie-datatable:${name}`, { bubbles: true, cancelable: name === "open", detail }));
    }
    function announce(msg) {
      if (!live) return;
      clearTimeout(st.liveTimer);
      live.textContent = "";
      st.liveTimer = setTimeout(() => { live.textContent = msg; }, 30);
    }

    /* ── 동작 ── */
    function goPage(p, silent) {
      const next = clamp(p, 1, pageCount());
      if (next === st.page) return;
      st.page = next;
      if (st.server) { const restore = captureFocus(); updateFoot(); restore(); emit("page", { page: st.page, size: st.size }); }
      else render();
      if (wrap) wrap.scrollTop = 0;
      if (!silent) announce(`${st.page}쪽`);
    }

    function setSort(key, dir) {
      st.sort = { key: dir === "none" ? null : key, dir };
      ths().forEach(th => {
        if (!th.hasAttribute("aria-sort")) return;
        th.setAttribute("aria-sort", th.getAttribute("data-col") === key ? dir : "none");
      });
      st.page = 1;
      const th2 = colHead(key), label = th2 ? clean(th2.textContent) : key;
      announce(dir === "none" ? `${label} 정렬 해제` : `${label + (dir === "ascending" ? " 오름차순" : " 내림차순")} 정렬`);
      if (st.server) { updateFoot(); emit("sort", { key, dir: dir === "ascending" ? "asc" : dir === "descending" ? "desc" : "none" }); }
      else render();
    }

    function applySearch(q) {
      q = q.trim();
      if (q === st.q) return;
      st.q = q;
      st.page = 1;
      if (st.server) { emit("search", { q }); return; }
      render();
      announce(q ? `검색 결과 ${fmt(st.total)}건` : "검색을 지웠습니다");
    }

    function onSearchInput() {
      clearTimeout(st.timer);
      st.timer = setTimeout(() => { applySearch(searchInput.value); }, 150);
    }
    function onSearchKey(e) {
      if (e.key === "Enter") { clearTimeout(st.timer); applySearch(searchInput.value); }
    }

    function clearSearch() {
      if (searchInput) { searchInput.value = ""; searchInput.focus(); }
      clearTimeout(st.timer);
      applySearch("");
    }

    function onThClick(e) {
      const btn = e.target.closest(".cherrie-table__sort");
      if (!btn) return;
      const th = btn.closest("th");
      const key = th.getAttribute("data-col");
      if (!key) return;
      const cur = th.getAttribute("aria-sort") || "none";
      setSort(key, cur === "none" ? "ascending" : cur === "ascending" ? "descending" : "none");
    }

    function toggleExpand(btn) {
      const tr = btn.closest("tr"), row = st.map[tr.getAttribute("data-key")];
      if (!row) return;
      const open = !st.expanded.has(row.key);
      if (open) st.expanded.add(row.key); else st.expanded.delete(row.key);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (row.detail) {
        if (open) { applyDetailSpan(row.detail); applyHidden(row.detail); tr.parentNode.insertBefore(row.detail, tr.nextSibling); syncDetailCols(row.detail); }
        else if (row.detail.parentNode) row.detail.parentNode.removeChild(row.detail);
      }
    }

    function openRow(tr) {
      const href = tr.getAttribute("data-href");
      const ok = emit("open", { key: tr.getAttribute("data-key"), row: tr, href });
      if (ok && href) window.location.assign(href);
    }

    function onTbodyClick(e) {
      const t = e.target;
      const clear = t.closest && t.closest("[data-dt=clear-search]");
      if (clear) { clearSearch(); return; }
      const ex = t.closest(".cherrie-table__expand");
      if (ex) { toggleExpand(ex); return; }
      const trg = t.closest("[data-cherrie~=menu]");
      if (trg) return;
      const tr = t.closest("tr[data-key]");
      if (!tr || !openable(tr)) return;
      if (t.closest(INTERACTIVE)) return;
      openRow(tr);
    }

    /* 행 자체에 초점이 있을 때만 받는다. 행 안의 입력 칸·단추에서 누른 화살표는 그 요소의 것이다 */
    function onTbodyKey(e) {
      const tr = e.target;
      if (!tr.matches || !tr.matches("tr[data-key]") || !openable(tr)) return;
      if (e.key === "Enter") {
        e.preventDefault();
        openRow(tr);
        return;
      }
      if (!ROW_KEYS.includes(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const rows = focusableRows();
      const i = rows.indexOf(tr);
      if (i < 0) return;
      e.preventDefault();
      const j = e.key === "Home" ? 0 : e.key === "End" ? rows.length - 1 : clamp(i + (e.key === "ArrowDown" ? 1 : -1), 0, rows.length - 1);
      if (j !== i) moveRowFocus(rows[j]);
    }
    /* 누르거나 탭으로 들어온 행이 다음 탭 순서의 행이 된다 */
    function onTbodyFocus(e) {
      const tr = e.target.closest && e.target.closest("tr[data-key]");
      if (!tr || !openable(tr) || tr.getAttribute("data-key") === st.focusKey) return;
      st.focusKey = tr.getAttribute("data-key");
      syncRoving();
    }

    function onTbodyChange(e) {
      const cb = e.target;
      if (!cb.matches || !cb.matches("td.cherrie-table__select input[type=checkbox]")) return;
      const key = cb.closest("tr").getAttribute("data-key");
      setSelected([key], cb.checked);
      emitSelect();
    }
    function onTheadChange(e) {
      const cb = e.target;
      if (!cb.matches || !cb.matches("th.cherrie-table__select input[type=checkbox]")) return;
      const keys = pageRowObjs().map(r => r.key);
      setSelected(keys, cb.checked);
      emitSelect();
    }

    function onRootClick(e) {
      const t = e.target;
      const pg = t.closest && t.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg) && !pg.disabled) {
        const k = pg.getAttribute("data-pg");
        const p = k === "prev" ? st.page - 1 : k === "next" ? st.page + 1 : num(k, st.page);
        goPage(p);
        return;
      }
      const act = t.closest && t.closest("[data-action]");
      if (act && bulkBar && bulkBar.contains(act)) {
        emit("bulk", { action: act.getAttribute("data-action"), keys: Array.from(st.selected) });
        return;
      }
      if (t.closest && t.closest("[data-dt=clear]")) { clearSelection(true); return; }
      const f = t.closest && t.closest("[data-dt-filter]");
      if (f) toggleFilter(f);
    }

    function toggleFilter(btn) {
      const col = btn.getAttribute("data-col"), val = btn.getAttribute("data-value");
      const on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      const list = st.filters[col] || (st.filters[col] = []);
      const i = list.indexOf(val);
      if (on && i < 0) list.push(val);
      if (!on && i >= 0) list.splice(i, 1);
      st.page = 1;
      if (st.server) { emit("filter", { filters: JSON.parse(JSON.stringify(st.filters)) }); return; }
      render();
      announce(`필터 적용, ${fmt(st.total)}건`);
    }

    function clearSelection(user) {
      if (!st.selected.size) return;
      st.selected.clear();
      pageRowObjs().forEach(syncRow);
      updateSelectState();
      emit("select", { keys: [] });
      announce("선택을 해제했습니다");
      if (user && searchInput) searchInput.focus();
    }

    function onSizeChange() {
      st.size = num(sizeSel.value, st.size);
      st.page = 1;
      if (st.server) { updateFoot(); emit("page", { page: 1, size: st.size }); }
      else render();
      announce(`쪽당 ${st.size}개`);
    }

    function onMenuSelect(e) {
      const trg = e.target;
      if (!trg.hasAttribute || !trg.hasAttribute("data-dt-columns")) return;
      const item = e.detail.item, col = item.getAttribute("data-value");
      const show = item.getAttribute("aria-checked") === "true";
      if (!show) {
        const left = ths().filter(th => th.hasAttribute("data-col") && !th.hidden && th.getAttribute("data-col") !== col);
        if (!left.length) { item.setAttribute("aria-checked", "true"); announce("열을 모두 숨길 수는 없습니다"); return; }
        st.hiddenCols.add(col);
      } else {
        st.hiddenCols.delete(col);
        // 다시 보이는 열의 칸을 모든 행에서 되살린다
        st.rows.forEach(r => {
          Array.prototype.forEach.call(r.el.querySelectorAll(`[data-col="${col}"]`), c => { c.hidden = false; });
        });
      }
      render();
      announce(`${clean(item.textContent)} 열 ${show ? "보임" : "숨김"}`);
    }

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
    /* 「한 줄」에서 숨긴 보조 줄 글을 그 칸의 title 로 옮기고, 다른 탭으로 돌아오면 원래 title 을 되돌린다.
       전체 내용은 행을 열면 나오는 상세에도 있어야 한다(README). 새로 그린 행도 render 끝에서 다시 맞춘다 */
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

    /* ── 시작 ── */
    upgradeSortHeads();
    ingest(tbody.querySelectorAll("tr"));
    if (st.server) st.total = num(root.getAttribute("data-total"), st.rows.length);
    const initSort = q1(thead, 'th[aria-sort="ascending"],th[aria-sort="descending"]');
    if (initSort && initSort.getAttribute("data-col")) st.sort = { key: initSort.getAttribute("data-col"), dir: initSort.getAttribute("aria-sort") };
    Array.prototype.forEach.call(root.querySelectorAll("[data-dt-columns]"), trg => {
      const menu = Cherrie.byId(trg.getAttribute("aria-controls"));
      if (!menu) return;
      Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemcheckbox"][aria-checked="false"]'), it => {
        if (it.getAttribute("data-value")) st.hiddenCols.add(it.getAttribute("data-value"));
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll("[role=tab][data-rows],[role=tab][data-density]"), migrateRowTab);
    const selTab = q1(root, "[role=tab][aria-selected=true][data-rows]");
    if (selTab) setRowHeight(selTab.getAttribute("data-rows"));
    if (searchInput && searchInput.value) st.q = searchInput.value.trim();
    Array.prototype.forEach.call(root.querySelectorAll('[data-dt-filter][aria-pressed="true"]'), b => {
      const c = b.getAttribute("data-col");
      (st.filters[c] || (st.filters[c] = [])).push(b.getAttribute("data-value"));
    });
    /* 문서에서 빠졌다가 다시 붙은 표: 정렬·검색·거르기는 마크업에 남아 있고, 쪽·불러오는 중·고른 행·펼친 행은 kept 에서 이어받는다 */
    const was = kept.get(root);
    kept.delete(root);
    if (was) {
      st.page = was.page; st.loading = was.loading;
      if (st.server) st.total = was.total;
      was.selected.forEach(k => { if (st.map[k]) st.selected.add(k); });
      was.expanded.forEach(k => { if (st.map[k]) st.expanded.add(k); });
    }
    render();

    thead.addEventListener("click", onThClick);
    thead.addEventListener("change", onTheadChange);
    tbody.addEventListener("click", onTbodyClick);
    tbody.addEventListener("keydown", onTbodyKey);
    tbody.addEventListener("focusin", onTbodyFocus);
    tbody.addEventListener("change", onTbodyChange);
    root.addEventListener("click", onRootClick);
    root.addEventListener("cherrie-menu:select", onMenuSelect);
    root.addEventListener("cherrie-tabs:change", onRowHeight);
    if (searchInput) { searchInput.addEventListener("input", onSearchInput); searchInput.addEventListener("keydown", onSearchKey); }
    if (sizeSel) sizeSel.addEventListener("change", onSizeChange);
    // 부모 열 폭이 바뀌면(창 크기, 열 숨김, 행 바뀜) 짧은 열 잠금을 다시 재고, 펼친 하위 표의 열 폭을 다시 맞춘다
    const colRO = typeof ResizeObserver === "function" ? new ResizeObserver(() => { if (lockedAt && table.parentElement && table.parentElement.clientWidth !== lockedAt && !st.loading) lockShortCols(); syncAllDetails(); }) : null;
    if (colRO) colRO.observe(table);

    const api = {
      setRows(html, opts) {
        opts ??= {};
        const t = document.createElement("template");
        t.innerHTML = html;
        ingest(t.content.querySelectorAll("tr"));
        st.loading = false;
        const keys = {};
        st.rows.forEach(r => { keys[r.key] = 1; });
        if (st.server) {
          st.total = opts.total != null ? opts.total : st.rows.length;
          if (opts.page != null) st.page = opts.page;
        }
        render();
        if (st.server && opts.announce !== false) announce(st.q ? `검색 결과 ${fmt(st.total)}건` : `${fmt(st.total)}건`);
      },
      setLoading(on) {
        st.loading = !!on;
        render();
        if (on) announce("불러오는 중입니다");
      },
      getSelection() { return Array.from(st.selected); },
      clearSelection() { clearSelection(false); },
      setCurrent(key) { setCurrent(key); syncRoving(); },
      refresh() { render(); }
    };
    root._dt = api;

    return function cleanup() {
      clearTimeout(st.timer);
      clearTimeout(st.liveTimer);
      thead.removeEventListener("click", onThClick);
      thead.removeEventListener("change", onTheadChange);
      tbody.removeEventListener("click", onTbodyClick);
      tbody.removeEventListener("keydown", onTbodyKey);
      tbody.removeEventListener("focusin", onTbodyFocus);
      tbody.removeEventListener("change", onTbodyChange);
      root.removeEventListener("click", onRootClick);
      root.removeEventListener("cherrie-menu:select", onMenuSelect);
      root.removeEventListener("cherrie-tabs:change", onRowHeight);
      if (searchInput) { searchInput.removeEventListener("input", onSearchInput); searchInput.removeEventListener("keydown", onSearchKey); }
      if (sizeSel) sizeSel.removeEventListener("change", onSizeChange);
      if (colRO) colRO.disconnect();
      root._dt = null;
      kept.set(root, { page: st.page, loading: st.loading, total: st.total, selected: Array.from(st.selected), expanded: Array.from(st.expanded) });
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돌며 tbody 의 행을 읽는다. 지금 쪽에 없는 행까지 모든 행과 펼침 행을 처음 순서로 되돌려 둔다 */
      const all = document.createDocumentFragment();
      st.rows.slice().sort((a, b) => a.index - b.index).forEach(r => { all.appendChild(r.el); if (r.detail) all.appendChild(r.detail); });
      while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
      tbody.appendChild(all);
      tbody.removeAttribute("aria-busy");
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (!el) return null;
    if (!el._dt) Cherrie.init(el);
    return el._dt || null;
  }

  Cherrie.register("datatable", setup);
  Cherrie.datatable = {
    setRows(el, html, opts) { const a = get(el); if (a) a.setRows(html, opts); },
    setLoading(el, on) { const a = get(el); if (a) a.setLoading(on); },
    getSelection(el) { const a = get(el); return a ? a.getSelection() : []; },
    clearSelection(el) { const a = get(el); if (a) a.clearSelection(); },
    /* 상세가 열린 행을 표시한다(aria-current). 상세를 닫으면 null 로 지운다. 표시가 있는 동안 ↑↓ 이 상세를 따라 바꾼다 */
    setCurrent(el, key) { const a = get(el); if (a) a.setCurrent(key); },
    refresh(el) { const a = get(el); if (a) a.refresh(); }
  };
})();
