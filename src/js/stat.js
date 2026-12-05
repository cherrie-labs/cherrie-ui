(() => {
  const nf = {};
  function format(el, value) {
    if (typeof value !== "number") return String(value);
    const d = Number(el.getAttribute("data-decimals") || 0);
    nf[d] = nf[d] || new Intl.NumberFormat("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
    return nf[d].format(value);
  }

  /* 글자 하나가 한 칸이다. animate 면 칸마다 data-pop 을 달아 튀어 오르게 한다 */
  function render(el, text, animate) {
    const pop = animate && !Armatura.motion.reduced();
    el.textContent = "";
    const sr = document.createElement("span");
    sr.className = "ui-sr-only";
    sr.textContent = text;
    el.appendChild(sr);
    for (let i = 0; i < text.length; i++) {
      const s = document.createElement("span");
      s.className = "ui-stat__digit";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--_i", String(i));
      if (pop) s.setAttribute("data-pop", "");
      s.textContent = text.charAt(i);
      el.appendChild(s);
    }
  }

  function set(idOrEl, value) {
    const el = Armatura.byId(idOrEl);
    if (el) render(el, format(el, value), true);
  }

  /* data-ui="stat" 는 큰 숫자 요소(.ui-stat__number)에 단다. 처음 글자를 칸으로 쪼갠다(움직임 없이) */
  Armatura.register("stat", el => {
    render(el, el.textContent.trim(), false);
  });

  Armatura.stat = { set };
})();
