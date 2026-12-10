/* Popover — 단추 옆에 뜨는 작은 상자.
   트리거: <button data-cherrie="popover" aria-controls="상자id">. 상자: <div class="cherrie-popover" id="상자id" popover>, role="dialog".
   열고 닫기·바깥 누르기·Esc 는 popover 속성(popovertarget)이 하고, 자리는 CSS anchor positioning 이 잡는다. */
(() => {
  const inst = new WeakMap();

  function setup(trigger) {
    const pop = Cherrie.byId(trigger.getAttribute("aria-controls"));
    if (!pop) return null;
    Cherrie.float.to(pop, trigger);
    trigger.setAttribute("popovertarget", pop.id);
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");
    pop.setAttribute("role", "dialog");
    if (!pop.hasAttribute("tabindex")) pop.tabIndex = -1;
    let byKeyboard = false;

    /* 키보드로 열면 첫 조작 요소로, 포인터·스크립트로 열면 상자 자체로 초점을 옮긴다.
       상자에 초점이 있으면 윤곽이 없고, Tab 한 번에 첫 요소로 간다. 포인터로 연 목록의 첫 행에 링이 서지 않는다 */
    function onToggle(e) {
      const open = e.newState === "open";
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        const first = byKeyboard ? pop.querySelector(Cherrie.focus.selector) : null;
        (first || pop).focus();
      } else if (!document.activeElement || document.activeElement === document.body || pop.contains(document.activeElement)) {
        trigger.focus();
      }
      byKeyboard = false;
    }
    /* Enter·Space 로 누른 단추의 click 은 detail 이 0 이다. toggle 은 click 뒤에 오므로 여기서 적어 둔다 */
    function onTriggerClick(e) { byKeyboard = e.detail === 0; }
    function onInnerClose(e) {
      if (e.target.closest && e.target.closest("[data-cherrie-close]")) Cherrie.float.hide(pop);
    }
    trigger.addEventListener("click", onTriggerClick);
    pop.addEventListener("toggle", onToggle);
    pop.addEventListener("click", onInnerClose);

    inst.set(trigger, {
      open() { byKeyboard = false; Cherrie.float.show(pop); },
      close() { Cherrie.float.hide(pop); }
    });
    return function cleanup() {
      trigger.removeEventListener("click", onTriggerClick);
      pop.removeEventListener("toggle", onToggle);
      pop.removeEventListener("click", onInnerClose);
      inst.delete(trigger);
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("popover", setup);
  Cherrie.popover = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();
