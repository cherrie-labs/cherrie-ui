/* OverflowList — 원본 항목을 유지한 채 한 줄과 펼친 상자 사이로 옮긴다. */
(function () {
  var states = new WeakMap(), sequence = 0;
  Armatura.register("overflow-list", function (root) {
    var track = root.querySelector(".ui-overflow__track"), more = root.querySelector(".ui-overflow__more"), panel = root.querySelector(".ui-overflow__panel"), list = root.querySelector(".ui-overflow__panel-list");
    if (!track || !more || !panel || !list) return;
    var items = [].slice.call(track.querySelectorAll(".ui-overflow__item")), version = 0, frame;
    if (!panel.id) panel.id = "ui-overflow-panel-" + (++sequence);
    more.setAttribute("aria-controls", panel.id); more.setAttribute("aria-expanded", "false"); more.setAttribute("aria-haspopup", "dialog");
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "나머지 항목"); panel.tabIndex = -1; panel.hidden = true;
    function close(restore, instant) {
      if (panel.hidden) return;
      var token = ++version; more.setAttribute("aria-expanded", "false");
      function end() { if (token === version) panel.hidden = true; }
      if (instant) { panel.removeAttribute("data-state"); end(); } else Armatura.motion.leave(panel, end);
      if (restore) more.focus();
    }
    function open() {
      if (more.hidden) return;
      ++version; panel.removeAttribute("data-state"); panel.hidden = false; more.setAttribute("aria-expanded", "true"); panel.focus();
    }
    function refresh() {
      items = items.filter(function (i) { return root.contains(i); });
      [].forEach.call(root.querySelectorAll(".ui-overflow__item"), function (i) { if (items.indexOf(i) < 0) items.push(i); });
      var measure = document.createElement("div"); measure.className = "ui-overflow__measure ui-overflow__track"; measure.setAttribute("aria-hidden", "true"); measure.setAttribute("inert", "");
      var clones = items.map(function (i) { var c = i.cloneNode(true); c.removeAttribute("hidden"); measure.appendChild(c); return c; });
      var button = more.cloneNode(true); button.hidden = false; button.textContent = "+" + items.length; measure.appendChild(button);
      [].forEach.call(measure.querySelectorAll("[id]"), function (i) { i.removeAttribute("id"); }); [].forEach.call(measure.querySelectorAll("[data-ui]"), function (i) { i.removeAttribute("data-ui"); }); root.appendChild(measure);
      var widths = clones.map(function (c) { return c.getBoundingClientRect().width; });
      var buttonWidth = button.getBoundingClientRect().width, gap = parseFloat(getComputedStyle(track).columnGap) || 0, available = track.clientWidth;
      measure.remove();
      var max = Number(root.getAttribute("data-max")); if (!root.hasAttribute("data-max") || !isFinite(max)) max = items.length; max = Math.max(0, Math.floor(max));
      var count = 0, used = 0;
      var total = widths.reduce(function (sum, width) { return sum + width; }, 0) + Math.max(0, widths.length - 1) * gap;
      if (items.length <= max && total <= available) count = items.length;
      widths.forEach(function (width, index) {
        if (index !== count || count >= max) return;
        var next = used + (count ? gap : 0) + width;
        var reserve = index < items.length - 1 ? gap + buttonWidth : 0;
        if (next + reserve <= available) { used = next; count++; }
      });
      var active = document.activeElement;
      items.forEach(function (i, index) { var target = index < count ? track : list; if (i.parentElement !== target) target.insertBefore(i, target === track ? more : null); });
      var remaining = items.length - count;
      more.hidden = remaining === 0; more.textContent = "+" + remaining; more.setAttribute("aria-label", "항목 " + remaining + "개 더 보기");
      if (!remaining) close(false, true);
      if (list.contains(active) && panel.hidden) more.hidden ? items[0] && items[0].querySelector(Armatura.focus.selector) && items[0].querySelector(Armatura.focus.selector).focus() : more.focus();
    }
    function click(e) { if (e.target.closest(".ui-overflow__more") === more) { if (more.getAttribute("aria-expanded") === "true") close(true); else open(); } }
    function outside(e) { if (!root.contains(e.target)) close(false); }
    function key(e) { if (e.key === "Escape" && !panel.hidden) { e.preventDefault(); close(true); } }
    function focusout(e) { if (e.relatedTarget && !root.contains(e.relatedTarget)) close(false); }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(refresh); }
    var resize = new ResizeObserver(schedule); resize.observe(track); items.forEach(function (i) { resize.observe(i); });
    var mutation = new MutationObserver(schedule); mutation.observe(root, { attributes: true, attributeFilter: ["data-max"] });
    root.addEventListener("click", click); root.addEventListener("keydown", key); root.addEventListener("focusout", focusout); document.addEventListener("pointerdown", outside);
    if (document.fonts) document.fonts.ready.then(schedule);
    refresh(); states.set(root, { refresh: refresh, open: open, close: function () { close(true); } });
    return function () { cancelAnimationFrame(frame); resize.disconnect(); mutation.disconnect(); root.removeEventListener("click", click); root.removeEventListener("keydown", key); root.removeEventListener("focusout", focusout); document.removeEventListener("pointerdown", outside); states.delete(root); };
  });
  Armatura.overflowList = {};
  ["refresh", "open", "close"].forEach(function (method) { Armatura.overflowList[method] = function (root) { root = Armatura.byId(root); if (states.has(root)) states.get(root)[method](); }; });
})();
