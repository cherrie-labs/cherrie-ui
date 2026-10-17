/* TopNav — 스크롤하면 그림자가 생긴다(data-scrolled).
   마크업: <header class="ui-top-nav" data-ui="top-nav">. 스크롤하는 상자가 창이 아니면 data-scroll-target="상자 id" 를 단다.
   없으면 가장 가까운 스크롤 상자, 그것도 없으면 창을 본다. */
(function () {
  function scrollParent(el) {
    for (var p = el.parentElement; p; p = p.parentElement) {
      var o = getComputedStyle(p).overflowY;
      if (o === "auto" || o === "scroll") return p;
    }
    return null;
  }

  function setup(el) {
    var id = el.getAttribute("data-scroll-target");
    var target = id ? document.getElementById(id) : scrollParent(el);
    var src = target || window;
    function pos() { return target ? target.scrollTop : window.pageYOffset; }
    function update() {
      if (pos() > 0) el.setAttribute("data-scrolled", "");
      else el.removeAttribute("data-scrolled");
    }
    src.addEventListener("scroll", update, { passive: true });
    update();
    return function cleanup() { src.removeEventListener("scroll", update); };
  }

  Armatura.register("top-nav", setup);
  Armatura.topNav = { refresh: function (el) { var n = Armatura.byId(el); if (n) { n.dispatchEvent(new Event("scroll")); } } };
})();
