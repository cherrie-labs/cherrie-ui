/* Tooltip — aria-describedby 연결, Esc 로 닫기. 보이고 숨기는 것은 CSS 가 한다. */
(() => {
  let uid = 0;
  Armatura.register("tooltip", anchor => {
    const tip = anchor.querySelector(".ui-tooltip");
    if (!tip) return;
    if (!tip.id) tip.id = `ui-tip-${++uid}`;
    tip.setAttribute("role", "tooltip");
    const trigger = anchor.querySelector(Armatura.focus.selector) || anchor.firstElementChild;
    if (trigger && trigger !== tip) {
      const ids = (trigger.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      if (!ids.includes(tip.id)) { ids.push(tip.id); trigger.setAttribute("aria-describedby", ids.join(" ")); }
    }

    function active() { return anchor.matches(":hover") || anchor.contains(document.activeElement); }
    function onKey(e) {
      if (e.key === "Escape" && active()) {
        anchor.setAttribute("data-dismissed", "");
        tip.removeAttribute("data-open");
      }
    }
    function reset() { anchor.removeAttribute("data-dismissed"); }
    document.addEventListener("keydown", onKey);
    anchor.addEventListener("mouseenter", reset);
    anchor.addEventListener("focusin", reset);

    return function cleanup() {
      document.removeEventListener("keydown", onKey);
      anchor.removeEventListener("mouseenter", reset);
      anchor.removeEventListener("focusin", reset);
    };
  });
})();
