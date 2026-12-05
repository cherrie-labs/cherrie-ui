/* Dialog — 열기·닫기, 포커스 가두기, 연 요소로 복귀. */
(() => {
  const states = new WeakMap(); // overlay -> { opener, release, onKey, onClick }
  const stack = [];             // 열린 overlay (맨 뒤가 맨 위)

  function dialogOf(overlay) { return overlay.querySelector(".ui-dialog") || overlay; }

  /* 첫 초점: data-autofocus·autofocus → (위험 확인이면) 바닥의 안전한 단추 → 본문 첫 조작부 → 바닥 첫 조작부 → 대화상자 자체.
     머리의 닫기(X)는 건너뛴다. 위험 확인 = role="alertdialog" 이거나 위험 단추(.ui-btn--danger)가 있는 대화상자 */
  function firstFocus(overlay) {
    const dlg = dialogOf(overlay);
    const marked = dlg.querySelector("[data-autofocus],[autofocus]");
    if (marked) return marked;
    const usable = el => !el.disabled && el.type !== "hidden" && !el.closest("[hidden]") && !el.matches(".ui-dialog__close");
    const pick = (root, sel) => root ? [...root.querySelectorAll(sel)].find(usable) : null;
    const foot = dlg.querySelector(".ui-dialog__foot");
    const risky = dlg.getAttribute("role") === "alertdialog" || !!dlg.querySelector(".ui-btn--danger");
    if (risky) {
      const safe = pick(foot, ".ui-btn:not(.ui-btn--danger):not(.ui-btn--primary)") || pick(foot, "[data-ui-close]:not(.ui-btn--danger)");
      if (safe) return safe;
    }
    return pick(dlg.querySelector(".ui-dialog__body"), Armatura.focus.selector) ||
      pick(foot, Armatura.focus.selector) || pick(dlg, Armatura.focus.selector) || dlg;
  }

  function open(idOrEl, opener) {
    const overlay = Armatura.byId(idOrEl);
    if (!overlay || states.has(overlay)) return;
    const dlg = dialogOf(overlay);
    const state = { opener: opener || document.activeElement, release: null };

    state.onClick = e => {
      if (e.target === overlay || (e.target.closest && e.target.closest("[data-ui-close]") && overlay.contains(e.target))) close(overlay);
    };
    state.onKey = e => {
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
    const overlay = Armatura.byId(idOrEl);
    const state = overlay && states.get(overlay);
    if (!state) return;
    states.delete(overlay); // 닫는 중에 다시 불리지 않게
    overlay.removeEventListener("click", state.onClick);
    document.removeEventListener("keydown", state.onKey);
    state.release();
    stack.splice(stack.indexOf(overlay), 1);
    Armatura.motion.leave(overlay, () => {
      overlay.hidden = true;
      if (!stack.length) document.body.style.overflow = "";
      const back = state.opener;
      if (back && back.focus && document.contains(back)) back.focus();
      overlay.dispatchEvent(new CustomEvent("ui-dialog:close", { bubbles: true })); /* 옛 이름도 보낸다(다음 큰 판에서 뺀다) */ overlay.dispatchEvent(new CustomEvent("ui-dialog-close", { bubbles: true }));
    });
  }

  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-ui-open]");
    if (!t) return;
    const overlay = document.getElementById(t.getAttribute("data-ui-open"));
    if (overlay && overlay.classList.contains("ui-overlay") && !overlay.classList.contains("ui-overlay--drawer")) { e.preventDefault(); open(overlay, t); }
  });

  /* 대화상자·서랍을 여는 단추는 눌렀을 때 대화상자가 열린다는 것을 화면 낭독기에 알린다 */
  Armatura.register("overlay-opener", btn => {
    if (!btn.hasAttribute("aria-haspopup")) btn.setAttribute("aria-haspopup", "dialog");
  }, { selector: "[data-ui-open]" });

  Armatura.register("dialog", overlay => {
    if (!overlay.hasAttribute("hidden") && !states.has(overlay)) overlay.hidden = true;
  });
  Armatura.dialog = { open, close };
})();
