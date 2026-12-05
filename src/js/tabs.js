/* Tabs — 선택, 화살표·Home/End, 미끄러지는 표시줄. */
(function () {
  Armatura.register("tabs", function (root) {
    var list = root.querySelector('[role="tablist"]');
    if (!list) return;
    var segmented = root.classList.contains("ui-tabs--segmented");
    var indicator = list.querySelector(".ui-tabs__indicator");
    if (!indicator) {
      indicator = document.createElement("span");
      indicator.className = "ui-tabs__indicator";
      indicator.setAttribute("aria-hidden", "true");
      list.insertBefore(indicator, list.firstChild);
    }

    function tabs() { return Array.prototype.slice.call(list.querySelectorAll('[role="tab"]')); }
    function enabled() { return tabs().filter(function (t) { return !t.disabled; }); }
    function current() { return tabs().filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0]; }

    function place(animate) {
      var tab = current();
      if (!tab) return;
      var inset = segmented ? 0 : 8; // 밑줄은 ::after 와 같은 안쪽 여백
      if (!animate) list.removeAttribute("data-ready");
      else if (!list.hasAttribute("data-ready")) { list.setAttribute("data-ready", ""); void list.offsetWidth; }
      list.style.setProperty("--_x", (tab.offsetLeft + inset) + "px");
      list.style.setProperty("--_w", String(tab.offsetWidth - inset * 2));
      list.style.setProperty("--_px", (tab.offsetWidth - inset * 2) + "px");
    }

    function select(tab, focus) {
      if (!tab || tab.disabled) return;
      tabs().forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      // 패널: 선택된 탭이 가리키는 것만 보인다. 패널 하나를 나눠 쓰면 이름표만 바꾼다.
      tabs().forEach(function (t) {
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (!p) return;
        if (t === tab) { p.hidden = false; p.setAttribute("aria-labelledby", t.id); }
        else if (p.id !== tab.getAttribute("aria-controls")) p.hidden = true;
      });
      place(true);
      if (focus) tab.focus();
      root.dispatchEvent(new CustomEvent("ui-tabs:change", { bubbles: true, detail: { tab: tab } })); /* 옛 이름도 보낸다(다음 큰 판에서 뺀다) */ root.dispatchEvent(new CustomEvent("ui-tabs-change", { bubbles: true, detail: { tab: tab } }));
    }

    function onClick(e) {
      var tab = e.target.closest && e.target.closest('[role="tab"]');
      if (tab && list.contains(tab)) select(tab, false);
    }
    function onKey(e) {
      var tab = e.target.closest && e.target.closest('[role="tab"]');
      if (!tab) return;
      var items = enabled(), i = items.indexOf(tab), next;
      if (e.key === "ArrowRight") next = items[(i + 1) % items.length];
      else if (e.key === "ArrowLeft") next = items[(i - 1 + items.length) % items.length];
      else if (e.key === "Home") next = items[0];
      else if (e.key === "End") next = items[items.length - 1];
      else return;
      e.preventDefault();
      select(next, true);
    }
    list.addEventListener("click", onClick);
    list.addEventListener("keydown", onKey);

    var ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () { place(false); requestAnimationFrame(function () { place(true); }); });
      ro.observe(list);
      tabs().forEach(function (t) { ro.observe(t); });
    }

    // 처음 자리는 움직임 없이 잡는다
    if (!current()) { var f = enabled()[0]; if (f) select(f, false); }
    place(false);
    requestAnimationFrame(function () { place(true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(false); requestAnimationFrame(function () { place(true); }); });

    return function cleanup() {
      list.removeEventListener("click", onClick);
      list.removeEventListener("keydown", onKey);
      if (ro) ro.disconnect();
      indicator.remove();
    };
  });
})();
