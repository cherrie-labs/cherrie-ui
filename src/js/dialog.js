/* Dialog — <dialog class="cherrie-overlay"> 를 모달로 연다. 바깥 비활성·포커스 가두기·연 요소로 복귀·Esc 는 브라우저가 한다.
   여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close, 막을 누르면 닫힌다. */
(() => {
  function isDialog(el) {
    return !!el && el.tagName === "DIALOG" && el.classList.contains("cherrie-overlay") && !el.classList.contains("cherrie-overlay--drawer");
  }

  function panelOf(dlg) { return dlg.querySelector(".cherrie-dialog") || dlg; }

  /* 첫 초점: data-autofocus·autofocus → (위험 확인이면) 바닥의 안전한 단추 → 본문 첫 조작부 → 바닥 첫 조작부 → 대화상자 자체.
     머리의 닫기(X)는 건너뛴다. 브라우저는 첫 조작부(대개 닫기 X)로 보내므로 열고 나서 다시 옮긴다.
     위험 확인 = role="alertdialog" 이거나 위험 단추(.cherrie-btn--danger)가 있는 대화상자 */
  function firstFocus(dlg) {
    const panel = panelOf(dlg);
    const marked = panel.querySelector("[data-autofocus],[autofocus]");
    if (marked) return marked;
    const usable = el => !el.disabled && el.type !== "hidden" && !el.closest("[hidden]") && !el.matches(".cherrie-dialog__close");
    const pick = (root, sel) => root ? [...root.querySelectorAll(sel)].find(usable) : null;
    const foot = panel.querySelector(".cherrie-dialog__foot");
    const risky = panel.getAttribute("role") === "alertdialog" || !!panel.querySelector(".cherrie-btn--danger");
    if (risky) {
      const safe = pick(foot, ".cherrie-btn:not(.cherrie-btn--danger):not(.cherrie-btn--primary)") || pick(foot, "[data-cherrie-close]:not(.cherrie-btn--danger)");
      if (safe) return safe;
    }
    const found = pick(panel.querySelector(".cherrie-dialog__body"), Cherrie.focus.selector) ||
      pick(foot, Cherrie.focus.selector) || pick(panel, Cherrie.focus.selector);
    if (found) return found;
    if (panel !== dlg && !panel.hasAttribute("tabindex")) panel.setAttribute("tabindex", "-1");
    return panel;
  }

  function open(idOrEl) {
    const dlg = Cherrie.byId(idOrEl);
    if (!isDialog(dlg) || !Cherrie.modal.open(dlg)) return;
    firstFocus(dlg).focus();
    dlg.dispatchEvent(new CustomEvent("cherrie-dialog:open", { bubbles: true })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ dlg.dispatchEvent(new CustomEvent("cherrie-dialog-open", { bubbles: true }));
  }

  function close(idOrEl) {
    Cherrie.modal.close(Cherrie.byId(idOrEl));
  }

  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!t) return;
    const dlg = document.getElementById(t.getAttribute("data-cherrie-open"));
    if (isDialog(dlg)) { e.preventDefault(); open(dlg); }
  });

  /* 대화상자·서랍을 여는 단추는 눌렀을 때 대화상자가 열린다는 것을 화면 낭독기에 알린다 */
  Cherrie.register("overlay-opener", btn => {
    if (!btn.hasAttribute("aria-haspopup")) btn.setAttribute("aria-haspopup", "dialog");
  }, { selector: "[data-cherrie-open]" });

  Cherrie.register("dialog", dlg => {
    if (!isDialog(dlg)) return null;
    const unbind = Cherrie.modal.bind(dlg, () => close(dlg));
    const onClick = e => {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && c.closest("dialog") === dlg) close(dlg);
    };
    const onClose = () => {
      dlg.dispatchEvent(new CustomEvent("cherrie-dialog:close", { bubbles: true })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ dlg.dispatchEvent(new CustomEvent("cherrie-dialog-close", { bubbles: true }));
    };
    dlg.addEventListener("click", onClick);
    dlg.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      dlg.removeEventListener("click", onClick);
      dlg.removeEventListener("close", onClose);
    };
  });
  Cherrie.dialog = { open, close };
})();
