/* Drawer — 옆·아래에서 들어오는 패널. Dialog 와 같은 규약:
   여는 단추 data-ui-open="id", 닫는 단추 data-ui-close, 막·Esc. 바깥 비활성·포커스 가두기와 복귀는 <dialog> 가 한다.
   마크업: <dialog class="ui-overlay ui-overlay--drawer" id="id" data-ui="drawer" aria-labelledby="…"><section class="ui-drawer">…</section></dialog>
   세 단까지 쌓인다. 위에 쌓인 단이 열린 동안 아래 단은 브라우저가 비활성으로 둔다. */
(function () {
  var MAX = 3;
  var stack = []; // 열린 서랍, 아래 단부터

  function isDrawer(el) {
    return !!el && el.tagName === "DIALOG" && /(^|\s)drawer(\s|$)/.test(el.getAttribute("data-ui") || "");
  }

  function open(idOrEl) {
    var dlg = Armatura.byId(idOrEl);
    if (!isDrawer(dlg) || stack.indexOf(dlg) >= 0 || stack.length >= MAX) return;
    var panel = dlg.querySelector(".ui-drawer");
    if (!panel) return;
    var below = stack[stack.length - 1];
    if (below) below.setAttribute("data-under", "true");
    stack.push(dlg);
    depths();
    backLink(dlg, below);
    dlg.setAttribute("data-level", String(stack.length));
    Armatura.modal.open(dlg);
    var first = panel.querySelector("[data-autofocus]") ||
      panel.querySelector(".ui-drawer__body a[href],.ui-drawer__body button,.ui-drawer__body input,.ui-drawer__body select,.ui-drawer__body textarea");
    if (first) first.focus();
  }

  /* 쌓인 깊이: 아래 단일수록 왼쪽으로 밀려 가장자리가 보인다(--_depth = 위에 쌓인 단 수) */
  function depths() {
    stack.forEach(function (o, i) { o.style.setProperty("--_depth", String(stack.length - 1 - i)); });
  }

  /* 둘째 단부터 머리에 「← 아래 단 제목」을 둔다. 누르면 맨 위 단만 닫힌다 */
  function backLink(dlg, below) {
    var old = dlg.querySelector(".ui-drawer__back[data-auto]");
    if (old) old.remove();
    if (!below) return;
    var head = dlg.querySelector(".ui-drawer__head");
    var t = below.querySelector(".ui-drawer__title");
    if (!head) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "ui-drawer__back"; b.setAttribute("data-auto", "");
    b.appendChild(Armatura.icon("arrow-left"));
    var s = document.createElement("span"); s.textContent = t ? t.textContent.trim() : "이전";
    b.appendChild(s);
    b.setAttribute("aria-label", (t ? t.textContent.trim() : "이전") + "(으)로 돌아가기");
    b.addEventListener("click", function () { close(dlg); });
    head.insertBefore(b, head.firstChild);
  }

  /* 쌓임에서 빼고 아래 단을 되살린다. 움직임이 끝나기 전(Esc 두 번 등으로 바로 닫혀도) 한 번만 돈다 */
  function forget(dlg) {
    var i = stack.indexOf(dlg);
    if (i < 0) return;
    stack.splice(i, 1);
    var below = stack[stack.length - 1];
    if (below) below.removeAttribute("data-under");
    depths();
    var bl = dlg.querySelector(".ui-drawer__back[data-auto]");
    if (bl) bl.remove();
  }

  function close(idOrEl) {
    var dlg = Armatura.byId(idOrEl);
    var i = stack.indexOf(dlg);
    if (i < 0) return;
    // 위에 쌓인 서랍이 있으면 먼저 닫는다
    while (stack.length > i + 1) close(stack[stack.length - 1]);
    forget(dlg);
    Armatura.modal.close(dlg, function () { if (stack.indexOf(dlg) < 0) dlg.removeAttribute("data-level"); });
  }

  Armatura.register("drawer", function (dlg) {
    if (!isDrawer(dlg)) return null;
    var unbind = Armatura.modal.bind(dlg, function () { close(dlg); });
    function onClick(e) {
      var c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && c.closest("dialog") === dlg) close(dlg);
    }
    function onClose() { forget(dlg); }
    dlg.addEventListener("click", onClick);
    dlg.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      dlg.removeEventListener("click", onClick);
      dlg.removeEventListener("close", onClose);
    };
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    var target = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (isDrawer(target)) { e.preventDefault(); open(target); }
  });

  Armatura.drawer = { open: open, close: close };
})();
