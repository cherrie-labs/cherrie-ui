/* Tabs — 선택, 화살표·Home/End, 미끄러지는 표시줄. */
(() => {
  Cherrie.register("tabs", root => {
    const list = root.querySelector('[role="tablist"]');
    if (!list) return;
    const segmented = root.classList.contains("cherrie-tabs--segmented");
    let indicator = list.querySelector(".cherrie-tabs__indicator");
    if (!indicator) {
      indicator = document.createElement("span");
      indicator.className = "cherrie-tabs__indicator";
      indicator.setAttribute("aria-hidden", "true");
      list.insertBefore(indicator, list.firstChild);
    }

    function tabs() { return Array.prototype.slice.call(list.querySelectorAll('[role="tab"]')); }
    function enabled() { return tabs().filter(t => !t.disabled); }
    function current() { return tabs().filter(t => t.getAttribute("aria-selected") === "true")[0]; }

    function place(animate) {
      const tab = current();
      if (!tab) return;
      // 밑줄은 ::after 와 같은 안쪽 여백(탭 좌우 여백 − 4, 글자 양쪽으로 4px 나온다). 앞 여백이 없는 첫 탭은 글자 x 에서 시작한다
      const pad = segmented ? null : getComputedStyle(tab);
      const start = segmented ? 0 : Math.max(0, parseFloat(pad.paddingLeft) - 4);
      const end = segmented ? 0 : Math.max(0, parseFloat(pad.paddingRight) - 4);
      if (!animate) list.removeAttribute("data-ready");
      else if (!list.hasAttribute("data-ready")) { list.setAttribute("data-ready", ""); void list.offsetWidth; }
      list.style.setProperty("--_x", `${tab.offsetLeft + start}px`);
      list.style.setProperty("--_w", String(tab.offsetWidth - start - end));
      list.style.setProperty("--_px", `${tab.offsetWidth - start - end}px`);
    }

    function select(tab, focus) {
      if (!tab || tab.disabled) return;
      tabs().forEach(t => {
        const on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      // 패널: 선택된 탭이 가리키는 것만 보인다. 패널 하나를 나눠 쓰면 이름표만 바꾼다.
      tabs().forEach(t => {
        const p = document.getElementById(t.getAttribute("aria-controls"));
        if (!p) return;
        if (t === tab) { p.hidden = false; p.setAttribute("aria-labelledby", t.id); }
        else if (p.id !== tab.getAttribute("aria-controls")) p.hidden = true;
      });
      place(true);
      if (focus) tab.focus();
      root.dispatchEvent(new CustomEvent("cherrie-tabs:change", { bubbles: true, detail: { tab } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ root.dispatchEvent(new CustomEvent("cherrie-tabs-change", { bubbles: true, detail: { tab } }));
    }

    function onClick(e) {
      const tab = e.target.closest && e.target.closest('[role="tab"]');
      if (tab && list.contains(tab)) select(tab, false);
    }
    function onKey(e) {
      const tab = e.target.closest && e.target.closest('[role="tab"]');
      if (!tab) return;
      const items = enabled();
      const i = items.indexOf(tab);
      let next;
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

    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => { place(false); requestAnimationFrame(() => { place(true); }); });
      ro.observe(list);
      tabs().forEach(t => { ro.observe(t); });
    }

    // 처음 자리는 움직임 없이 잡는다
    if (!current()) { const f = enabled()[0]; if (f) select(f, false); }
    place(false);
    requestAnimationFrame(() => { place(true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { place(false); requestAnimationFrame(() => { place(true); }); });

    return function cleanup() {
      list.removeEventListener("click", onClick);
      list.removeEventListener("keydown", onKey);
      if (ro) ro.disconnect();
      indicator.remove();
    };
  });
})();
