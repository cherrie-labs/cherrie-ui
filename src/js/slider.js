(() => {
  function fmt(el, v) {
    const n = Number(v);
    const text = el.getAttribute("data-format") === "comma" ? n.toLocaleString("ko-KR") : String(v);
    return text + (el.getAttribute("data-unit") || "");
  }

  function sync(root, input, out) {
    const min = Number(input.min || 0), max = Number(input.max || 100);
    const p = max > min ? (Number(input.value) - min) / (max - min) : 0;
    input.style.setProperty("--_p", String(Math.min(1, Math.max(0, p))));
    if (out) out.textContent = fmt(root, input.value);
    input.setAttribute("aria-valuetext", fmt(root, input.value));
  }

  /* data-cherrie="slider" 는 .cherrie-slider 에 단다. data-unit="원" data-format="comma" 로 output 글자를 고른다 */
  Cherrie.register("slider", el => {
    const input = el.querySelector(".cherrie-slider__input");
    const out = el.querySelector(".cherrie-slider__value");
    if (!input) return;
    function on() { sync(el, input, out); }
    input.addEventListener("input", on);
    on();
    return function cleanup() { input.removeEventListener("input", on); };
  });

  Cherrie.slider = {
    /* 값을 코드로 바꾼다 */
    set(idOrEl, value) {
      const el = Cherrie.byId(idOrEl);
      if (!el) return;
      const input = el.querySelector(".cherrie-slider__input");
      if (!input) return;
      input.value = value;
      sync(el, input, el.querySelector(".cherrie-slider__value"));
    }
  };
})();
