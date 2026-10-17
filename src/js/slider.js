(function () {
  function fmt(el, v) {
    var n = Number(v);
    var text = el.getAttribute("data-format") === "comma" ? n.toLocaleString("ko-KR") : String(v);
    return text + (el.getAttribute("data-unit") || "");
  }

  function sync(root, input, out) {
    var min = Number(input.min || 0), max = Number(input.max || 100);
    var p = max > min ? (Number(input.value) - min) / (max - min) : 0;
    input.style.setProperty("--_p", String(Math.min(1, Math.max(0, p))));
    if (out) out.textContent = fmt(root, input.value);
    input.setAttribute("aria-valuetext", fmt(root, input.value));
  }

  /* data-ui="slider" 는 .ui-slider 에 단다. data-unit="원" data-format="comma" 로 output 글자를 고른다 */
  Armatura.register("slider", function (el) {
    var input = el.querySelector(".ui-slider__input");
    var out = el.querySelector(".ui-slider__value");
    if (!input) return;
    function on() { sync(el, input, out); }
    input.addEventListener("input", on);
    on();
    return function cleanup() { input.removeEventListener("input", on); };
  });

  Armatura.slider = {
    /* 값을 코드로 바꾼다 */
    set: function (idOrEl, value) {
      var el = Armatura.byId(idOrEl);
      if (!el) return;
      var input = el.querySelector(".ui-slider__input");
      if (!input) return;
      input.value = value;
      sync(el, input, el.querySelector(".ui-slider__value"));
    }
  };
})();
