(() => {
  const CHEV_L = '<i class="cherrie-icon" data-icon="caret-left"></i>';
  const CHEV_R = '<i class="cherrie-icon" data-icon="caret-right"></i>';

  function num(v, d) { const n = parseInt(v, 10); return isNaN(n) ? d : n; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* 보일 쪽 번호. 숫자는 쪽, null 은 「…」. 처음·끝·현재 앞뒤 하나씩 둔다. */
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

  function fmt(n) { return n.toLocaleString("en-US"); }

  function render(el, focusKey) {
    const st = el._pg;
    const compact = st.count != null;
    const prev = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="prev"${st.page <= 1 ? " disabled" : ""}>${CHEV_L}이전</button>`;
    const next = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="next"${st.page >= st.total ? " disabled" : ""}>다음${CHEV_R}</button>`;
    // 「3 / 60」 위치는 좁은 폭에서 쪽 번호 목록(또는 건수 요약) 대신 보인다
    const position = `<span class="cherrie-pagination__summary cherrie-pagination__position"><span class="cherrie-sr-only">${st.total}쪽 중 </span>${st.page}<span aria-hidden="true"> / ${fmt(st.total)}</span><span class="cherrie-sr-only">쪽</span></span>`;
    if (compact) {
      const from = (st.page - 1) * st.size + 1;
      const to = Math.min(st.page * st.size, st.count);
      el.innerHTML = `<span class="cherrie-pagination__summary cherrie-pagination__range">${fmt(from)}–${fmt(to)} / ${fmt(st.count)}건</span><span class="cherrie-pagination__nav">${prev}${position}${next}</span>`;
    } else {
      const items = pageItems(st.total, st.page).map(p => {
        if (p === null) return '<li><span class="cherrie-pagination__gap" aria-hidden="true">…</span></li>';
        return `<li><button type="button" class="cherrie-pagination__page" data-pg="${p}" aria-label="${p}쪽"${p === st.page ? ' aria-current="page"' : ""}>${p}</button></li>`;
      }).join("");
      el.innerHTML = `${prev}<ul class="cherrie-pagination__list">${items}</ul>${position}${next}`;
    }
    // 쪽이 하나뿐이면 넘길 곳이 없으니 숨긴다(건수 요약이 있는 compact 형은 요약을 위해 남긴다)
    el.hidden = !compact && st.total <= 1;
    // 쪽이 하나뿐인 compact 형: 600px 미만에서는 넘길 곳 없는 「이전 · 1 / 1 · 다음」 대신 건수 글자를 남긴다(CSS)
    el.toggleAttribute("data-single", compact && st.total <= 1);
    if (focusKey) {
      const target = el.querySelector(`[data-pg="${focusKey}"]:not(:disabled)`) || el.querySelector('[aria-current="page"]') || el.querySelector("button:not(:disabled)");
      if (target) target.focus();
    }
  }

  function totalOf(count, size, total) {
    return count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, total);
  }

  /* 상태를 바꾸고 다시 그린다. 쪽이 달라졌을 때만 change 를 올린다. 현재 쪽이 새 전체보다 크면 마지막 쪽으로 당긴다. */
  function apply(el, patch, silent) {
    const st = el._pg;
    const count = "count" in patch ? patch.count : st.count;
    const size = patch.size != null ? Math.max(1, patch.size) : st.size;
    let total = patch.total != null ? patch.total : (count != null ? 0 : st.total);
    total = totalOf(count, size, total);
    const page = clamp(patch.page != null ? patch.page : st.page, 1, total);
    if (page === st.page && total === st.total && count === st.count && size === st.size) return;
    const moved = page !== st.page;
    const hadFocus = el.contains(document.activeElement);
    el._pg = { total, page, count, size };
    el.setAttribute("data-page", String(page));
    if (count == null) el.setAttribute("data-total", String(total));
    render(el, hadFocus ? String(page) : null);
    if (moved && !silent) el.dispatchEvent(new CustomEvent("cherrie-pagination:change", { bubbles: true, detail: { page } }));
  }

  /* set(el, 3) · set(el, 3, true) 는 옛 형태 그대로다. set(el, { total, page, count, size, silent }) 으로 전체 쪽 수도 바꾼다. */
  function set(idOrEl, arg, silent) {
    const el = Cherrie.byId(idOrEl);
    if (!el || !el._pg) return;
    const patch = typeof arg === "object" && arg ? arg : { page: arg };
    const quiet = typeof arg === "object" && arg ? !!arg.silent : !!silent;
    const clean = {};
    ["total", "page", "size"].forEach(k => { if (patch[k] != null) { const n = parseInt(patch[k], 10); if (!isNaN(n)) clean[k] = n; } });
    if ("count" in patch) clean.count = patch.count == null ? null : Math.max(0, parseInt(patch.count, 10) || 0);
    apply(el, clean, quiet);
  }

  function readAttrs(el) {
    const patch = {};
    if (el.hasAttribute("data-count")) patch.count = num(el.getAttribute("data-count"), 0); else patch.count = null;
    if (el.hasAttribute("data-size")) patch.size = num(el.getAttribute("data-size"), 20);
    if (patch.count == null) patch.total = num(el.getAttribute("data-total"), 1);
    if (el.hasAttribute("data-page")) patch.page = num(el.getAttribute("data-page"), 1);
    return patch;
  }

  Cherrie.register("pagination", el => {
    const count = el.hasAttribute("data-count") ? num(el.getAttribute("data-count"), 0) : null;
    const size = num(el.getAttribute("data-size"), 20);
    const total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, num(el.getAttribute("data-total"), 1));
    el._pg = { total, page: clamp(num(el.getAttribute("data-page"), 1), 1, total), count, size };
    el.setAttribute("data-page", String(el._pg.page));
    render(el);
    function onClick(e) {
      const b = e.target.closest("[data-pg]");
      if (!b || !el.contains(b) || b.disabled) return;
      const key = b.getAttribute("data-pg");
      const page = key === "prev" ? el._pg.page - 1 : key === "next" ? el._pg.page + 1 : num(key, el._pg.page);
      if (page === el._pg.page) return;
      el._pg.page = clamp(page, 1, el._pg.total);
      el.setAttribute("data-page", String(el._pg.page));
      render(el, key);
      el.dispatchEvent(new CustomEvent("cherrie-pagination:change", { bubbles: true, detail: { page: el._pg.page } }));
    }
    el.addEventListener("click", onClick);
    /* data-total·data-page·data-count·data-size 를 바꾸면 따라간다(이벤트 없이). 스크립트가 쓴 값은 상태와 같아 건너뛴다 */
    let mo = null;
    if (typeof MutationObserver === "function") {
      mo = new MutationObserver(() => { apply(el, readAttrs(el), true); });
      mo.observe(el, { attributes: true, attributeFilter: ["data-total", "data-page", "data-count", "data-size"] });
    }
    return function cleanup() { el.removeEventListener("click", onClick); if (mo) mo.disconnect(); };
  });

  Cherrie.pagination = { set, get(idOrEl) { const el = Cherrie.byId(idOrEl); return el && el._pg ? el._pg.page : null; } };
})();
