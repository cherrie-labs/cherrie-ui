/* ScrollArea — 위/아래(가로는 시작/끝)에 내용이 남았는지 표시한다.
   표시는 CSS 의 scroll-driven animation 이 그린다. 이 스크립트는 키보드 포커스(tabindex)를 주고,
   animation-timeline 을 모르는 브라우저에서만 스크롤을 지켜 data-at-top·data-at-bottom 을 단다. */
(function () {
  var updates = new WeakMap();
  var cssDriven = !!(window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()"));
  Armatura.register("scroll-area", function (root) {
    if (cssDriven) { if (!root.hasAttribute("tabindex")) root.tabIndex = 0; return null; }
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
