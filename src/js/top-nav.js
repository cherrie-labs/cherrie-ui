/* TopNav — 스크롤하면 그림자가 생긴다(data-scrolled).
   마크업: <header class="cherrie-top-nav" data-cherrie="top-nav">. 스크롤하는 상자가 창이 아니면 data-scroll-target="상자 id" 를 단다.
   없으면 가장 가까운 스크롤 상자, 그것도 없으면 창을 본다. */
(() => {
  function scrollParent(el) {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if (o === "auto" || o === "scroll") return p;
    }
    return null;
  }

  function setup(el) {
    const id = el.getAttribute("data-scroll-target");
    const target = id ? document.getElementById(id) : scrollParent(el);
    const src = target || window;
    function pos() { return target ? target.scrollTop : window.pageYOffset; }
    function update() {
      if (pos() > 0) el.setAttribute("data-scrolled", "");
      else el.removeAttribute("data-scrolled");
    }
    src.addEventListener("scroll", update, { passive: true });
    update();
    return function cleanup() { src.removeEventListener("scroll", update); };
  }

  Cherrie.register("top-nav", setup);
  Cherrie.topNav = { refresh(el) { const n = Cherrie.byId(el); if (n) { n.dispatchEvent(new Event("scroll")); } } };
})();
