/* AppShell — 앱 바깥 틀의 행동.
   마크업: <div class="cherrie-app-shell" data-cherrie="app-shell">… 사이드바(.cherrie-sidebar)가 데스크톱 자리와 서랍(.cherrie-app-shell__drawer)에 한 벌씩 있다.
   - 서랍은 Drawer 의 규약 그대로다: 상단 막대의 단추 data-cherrie-open="서랍 id".
   - 두 사이드바의 선택 항목을 맞춘다(한쪽에서 고르면 다른 쪽도 같은 순서의 항목이 선택됨).
   - 서랍 안에서 항목을 고르면 서랍이 닫힌다.
   - 오른쪽 상세 패널: 단추 data-cherrie-toggle="상세 패널 id" 로 열고 닫는다(aria-expanded 를 맞춘다). 패널 안 [data-cherrie-close] 로도 닫힌다. */
(() => {
  const ITEM = ".cherrie-sidebar__item, .cherrie-sidebar__sublink";

  function items(nav) {
    return [].slice.call(nav.querySelectorAll(`a${ITEM.replace(", ", ", a")}`));
  }

  const openers = new WeakMap();

  /* 상세 칸은 모달이 아니다: 막이 없고 목록은 계속 눌린다. 열면 칸의 머리로 포커스가 가고,
     닫으면(Esc·닫기 단추) 연 요소로 돌아간다. opener 를 주면 그 요소로 돌아간다(행을 눌러 연 경우). */
  function setDetail(panel, open, opener) {
    if (!panel) return;
    const root = panel.closest(".cherrie-app-shell");
    if (open) {
      if (opener || panel.hidden) openers.set(panel, opener || document.activeElement);
      const was = panel.hidden;
      panel.hidden = false;
      if (was) {
        Cherrie.motion.replay(panel, "is-entering");
        const head = panel.querySelector(".cherrie-app-shell__detail-title, h2, h3") || panel;
        if (!head.hasAttribute("tabindex")) head.tabIndex = -1;
        head.focus({ preventScroll: true });
      }
    } else if (!panel.hidden) {
      panel.hidden = true;
      const back = openers.get(panel);
      if (back && document.contains(back) && back.focus) back.focus();
    }
    if (!root) return;
    [].forEach.call(root.querySelectorAll(`[data-cherrie-toggle="${panel.id}"]`), b => {
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.dispatchEvent(new CustomEvent(open ? "cherrie-app-shell:detail-open" : "cherrie-app-shell:detail-close", { bubbles: true }));
  }
  function openDetail(idOrEl, opener) { setDetail(Cherrie.byId(idOrEl), true, opener); }
  function closeDetail(idOrEl) { setDetail(Cherrie.byId(idOrEl), false); }

  function toggleDetail(idOrEl) {
    const panel = Cherrie.byId(idOrEl);
    if (panel) setDetail(panel, panel.hidden);
  }

  Cherrie.register("app-shell", root => {
    function onSelect(e) {
      const nav = e.target.closest ? e.target.closest(".cherrie-sidebar") : null;
      if (!nav || !e.detail || !e.detail.item) return;
      const idx = items(nav).indexOf(e.detail.item);
      [].forEach.call(root.querySelectorAll(".cherrie-sidebar"), other => {
        if (other === nav) return;
        const list = items(other);
        if (idx < 0 || !list[idx]) return;
        [].forEach.call(other.querySelectorAll('[aria-current="page"]'), n => { n.removeAttribute("aria-current"); });
        list[idx].setAttribute("aria-current", "page");
      });
      const drawer = nav.closest(".cherrie-app-shell__drawer");
      if (drawer && Cherrie.drawer) Cherrie.drawer.close(drawer);
    }
    function onClick(e) {
      const t = e.target.closest && e.target.closest("[data-cherrie-toggle]");
      if (t && root.contains(t)) { toggleDetail(t.getAttribute("data-cherrie-toggle")); return; }
      const c = e.target.closest && e.target.closest(".cherrie-app-shell__detail [data-cherrie-close]");
      if (c && root.contains(c)) setDetail(c.closest(".cherrie-app-shell__detail"), false);
    }
    // 상세 칸 안에서 Esc: 칸을 닫는다(서랍·메뉴가 위에 떠 있으면 그쪽이 먼저 받는다)
    function onKey(e) {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const p = e.target.closest && e.target.closest(".cherrie-app-shell__detail");
      if (p && root.contains(p)) { e.preventDefault(); setDetail(p, false); }
    }
    root.addEventListener("cherrie-sidebar:select", onSelect);
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return function cleanup() {
      root.removeEventListener("cherrie-sidebar:select", onSelect);
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
    };
  });

  Cherrie.appShell = { toggleDetail, setDetail, openDetail, closeDetail };
})();
