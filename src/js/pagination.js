(function () {
  var CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  var CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';

  function num(v, d) { var n = parseInt(v, 10); return isNaN(n) ? d : n; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* 보일 쪽 번호. 숫자는 쪽, null 은 「…」. 처음·끝·현재 앞뒤 하나씩 둔다. */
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

  function fmt(n) { return n.toLocaleString("en-US"); }

  function render(el, focusKey) {
    var st = el._pg;
    var compact = st.count != null;
    var prev = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-pg="prev"' + (st.page <= 1 ? " disabled" : "") + '>' + CHEV_L + '이전</button>';
    var next = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-pg="next"' + (st.page >= st.total ? " disabled" : "") + '>다음' + CHEV_R + '</button>';
    if (compact) {
      var from = (st.page - 1) * st.size + 1;
      var to = Math.min(st.page * st.size, st.count);
      el.innerHTML = '<span class="ui-pagination__summary">' + fmt(from) + '–' + fmt(to) + ' / ' + fmt(st.count) + '건</span>' +
        '<span class="ui-pagination__nav">' + prev + next + '</span>';
    } else {
      var items = pageItems(st.total, st.page).map(function (p) {
        if (p === null) return '<li><span class="ui-pagination__gap" aria-hidden="true">…</span></li>';
        return '<li><button type="button" class="ui-pagination__page" data-pg="' + p + '" aria-label="' + p + '쪽"' +
          (p === st.page ? ' aria-current="page"' : "") + '>' + p + '</button></li>';
      }).join("");
      el.innerHTML = prev + '<ul class="ui-pagination__list">' + items + '</ul>' + next;
    }
    if (focusKey) {
      var target = el.querySelector('[data-pg="' + focusKey + '"]:not(:disabled)') || el.querySelector('[aria-current="page"]') || el.querySelector("button:not(:disabled)");
      if (target) target.focus();
    }
  }

  function set(idOrEl, page, silent) {
    var el = Armatura.byId(idOrEl);
    if (!el || !el._pg) return;
    var next = clamp(page, 1, el._pg.total);
    if (next === el._pg.page) return;
    var hadFocus = el.contains(document.activeElement);
    el._pg.page = next;
    el.setAttribute("data-page", String(next));
    render(el, hadFocus ? String(next) : null);
    if (!silent) el.dispatchEvent(new CustomEvent("ui-pagination:change", { bubbles: true, detail: { page: next } }));
  }

  Armatura.register("pagination", function (el) {
    var count = el.hasAttribute("data-count") ? num(el.getAttribute("data-count"), 0) : null;
    var size = num(el.getAttribute("data-size"), 20);
    var total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, num(el.getAttribute("data-total"), 1));
    el._pg = { total: total, page: clamp(num(el.getAttribute("data-page"), 1), 1, total), count: count, size: size };
    el.setAttribute("data-page", String(el._pg.page));
    render(el);
    function onClick(e) {
      var b = e.target.closest("[data-pg]");
      if (!b || !el.contains(b) || b.disabled) return;
      var key = b.getAttribute("data-pg");
      var page = key === "prev" ? el._pg.page - 1 : key === "next" ? el._pg.page + 1 : num(key, el._pg.page);
      if (page === el._pg.page) return;
      el._pg.page = clamp(page, 1, el._pg.total);
      el.setAttribute("data-page", String(el._pg.page));
      render(el, key);
      el.dispatchEvent(new CustomEvent("ui-pagination:change", { bubbles: true, detail: { page: el._pg.page } }));
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  Armatura.pagination = { set: set, get: function (idOrEl) { var el = Armatura.byId(idOrEl); return el && el._pg ? el._pg.page : null; } };
})();
