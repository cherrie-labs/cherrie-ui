/* ScrollArea — 위/아래(가로는 시작/끝)에 내용이 남았는지 표시한다. */
(() => {
  const updates = new WeakMap();
  Armatura.register("scroll-area", root => {
    function update() {
      const horizontal = root.classList.contains("ui-scroll-area--horizontal");
      const position = horizontal ? Math.abs(root.scrollLeft) : root.scrollTop;
      const size = horizontal ? root.clientWidth : root.clientHeight;
      const extent = horizontal ? root.scrollWidth : root.scrollHeight;
      root.setAttribute("data-at-top", position <= 1 ? "true" : "false");
      root.setAttribute("data-at-bottom", position + size >= extent - 1 ? "true" : "false");
    }
    if (!root.hasAttribute("tabindex")) root.tabIndex = 0;
    root.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    function observe() { resize.observe(root); [].forEach.call(root.children, el => { resize.observe(el); }); }
    const mutation = new MutationObserver(() => { resize.disconnect(); observe(); update(); });
    mutation.observe(root, { childList: true, subtree: true, characterData: true });
    observe(); update(); updates.set(root, update);
    return () => { root.removeEventListener("scroll", update); resize.disconnect(); mutation.disconnect(); updates.delete(root); };
  });
  Armatura.scrollArea = { refresh(root) { root = Armatura.byId(root); if (updates.has(root)) updates.get(root)(); } };
})();
