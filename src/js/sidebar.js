(() => {
  function toggle(btn, open) {
    const id = btn.getAttribute("aria-controls");
    const sub = id && document.getElementById(id);
    if (!sub) return;
    const next = typeof open === "boolean" ? open : btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    sub.hidden = !next;
  }

  function select(item) {
    const root = item.closest(".cherrie-sidebar");
    if (!root) return;
    root.querySelectorAll('[aria-current="page"]').forEach(n => { n.removeAttribute("aria-current"); });
    item.setAttribute("aria-current", "page");
    root.dispatchEvent(new CustomEvent("cherrie-sidebar:select", { bubbles: true, detail: { item } }));
  }

  Cherrie.register("sidebar", el => {
    el.querySelectorAll("[aria-controls][aria-expanded]").forEach(b => {
      const sub = document.getElementById(b.getAttribute("aria-controls"));
      if (sub) sub.hidden = b.getAttribute("aria-expanded") !== "true";
    });
    function onClick(e) {
      const exp = e.target.closest("[aria-expanded]");
      if (exp && el.contains(exp)) { toggle(exp); return; }
      if (!el.hasAttribute("data-select")) return;
      const item = e.target.closest(".cherrie-sidebar__item, .cherrie-sidebar__sublink");
      if (!item || !el.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      select(item);
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  Cherrie.sidebar = { toggle, select };
})();
