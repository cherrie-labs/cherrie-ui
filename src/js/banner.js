/* Banner — 닫기 단추와 닫힘 움직임. 닫았다는 사실은 이벤트 ui-banner:dismiss 로만 알린다(기억은 소비자 몫).
   마크업: <div class="ui-banner ui-banner--info" data-ui="banner" role="status"> … <button class="ui-banner__close" data-ui-close aria-label="닫기"> */
(() => {
  Armatura.register("banner", el => {
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && el.contains(c)) dismiss(el);
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  function dismiss(idOrEl) {
    const el = Armatura.byId(idOrEl);
    if (!el || el.hidden) return;
    const ev = new CustomEvent("ui-banner:dismiss", { bubbles: true, cancelable: true, detail: { banner: el } });
    if (!el.dispatchEvent(ev)) return; // 소비자가 막으면 그대로 둔다
    Armatura.motion.leave(el, () => { el.hidden = true; });
  }

  function show(idOrEl) {
    const el = Armatura.byId(idOrEl);
    if (!el) return;
    el.removeAttribute("data-state");
    el.hidden = false;
  }

  Armatura.banner = { dismiss, show };
})();
