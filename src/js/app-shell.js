/* AppShell — 앱 바깥 틀의 행동.
   마크업: <div class="ui-app-shell" data-ui="app-shell">… 사이드바(.ui-sidebar)가 데스크톱 자리와 서랍(.ui-app-shell__drawer)에 한 벌씩 있다.
   - 서랍은 Drawer 의 규약 그대로다: 상단 막대의 단추 data-ui-open="서랍 id".
   - 두 사이드바의 선택 항목을 맞춘다(한쪽에서 고르면 다른 쪽도 같은 순서의 항목이 선택됨).
   - 서랍 안에서 항목을 고르면 서랍이 닫힌다.
   - 오른쪽 상세 패널: 단추 data-ui-toggle="상세 패널 id" 로 열고 닫는다(aria-expanded 를 맞춘다). 패널 안 [data-ui-close] 로도 닫힌다. */
(function () {
  var ITEM = ".ui-sidebar__item, .ui-sidebar__sublink";

  function items(nav) {
    return [].slice.call(nav.querySelectorAll("a" + ITEM.replace(", ", ", a")));
  }

  var openers = new WeakMap();

  /* 상세 칸은 모달이 아니다: 막이 없고 목록은 계속 눌린다. 열면 칸의 머리로 포커스가 가고,
     닫으면(Esc·닫기 단추) 연 요소로 돌아간다. opener 를 주면 그 요소로 돌아간다(행을 눌러 연 경우). */
  function setDetail(panel, open, opener) {
    if (!panel) return;
    var root = panel.closest(".ui-app-shell");
    if (open) {
      if (opener || panel.hidden) openers.set(panel, opener || document.activeElement);
      var was = panel.hidden;
      panel.hidden = false;
      if (was) {
        Armatura.motion.replay(panel, "is-entering");
        var head = panel.querySelector(".ui-app-shell__detail-title, h2, h3") || panel;
        if (!head.hasAttribute("tabindex")) head.tabIndex = -1;
        head.focus({ preventScroll: true });
      }
    } else if (!panel.hidden) {
      panel.hidden = true;
      var back = openers.get(panel);
      if (back && document.contains(back) && back.focus) back.focus();
    }
    if (!root) return;
    [].forEach.call(root.querySelectorAll('[data-ui-toggle="' + panel.id + '"]'), function (b) {
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.dispatchEvent(new CustomEvent(open ? "ui-app-shell:detail-open" : "ui-app-shell:detail-close", { bubbles: true }));
  }
  function openDetail(idOrEl, opener) { setDetail(Armatura.byId(idOrEl), true, opener); }
  function closeDetail(idOrEl) { setDetail(Armatura.byId(idOrEl), false); }

  function toggleDetail(idOrEl) {
    var panel = Armatura.byId(idOrEl);
    if (panel) setDetail(panel, panel.hidden);
  }

  Armatura.register("app-shell", function (root) {
    function onSelect(e) {
      var nav = e.target.closest ? e.target.closest(".ui-sidebar") : null;
      if (!nav || !e.detail || !e.detail.item) return;
      var idx = items(nav).indexOf(e.detail.item);
      [].forEach.call(root.querySelectorAll(".ui-sidebar"), function (other) {
        if (other === nav) return;
        var list = items(other);
        if (idx < 0 || !list[idx]) return;
        [].forEach.call(other.querySelectorAll('[aria-current="page"]'), function (n) { n.removeAttribute("aria-current"); });
        list[idx].setAttribute("aria-current", "page");
      });
      var drawer = nav.closest(".ui-app-shell__drawer");
      if (drawer && Armatura.drawer) Armatura.drawer.close(drawer);
    }
    function onClick(e) {
      var t = e.target.closest && e.target.closest("[data-ui-toggle]");
      if (t && root.contains(t)) { toggleDetail(t.getAttribute("data-ui-toggle")); return; }
      var c = e.target.closest && e.target.closest(".ui-app-shell__detail [data-ui-close]");
      if (c && root.contains(c)) setDetail(c.closest(".ui-app-shell__detail"), false);
    }
    // 상세 칸 안에서 Esc: 칸을 닫는다(서랍·메뉴가 위에 떠 있으면 그쪽이 먼저 받는다)
    function onKey(e) {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      var p = e.target.closest && e.target.closest(".ui-app-shell__detail");
      if (p && root.contains(p)) { e.preventDefault(); setDetail(p, false); }
    }
    root.addEventListener("ui-sidebar:select", onSelect);
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return function cleanup() {
      root.removeEventListener("ui-sidebar:select", onSelect);
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
    };
  });

  Armatura.appShell = { toggleDetail: toggleDetail, setDetail: setDetail, openDetail: openDetail, closeDetail: closeDetail };
})();
