/* OverflowList — 원본 항목을 유지한 채 한 줄과 펼친 상자 사이로 옮긴다. */
(() => {
  const states = new WeakMap();
  let sequence = 0;
  Armatura.register("overflow-list", root => {
    const track = root.querySelector(".ui-overflow__track"), more = root.querySelector(".ui-overflow__more"), panel = root.querySelector(".ui-overflow__panel"), list = root.querySelector(".ui-overflow__panel-list");
    if (!track || !more || !panel || !list) return;
    let items = [].slice.call(track.querySelectorAll(".ui-overflow__item")), version = 0, frame;
    if (!panel.id) panel.id = `ui-overflow-panel-${++sequence}`;
    more.setAttribute("aria-controls", panel.id); more.setAttribute("aria-expanded", "false"); more.setAttribute("aria-haspopup", "dialog");
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "나머지 항목"); panel.tabIndex = -1; panel.hidden = true;
    function close(restore, instant) {
      if (panel.hidden) return;
      const token = ++version; more.setAttribute("aria-expanded", "false");
      function end() { if (token === version) panel.hidden = true; }
      if (instant) { panel.removeAttribute("data-state"); end(); } else Armatura.motion.leave(panel, end);
      if (restore) more.focus();
    }
    function open() {
      if (more.hidden) return;
      ++version; panel.removeAttribute("data-state"); panel.hidden = false; more.setAttribute("aria-expanded", "true"); panel.focus();
    }
    function refresh() {
      items = items.filter(i => root.contains(i));
      [].forEach.call(root.querySelectorAll(".ui-overflow__item"), i => { if (!items.includes(i)) items.push(i); });
      const measure = document.createElement("div"); measure.className = "ui-overflow__measure ui-overflow__track"; measure.setAttribute("aria-hidden", "true"); measure.setAttribute("inert", "");
      const clones = items.map(i => { const c = i.cloneNode(true); c.removeAttribute("hidden"); measure.appendChild(c); return c; });
      const button = more.cloneNode(true); button.hidden = false; button.textContent = `+${items.length}`; measure.appendChild(button);
      [].forEach.call(measure.querySelectorAll("[id]"), i => { i.removeAttribute("id"); }); [].forEach.call(measure.querySelectorAll("[data-ui]"), i => { i.removeAttribute("data-ui"); }); root.appendChild(measure);
      const widths = clones.map(c => c.getBoundingClientRect().width);
      const buttonWidth = button.getBoundingClientRect().width, gap = parseFloat(getComputedStyle(track).columnGap) || 0, available = track.clientWidth;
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
      if (!remaining) close(false, true);
      if (list.contains(active) && panel.hidden) more.hidden ? items[0] && items[0].querySelector(Armatura.focus.selector) && items[0].querySelector(Armatura.focus.selector).focus() : more.focus();
    }
    function click(e) { if (e.target.closest(".ui-overflow__more") === more) { if (more.getAttribute("aria-expanded") === "true") close(true); else open(); } }
    function outside(e) { if (!root.contains(e.target)) close(false); }
    function key(e) { if (e.key === "Escape" && !panel.hidden) { e.preventDefault(); close(true); } }
    function focusout(e) { if (e.relatedTarget && !root.contains(e.relatedTarget)) close(false); }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(refresh); }
    const resize = new ResizeObserver(schedule); resize.observe(track); items.forEach(i => { resize.observe(i); });
    const mutation = new MutationObserver(schedule); mutation.observe(root, { attributes: true, attributeFilter: ["data-max"] });
    root.addEventListener("click", click); root.addEventListener("keydown", key); root.addEventListener("focusout", focusout); document.addEventListener("pointerdown", outside);
    if (document.fonts) document.fonts.ready.then(schedule);
    refresh(); states.set(root, { refresh, open, close() { close(true); } });
    return () => { cancelAnimationFrame(frame); resize.disconnect(); mutation.disconnect(); root.removeEventListener("click", click); root.removeEventListener("keydown", key); root.removeEventListener("focusout", focusout); document.removeEventListener("pointerdown", outside); states.delete(root); };
  });
  Armatura.overflowList = {};
  ["refresh", "open", "close"].forEach(method => { Armatura.overflowList[method] = root => { root = Armatura.byId(root); if (states.has(root)) states.get(root)[method](); }; });
})();
