/* HoverCard — 링크·아바타에 포인터를 올리거나 키보드로 포커스하면 뜨는 미리보기 카드.
   마크업: <span class="cherrie-hover-card-anchor" data-cherrie="hover-card"> 트리거(첫 요소) + <div class="cherrie-hover-card" role="dialog" aria-label="…" popover="manual">…</div></span>
   카드는 트리거 바로 뒤에 둔다. 그래야 Tab 이 트리거에서 카드 안 링크·단추로 이어진다.
   터치 기기((hover: none))에서는 포인터로 뜨지 않는다. */
(() => {
  const OPEN_DELAY = 500, CLOSE_DELAY = 200;

  function setup(anchor) {
    const card = anchor.querySelector(".cherrie-hover-card");
    if (!card) return null;
    let trigger = null;
    for (let c = anchor.firstElementChild; c; c = c.nextElementSibling) { if (c !== card) { trigger = c; break; } }
    if (!trigger) return null;
    let openDelay = parseInt(anchor.getAttribute("data-open-delay"), 10);
    let closeDelay = parseInt(anchor.getAttribute("data-close-delay"), 10);
    if (isNaN(openDelay)) openDelay = OPEN_DELAY;
    if (isNaN(closeDelay)) closeDelay = CLOSE_DELAY;
    let isOpen = false, openTimer = 0, closeTimer = 0, dismissed = false;

    if (!card.hasAttribute("role")) card.setAttribute("role", "dialog");
    // 최상위 층에 띄워 잘리지 않게 한다. 열고 닫기는 포인터·포커스를 따라 직접 하므로 manual
    Cherrie.float.to(card, trigger, "manual");

    function noHover() { return window.matchMedia && window.matchMedia("(hover: none)").matches; }

    function open() {
      clearTimeout(closeTimer);
      if (isOpen || dismissed) return;
      isOpen = true;
      Cherrie.float.show(card);
      trigger.setAttribute("aria-expanded", "true");
      document.addEventListener("keydown", onDocKey, true);
      anchor.dispatchEvent(new CustomEvent("cherrie-hover-card:open", { bubbles: true }));
    }
    function close() {
      clearTimeout(openTimer);
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onDocKey, true);
      Cherrie.float.hide(card);
    }
    function scheduleOpen(delay) { clearTimeout(closeTimer); clearTimeout(openTimer); openTimer = setTimeout(open, delay); }
    function scheduleClose() { clearTimeout(openTimer); clearTimeout(closeTimer); closeTimer = setTimeout(close, closeDelay); }

    function onDocKey(e) {
      if (e.key !== "Escape") return;
      e.preventDefault(); e.stopPropagation();
      dismissed = true; // 포인터가 나갔다 들어오거나 포커스가 나갔다 들어올 때까지 다시 뜨지 않는다
      close();
      if (card.contains(document.activeElement)) trigger.focus();
    }
    function onEnter(e) {
      if (e.pointerType === "touch" || noHover()) return;
      scheduleOpen(openDelay);
    }
    function onLeave(e) {
      if (e.pointerType === "touch") return;
      dismissed = anchor.contains(document.activeElement) ? dismissed : false;
      scheduleClose();
    }
    function onFocusIn(e) {
      clearTimeout(closeTimer);
      let visible = false;
      try { visible = e.target.matches(":focus-visible"); } catch (err) { visible = false; }
      if (e.target === trigger || trigger.contains(e.target)) { if (visible) open(); }
    }
    function onFocusOut(e) {
      if (e.relatedTarget && anchor.contains(e.relatedTarget)) return;
      dismissed = false;
      scheduleClose();
    }

    anchor.addEventListener("pointerenter", onEnter);
    anchor.addEventListener("pointerleave", onLeave);
    anchor.addEventListener("focusin", onFocusIn);
    anchor.addEventListener("focusout", onFocusOut);
    inst.set(anchor, { open, close });
    return function cleanup() {
      clearTimeout(openTimer); clearTimeout(closeTimer);
      document.removeEventListener("keydown", onDocKey, true);
      anchor.removeEventListener("pointerenter", onEnter);
      anchor.removeEventListener("pointerleave", onLeave);
      anchor.removeEventListener("focusin", onFocusIn);
      anchor.removeEventListener("focusout", onFocusOut);
      inst.delete(anchor);
    };
  }

  const inst = new WeakMap();
  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("hover-card", setup);
  Cherrie.hoverCard = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();
