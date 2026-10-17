/* Tooltip — aria-describedby 연결, Esc 로 닫기. 보이고 숨기는 것은 CSS 가 한다. */
(function () {
  var uid = 0;
  Armatura.register("tooltip", function (anchor) {
    var tip = anchor.querySelector(".ui-tooltip");
    if (!tip) return;
    if (!tip.id) tip.id = "ui-tip-" + (++uid);
    tip.setAttribute("role", "tooltip");
    var trigger = anchor.querySelector(Armatura.focus.selector) || anchor.firstElementChild;
    if (trigger && trigger !== tip) {
      var ids = (trigger.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      if (ids.indexOf(tip.id) < 0) { ids.push(tip.id); trigger.setAttribute("aria-describedby", ids.join(" ")); }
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
