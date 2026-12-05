/* Dialog — 열기·닫기, 포커스 가두기, 연 요소로 복귀. */
(function () {
  var states = new WeakMap(); // overlay -> { opener, release, onKey, onClick }
  var stack = [];             // 열린 overlay (맨 뒤가 맨 위)

  function dialogOf(overlay) { return overlay.querySelector(".ui-dialog") || overlay; }

  function firstFocus(overlay) {
    var dlg = dialogOf(overlay);
    return dlg.querySelector("[data-autofocus],[autofocus]") ||
      dlg.querySelector(Armatura.focus.selector) || dlg;
  }

  function open(idOrEl, opener) {
    var overlay = Armatura.byId(idOrEl);
    if (!overlay || states.has(overlay)) return;
    var dlg = dialogOf(overlay);
    var state = { opener: opener || document.activeElement, release: null };

    state.onClick = function (e) {
      if (e.target === overlay || (e.target.closest && e.target.closest("[data-ui-close]") && overlay.contains(e.target))) close(overlay);
    };
    state.onKey = function (e) {
      if (e.key === "Escape" && stack[stack.length - 1] === overlay) { e.preventDefault(); close(overlay); }
    };
    overlay.addEventListener("click", state.onClick);
    document.addEventListener("keydown", state.onKey);
    state.release = Armatura.focus.trap(dlg);
    states.set(overlay, state);
    stack.push(overlay);

    overlay.removeAttribute("data-state");
    overlay.hidden = false;
    if (dlg !== overlay && !dlg.hasAttribute("tabindex")) dlg.setAttribute("tabindex", "-1");
    document.body.style.overflow = "hidden";
    firstFocus(overlay).focus();
    overlay.dispatchEvent(new CustomEvent("ui-dialog:open", { bubbles: true })); /* 옛 이름도 보낸다(다음 큰 판에서 뺀다) */ overlay.dispatchEvent(new CustomEvent("ui-dialog-open", { bubbles: true }));
  }

  function close(idOrEl) {
    var overlay = Armatura.byId(idOrEl);
    var state = overlay && states.get(overlay);
    if (!state) return;
    states.delete(overlay); // 닫는 중에 다시 불리지 않게
    overlay.removeEventListener("click", state.onClick);
    document.removeEventListener("keydown", state.onKey);
    state.release();
    stack.splice(stack.indexOf(overlay), 1);
    Armatura.motion.leave(overlay, function () {
      overlay.hidden = true;
      if (!stack.length) document.body.style.overflow = "";
      var back = state.opener;
      if (back && back.focus && document.contains(back)) back.focus();
      overlay.dispatchEvent(new CustomEvent("ui-dialog:close", { bubbles: true })); /* 옛 이름도 보낸다(다음 큰 판에서 뺀다) */ overlay.dispatchEvent(new CustomEvent("ui-dialog-close", { bubbles: true }));
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-ui-open]");
    if (!t) return;
    var overlay = document.getElementById(t.getAttribute("data-ui-open"));
    if (overlay && overlay.classList.contains("ui-overlay") && !overlay.classList.contains("ui-overlay--drawer")) { e.preventDefault(); open(overlay, t); }
  });

  /* 대화상자·서랍을 여는 단추는 눌렀을 때 대화상자가 열린다는 것을 화면 낭독기에 알린다 */
  Armatura.register("overlay-opener", function (btn) {
    if (!btn.hasAttribute("aria-haspopup")) btn.setAttribute("aria-haspopup", "dialog");
  }, { selector: "[data-ui-open]" });

  Armatura.register("dialog", function (overlay) {
    if (!overlay.hasAttribute("hidden") && !states.has(overlay)) overlay.hidden = true;
  });
  Armatura.dialog = { open: open, close: close };
})();
