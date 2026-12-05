/* Drawer — 옆·아래에서 들어오는 패널. Dialog 와 같은 규약:
   여는 단추 data-ui-open="id", 닫는 단추 data-ui-close, 막·Esc, 포커스 가두기와 복귀.
   마크업: <div class="ui-overlay ui-overlay--drawer" id="id" data-ui="drawer" hidden><section class="ui-drawer" role="dialog" aria-modal="true" aria-labelledby="…">…</section></div> */
(function () {
  var MAX = 2;
  var stack = [];          // 열린 서랍 막 요소, 아래 단부터
  var state = new WeakMap(); // overlay -> { release, opener }
  var locked = 0, prevOverflow = "";

  function isDrawer(el) {
    return !!el && el.nodeType === 1 && /(^|\s)drawer(\s|$)/.test(el.getAttribute("data-ui") || "");
  }

  function lockScroll() {
    if (locked++ === 0) { prevOverflow = document.body.style.overflow; document.body.style.overflow = "hidden"; }
  }
  function unlockScroll() {
    if (--locked === 0) document.body.style.overflow = prevOverflow;
  }

  function open(idOrEl) {
    var overlay = Armatura.byId(idOrEl);
    if (!isDrawer(overlay) || stack.indexOf(overlay) >= 0 || stack.length >= MAX) return;
    var panel = overlay.querySelector(".ui-drawer");
    if (!panel) return;
    var below = stack[stack.length - 1];
    if (below) { below.setAttribute("data-under", "true"); below.setAttribute("inert", ""); }
    stack.push(overlay);
    overlay.setAttribute("data-level", String(stack.length));
    overlay.removeAttribute("data-state");
    overlay.hidden = false;
    lockScroll();
    state.set(overlay, { release: Armatura.focus.trap(overlay), opener: document.activeElement });
    /* 대화상자와 같은 순서: data-autofocus·autofocus 가 먼저, 없으면 본문의 첫 조작부, 그다음 아무 조작부 */
    var first = panel.querySelector("[data-autofocus],[autofocus]") ||
      panel.querySelector(".ui-drawer__body " + "a[href],.ui-drawer__body button,.ui-drawer__body input,.ui-drawer__body select,.ui-drawer__body textarea") || panel.querySelector(Armatura.focus.selector);
    (first || panel).focus();
  }

  function close(idOrEl) {
    var overlay = Armatura.byId(idOrEl);
    var i = stack.indexOf(overlay);
    if (i < 0) return;
    // 위에 쌓인 서랍이 있으면 먼저 닫는다
    while (stack.length > i + 1) close(stack[stack.length - 1]);
    stack.pop();
    var st = state.get(overlay);
    state.delete(overlay);
    if (st) st.release();
    var below = stack[stack.length - 1];
    if (below) { below.removeAttribute("data-under"); below.removeAttribute("inert"); }
    Armatura.motion.leave(overlay, function () {
      if (stack.indexOf(overlay) < 0) { overlay.hidden = true; overlay.removeAttribute("data-level"); }
    });
    unlockScroll();
    var back = st && st.opener;
    if (back && document.contains(back) && back.focus) back.focus();
  }

  Armatura.register("drawer", function (overlay) {
    if (!overlay.hasAttribute("hidden") && stack.indexOf(overlay) < 0) overlay.hidden = true;
    var panel = overlay.querySelector(".ui-drawer");
    if (panel) {
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      if (!panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    }
    function onClick(e) {
      if (e.target === overlay) { close(overlay); return; }
      var c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && overlay.contains(c) && c.closest('[data-ui="drawer"]') === overlay) close(overlay);
    }
    overlay.addEventListener("click", onClick);
    return function cleanup() { overlay.removeEventListener("click", onClick); };
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    var target = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (isDrawer(target)) { e.preventDefault(); open(target); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !stack.length) return;
    e.preventDefault();
    close(stack[stack.length - 1]);
  });

  Armatura.drawer = { open: open, close: close };
})();
