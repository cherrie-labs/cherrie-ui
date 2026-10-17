/* Accordion — 접고 펴는 절. 머리 단추의 aria-expanded 가 상태이고, 높이 전환은 CSS(grid-template-rows)가 한다.
   <div class="ui-accordion" data-ui="accordion" data-single> … </div> */
(function () {
  Armatura.register("accordion", function (root) {
    function triggers() {
      return Array.prototype.filter.call(root.querySelectorAll(".ui-accordion__trigger"), function (t) {
        return t.closest('[data-ui~="accordion"]') === root;
      });
    }
    function panelOf(t) { return Armatura.byId(t.getAttribute("aria-controls")); }
    function set(t, expanded) {
      t.setAttribute("aria-expanded", expanded ? "true" : "false");
    }
    triggers().forEach(function (t) {
      if (!t.hasAttribute("aria-expanded")) set(t, false);
      var p = panelOf(t);
      if (p) { p.setAttribute("role", "region"); if (!p.hasAttribute("aria-labelledby") && t.id) p.setAttribute("aria-labelledby", t.id); }
    });
    // 하나만 열기: 처음에 둘 이상 열려 있으면 첫 번째만 남긴다
    if (root.hasAttribute("data-single")) {
      var seen = false;
      triggers().forEach(function (t) {
        if (t.getAttribute("aria-expanded") === "true") { if (seen) set(t, false); seen = true; }
      });
    }
    function onClick(e) {
      var t = e.target.closest && e.target.closest(".ui-accordion__trigger");
      if (!t || !root.contains(t) || t.closest('[data-ui~="accordion"]') !== root) return;
      var next = t.getAttribute("aria-expanded") !== "true";
      if (next && root.hasAttribute("data-single")) triggers().forEach(function (o) { if (o !== t) set(o, false); });
      set(t, next);
    }
    root.addEventListener("click", onClick);
    return function cleanup() { root.removeEventListener("click", onClick); };
  });
  Armatura.accordion = {
    toggle: function (trigger, force) {
      var t = Armatura.byId(trigger);
      if (!t) return;
      var next = typeof force === "boolean" ? force : t.getAttribute("aria-expanded") !== "true";
      if (next !== (t.getAttribute("aria-expanded") === "true")) t.click();
    }
  };
})();
