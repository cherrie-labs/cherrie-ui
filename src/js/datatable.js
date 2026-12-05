/* DataTable — 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표.
   <div class="ui-datatable" data-ui="datatable" [data-mode="server"] [data-size="20"] [data-total="1284"]> */
(function () {
  var CHEV_L = '<i class="ui-icon" data-icon="caret-left"></i>';
  var CHEV_R = '<i class="ui-icon" data-icon="caret-right"></i>';
  var SEARCH = '<i class="ui-icon" data-icon="magnifying-glass"></i>';
  var INBOX = '<i class="ui-icon" data-icon="tray"></i>';
  var INTERACTIVE = "a,button,input,select,textarea,label,summary,[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio],.ui-menu-anchor";
  var DENSITY = { compact: "ui-table--compact", comfortable: "ui-table--comfortable" };

  function fmt(n) { return n.toLocaleString("en-US"); }
  function num(v, d) { var n = parseInt(v, 10); return isNaN(n) ? d : n; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function toNumber(v) { return v === "" || v == null ? NaN : Number(String(v).replace(/,/g, "")); }
  function clean(s) { return String(s).replace(/\s+/g, " ").trim(); }
  function q1(el, sel) { return el.querySelector(sel); }

  function pageItems(total, page) {
    if (total <= 7) {
      var all = [];
      for (var i = 1; i <= total; i++) all.push(i);
      return all;
    }
    var keep = {};
    [1, total, page - 1, page, page + 1].forEach(function (p) { if (p >= 1 && p <= total) keep[p] = true; });
    if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
    if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
    var out = [], last = 0;
    Object.keys(keep).map(Number).sort(function (a, b) { return a - b; }).forEach(function (p) {
      if (p - last > 1) out.push(null);
      out.push(p);
      last = p;
    });
    return out;
  }

  function setup(root) {
    var table = q1(root, "table.ui-table");
    if (!table) return null;
    var thead = table.tHead || q1(table, "thead");
    var tbody = table.tBodies[0] || q1(table, "tbody");
    var wrap = table.closest(".ui-table-wrap");
    var live = q1(root, "[data-dt=live]");
    var searchInput = q1(root, "[data-dt=search]");
    var pagerEl = q1(root, "[data-dt=pagination]");
    var rangeEl = q1(root, "[data-dt=range]");
    var sizeSel = q1(root, "[data-dt=size]");
    var countEl = q1(root, "[data-dt=count]");
    var headBar = q1(root, ".ui-datatable__toolbar");
    var bulkBar = q1(root, ".ui-datatable__bulk");

    var st = {
      server: root.getAttribute("data-mode") === "server",
      rows: [], map: {},
      sort: { key: null, dir: "none" },
      q: "", filters: {},
      page: 1, size: num(root.getAttribute("data-size"), sizeSel ? num(sizeSel.value, 20) : 20),
      total: 0,
      selected: new Set(), expanded: new Set(), hiddenCols: new Set(),
      loading: false, timer: 0, liveTimer: 0
    };
    if (sizeSel) sizeSel.value = String(st.size);

    /* ── 읽어 들이기 ── */
    function ingest(trs) {
      var rows = [], map = {}, details = [];
      Array.prototype.forEach.call(trs, function (tr) {
        if (tr.classList.contains("ui-table__detail")) { details.push(tr); return; }
        var key = tr.getAttribute("data-key");
        if (key == null) return;
        var cells = {};
        Array.prototype.forEach.call(tr.querySelectorAll("td[data-col]"), function (td) {
          var text = clean(td.textContent);
          cells[td.getAttribute("data-col")] = { text: text, value: td.hasAttribute("data-value") ? td.getAttribute("data-value") : text };
        });
        var row = { key: key, el: tr, cells: cells, detail: null, index: rows.length };
        rows.push(row);
        map[key] = row;
      });
      details.forEach(function (d) {
        var r = map[d.getAttribute("data-detail-for")];
        if (r) r.detail = d;
      });
      st.rows = rows;
      st.map = map;
    }

    function ths() { return Array.prototype.slice.call(thead.querySelectorAll("th")); }
    function visibleCols() { return ths().filter(function (th) { return !th.hidden; }).length; }
    function colHead(key) { return q1(thead, 'th[data-col="' + key + '"]'); }

    /* ── 보이는 목록 ── */
    function matches(row) {
      var cols = Object.keys(st.filters);
      for (var i = 0; i < cols.length; i++) {
        var vals = st.filters[cols[i]];
        if (!vals.length) continue;
        var c = row.cells[cols[i]];
        if (!c || vals.indexOf(c.value) < 0) return false;
      }
      if (st.q) {
        var hay = Object.keys(row.cells).filter(function (k) { return !st.hiddenCols.has(k); })
          .map(function (k) { return row.cells[k].text; }).join(" ").toLowerCase();
        if (hay.indexOf(st.q.toLowerCase()) < 0) return false;
      }
      return true;
    }

    function sortRows(list) {
      var key = st.sort.key;
      if (!key || st.sort.dir === "none") return list;
      var th = colHead(key);
      var type = th && th.getAttribute("data-type");
      var numeric = type === "number" || type === "date";
      if (!type) {
        numeric = list.length > 0 && list.every(function (r) {
          var c = r.cells[key];
          return c && !isNaN(toNumber(c.value));
        });
      }
      var sign = st.sort.dir === "descending" ? -1 : 1;
      return list.slice().sort(function (a, b) {
        var av = a.cells[key] ? a.cells[key].value : "", bv = b.cells[key] ? b.cells[key].value : "";
        var r;
        if (numeric) {
          var an = toNumber(av), bn = toNumber(bv);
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
      var a = document.activeElement;
      if (!a || a === document.body || !root.contains(a)) return function () {};
      var pg = a.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg)) {
        var k = pg.getAttribute("data-pg");
        return function () {
          if (!pagerEl) return;
          var t = q1(pagerEl, '[data-pg="' + k + '"]:not(:disabled)') || q1(pagerEl, '[aria-current="page"]') || q1(pagerEl, "button:not(:disabled)");
          if (t) t.focus();
        };
      }
      var tr = a.closest("tbody tr");
      if (tr && tbody.contains(tr)) {
        var key = tr.getAttribute("data-key") || tr.getAttribute("data-detail-for");
        var idx = a === tr ? -1 : Array.prototype.indexOf.call(tr.querySelectorAll(Armatura.focus.selector), a);
        return function () {
          var row = st.map[key];
          if (!row || !tbody.contains(row.el)) return;
          var t = idx < 0 ? row.el : row.el.querySelectorAll(Armatura.focus.selector)[idx];
          if (t) t.focus();
        };
      }
      return function () {};
    }

    /* ── 그리기 ── */
    function skeletonRow() {
      var tr = document.createElement("tr");
      tr.className = "ui-table__loading";
      tr.setAttribute("aria-hidden", "true");
      ths().forEach(function (th) {
        var td = document.createElement("td");
        if (th.hidden) td.hidden = true;
        if (th.classList.contains("ui-table__num")) td.className = "ui-table__num";
        if (th.hasAttribute("data-col")) {
          td.innerHTML = '<span class="ui-skeleton ui-skeleton--text"></span>';
        }
        tr.appendChild(td);
      });
      return tr;
    }

    function emptyRow() {
      var tr = document.createElement("tr");
      tr.className = "ui-table__empty";
      var td = document.createElement("td");
      td.colSpan = Math.max(1, visibleCols());
      var searching = !!st.q;
      td.innerHTML = '<div class="ui-empty ui-empty--compact"><span class="ui-empty__mark">' + (searching ? SEARCH : INBOX) + '</span>' +
        '<p class="ui-empty__title"></p><p class="ui-empty__text"></p></div>';
      var title = q1(td, ".ui-empty__title"), text = q1(td, ".ui-empty__text");
      if (searching) {
        title.textContent = "‘" + st.q + "’와 맞는 항목이 없습니다";
        text.textContent = "철자를 확인하거나 다른 낱말로 찾아 보세요.";
        var actions = document.createElement("div");
        actions.className = "ui-empty__actions";
        actions.innerHTML = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-dt="clear-search">검색 지우기</button>';
        q1(td, ".ui-empty").appendChild(actions);
      } else {
        title.textContent = "표시할 항목이 없습니다";
        text.textContent = "조건을 바꾸거나 새 항목을 추가해 보세요.";
      }
      tr.appendChild(td);
      return tr;
    }

    function applyHidden(scope) {
      st.hiddenCols.forEach(function (k) {
        Array.prototype.forEach.call(scope.querySelectorAll('[data-col="' + k + '"]'), function (c) { c.hidden = true; });
      });
    }

    function syncRow(row) {
      var tr = row.el, sel = st.selected.has(row.key);
      var cb = q1(tr, "td.ui-table__select input[type=checkbox]");
      if (cb) cb.checked = sel;
      if (sel) tr.setAttribute("aria-selected", "true"); else tr.removeAttribute("aria-selected");
      var ex = q1(tr, ".ui-table__expand");
      if (ex) ex.setAttribute("aria-expanded", st.expanded.has(row.key) ? "true" : "false");
      if (openable(tr)) { tr.tabIndex = 0; tr.classList.add("ui-table__row--interactive"); }
    }

    function openable(tr) { return tr.hasAttribute("data-href") || tr.hasAttribute("data-open") || root.hasAttribute("data-row-open"); }

    function pageCount() { return Math.max(1, Math.ceil(st.total / st.size)); }

    function render() {
      var restore = captureFocus();
      var pageRows;
      if (st.server) {
        st.total = st.total || 0;
        pageRows = st.rows;
      } else {
        var list = sortRows(st.rows.filter(matches));
        st.total = list.length;
        st.page = clamp(st.page, 1, pageCount());
        pageRows = list.slice((st.page - 1) * st.size, st.page * st.size);
      }
      st.page = clamp(st.page, 1, pageCount());
      var nodes = [];
      if (st.loading) {
        var n = Math.min(st.size, 10);
        for (var i = 0; i < n; i++) nodes.push(skeletonRow());
      } else if (!pageRows.length) {
        nodes.push(emptyRow());
      } else {
        pageRows.forEach(function (row) {
          syncRow(row);
          applyHidden(row.el);
          nodes.push(row.el);
          if (row.detail && st.expanded.has(row.key)) { applyDetailSpan(row.detail); nodes.push(row.detail); }
        });
      }
      while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
      var frag = document.createDocumentFragment();
      nodes.forEach(function (n2) { frag.appendChild(n2); });
      tbody.appendChild(frag);
      if (st.loading) tbody.setAttribute("aria-busy", "true"); else tbody.removeAttribute("aria-busy");
      ths().forEach(function (th) { th.hidden = st.hiddenCols.has(th.getAttribute("data-col")); });
      updateFoot();
      updateSelectState();
      restore();
    }

    function applyDetailSpan(d) {
      var td = q1(d, "td");
      if (td) td.colSpan = Math.max(1, visibleCols());
    }

    function updateFoot() {
      var total = st.total, pages = pageCount();
      if (rangeEl) {
        if (!total) rangeEl.textContent = "0건";
        else {
          var from = (st.page - 1) * st.size + 1, to = Math.min(st.page * st.size, total);
          rangeEl.textContent = fmt(from) + "–" + fmt(to) + " / " + fmt(total) + "건";
        }
      }
      if (pagerEl) {
        var prev = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-pg="prev"' + (st.page <= 1 ? " disabled" : "") + '>' + CHEV_L + '이전</button>';
        var next = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-pg="next"' + (st.page >= pages ? " disabled" : "") + '>다음' + CHEV_R + '</button>';
        var items = pageItems(pages, st.page).map(function (p) {
          if (p === null) return '<li><span class="ui-pagination__gap" aria-hidden="true">…</span></li>';
          return '<li><button type="button" class="ui-pagination__page" data-pg="' + p + '" aria-label="' + p + '쪽"' + (p === st.page ? ' aria-current="page"' : "") + '>' + p + '</button></li>';
        }).join("");
        pagerEl.innerHTML = prev + '<ul class="ui-pagination__list">' + items + '</ul>' + next;
      }
    }

    /* ── 선택 ── */
    function pageRowObjs() {
      return Array.prototype.map.call(tbody.querySelectorAll("tr[data-key]"), function (tr) { return st.map[tr.getAttribute("data-key")]; }).filter(Boolean);
    }

    function updateSelectState() {
      var all = q1(thead, "th.ui-table__select input[type=checkbox]");
      if (all) {
        var rows = pageRowObjs(), n = rows.filter(function (r) { return st.selected.has(r.key); }).length;
        all.checked = rows.length > 0 && n === rows.length;
        all.indeterminate = n > 0 && n < rows.length;
        all.disabled = rows.length === 0;
      }
      var size = st.selected.size;
      if (countEl) countEl.textContent = fmt(size);
      var on = size > 0;
      if ((root.getAttribute("data-bulk") === "true") !== on) root.setAttribute("data-bulk", on ? "true" : "false");
      if (headBar) headBar.inert = on;
      if (bulkBar) bulkBar.inert = !on;
    }

    function emitSelect() {
      var keys = Array.from(st.selected);
      emit("select", { keys: keys });
      announce(fmt(st.total) + "건 중 " + fmt(keys.length) + "개 선택됨");
    }

    function setSelected(keys, on) {
      var changed = false;
      keys.forEach(function (k) {
        if (on && !st.selected.has(k)) { st.selected.add(k); changed = true; }
        if (!on && st.selected.has(k)) { st.selected.delete(k); changed = true; }
      });
      pageRowObjs().forEach(syncRow);
      updateSelectState();
      return changed;
    }

    /* ── 알림 · 이벤트 ── */
    function emit(name, detail) {
      return root.dispatchEvent(new CustomEvent("ui-datatable:" + name, { bubbles: true, cancelable: name === "open", detail: detail }));
    }
    function announce(msg) {
      if (!live) return;
      clearTimeout(st.liveTimer);
      live.textContent = "";
      st.liveTimer = setTimeout(function () { live.textContent = msg; }, 30);
    }

    /* ── 동작 ── */
    function goPage(p, silent) {
      var next = clamp(p, 1, pageCount());
      if (next === st.page) return;
      st.page = next;
      if (st.server) { var restore = captureFocus(); updateFoot(); restore(); emit("page", { page: st.page, size: st.size }); }
      else render();
      if (wrap) wrap.scrollTop = 0;
      if (!silent) announce(st.page + "쪽");
    }

    function setSort(key, dir) {
      st.sort = { key: dir === "none" ? null : key, dir: dir };
      ths().forEach(function (th) {
        if (!th.hasAttribute("aria-sort")) return;
        th.setAttribute("aria-sort", th.getAttribute("data-col") === key ? dir : "none");
      });
      st.page = 1;
      var th2 = colHead(key), label = th2 ? clean(th2.textContent) : key;
      announce(dir === "none" ? label + " 정렬 해제" : label + (dir === "ascending" ? " 오름차순" : " 내림차순") + " 정렬");
      if (st.server) { updateFoot(); emit("sort", { key: key, dir: dir === "ascending" ? "asc" : dir === "descending" ? "desc" : "none" }); }
      else render();
    }

    function applySearch(q) {
      q = q.trim();
      if (q === st.q) return;
      st.q = q;
      st.page = 1;
      if (st.server) { emit("search", { q: q }); return; }
      render();
      announce(q ? "검색 결과 " + fmt(st.total) + "건" : "검색을 지웠습니다");
    }

    function onSearchInput() {
      clearTimeout(st.timer);
      st.timer = setTimeout(function () { applySearch(searchInput.value); }, 150);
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
      var btn = e.target.closest(".ui-table__sort");
      if (!btn) return;
      var th = btn.closest("th");
      var key = th.getAttribute("data-col");
      if (!key) return;
      var cur = th.getAttribute("aria-sort") || "none";
      setSort(key, cur === "none" ? "ascending" : cur === "ascending" ? "descending" : "none");
    }

    function toggleExpand(btn) {
      var tr = btn.closest("tr"), row = st.map[tr.getAttribute("data-key")];
      if (!row) return;
      var open = !st.expanded.has(row.key);
      if (open) st.expanded.add(row.key); else st.expanded.delete(row.key);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (row.detail) {
        if (open) { applyDetailSpan(row.detail); applyHidden(row.detail); tr.parentNode.insertBefore(row.detail, tr.nextSibling); }
        else if (row.detail.parentNode) row.detail.parentNode.removeChild(row.detail);
      }
    }

    function openRow(tr) {
      var href = tr.getAttribute("data-href");
      var ok = emit("open", { key: tr.getAttribute("data-key"), row: tr, href: href });
      if (ok && href) window.location.assign(href);
    }

    function onTbodyClick(e) {
      var t = e.target;
      var clear = t.closest && t.closest("[data-dt=clear-search]");
      if (clear) { clearSearch(); return; }
      var ex = t.closest(".ui-table__expand");
      if (ex) { toggleExpand(ex); return; }
      var trg = t.closest("[data-ui~=menu]");
      if (trg) { placeRowMenu(trg); return; }
      var tr = t.closest("tr[data-key]");
      if (!tr || !openable(tr)) return;
      if (t.closest(INTERACTIVE)) return;
      openRow(tr);
    }

    function onTbodyKey(e) {
      if (e.key === "Enter" && e.target.matches && e.target.matches("tr[data-key]") && openable(e.target)) {
        e.preventDefault();
        openRow(e.target);
      } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && e.target.closest("[data-ui~=menu]")) {
        var trg = e.target.closest("[data-ui~=menu]");
        setTimeout(function () { placeRowMenu(trg); }, 0);
      }
    }

    /* 표 안의 메뉴는 스크롤 상자 밖(화면 기준)으로 띄운다 */
    function placeRowMenu(trigger) {
      if (trigger.getAttribute("aria-expanded") !== "true") return;
      var menu = Armatura.byId(trigger.getAttribute("aria-controls"));
      if (!menu) return;
      var r = trigger.getBoundingClientRect();
      menu.removeAttribute("data-align");
      menu.style.right = "auto";
      var w = menu.offsetWidth, h = menu.offsetHeight;
      var left = clamp(r.right - w, 8, Math.max(8, window.innerWidth - w - 8));
      var top = r.bottom + 4;
      if (top + h > window.innerHeight - 8 && r.top - h - 4 > 8) top = r.top - h - 4;
      menu.style.left = left + "px";
      menu.style.top = top + "px";
    }
    function closeRowMenus(e) {
      if (e && e.target && e.target.closest && e.target.closest(".ui-menu")) return;
      Array.prototype.forEach.call(tbody.querySelectorAll('[data-ui~=menu][aria-expanded="true"]'), function (t) { Armatura.menu.close(t); });
    }

    function onTbodyChange(e) {
      var cb = e.target;
      if (!cb.matches || !cb.matches("td.ui-table__select input[type=checkbox]")) return;
      var key = cb.closest("tr").getAttribute("data-key");
      setSelected([key], cb.checked);
      emitSelect();
    }
    function onTheadChange(e) {
      var cb = e.target;
      if (!cb.matches || !cb.matches("th.ui-table__select input[type=checkbox]")) return;
      var keys = pageRowObjs().map(function (r) { return r.key; });
      setSelected(keys, cb.checked);
      emitSelect();
    }

    function onRootClick(e) {
      var t = e.target;
      var pg = t.closest && t.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg) && !pg.disabled) {
        var k = pg.getAttribute("data-pg");
        var p = k === "prev" ? st.page - 1 : k === "next" ? st.page + 1 : num(k, st.page);
        goPage(p);
        return;
      }
      var act = t.closest && t.closest("[data-action]");
      if (act && bulkBar && bulkBar.contains(act)) {
        emit("bulk", { action: act.getAttribute("data-action"), keys: Array.from(st.selected) });
        return;
      }
      if (t.closest && t.closest("[data-dt=clear]")) { clearSelection(true); return; }
      var f = t.closest && t.closest("[data-dt-filter]");
      if (f) toggleFilter(f);
    }

    function toggleFilter(btn) {
      var col = btn.getAttribute("data-col"), val = btn.getAttribute("data-value");
      var on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var list = st.filters[col] || (st.filters[col] = []);
      var i = list.indexOf(val);
      if (on && i < 0) list.push(val);
      if (!on && i >= 0) list.splice(i, 1);
      st.page = 1;
      if (st.server) { emit("filter", { filters: JSON.parse(JSON.stringify(st.filters)) }); return; }
      render();
      announce("필터 적용, " + fmt(st.total) + "건");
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
      announce("쪽당 " + st.size + "개");
    }

    function onMenuSelect(e) {
      var trg = e.target;
      if (!trg.hasAttribute || !trg.hasAttribute("data-dt-columns")) return;
      var item = e.detail.item, col = item.getAttribute("data-value");
      var show = item.getAttribute("aria-checked") === "true";
      if (!show) {
        var left = ths().filter(function (th) { return th.hasAttribute("data-col") && !th.hidden && th.getAttribute("data-col") !== col; });
        if (!left.length) { item.setAttribute("aria-checked", "true"); announce("열을 모두 숨길 수는 없습니다"); return; }
        st.hiddenCols.add(col);
      } else {
        st.hiddenCols.delete(col);
        // 다시 보이는 열의 칸을 모든 행에서 되살린다
        st.rows.forEach(function (r) {
          Array.prototype.forEach.call(r.el.querySelectorAll('[data-col="' + col + '"]'), function (c) { c.hidden = false; });
        });
      }
      render();
      announce(clean(item.textContent) + " 열 " + (show ? "보임" : "숨김"));
    }

    function onDensity(e) {
      var tab = e.detail && e.detail.tab;
      if (!tab || !tab.hasAttribute("data-density")) return;
      setDensity(tab.getAttribute("data-density"));
    }
    function setDensity(d) {
      table.classList.remove("ui-table--compact", "ui-table--comfortable");
      if (DENSITY[d]) table.classList.add(DENSITY[d]);
    }

    /* ── 시작 ── */
    ingest(tbody.querySelectorAll("tr"));
    if (st.server) st.total = num(root.getAttribute("data-total"), st.rows.length);
    var initSort = q1(thead, 'th[aria-sort="ascending"],th[aria-sort="descending"]');
    if (initSort && initSort.getAttribute("data-col")) st.sort = { key: initSort.getAttribute("data-col"), dir: initSort.getAttribute("aria-sort") };
    Array.prototype.forEach.call(root.querySelectorAll("[data-dt-columns]"), function (trg) {
      var menu = Armatura.byId(trg.getAttribute("aria-controls"));
      if (!menu) return;
      Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemcheckbox"][aria-checked="false"]'), function (it) {
        if (it.getAttribute("data-value")) st.hiddenCols.add(it.getAttribute("data-value"));
      });
    });
    var selTab = q1(root, '[role=tab][aria-selected=true][data-density]');
    if (selTab) setDensity(selTab.getAttribute("data-density"));
    if (searchInput && searchInput.value) st.q = searchInput.value.trim();
    Array.prototype.forEach.call(root.querySelectorAll('[data-dt-filter][aria-pressed="true"]'), function (b) {
      var c = b.getAttribute("data-col");
      (st.filters[c] || (st.filters[c] = [])).push(b.getAttribute("data-value"));
    });
    render();

    thead.addEventListener("click", onThClick);
    thead.addEventListener("change", onTheadChange);
    tbody.addEventListener("click", onTbodyClick);
    tbody.addEventListener("keydown", onTbodyKey);
    tbody.addEventListener("change", onTbodyChange);
    root.addEventListener("click", onRootClick);
    root.addEventListener("ui-menu:select", onMenuSelect);
    root.addEventListener("ui-tabs:change", onDensity);
    if (searchInput) { searchInput.addEventListener("input", onSearchInput); searchInput.addEventListener("keydown", onSearchKey); }
    if (sizeSel) sizeSel.addEventListener("change", onSizeChange);
    if (wrap) wrap.addEventListener("scroll", closeRowMenus);
    window.addEventListener("scroll", closeRowMenus, true);
    window.addEventListener("resize", closeRowMenus);

    var api = {
      setRows: function (html, opts) {
        opts = opts || {};
        var t = document.createElement("template");
        t.innerHTML = html;
        ingest(t.content.querySelectorAll("tr"));
        st.loading = false;
        var keys = {};
        st.rows.forEach(function (r) { keys[r.key] = 1; });
        if (st.server) {
          st.total = opts.total != null ? opts.total : st.rows.length;
          if (opts.page != null) st.page = opts.page;
        }
        render();
        if (st.server && opts.announce !== false) announce(st.q ? "검색 결과 " + fmt(st.total) + "건" : fmt(st.total) + "건");
      },
      setLoading: function (on) {
        st.loading = !!on;
        render();
        if (on) announce("불러오는 중입니다");
      },
      getSelection: function () { return Array.from(st.selected); },
      clearSelection: function () { clearSelection(false); },
      refresh: function () { render(); }
    };
    root._dt = api;

    return function cleanup() {
      clearTimeout(st.timer);
      clearTimeout(st.liveTimer);
      thead.removeEventListener("click", onThClick);
      thead.removeEventListener("change", onTheadChange);
      tbody.removeEventListener("click", onTbodyClick);
      tbody.removeEventListener("keydown", onTbodyKey);
      tbody.removeEventListener("change", onTbodyChange);
      root.removeEventListener("click", onRootClick);
      root.removeEventListener("ui-menu:select", onMenuSelect);
      root.removeEventListener("ui-tabs:change", onDensity);
      if (searchInput) { searchInput.removeEventListener("input", onSearchInput); searchInput.removeEventListener("keydown", onSearchKey); }
      if (sizeSel) sizeSel.removeEventListener("change", onSizeChange);
      if (wrap) wrap.removeEventListener("scroll", closeRowMenus);
      window.removeEventListener("scroll", closeRowMenus, true);
      window.removeEventListener("resize", closeRowMenus);
      root._dt = null;
    };
  }

  function get(idOrEl) {
    var el = Armatura.byId(idOrEl);
    if (!el) return null;
    if (!el._dt) Armatura.init(el);
    return el._dt || null;
  }

  Armatura.register("datatable", setup);
  Armatura.datatable = {
    setRows: function (el, html, opts) { var a = get(el); if (a) a.setRows(html, opts); },
    setLoading: function (el, on) { var a = get(el); if (a) a.setLoading(on); },
    getSelection: function (el) { var a = get(el); return a ? a.getSelection() : []; },
    clearSelection: function (el) { var a = get(el); if (a) a.clearSelection(); },
    refresh: function (el) { var a = get(el); if (a) a.refresh(); }
  };
})();
