(function () {
  var STATUS = { done: "완료", current: "진행 중", upcoming: "예정" };

  function steps(el) { return Array.prototype.slice.call(el.querySelectorAll(".ui-stepper__step")); }

  /* index 앞 단계는 끝남, index 는 현재, 뒤는 예정. steps.length 를 주면 모두 끝난다. */
  function set(idOrEl, index) {
    var el = Armatura.byId(idOrEl);
    if (!el) return;
    var list = steps(el);
    index = Math.max(0, Math.min(list.length, index));
    list.forEach(function (s, i) {
      var kind = i < index ? "done" : i === index ? "current" : "upcoming";
      if (kind === "done") s.setAttribute("data-state", "done"); else s.removeAttribute("data-state");
      if (kind === "current") s.setAttribute("aria-current", "step"); else s.removeAttribute("aria-current");
      var st = s.querySelector(".ui-stepper__status");
      if (st) st.textContent = " (" + STATUS[kind] + ")";
    });
    el.setAttribute("data-current", String(index));
    el.dispatchEvent(new CustomEvent("ui-stepper:change", { bubbles: true, detail: { index: index } }));
  }

  function get(idOrEl) {
    var el = Armatura.byId(idOrEl);
    return el ? parseInt(el.getAttribute("data-current"), 10) || 0 : 0;
  }

  Armatura.register("stepper", function (el) {
    var cur = el.querySelector('.ui-stepper__step[aria-current="step"]');
    var idx = cur ? steps(el).indexOf(cur) : parseInt(el.getAttribute("data-current"), 10) || 0;
    set(el, idx);
  });

  Armatura.stepper = { set: set, get: get };
})();
