/* Popover — 단추 옆에 뜨는 작은 상자.
   트리거: <button data-ui="popover" aria-controls="상자id">. 상자: <div class="ui-popover" id="상자id" popover>, role="dialog".
   열고 닫기·바깥 누르기·Esc 는 popover 속성(popovertarget)이 하고, 자리는 CSS anchor positioning 이 잡는다. */
(function () {
  var inst = new WeakMap();

  function setup(trigger) {
    var pop = Armatura.byId(trigger.getAttribute("aria-controls"));
    if (!pop) return null;
    Armatura.float.to(pop, trigger);
    trigger.setAttribute("popovertarget", pop.id);
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");
    pop.setAttribute("role", "dialog");
    if (!pop.hasAttribute("tabindex")) pop.tabIndex = -1;

    function onToggle(e) {
      var open = e.newState === "open";
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = pop.querySelector(Armatura.focus.selector);
        (first || pop).focus();
      } else if (!document.activeElement || document.activeElement === document.body || pop.contains(document.activeElement)) {
        trigger.focus();
      }
    }
    function onInnerClose(e) {
      if (e.target.closest && e.target.closest("[data-ui-close]")) Armatura.float.hide(pop);
    }
    pop.addEventListener("toggle", onToggle);
    pop.addEventListener("click", onInnerClose);

    inst.set(trigger, { open: function () { Armatura.float.show(pop); }, close: function () { Armatura.float.hide(pop); } });
    return function cleanup() {
      pop.removeEventListener("toggle", onToggle);
      pop.removeEventListener("click", onInnerClose);
      inst.delete(trigger);
    };
  }

  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Armatura.register("popover", setup);
  Armatura.popover = {
    open: function (idOrEl) { var a = get(idOrEl); if (a) a.open(); },
    close: function (idOrEl) { var a = get(idOrEl); if (a) a.close(); }
  };
})();
