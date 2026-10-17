(function () {
  function toggle(btn, open) {
    var id = btn.getAttribute("aria-controls");
    var sub = id && document.getElementById(id);
    if (!sub) return;
    var next = typeof open === "boolean" ? open : btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    sub.hidden = !next;
  }

  function select(item) {
    var root = item.closest(".ui-sidebar");
    if (!root) return;
    root.querySelectorAll('[aria-current="page"]').forEach(function (n) { n.removeAttribute("aria-current"); });
    item.setAttribute("aria-current", "page");
    root.dispatchEvent(new CustomEvent("ui-sidebar:select", { bubbles: true, detail: { item: item } }));
  }

  Armatura.register("sidebar", function (el) {
    el.querySelectorAll("[aria-controls][aria-expanded]").forEach(function (b) {
      var sub = document.getElementById(b.getAttribute("aria-controls"));
      if (sub) sub.hidden = b.getAttribute("aria-expanded") !== "true";
    });
    function onClick(e) {
      var exp = e.target.closest("[aria-expanded]");
      if (exp && el.contains(exp)) { toggle(exp); return; }
      if (!el.hasAttribute("data-select")) return;
      var item = e.target.closest(".ui-sidebar__item, .ui-sidebar__sublink");
      if (!item || !el.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      select(item);
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  Armatura.sidebar = { toggle: toggle, select: select };
})();
