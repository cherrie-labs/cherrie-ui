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

  function setDetail(panel, open) {
    if (!panel) return;
    panel.hidden = !open;
    var root = panel.closest(".ui-app-shell");
    if (!root) return;
    [].forEach.call(root.querySelectorAll('[data-ui-toggle="' + panel.id + '"]'), function (b) {
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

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
    root.addEventListener("ui-sidebar:select", onSelect);
    root.addEventListener("click", onClick);
    return function cleanup() {
      root.removeEventListener("ui-sidebar:select", onSelect);
      root.removeEventListener("click", onClick);
    };
  });

  Armatura.appShell = { toggleDetail: toggleDetail, setDetail: setDetail };
})();
