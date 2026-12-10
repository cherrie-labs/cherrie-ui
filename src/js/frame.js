/* Frame — 영역 틀의 행동. 배치·접기는 CSS(frame.css)가 하고, 이 스크립트는 CSS 에 없는 셋만 맡는다.
   1) 탐색 서랍(popover 영역)이 열린 동안 틀의 다른 영역을 inert 로 둔다. popover 는 뒤를 비활성으로 만들지 않는다.
      열 때: 연 단추가 든 머리 영역도 inert 가 되어 포커스가 body 로 빠지므로, 서랍 안 현재 항목(aria-current)이나 첫 항목으로 옮긴다.
      닫을 때: beforetoggle(closed)에서 inert 를 먼저 푼다. 그래야 브라우저 popover 가 연 단추로 포커스를 돌려준다.
      바깥 누르기로 닫혀 포커스가 갈 곳이 없으면(body) 연 단추로 돌려준다. 열린 동안 Tab 은 서랍 안에서 돈다(popover 는 가두지 않는다).
   2) 서랍이 열린 채 틀이 넓어지면(접는 폭 이상) 닫는다. 넓은 폭에서 열린 popover 는 최상위 층에 남아 칸 위에 뜬다.
   3) data-frame-view="main|sub" 단추가 틀의 data-view 를 바꾼다(목록과 본문을 한 칸씩 보는 swap). 바꾼 칸의 첫 제목·칸으로 포커스를 옮긴다.
   4) 건너뛰기 링크(cherrie-skip)의 대상이 swap 으로 숨은 칸이면 지금 보이는 swap 칸(목록)으로 건너뛴다.
   여닫기 · Esc · 바깥 누르기는 popover 와 popovertarget 이 한다. */
(() => {
  const FOLD = { md: 768, lg: 1024 };
  Cherrie.register("frame", frame => {
    const regions = () => [].filter.call(frame.children, c => c.hasAttribute("data-region"));
    const drawers = regions().filter(r => r.hasAttribute("popover"));
    const offs = [];
    const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusIn = (region, selector) => {
      const target = region.querySelector(selector) || region;
      if (!target.matches(FOCUSABLE) && !target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: false });
    };
    drawers.forEach(drawer => {
      let opener = null;
      const setInert = on => regions().forEach(r => { if (r !== drawer) r.inert = on; });
      const onBefore = e => {
        if (e.newState === "open") {
          const active = document.activeElement;
          opener = active && active !== document.body && !drawer.contains(active) ? active : null;
        } else setInert(false);
      };
      const onToggle = e => {
        if (e.newState === "open") {
          const current = [...drawer.querySelectorAll("[aria-current]")].find(el => el.matches(FOCUSABLE));
          if (current) current.focus(); else focusIn(drawer, FOCUSABLE);
          setInert(true);
          return;
        }
        setInert(false);
        const active = document.activeElement;
        if (opener && opener.isConnected && (!active || active === document.body || drawer.contains(active))) opener.focus();
        opener = null;
      };
      /* popover 는 Tab 을 가두지 않는다. 열린 동안 Tab 이 서랍 끝에서 처음으로, Shift+Tab 이 처음에서 끝으로 돈다 */
      const onKey = e => {
        if (e.key !== "Tab" || !drawer.matches(":popover-open")) return;
        const items = [...drawer.querySelectorAll(FOCUSABLE)].filter(el => el.checkVisibility());
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === drawer)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      };
      drawer.addEventListener("beforetoggle", onBefore);
      drawer.addEventListener("toggle", onToggle);
      drawer.addEventListener("keydown", onKey);
      offs.push(() => {
        drawer.removeEventListener("beforetoggle", onBefore);
        drawer.removeEventListener("toggle", onToggle);
        drawer.removeEventListener("keydown", onKey);
      });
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
      if (!btn || btn.closest(".cherrie-frame") !== frame) return;
      const view = btn.getAttribute("data-frame-view");
      if (view === "main") frame.setAttribute("data-view", "main"); else frame.removeAttribute("data-view");
      const region = regions().find(r => r.getAttribute("data-region") === (view === "main" ? "main" : "sub"));
      if (region) focusIn(region, "h1, h2, [aria-current]");
    };
    frame.addEventListener("click", onClick);
    const onSkip = e => {
      const link = e.target.closest && e.target.closest("a.cherrie-skip");
      if (!link || !link.hash) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target || !frame.contains(target) || target.checkVisibility()) return;
      const shown = regions().find(r => r.getAttribute("data-fold") === "swap" && r.checkVisibility());
      if (!shown) return;
      e.preventDefault();
      focusIn(shown, "h1, h2");
    };
    document.addEventListener("click", onSkip);
    return () => {
      offs.forEach(f => f());
      resize.disconnect();
      frame.removeEventListener("click", onClick);
      document.removeEventListener("click", onSkip);
      regions().forEach(r => { r.inert = false; });
    };
  }, { selector: ".cherrie-frame" });
})();
