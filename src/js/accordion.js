/* Accordion — 행동은 <details>·<summary> 가 한다(열고 닫기, Enter·Space, 같은 name 끼리 하나만 열기, 찾기로 닫힌 절 열기).
   여기에는 명령형 도우미만 둔다. */
(function () {
  Armatura.accordion = {
    toggle: function (item, force) {
      var d = Armatura.byId(item);
      if (d && d.tagName !== "DETAILS") d = d.closest && d.closest("details");
      if (!d) return;
      d.open = typeof force === "boolean" ? force : !d.open;
    }
  };
})();
