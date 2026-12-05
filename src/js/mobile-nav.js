/* MobileNav — 아래 탭 막대와 전체 화면 메뉴.
   탭 막대: <nav class="ui-mobile-nav" data-ui="mobile-nav" data-select>. data-select 가 있으면 누른 탭이 선택된다(aria-current="page"),
            이벤트 ui-mobile-nav:select (detail.item).
   전체 화면 메뉴: <div class="ui-mobile-menu" id="id" data-ui="mobile-menu" hidden><div class="ui-mobile-menu__panel">…</div></div>
            여는 단추 data-ui-open="id", 닫는 단추 data-ui-close, 메뉴 안 링크를 누르면 닫힌다. Esc 로 닫힌다. */
(() => {
  const state = new WeakMap(); // menu -> { release, opener, prevOverflow }

  function isMenu(el) {
    return !!el && el.nodeType === 1 && /(^|\s)mobile-menu(\s|$)/.test(el.getAttribute("data-ui") || "");
  }

  function setOpener(menu, expanded) {
    [].forEach.call(document.querySelectorAll(`[data-ui-open="${menu.id}"]`), b => {
      b.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  function open(idOrEl) {
    const menu = Armatura.byId(idOrEl);
    if (!isMenu(menu) || state.has(menu)) return;
    const panel = menu.querySelector(".ui-mobile-menu__panel");
    if (!panel) return;
    menu.removeAttribute("data-state");
    menu.hidden = false;
    state.set(menu, { release: Armatura.focus.trap(menu), opener: document.activeElement, prevOverflow: document.body.style.overflow });
    document.body.style.overflow = "hidden";
    setOpener(menu, true);
    const first = panel.querySelector(".ui-mobile-menu__link") || panel.querySelector(Armatura.focus.selector);
    (first || panel).focus();
  }

  function close(idOrEl) {
    const menu = Armatura.byId(idOrEl);
    const st = menu && state.get(menu);
    if (!st) return;
    state.delete(menu);
    st.release();
    document.body.style.overflow = st.prevOverflow;
    setOpener(menu, false);
    Armatura.motion.leave(menu, () => { if (!state.has(menu)) menu.hidden = true; });
    if (st.opener && document.contains(st.opener) && st.opener.focus) st.opener.focus();
  }

  Armatura.register("mobile-menu", menu => {
    if (!menu.hasAttribute("hidden")) menu.hidden = true;
    const panel = menu.querySelector(".ui-mobile-menu__panel");
    if (panel) {
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      if (!panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    }
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-ui-close], a[href]");
      if (c && menu.contains(c)) close(menu);
    }
    menu.addEventListener("click", onClick);
    return function cleanup() { menu.removeEventListener("click", onClick); };
  });

  Armatura.register("mobile-nav", nav => {
    function onClick(e) {
      if (!nav.hasAttribute("data-select")) return;
      const item = e.target.closest && e.target.closest(".ui-mobile-nav__item");
      if (!item || !nav.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      [].forEach.call(nav.querySelectorAll('[aria-current="page"]'), n => { n.removeAttribute("aria-current"); });
      item.setAttribute("aria-current", "page");
      nav.dispatchEvent(new CustomEvent("ui-mobile-nav:select", { bubbles: true, detail: { item } }));
    }
    nav.addEventListener("click", onClick);
    return function cleanup() { nav.removeEventListener("click", onClick); };
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    const target = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (isMenu(target)) { e.preventDefault(); open(target); }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const openMenu = document.querySelector('[data-ui~="mobile-menu"]:not([hidden]):not([data-state="closing"])');
    if (openMenu && state.has(openMenu)) { e.preventDefault(); close(openMenu); }
  });

  Armatura.mobileNav = { open, close };
})();
