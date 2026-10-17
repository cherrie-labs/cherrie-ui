(function () {
  var INTERVAL = 60000;

  function render(el, animate) {
    var iso = el.getAttribute("datetime");
    var style = el.getAttribute("data-style") || "relative";
    var f = Armatura.format;
    var text = style === "relative" ? f.relative(iso) : f.date(iso, style);
    el.setAttribute("title", f.date(iso, "full"));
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
    var el = Armatura.byId(idOrEl);
    if (el) render(el, true);
  }

  /* 화면에 보일 때만 60초마다 다시 센다. 숨으면 멈추고, 다시 보이면 곧바로 한 번 센다. 상대 시각이 아니면 한 번만 쓴다 */
  Armatura.register("timestamp", function (el) {
    render(el, false);
    if ((el.getAttribute("data-style") || "relative") !== "relative") return;
    var timer = null;
    function start() { if (!timer) timer = setInterval(function () { render(el, true); }, INTERVAL); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    if (!("IntersectionObserver" in window)) { start(); return stop; }
    var io = new IntersectionObserver(function (entries) {
      var seen = entries[entries.length - 1].isIntersecting;
      if (seen) { render(el, true); start(); } else stop();
    });
    io.observe(el);
    return function cleanup() { stop(); io.disconnect(); };
  });

  Armatura.timestamp = { refresh: refresh };
})();
