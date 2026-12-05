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

    function open() {
      if (isOpen) return;
      isOpen = true;
      pop.removeAttribute("data-state");
      pop.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      document.addEventListener("pointerdown", onDocPointer, true);
      pop.addEventListener("keydown", onKey);
      trigger.addEventListener("keydown", onKey);
      const first = pop.querySelector(Armatura.focus.selector);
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

    function onClick() { isOpen ? close(true) : open(); }
    function onInnerClose(e) {
      if (e.target.closest && e.target.closest("[data-ui-close]")) close(true);
    }
    trigger.addEventListener("click", onClick);
    pop.addEventListener("click", onInnerClose);

    inst.set(trigger, { open, close() { close(true); } });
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
