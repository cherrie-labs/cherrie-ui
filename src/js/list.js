/* List — 단일 선택 목록. 포커스 이동과 선택을 구분한다. */
(function () {
  Armatura.register("list", function (root) {
    if (root.getAttribute("role") !== "listbox") return;
    function options() { return [].slice.call(root.querySelectorAll('[role="option"]')).filter(function (o) { return !o.hidden && o.getAttribute("aria-disabled") !== "true" && o.closest('[role="listbox"]') === root; }); }
    function focus(o) { options().forEach(function (a) { a.tabIndex = a === o ? 0 : -1; }); o.focus(); }
    function select(o) {
      options().forEach(function (a) { a.setAttribute("aria-selected", a === o ? "true" : "false"); });
      root.dispatchEvent(new CustomEvent("ui-list:select", { bubbles: true, detail: { value: o.getAttribute("data-value"), option: o } }));
    }
    var all = options();
    var first = all.filter(function (o) { return o.getAttribute("aria-selected") === "true"; })[0] || all[0];
    all.forEach(function (o) { o.tabIndex = o === first ? 0 : -1; if (!o.hasAttribute("aria-selected")) o.setAttribute("aria-selected", "false"); });
    function click(e) { var o = e.target.closest('[role="option"]'); if (options().indexOf(o) < 0) return; focus(o); select(o); }
    function key(e) {
      var items = options(), i = items.indexOf(document.activeElement), next;
      if (i < 0) return;
      if (e.key === "ArrowDown") next = items[Math.min(i + 1, items.length - 1)];
      if (e.key === "ArrowUp") next = items[Math.max(0, i - 1)];
      if (e.key === "Home") next = items[0];
      if (e.key === "End") next = items[items.length - 1];
      if (next) { e.preventDefault(); focus(next); }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(items[i]); }
    }
    root.addEventListener("click", click); root.addEventListener("keydown", key);
    return function () { root.removeEventListener("click", click); root.removeEventListener("keydown", key); };
  });
  Armatura.list = { select: function (root, value) { root = Armatura.byId(root); if (!root) return; var option = [].slice.call(root.querySelectorAll('[role="option"]')).filter(function (o) { return o.getAttribute("data-value") === String(value); })[0]; if (option) option.click(); } };
})();
