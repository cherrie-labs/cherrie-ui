/* ToggleButton — 켜고 끄는 단추. aria-pressed 를 바꾸고, 아이콘은 켜지면 fill 굵기로 다시 그린다.
   마크업: <button class="ui-toggle-button" aria-pressed="false"><i class="ui-icon" data-icon="text-b"></i></button>
   ToggleGroup 안의 단추는 묶음이 켜짐을 맡는다. */
(function () {
  var SVGNS = "http://www.w3.org/2000/svg";

  function redraw(btn, weight) {
    var nodes = btn.querySelectorAll("[data-icon]");
    Array.prototype.forEach.call(nodes, function (n) {
      if (n.getAttribute("data-weight") === weight) return;
      if (n.namespaceURI === SVGNS && Armatura.icon) {
        var cls = (n.getAttribute("class") || "").split(/\s+/).filter(function (c) { return c && c !== "ui-icon"; }).join(" ");
        var svg = Armatura.icon(n.getAttribute("data-icon"), { weight: weight, className: cls, label: n.getAttribute("aria-label") });
        if (svg) n.replaceWith(svg);
      } else {
        n.setAttribute("data-weight", weight); // 아직 svg 가 되기 전이면 속성만 바꾼다
      }
    });
  }

  function isOn(btn) {
    return btn.getAttribute("aria-pressed") === "true" || btn.getAttribute("aria-checked") === "true";
  }

  /* 켜짐 상태를 맞춘다. 단추가 radio 역할이면 aria-checked 를 쓴다. */
  function setPressed(btn, on) {
    var attr = btn.getAttribute("role") === "radio" ? "aria-checked" : "aria-pressed";
    btn.setAttribute(attr, on ? "true" : "false");
    redraw(btn, on ? "fill" : "regular");
  }

  Armatura.register("toggle-button", function (btn) {
    redraw(btn, isOn(btn) ? "fill" : "regular");
    if (btn.closest(".ui-toggle-group")) return;
    function onClick() {
      if (btn.disabled || btn.getAttribute("aria-disabled") === "true") return;
      var next = !isOn(btn);
      setPressed(btn, next);
      btn.dispatchEvent(new CustomEvent("ui-toggle:change", { bubbles: true, detail: { pressed: next } }));
    }
    btn.addEventListener("click", onClick);
    return function cleanup() { btn.removeEventListener("click", onClick); };
  }, { selector: ".ui-toggle-button[aria-pressed]" });

  Armatura.toggleButton = {
    set: function (idOrEl, on) { var b = Armatura.byId(idOrEl); if (b) setPressed(b, !!on); },
    toggle: function (idOrEl) { var b = Armatura.byId(idOrEl); if (b) setPressed(b, !isOn(b)); },
    isOn: function (idOrEl) { var b = Armatura.byId(idOrEl); return !!b && isOn(b); }
  };
})();
