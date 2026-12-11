/* 목록 화면의 상세를 화면 폭에 맞는 그릇에 연다. orders(commerce)·issues(workspace)가 쓴다.
   - 1024px 이상: 앱 틀의 상세 칸(.cherrie-app-shell__detail, 비모달). 목록은 계속 눌리고, 표에 연 행을
     Cherrie.datatable.setCurrent 로 표시해 ↑↓ 로 행을 옮기면 상세가 따라 바뀐다.
   - 1024px 미만: 지금까지처럼 서랍(Drawer, 모달). 서랍이 열린 동안만 행을 표시하고, 서랍이 닫히면 표시를 지운다.
     서랍이 닫힌 뒤 ↑↓ 로 다시 뜨면 안 되기 때문이다(서랍이 열린 동안은 표가 비활성이라 ↑↓ 가 닿지 않는다).
   상세 내용 노드(body·foot)는 한 벌만 두고, 열 때 고른 그릇으로 옮긴다. id 가 하나뿐이라 화면 코드는 그릇을 몰라도 된다.

   SampleDetail.create({ drawer: "detail", pane: "detail-pane", table: 표 요소, title: "detail-title", parts: ["detail-body", "detail-foot"] })
   → { open(key, opener), close(), isOpen(), titleText(t) } */
(() => {
  const WIDE = "(min-width: 1024px)";

  function create(opt) {
    const drawer = document.getElementById(opt.drawer);
    const pane = document.getElementById(opt.pane);
    const homes = new Map(opt.parts.map(id => {
      const el = document.getElementById(id);
      return [id, { el, parent: el.parentNode, next: el.nextSibling }];
    }));
    const shell = pane.closest('[data-cherrie="app-shell"]');
    /* 앱 틀은 「열고 닫는 단추」가 가리키는 칸만 상세 칸으로 안다. 단추가 없는 쪽에는 눈에 안 보이는 단추를 하나 둔다 */
    if (shell && !shell.querySelector(`[data-cherrie-toggle="${pane.id}"]`)) {
      const toggle = document.createElement("button");
      toggle.type = "button"; toggle.hidden = true; toggle.tabIndex = -1;
      toggle.setAttribute("data-cherrie-toggle", pane.id);
      toggle.setAttribute("aria-controls", pane.id);
      shell.appendChild(toggle);
      Cherrie.sync(shell);
    }
    /* 앱 틀의 상세 칸 API 는 칸 id 와 연 단추의 id 글자를 받는다 */
    const openerId = opener => (typeof opener === "string" ? opener : opener && opener.id) || undefined;
    const paneSlot = pane.querySelector("[data-detail-slot]") || pane;
    let where = null;

    function moveTo(target) {
      if (where === target) return;
      homes.forEach(h => {
        if (target === "pane") paneSlot.appendChild(h.el);
        else h.parent.insertBefore(h.el, h.next);
      });
      where = target;
    }
    function paneOpen() { return !pane.hidden; }
    function isOpen() { return drawer.open || paneOpen(); }
    function titleText(t) {
      [opt.title, `${opt.pane}-title`].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = t; });
    }
    function open(key, opener) {
      const wide = window.matchMedia(WIDE).matches;
      if (wide) {
        if (drawer.open) Cherrie.get(drawer).close();
        moveTo("pane");
        Cherrie.get(shell).openDetail(pane.id, openerId(opener));
        if (opt.table) Cherrie.datatable.setCurrent(opt.table, key);
        return;
      }
      if (paneOpen()) Cherrie.get(shell).closeDetail(pane.id);
      moveTo("drawer");
      if (!drawer.open) Cherrie.get(drawer).open();
      if (opt.table) Cherrie.datatable.setCurrent(opt.table, key);
    }
    function close() {
      if (drawer.open) Cherrie.get(drawer).close();
      if (paneOpen()) Cherrie.get(shell).closeDetail(pane.id);
    }
    /* 상세 칸을 닫으면(닫기 단추·Esc) 표의 행 표시를 지워 ↑↓ 가 더는 상세를 열지 않게 한다 */
    pane.addEventListener("cherrie-app-shell:detail-close", () => {
      if (opt.table) Cherrie.datatable.setCurrent(opt.table, null);
    });
    /* 서랍이 닫혀도 지운다. 넓어져서 상세 칸으로 옮겨 가며 닫힌 서랍이면 칸의 표시를 남긴다 */
    drawer.addEventListener("close", () => {
      if (opt.table && !paneOpen()) Cherrie.datatable.setCurrent(opt.table, null);
    });
    return { open, close, isOpen, titleText };
  }

  window.SampleDetail = { create };
})();
