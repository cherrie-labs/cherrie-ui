/* OverflowList — 원본 항목을 유지한 채 한 줄과 펼친 상자 사이로 옮긴다.
   펼친 상자는 +N 단추의 popover(popovertarget)다. 바깥 누르기·Esc 로 닫히는 것과 자리 잡기는 브라우저가 한다. */
(() => {
  const states = new WeakMap();
  let sequence = 0;
  Cherrie.register("overflow-list", root => {
    const track = root.querySelector(".cherrie-overflow__track"), more = root.querySelector(".cherrie-overflow__more"), panel = root.querySelector(".cherrie-overflow__panel"), list = root.querySelector(".cherrie-overflow__panel-list");
    if (!track || !more || !panel || !list) return;
    let items = [].slice.call(track.querySelectorAll(".cherrie-overflow__item")), frame;
    if (!panel.id) panel.id = `cherrie-overflow-panel-${++sequence}`;
    more.setAttribute("aria-controls", panel.id); more.setAttribute("aria-expanded", "false"); more.setAttribute("aria-haspopup", "dialog");
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "나머지 항목"); panel.tabIndex = -1;
    Cherrie.float.to(panel, more); more.setAttribute("popovertarget", panel.id);
    function isOpen() { return Cherrie.float.isOpen(panel); }
    function close(restore) {
      if (!isOpen()) return;
      Cherrie.float.hide(panel);
      if (restore) more.focus();
    }
    function open() { if (!more.hidden) Cherrie.float.show(panel); }
    function toggle(e) {
      more.setAttribute("aria-expanded", e.newState === "open" ? "true" : "false");
      if (e.newState === "open") panel.focus();
      else if (document.activeElement === document.body) more.focus();
    }
    function refresh() {
      items = items.filter(i => root.contains(i));
      [].forEach.call(root.querySelectorAll(".cherrie-overflow__item"), i => { if (!items.includes(i)) items.push(i); });
      const measure = document.createElement("div"); measure.className = "cherrie-overflow__measure cherrie-overflow__track"; measure.setAttribute("aria-hidden", "true"); measure.setAttribute("inert", "");
      const clones = items.map(i => { const c = i.cloneNode(true); c.removeAttribute("hidden"); measure.appendChild(c); return c; });
      const button = more.cloneNode(true); button.hidden = false; button.textContent = `+${items.length}`; measure.appendChild(button);
      [].forEach.call(measure.querySelectorAll("[id]"), i => { i.removeAttribute("id"); }); [].forEach.call(measure.querySelectorAll("[data-cherrie]"), i => { i.removeAttribute("data-cherrie"); }); root.appendChild(measure);
      const widths = clones.map(c => c.getBoundingClientRect().width);
      const trackStyle = getComputedStyle(track), buttonWidth = button.getBoundingClientRect().width, gap = parseFloat(trackStyle.columnGap) || 0, available = track.clientWidth - (parseFloat(trackStyle.paddingLeft) || 0) - (parseFloat(trackStyle.paddingRight) || 0);
      measure.remove();
      let max = Number(root.getAttribute("data-max")); if (!root.hasAttribute("data-max") || !isFinite(max)) max = items.length; max = Math.max(0, Math.floor(max));
      let count = 0, used = 0;
      const total = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, widths.length - 1) * gap;
      if (items.length <= max && total <= available) count = items.length;
      widths.forEach((width, index) => {
        if (index !== count || count >= max) return;
        const next = used + (count ? gap : 0) + width;
        const reserve = index < items.length - 1 ? gap + buttonWidth : 0;
        if (next + reserve <= available) { used = next; count++; }
      });
      const active = document.activeElement;
      items.forEach((i, index) => { const target = index < count ? track : list; if (i.parentElement !== target) target.insertBefore(i, target === track ? more : null); });
      const remaining = items.length - count;
      more.hidden = remaining === 0; more.textContent = `+${remaining}`; more.setAttribute("aria-label", `항목 ${remaining}개 더 보기`);
      if (!remaining) close(false);
      if (list.contains(active) && !isOpen()) more.hidden ? items[0] && items[0].querySelector(Cherrie.focus.selector) && items[0].querySelector(Cherrie.focus.selector).focus() : more.focus();
    }
    function focusout(e) { if (e.relatedTarget && !root.contains(e.relatedTarget)) close(false); }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(refresh); }
    const resize = new ResizeObserver(schedule); resize.observe(track); items.forEach(i => { resize.observe(i); });
    const mutation = new MutationObserver(schedule); mutation.observe(root, { attributes: true, attributeFilter: ["data-max"] });
    panel.addEventListener("toggle", toggle); root.addEventListener("focusout", focusout);
    if (document.fonts) document.fonts.ready.then(schedule);
    refresh(); states.set(root, { refresh, open, close() { close(true); } });
    return () => { cancelAnimationFrame(frame); resize.disconnect(); mutation.disconnect(); panel.removeEventListener("toggle", toggle); root.removeEventListener("focusout", focusout); states.delete(root); };
  });
  Cherrie.overflowList = {};
  ["refresh", "open", "close"].forEach(method => { Cherrie.overflowList[method] = root => { root = Cherrie.byId(root); if (states.has(root)) states.get(root)[method](); }; });
})();
