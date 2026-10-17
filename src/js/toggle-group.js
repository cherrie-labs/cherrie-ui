/* ToggleGroup — 여러 개 켜기(체크 성격, role=group) 또는 하나만(라디오 성격, role=radiogroup).
   마크업: <div class="ui-toggle-group" data-ui="toggle-group" data-mode="multiple|single" aria-label="…">
             <button class="ui-toggle-button" data-value="left" aria-pressed="false">…</button> …
   single 이면 단추는 role=radio·aria-checked 를 쓴다(스크립트가 바꿔 준다). 도구 막대 안이면 이동은 Toolbar 가 맡는다. */
(function () {
  var inst = new WeakMap();

  function setup(root) {
    var single = root.getAttribute("data-mode") === "single";
    var inToolbar = !!root.closest('[role="toolbar"]');
    root.setAttribute("role", single ? "radiogroup" : "group");

    function items() { return Array.prototype.slice.call(root.querySelectorAll(".ui-toggle-button")); }
    function enabled() { return items().filter(function (b) { return !b.disabled && b.getAttribute("aria-disabled") !== "true"; }); }
    function on(b) { return b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-checked") === "true"; }
    function paint(b, v) {
      if (Armatura.toggleButton) Armatura.toggleButton.set(b, v);
      else b.setAttribute(single ? "aria-checked" : "aria-pressed", v ? "true" : "false");
    }
    function value() {
      var v = items().filter(on).map(function (b) { return b.getAttribute("data-value") || b.textContent.trim(); });
      return single ? (v[0] || null) : v;
    }
    function emit() { root.dispatchEvent(new CustomEvent("ui-toggle-group:change", { bubbles: true, detail: { value: value() } })); }

    var start = items().map(on);
    if (single) {
      items().forEach(function (b) { b.setAttribute("role", "radio"); b.removeAttribute("aria-pressed"); });
    } else {
      items().forEach(function (b) { b.removeAttribute("role"); b.removeAttribute("aria-checked"); });
    }
    items().forEach(function (b, i) { paint(b, start[i]); });

    /* 이동할 칸은 하나만 tabindex 0 (roving). 도구 막대 안이면 Toolbar 가 맡는다. */
    function rove(target) {
      if (inToolbar) return;
      var list = enabled();
      var cur = target || (single ? list.filter(on)[0] : null) || list[0];
      items().forEach(function (b) { b.tabIndex = b === cur ? 0 : -1; });
    }
    rove();

    function select(b) {
      if (single) {
        if (on(b)) return;
        items().forEach(function (x) { paint(x, x === b); });
      } else {
        paint(b, !on(b));
      }
      emit();
    }

    function onClick(e) {
      var b = e.target.closest && e.target.closest(".ui-toggle-button");
      if (!b || !root.contains(b) || b.disabled || b.getAttribute("aria-disabled") === "true") return;
      select(b);
      rove(b);
    }
    function onKey(e) {
      if (inToolbar) return;
      var b = e.target.closest && e.target.closest(".ui-toggle-button");
      if (!b) return;
      var list = enabled(), i = list.indexOf(b), next;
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
      value: value,
      set: function (v) {
        var vals = [].concat(v == null ? [] : v);
        items().forEach(function (b) { paint(b, vals.indexOf(b.getAttribute("data-value") || b.textContent.trim()) >= 0); });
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
    var r = Armatura.byId(idOrEl);
    if (r && !inst.get(r)) Armatura.init(r.parentNode || document);
    return r && inst.get(r);
  }

  Armatura.register("toggle-group", setup);
  Armatura.toggleGroup = {
    value: function (idOrEl) { var a = get(idOrEl); return a ? a.value() : null; },
    set: function (idOrEl, v) { var a = get(idOrEl); if (a) a.set(v); }
  };
})();
