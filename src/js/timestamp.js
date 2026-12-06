(() => {
  const INTERVAL = 60000;

  /* 전체 시각을 title 말풍선에 두지 않는다. 손가락 화면에는 마우스 올림이 없어 볼 수 없다.
     하루 안은 「3시간 전」, 그보다 오래면 날짜(「12월 3일」)가 보이는 글자에 들어간다 */
  function render(el, animate) {
    const iso = el.getAttribute("datetime");
    const style = el.getAttribute("data-style") || "relative";
    const f = Armatura.format;
    const text = style === "relative" ? f.relative(iso, Armatura.nowFor(el)) : f.date(iso, style);
    if (el.textContent === text) return;
    el.textContent = text;
    if (animate && !Armatura.motion.reduced()) {
      el.removeAttribute("data-swap");
      void el.offsetWidth;
      el.setAttribute("data-swap", "");
      el.addEventListener("animationend", function off() {
        el.removeAttribute("data-swap");
        el.removeEventListener("animationend", off);
      });
    }
  }

  function refresh(idOrEl) {
    const el = Armatura.byId(idOrEl);
    if (el) render(el, true);
  }

  /* 화면에 보일 때만 60초마다 다시 센다. 숨으면 멈추고, 다시 보이면 곧바로 한 번 센다. 상대 시각이 아니면 한 번만 쓴다 */
  Armatura.register("timestamp", el => {
    render(el, false);
    if ((el.getAttribute("data-style") || "relative") !== "relative") return;
    let timer = null;
    function start() { if (!timer) timer = setInterval(() => { render(el, true); }, INTERVAL); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    if (!("IntersectionObserver" in window)) { start(); return stop; }
    const io = new IntersectionObserver(entries => {
      const seen = entries[entries.length - 1].isIntersecting;
      if (seen) { render(el, true); start(); } else stop();
    });
    io.observe(el);
    return function cleanup() { stop(); io.disconnect(); };
  });

  Armatura.timestamp = { refresh };
})();
