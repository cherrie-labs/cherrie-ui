/* MobileNav — 아래 탭 막대와 전체 화면 메뉴.
   탭 막대: <nav class="cherrie-mobile-nav" data-cherrie="mobile-nav" data-select>. data-select 가 있으면 누른 탭이 선택된다(aria-current="page"),
            이벤트 cherrie-mobile-nav:select (detail.item).
   전체 화면 메뉴: <dialog class="cherrie-mobile-menu" id="id" data-cherrie="mobile-menu" aria-label="메뉴"><div class="cherrie-mobile-menu__panel">…</div></dialog>
            여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close, 메뉴 안 링크를 누르면 닫힌다. Esc·포커스 가두기·복귀는 <dialog> 가 한다. */
(() => {
  function isMenu(el) {
    return !!el && el.tagName === "DIALOG" && /(^|\s)mobile-menu(\s|$)/.test(el.getAttribute("data-cherrie") || "");
  }

  function setOpener(menu, expanded) {
    [].forEach.call(document.querySelectorAll(`[data-cherrie-open="${menu.id}"]`), b => {
      b.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  function open(idOrEl) {
    const menu = Cherrie.byId(idOrEl);
    if (!isMenu(menu) || !Cherrie.modal.open(menu)) return;
    setOpener(menu, true);
    const first = menu.querySelector(".cherrie-mobile-menu__link");
    if (first) first.focus();
  }

  function close(idOrEl) {
    Cherrie.modal.close(Cherrie.byId(idOrEl));
  }

  Cherrie.register("mobile-menu", menu => {
    if (!isMenu(menu)) return null;
    const unbind = Cherrie.modal.bind(menu, () => { close(menu); });
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-cherrie-close], a[href]");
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

  Cherrie.register("mobile-nav", nav => {
    function onClick(e) {
      if (!nav.hasAttribute("data-select")) return;
      const item = e.target.closest && e.target.closest(".cherrie-mobile-nav__item");
      if (!item || !nav.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      [].forEach.call(nav.querySelectorAll('[aria-current="page"]'), n => { n.removeAttribute("aria-current"); });
      item.setAttribute("aria-current", "page");
      nav.dispatchEvent(new CustomEvent("cherrie-mobile-nav:select", { bubbles: true, detail: { item } }));
    }
    nav.addEventListener("click", onClick);
    return function cleanup() { nav.removeEventListener("click", onClick); };
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!btn) return;
    const target = Cherrie.byId(btn.getAttribute("data-cherrie-open"));
    if (isMenu(target)) { e.preventDefault(); open(target); }
  });

  Cherrie.mobileNav = { open, close };
})();
