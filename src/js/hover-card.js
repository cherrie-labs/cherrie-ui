/* HoverCard — 링크·아바타에 포인터를 올리거나 키보드로 포커스하면 뜨는 미리보기 카드.
   마크업: <span class="ui-hover-card-anchor" data-ui="hover-card"> 트리거(첫 요소) + <div class="ui-hover-card" role="dialog" aria-label="…" hidden>…</div></span>
   카드는 트리거 바로 뒤에 둔다. 그래야 Tab 이 트리거에서 카드 안 링크·단추로 이어진다.
   터치 기기((hover: none))에서는 포인터로 뜨지 않는다. */
(function () {
  var OPEN_DELAY = 500, CLOSE_DELAY = 200, EDGE = 8;

  function setup(anchor) {
    var card = anchor.querySelector(".ui-hover-card");
    if (!card) return null;
    var trigger = null;
    for (var c = anchor.firstElementChild; c; c = c.nextElementSibling) { if (c !== card) { trigger = c; break; } }
    if (!trigger) return null;
    var openDelay = parseInt(anchor.getAttribute("data-open-delay"), 10);
    var closeDelay = parseInt(anchor.getAttribute("data-close-delay"), 10);
    if (isNaN(openDelay)) openDelay = OPEN_DELAY;
    if (isNaN(closeDelay)) closeDelay = CLOSE_DELAY;
    var isOpen = false, openTimer = 0, closeTimer = 0, dismissed = false;

    if (!card.hasAttribute("role")) card.setAttribute("role", "dialog");
    if (!card.hasAttribute("hidden")) card.hidden = true;

    function noHover() { return window.matchMedia && window.matchMedia("(hover: none)").matches; }

    function place() {
      card.removeAttribute("data-side");
      card.style.setProperty("--_dx", "0px");
      var r = card.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = window.innerHeight;
      var tr = trigger.getBoundingClientRect();
      if (r.bottom > vh - EDGE && tr.top - r.height - 8 > EDGE) card.setAttribute("data-side", "top");
      var dx = 0;
      if (r.right > vw - EDGE) dx = vw - EDGE - r.right;
      if (r.left + dx < EDGE) dx = EDGE - r.left;
      if (dx) card.style.setProperty("--_dx", dx + "px");
    }

    function open() {
      clearTimeout(closeTimer);
      if (isOpen || dismissed) return;
      isOpen = true;
      card.removeAttribute("data-state");
      card.hidden = false;
      place();
      trigger.setAttribute("aria-expanded", "true");
      document.addEventListener("keydown", onDocKey, true);
      anchor.dispatchEvent(new CustomEvent("ui-hover-card:open", { bubbles: true }));
    }
    function close() {
      clearTimeout(openTimer);
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onDocKey, true);
      Armatura.motion.leave(card, function () { if (!isOpen) card.hidden = true; });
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
      var visible = false;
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
    inst.set(anchor, { open: open, close: close });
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

  var inst = new WeakMap();
  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Armatura.register("hover-card", setup);
  Armatura.hoverCard = {
    open: function (idOrEl) { var a = get(idOrEl); if (a) a.open(); },
    close: function (idOrEl) { var a = get(idOrEl); if (a) a.close(); }
  };
})();
