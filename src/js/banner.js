/* Banner — 닫기 단추와 닫힘 움직임. 닫았다는 사실은 이벤트 cherrie-banner:dismiss 로만 알린다(기억은 소비자 몫).
   마크업: <div class="cherrie-banner cherrie-banner--info" data-cherrie="banner" role="status"> … <button class="cherrie-banner__close" data-cherrie-close aria-label="닫기"> */
(() => {
  Cherrie.register("banner", el => {
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && el.contains(c)) dismiss(el);
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  function dismiss(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (!el || el.hidden) return;
    const ev = new CustomEvent("cherrie-banner:dismiss", { bubbles: true, cancelable: true, detail: { banner: el } });
    if (!el.dispatchEvent(ev)) return; // 소비자가 막으면 그대로 둔다
    Cherrie.motion.leave(el, () => { el.hidden = true; });
  }

  function show(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (!el) return;
    el.removeAttribute("data-closing");
    el.hidden = false;
  }

  Cherrie.banner = { dismiss, show };
})();
