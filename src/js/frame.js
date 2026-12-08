/* Frame — 영역 틀의 행동. 배치·접기는 CSS(frame.css)가 하고, 이 스크립트는 CSS 에 없는 셋만 맡는다.
   1) 탐색 서랍(popover 영역)이 열린 동안 틀의 다른 영역을 inert 로 둔다. popover 는 뒤를 비활성으로 만들지 않는다.
   2) 서랍이 열린 채 틀이 넓어지면(접는 폭 이상) 닫는다. 넓은 폭에서 열린 popover 는 최상위 층에 남아 칸 위에 뜬다.
   3) data-frame-view="main|sub" 단추가 틀의 data-view 를 바꾼다(목록과 본문을 한 칸씩 보는 swap). 바꾼 칸의 첫 제목·칸으로 포커스를 옮긴다.
   여닫기 · Esc · 바깥 누르기 · 연 단추로 포커스 복귀는 popover 와 popovertarget 이 한다. */
(() => {
  const FOLD = { md: 768, lg: 1024 };
  Armatura.register("frame", frame => {
    const regions = () => [].filter.call(frame.children, c => c.hasAttribute("data-region"));
    const drawers = regions().filter(r => r.hasAttribute("popover"));
    const offs = [];
    drawers.forEach(drawer => {
      const onToggle = e => {
        const open = e.newState === "open";
        regions().forEach(r => { if (r !== drawer) r.inert = open; });
      };
      drawer.addEventListener("toggle", onToggle);
      offs.push(() => drawer.removeEventListener("toggle", onToggle));
    });
    const resize = new ResizeObserver(() => {
      const width = frame.clientWidth;
      drawers.forEach(drawer => {
        if (!drawer.matches(":popover-open")) return;
        if (width >= FOLD[drawer.getAttribute("data-fold-at") === "lg" ? "lg" : "md"]) drawer.hidePopover();
      });
    });
    if (drawers.length) resize.observe(frame);
    const onClick = e => {
      const btn = e.target.closest("[data-frame-view]");
      if (!btn || btn.closest(".ui-frame") !== frame) return;
      const view = btn.getAttribute("data-frame-view");
      if (view === "main") frame.setAttribute("data-view", "main"); else frame.removeAttribute("data-view");
      const region = regions().find(r => r.getAttribute("data-region") === (view === "main" ? "main" : "sub"));
      if (region) {
        const target = region.querySelector("h1, h2, [aria-current]") || region;
        if (!target.hasAttribute("tabindex") && !target.matches("a, button")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: false });
      }
    };
    frame.addEventListener("click", onClick);
    return () => {
      offs.forEach(f => f());
      resize.disconnect();
      frame.removeEventListener("click", onClick);
      regions().forEach(r => { r.inert = false; });
    };
  }, { selector: ".ui-frame" });
})();
