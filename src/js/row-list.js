/* RowList — 행 전체가 눌린다. 행 안의 링크·단추는 행보다 먼저 받는다.
   마크업: <div class="cherrie-row-list" data-cherrie="row-list"> … <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="…">
   행을 누르거나 Enter·Space 를 누르면 cherrie-row-list:open {key, row} 이 난다. 이동하는 행은 a.cherrie-row-list__row 로 쓴다. */
(() => {
  Cherrie.register("row-list", root => {
    function fire(row) {
      root.dispatchEvent(new CustomEvent("cherrie-row-list:open", { bubbles: true, detail: { key: row.getAttribute("data-key"), row: row } }));
    }
    function inner(e, row) {
      const t = e.target.closest && e.target.closest("a, button, input, select, textarea, [role='button']");
      return t && t !== row && row.contains(t);
    }
    function onClick(e) {
      const row = e.target.closest && e.target.closest('.cherrie-row-list__row[role="button"]');
      if (!row || !root.contains(row) || inner(e, row)) return;
      fire(row);
    }
    function onKey(e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const row = e.target.closest && e.target.closest('.cherrie-row-list__row[role="button"]');
      if (!row || e.target !== row) return;
      e.preventDefault();
      fire(row);
    }
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return function cleanup() { root.removeEventListener("click", onClick); root.removeEventListener("keydown", onKey); };
  });
})();
