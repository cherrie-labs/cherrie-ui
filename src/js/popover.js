/* Popover — 단추 옆에 뜨는 작은 상자.
   트리거: <button data-ui="popover" aria-controls="상자id">. 상자는 role="dialog". */
(() => {
  const inst = new WeakMap();

  function setup(trigger) {
    const pop = Armatura.byId(trigger.getAttribute("aria-controls"));
    if (!pop) return null;
    let isOpen = false;
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");
    pop.setAttribute("role", "dialog");
    if (!pop.hasAttribute("tabindex")) pop.tabIndex = -1;
    if (!pop.hasAttribute("hidden")) pop.hidden = true;

    function onDocPointer(e) {
      if (pop.contains(e.target) || trigger.contains(e.target)) return;
      close(false);
    }
    function onKey(e) {
      if (e.key === "Escape") { e.stopPropagation(); close(true); }
    }

    /* 트리거 끝에 맞춘 상자가 좁은 화면에서 왼쪽(또는 오른쪽) 밖으로 나가면, 화면 가장자리에서 space-16 안쪽으로 옮긴다 */
    function keepInView() {
      pop.style.translate = "";
      /* 들어오는 움직임(scale)에 흔들리지 않게 배치 상자 기준으로 잰다 */
      const base = pop.offsetParent ? pop.offsetParent.getBoundingClientRect() : { left: 0 };
      const left = base.left + pop.offsetLeft, r = { left, right: left + pop.offsetWidth };
      const m = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--space-16")) || 16;
      const vw = document.documentElement.clientWidth;
      const dx = r.left < m ? m - r.left : (r.right > vw - m ? vw - m - r.right : 0);
      if (dx) pop.style.translate = `${Math.round(dx)}px 0`;
    }

    /* 키보드로 열면 첫 조작 요소로, 포인터·스크립트로 열면 상자 자체로 초점을 옮긴다.
       상자에 초점이 있으면 윤곽이 없고, Tab 한 번에 첫 요소로 간다. 포인터로 연 목록의 첫 행에 링이 서지 않는다 */
    function open(fromKeyboard = false) {
      if (isOpen) return;
      isOpen = true;
      pop.removeAttribute("data-state");
      pop.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      keepInView();
      document.addEventListener("pointerdown", onDocPointer, true);
      pop.addEventListener("keydown", onKey);
      trigger.addEventListener("keydown", onKey);
      const first = fromKeyboard ? pop.querySelector(Armatura.focus.selector) : null;
      (first || pop).focus();
    }

    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", onDocPointer, true);
      pop.removeEventListener("keydown", onKey);
      trigger.removeEventListener("keydown", onKey);
      Armatura.motion.leave(pop, () => { if (!isOpen) pop.hidden = true; });
      if (returnFocus) trigger.focus();
    }

    /* Enter·Space 로 누른 단추의 click 은 detail 이 0 이다 */
    function onClick(e) { isOpen ? close(true) : open(e.detail === 0); }
    function onInnerClose(e) {
      if (e.target.closest && e.target.closest("[data-ui-close]")) close(true);
    }
    trigger.addEventListener("click", onClick);
    pop.addEventListener("click", onInnerClose);

    inst.set(trigger, { open() { open(false); }, close() { close(true); } });
    return function cleanup() {
      document.removeEventListener("pointerdown", onDocPointer, true);
      trigger.removeEventListener("click", onClick);
      pop.removeEventListener("click", onInnerClose);
      inst.delete(trigger);
    };
  }

  function get(idOrEl) {
    const t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Armatura.register("popover", setup);
  Armatura.popover = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();
