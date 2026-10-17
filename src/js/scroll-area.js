/* ScrollArea — 위/아래(가로는 시작/끝)에 내용이 남았는지 표시한다. */
(function () {
  var updates = new WeakMap();
  Armatura.register("scroll-area", function (root) {
    function update() {
      var horizontal = root.classList.contains("ui-scroll-area--horizontal");
      var position = horizontal ? Math.abs(root.scrollLeft) : root.scrollTop;
      var size = horizontal ? root.clientWidth : root.clientHeight;
      var extent = horizontal ? root.scrollWidth : root.scrollHeight;
      root.setAttribute("data-at-top", position <= 1 ? "true" : "false");
      root.setAttribute("data-at-bottom", position + size >= extent - 1 ? "true" : "false");
    }
    if (!root.hasAttribute("tabindex")) root.tabIndex = 0;
    root.addEventListener("scroll", update, { passive: true });
    var resize = new ResizeObserver(update);
    function observe() { resize.observe(root); [].forEach.call(root.children, function (el) { resize.observe(el); }); }
    var mutation = new MutationObserver(function () { resize.disconnect(); observe(); update(); });
    mutation.observe(root, { childList: true, subtree: true, characterData: true });
    observe(); update(); updates.set(root, update);
    return function () { root.removeEventListener("scroll", update); resize.disconnect(); mutation.disconnect(); updates.delete(root); };
  });
  Armatura.scrollArea = { refresh: function (root) { root = Armatura.byId(root); if (updates.has(root)) updates.get(root)(); } };
})();
