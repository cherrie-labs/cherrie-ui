/* Drawer — 옆·아래에서 들어오는 패널. Dialog 와 같은 규약:
   여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close, 막·Esc. 바깥 비활성·포커스 가두기와 복귀는 <dialog> 가 한다.
   마크업: <dialog class="cherrie-overlay cherrie-overlay--drawer" id="id" data-cherrie="drawer" aria-labelledby="…"><section class="cherrie-drawer">…</section></dialog>
   세 단까지 쌓인다. 위에 쌓인 단이 열린 동안 아래 단은 브라우저가 비활성으로 둔다. */
(() => {
  const MAX = 3;
  const stack = []; // 열린 서랍, 아래 단부터

  function isDrawer(el) {
    return !!el && el.tagName === "DIALOG" && /(^|\s)drawer(\s|$)/.test(el.getAttribute("data-cherrie") || "");
  }

  function open(idOrEl) {
    const dlg = Cherrie.byId(idOrEl);
    if (!isDrawer(dlg) || stack.includes(dlg) || stack.length >= MAX) return;
    const panel = dlg.querySelector(".cherrie-drawer");
    if (!panel) return;
    const below = stack[stack.length - 1];
    if (below) below.setAttribute("data-under", "true");
    stack.push(dlg);
    depths();
    backLink(dlg, below);
    dlg.setAttribute("data-level", String(stack.length));
    Cherrie.modal.open(dlg);
    /* 첫 초점: data-autofocus·autofocus 가 있으면 그것. 없으면 패널 자체(tabindex=-1)에 두어,
       본문 아래쪽 조작부로 초점이 가며 본문이 스크롤된 채 열리지 않게 한다. 본문은 늘 맨 위에서 시작한다.
       브라우저는 첫 조작부로 초점을 보내므로 열고 나서 다시 옮긴다 */
    const body = panel.querySelector(".cherrie-drawer__body");
    if (body) body.scrollTop = 0;
    const first = panel.querySelector("[data-autofocus],[autofocus]");
    if (!first && !panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    (first || panel).focus({ preventScroll: !first });
    if (body && !first) body.scrollTop = 0;
  }

  /* 쌓인 깊이: 아래 단일수록 왼쪽으로 밀려 가장자리가 보인다(--_depth = 위에 쌓인 단 수) */
  function depths() {
    stack.forEach((o, i) => { o.style.setProperty("--_depth", String(stack.length - 1 - i)); });
  }

  /* 둘째 단부터 머리에 「← 아래 단 제목」을 둔다. 누르면 맨 위 단만 닫힌다 */
  function backLink(dlg, below) {
    const old = dlg.querySelector(".cherrie-drawer__back[data-auto]");
    if (old) old.remove();
    if (!below) return;
    const head = dlg.querySelector(".cherrie-drawer__head");
    const t = below.querySelector(".cherrie-drawer__title");
    if (!head) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "cherrie-drawer__back"; b.setAttribute("data-auto", "");
    b.appendChild(Cherrie.icon("arrow-left"));
    const s = document.createElement("span"); s.textContent = t ? t.textContent.trim() : "이전";
    b.appendChild(s);
    b.setAttribute("aria-label", Cherrie.format.particle(s.textContent, "으로/로") + " 돌아가기");
    b.addEventListener("click", () => close(dlg));
    head.insertBefore(b, head.firstChild);
  }

  /* 쌓임에서 빼고 아래 단을 되살린다. 움직임이 끝나기 전(Esc 두 번 등으로 바로 닫혀도) 한 번만 돈다 */
  function forget(dlg) {
    const i = stack.indexOf(dlg);
    if (i < 0) return;
    stack.splice(i, 1);
    const below = stack[stack.length - 1];
    if (below) below.removeAttribute("data-under");
    depths();
    const bl = dlg.querySelector(".cherrie-drawer__back[data-auto]");
    if (bl) bl.remove();
  }

  function close(idOrEl) {
    const dlg = Cherrie.byId(idOrEl);
    const i = stack.indexOf(dlg);
    if (i < 0) return;
    // 위에 쌓인 서랍이 있으면 먼저 닫는다
    while (stack.length > i + 1) close(stack[stack.length - 1]);
    forget(dlg);
    Cherrie.modal.close(dlg, () => { if (!stack.includes(dlg)) dlg.removeAttribute("data-level"); });
  }

  Cherrie.register("drawer", dlg => {
    if (!isDrawer(dlg)) return null;
    const unbind = Cherrie.modal.bind(dlg, () => close(dlg));
    const onClick = e => {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && c.closest("dialog") === dlg) close(dlg);
    };
    const onClose = () => forget(dlg);
    dlg.addEventListener("click", onClick);
    dlg.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      dlg.removeEventListener("click", onClick);
      dlg.removeEventListener("close", onClose);
    };
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!btn) return;
    const target = Cherrie.byId(btn.getAttribute("data-cherrie-open"));
    if (isDrawer(target)) { e.preventDefault(); open(target); }
  });

  Cherrie.drawer = { open, close };
})();
