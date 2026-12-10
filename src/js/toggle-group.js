/* ToggleGroup — 여러 개 켜기(체크 성격, role=group) 또는 하나만(라디오 성격, role=radiogroup).
   마크업: <div class="cherrie-toggle-group" data-cherrie="toggle-group" data-mode="multiple|single" aria-label="…">
             <button class="cherrie-toggle-button" data-value="left" aria-pressed="false">…</button> …
   single 이면 단추는 role=radio·aria-checked 를 쓴다(스크립트가 바꿔 준다). 도구 막대 안이면 이동은 Toolbar 가 맡는다. */
(() => {
  const inst = new WeakMap();

  function setup(root) {
    const single = root.getAttribute("data-mode") === "single";
    const inToolbar = !!root.closest('[role="toolbar"]');
    root.setAttribute("role", single ? "radiogroup" : "group");

    function items() { return Array.prototype.slice.call(root.querySelectorAll(".cherrie-toggle-button")); }
    function enabled() { return items().filter(b => !b.disabled && b.getAttribute("aria-disabled") !== "true"); }
    function on(b) { return b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-checked") === "true"; }
    function paint(b, v) {
      if (Cherrie.toggleButton) Cherrie.toggleButton.set(b, v);
      else b.setAttribute(single ? "aria-checked" : "aria-pressed", v ? "true" : "false");
    }
    function value() {
      const v = items().filter(on).map(b => b.getAttribute("data-value") || b.textContent.trim());
      return single ? (v[0] || null) : v;
    }
    function emit() { root.dispatchEvent(new CustomEvent("cherrie-toggle-group:change", { bubbles: true, detail: { value: value() } })); }

    const start = items().map(on);
    if (single) {
      items().forEach(b => { b.setAttribute("role", "radio"); b.removeAttribute("aria-pressed"); });
    } else {
      items().forEach(b => { b.removeAttribute("role"); b.removeAttribute("aria-checked"); });
    }
    items().forEach((b, i) => { paint(b, start[i]); });

    /* 이동할 칸은 하나만 tabindex 0 (roving). 도구 막대 안이면 Toolbar 가 맡는다. */
    function rove(target) {
      if (inToolbar) return;
      const list = enabled();
      const cur = target || (single ? list.filter(on)[0] : null) || list[0];
      items().forEach(b => { b.tabIndex = b === cur ? 0 : -1; });
    }
    rove();

    function select(b) {
      if (single) {
        if (on(b)) return;
        items().forEach(x => { paint(x, x === b); });
      } else {
        paint(b, !on(b));
      }
      emit();
    }

    function onClick(e) {
      const b = e.target.closest && e.target.closest(".cherrie-toggle-button");
      if (!b || !root.contains(b) || b.disabled || b.getAttribute("aria-disabled") === "true") return;
      select(b);
      rove(b);
    }
    function onKey(e) {
      if (inToolbar) return;
      const b = e.target.closest && e.target.closest(".cherrie-toggle-button");
      if (!b) return;
      const list = enabled();
      const i = list.indexOf(b);
      let next;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = list[(i + 1) % list.length];
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = list[(i - 1 + list.length) % list.length];
      else if (e.key === "Home") next = list[0];
      else if (e.key === "End") next = list[list.length - 1];
      else return;
      e.preventDefault();
      next.focus();
      rove(next);
      if (single) select(next); // 라디오는 이동하면서 고른다
    }
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);

    inst.set(root, {
      value,
      set(v) {
        const vals = [].concat(v == null ? [] : v);
        items().forEach(b => { paint(b, vals.includes(b.getAttribute("data-value") || b.textContent.trim())); });
        rove();
        emit();
      }
    });
    return function cleanup() {
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    const r = Cherrie.byId(idOrEl);
    if (r && !inst.get(r)) Cherrie.init(r.parentNode || document);
    return r && inst.get(r);
  }

  Cherrie.register("toggle-group", setup);
  Cherrie.toggleGroup = {
    value(idOrEl) { const a = get(idOrEl); return a ? a.value() : null; },
    set(idOrEl, v) { const a = get(idOrEl); if (a) a.set(v); }
  };
})();
