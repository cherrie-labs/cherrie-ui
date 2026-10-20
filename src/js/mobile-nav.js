/* MobileNav — 아래 탭 막대와 전체 화면 메뉴.
   탭 막대: <nav class="ui-mobile-nav" data-ui="mobile-nav" data-select>. data-select 가 있으면 누른 탭이 선택된다(aria-current="page"),
            이벤트 ui-mobile-nav:select (detail.item).
   전체 화면 메뉴: <dialog class="ui-mobile-menu" id="id" data-ui="mobile-menu" aria-label="메뉴"><div class="ui-mobile-menu__panel">…</div></dialog>
            여는 단추 data-ui-open="id", 닫는 단추 data-ui-close, 메뉴 안 링크를 누르면 닫힌다. Esc·포커스 가두기·복귀는 <dialog> 가 한다. */
(function () {
  function isMenu(el) {
    return !!el && el.tagName === "DIALOG" && /(^|\s)mobile-menu(\s|$)/.test(el.getAttribute("data-ui") || "");
  }

  function setOpener(menu, expanded) {
    [].forEach.call(document.querySelectorAll('[data-ui-open="' + menu.id + '"]'), function (b) {
      b.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  function open(idOrEl) {
    var menu = Armatura.byId(idOrEl);
    if (!isMenu(menu) || !Armatura.modal.open(menu)) return;
    setOpener(menu, true);
    var first = menu.querySelector(".ui-mobile-menu__link");
    if (first) first.focus();
  }

  function close(idOrEl) {
    Armatura.modal.close(Armatura.byId(idOrEl));
  }

  Armatura.register("mobile-menu", function (menu) {
    if (!isMenu(menu)) return null;
    var unbind = Armatura.modal.bind(menu, function () { close(menu); });
    function onClick(e) {
      var c = e.target.closest && e.target.closest("[data-ui-close], a[href]");
      if (c && menu.contains(c)) close(menu);
    }
    function onClose() { setOpener(menu, false); }
    menu.addEventListener("click", onClick);
    menu.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      menu.removeEventListener("click", onClick);
      menu.removeEventListener("close", onClose);
    };
  });

  Armatura.register("mobile-nav", function (nav) {
    function onClick(e) {
      if (!nav.hasAttribute("data-select")) return;
      var item = e.target.closest && e.target.closest(".ui-mobile-nav__item");
      if (!item || !nav.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      [].forEach.call(nav.querySelectorAll('[aria-current="page"]'), function (n) { n.removeAttribute("aria-current"); });
      item.setAttribute("aria-current", "page");
      nav.dispatchEvent(new CustomEvent("ui-mobile-nav:select", { bubbles: true, detail: { item: item } }));
    }
    nav.addEventListener("click", onClick);
    return function cleanup() { nav.removeEventListener("click", onClick); };
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    var target = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (isMenu(target)) { e.preventDefault(); open(target); }
  });

  Armatura.mobileNav = { open: open, close: close };
})();
