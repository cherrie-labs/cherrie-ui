/* Drawer — 옆·아래에서 들어오는 패널. Dialog 와 같은 규약:
   여는 단추 data-ui-open="id", 닫는 단추 data-ui-close, 막·Esc, 포커스 가두기와 복귀.
   마크업: <div class="ui-overlay ui-overlay--drawer" id="id" data-ui="drawer" hidden><section class="ui-drawer" role="dialog" aria-modal="true" aria-labelledby="…">…</section></div> */
(() => {
  const MAX = 2;
  const stack = [];          // 열린 서랍 막 요소, 아래 단부터
  const state = new WeakMap(); // overlay -> { release, opener }
  let locked = 0, prevOverflow = "";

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
    const overlay = Armatura.byId(idOrEl);
    if (!isDrawer(overlay) || stack.includes(overlay) || stack.length >= MAX) return;
    const panel = overlay.querySelector(".ui-drawer");
    if (!panel) return;
    const below = stack[stack.length - 1];
    if (below) { below.setAttribute("data-under", "true"); below.setAttribute("inert", ""); }
    stack.push(overlay);
    overlay.setAttribute("data-level", String(stack.length));
    overlay.removeAttribute("data-state");
    overlay.hidden = false;
    lockScroll();
    state.set(overlay, { release: Armatura.focus.trap(overlay), opener: document.activeElement });
    /* 첫 초점: data-autofocus·autofocus 가 있으면 그것. 없으면 패널 자체(tabindex=-1)에 두어,
       본문 아래쪽 조작부로 초점이 가며 본문이 스크롤된 채 열리지 않게 한다. 본문은 늘 맨 위에서 시작한다 */
    const body = panel.querySelector(".ui-drawer__body");
    if (body) body.scrollTop = 0;
    const first = panel.querySelector("[data-autofocus],[autofocus]");
    (first || panel).focus({ preventScroll: !first });
    if (body && !first) body.scrollTop = 0;
  }

  function close(idOrEl) {
    const overlay = Armatura.byId(idOrEl);
    const i = stack.indexOf(overlay);
    if (i < 0) return;
    // 위에 쌓인 서랍이 있으면 먼저 닫는다
    while (stack.length > i + 1) close(stack[stack.length - 1]);
    stack.pop();
    const st = state.get(overlay);
    state.delete(overlay);
    if (st) st.release();
    const below = stack[stack.length - 1];
    if (below) { below.removeAttribute("data-under"); below.removeAttribute("inert"); }
    Armatura.motion.leave(overlay, () => {
      if (!stack.includes(overlay)) { overlay.hidden = true; overlay.removeAttribute("data-level"); }
    });
    unlockScroll();
    const back = st && st.opener;
    if (back && document.contains(back) && back.focus) back.focus();
  }

  Armatura.register("drawer", overlay => {
    if (!overlay.hasAttribute("hidden") && !stack.includes(overlay)) overlay.hidden = true;
    const panel = overlay.querySelector(".ui-drawer");
    if (panel) {
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      if (!panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    }
    function onClick(e) {
      if (e.target === overlay) { close(overlay); return; }
      const c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && overlay.contains(c) && c.closest('[data-ui="drawer"]') === overlay) close(overlay);
    }
    overlay.addEventListener("click", onClick);
    return function cleanup() { overlay.removeEventListener("click", onClick); };
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    const target = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (isDrawer(target)) { e.preventDefault(); open(target); }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !stack.length) return;
    e.preventDefault();
    close(stack[stack.length - 1]);
  });

  Armatura.drawer = { open, close };
})();
