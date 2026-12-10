/* FilterBar — 좁은 폭에서 거르기 묶음을 「필터 N」 단추 뒤 BottomSheet 로 접는다.
   마크업: <div class="cherrie-filter-bar" data-cherrie="filter-bar" [data-sheet="시트 id"]> … <div class="cherrie-filter-bar__group" data-narrow="sheet"> … </div> … </div>
   단추(.cherrie-filter-bar__sheet-toggle)가 없으면 스크립트가 검색 칸 뒤에 만든다. 단추는 CSS 가 바 640px 미만에서만 보인다.
   단추를 누르면 data-narrow="sheet" 묶음 노드를 시트 본문으로 옮기고, 시트가 닫히면 원래 자리로 되돌린다.
   노드를 옮기므로 묶음 안의 요소에 붙은 이벤트와 상태가 그대로 남는다. 바깥 조상에 위임한 이벤트는 시트 안에서 받지 못한다. */
(() => {
  const FILTER_ICON = '<i class="cherrie-icon" data-icon="funnel"></i>';
  const CLOSE_ICON = '<i class="cherrie-icon" data-icon="x"></i>';
  let seq = 0;

  /* 기본값과 다른 거르기 수. 칩은 aria-pressed="true" 이면서 기본 칩(data-default)이 아닌 것,
     선택 상자는 처음 고른 값(defaultSelected)과 다른 것, 체크 칸·라디오는 처음 상태와 달라 체크된 것,
     슬라이더(range)는 value 속성(defaultValue)과 지금 값이 다른 것, MultiSelect 는 하나라도 고른 것을 센다.
     MultiSelect 의 원천 select(__source)는 고른 값을 따라 바뀌지 않으므로 선택 상자로 세지 않는다 */
  function countActive(groups) {
    return groups.reduce((sum, g) => {
      const chips = Array.from(g.querySelectorAll('[aria-pressed="true"]')).filter(b => !b.hasAttribute("data-default")).length;
      const selects = Array.from(g.querySelectorAll("select:not(.cherrie-multi-select__source)")).filter(s => !s.disabled && Array.from(s.options).some(o => o.selected !== o.defaultSelected)).length;
      const inputs = Array.from(g.querySelectorAll('input[type="checkbox"], input[type="radio"]')).filter(i => i.checked && !i.defaultChecked).length;
      const ranges = Array.from(g.querySelectorAll('input[type="range"]')).filter(i => !i.disabled && i.value !== i.defaultValue).length;
      const multis = Array.from(g.querySelectorAll(".cherrie-multi-select")).filter(m => Cherrie.multiSelect.getValue(m).length).length;
      return sum + chips + selects + inputs + ranges + multis;
    }, 0);
  }

  /* 기본값으로 되돌린다. 칩은 눌러서(click) 바꾼다 — 화면 코드의 칩 처리(하나만 고르기 등)가 그대로 돈다.
     기본 칩을 먼저 누르고, 그래도 눌린 채 남은 기본 아닌 칩을 다시 누른다 */
  function resetGroups(groups) {
    groups.forEach(g => {
      const chips = Array.from(g.querySelectorAll("[aria-pressed]"));
      chips.filter(b => b.hasAttribute("data-default") && b.getAttribute("aria-pressed") !== "true").forEach(b => { b.click(); });
      chips.filter(b => !b.hasAttribute("data-default") && b.getAttribute("aria-pressed") === "true").forEach(b => { b.click(); });
      Array.from(g.querySelectorAll("select:not(.cherrie-multi-select__source)")).forEach(s => {
        const changed = Array.from(s.options).some(o => o.selected !== o.defaultSelected);
        if (!changed) return;
        Array.from(s.options).forEach(o => { o.selected = o.defaultSelected; });
        s.dispatchEvent(new Event("change", { bubbles: true }));
      });
      Array.from(g.querySelectorAll('input[type="checkbox"], input[type="radio"]')).forEach(i => {
        if (i.checked === i.defaultChecked) return;
        i.checked = i.defaultChecked;
        i.dispatchEvent(new Event("change", { bubbles: true }));
      });
      Array.from(g.querySelectorAll('input[type="range"]')).forEach(i => {
        if (i.value === i.defaultValue) return;
        i.value = i.defaultValue;
        i.dispatchEvent(new Event("input", { bubbles: true }));
        i.dispatchEvent(new Event("change", { bubbles: true }));
      });
      /* MultiSelect 는 모두 지운다. 지우면 cherrie-multi-select:change 가 난다 */
      Array.from(g.querySelectorAll(".cherrie-multi-select")).forEach(m => { Cherrie.multiSelect.clear(m); });
    });
  }

  function buildSheet(id) {
    const sheet = document.createElement("dialog");
    sheet.className = "cherrie-bottom-sheet cherrie-bottom-sheet--adaptive";
    sheet.id = id;
    sheet.setAttribute("data-cherrie", "bottom-sheet");
    sheet.setAttribute("data-snap", "half");
    sheet.setAttribute("aria-labelledby", `${id}-title`);
    sheet.setAttribute("data-filter-bar-sheet", "");
    sheet.innerHTML = `<section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel"><button type="button" class="cherrie-bottom-sheet__grabber" data-cherrie-part="grabber"></button>`
      + `<div class="cherrie-bottom-sheet__head" data-cherrie-part="head"><h2 class="cherrie-bottom-sheet__title" id="${id}-title">필터</h2>`
      + `<button type="button" class="cherrie-bottom-sheet__close" aria-label="닫기" data-cherrie-close>${CLOSE_ICON}</button></div>`
      + `<div class="cherrie-bottom-sheet__body" data-cherrie-part="body"></div>`
      + `<div class="cherrie-bottom-sheet__foot"><div class="cherrie-filter-bar__sheet-actions">`
      + `<button type="button" class="cherrie-btn cherrie-btn--secondary" data-filter-reset>초기화</button>`
      + `<button type="button" class="cherrie-btn cherrie-btn--primary" data-cherrie-close>결과 보기</button>`
      + `</div></div></section>`;
    return sheet;
  }

  function setup(root) {
    const groups = Array.from(root.querySelectorAll(':scope > .cherrie-filter-bar__group[data-narrow="sheet"]'));
    if (!groups.length) return null;

    const givenId = root.getAttribute("data-sheet");
    const found = givenId ? document.getElementById(givenId) : null;
    const sheetId = found ? givenId : (givenId || `cherrie-filter-bar-sheet-${++seq}`);
    const sheet = found || buildSheet(sheetId);
    const madeSheet = !found;
    // 소비자가 준 시트에도 같은 본문 배치(묶음 세로 쌓기)를 입힌다
    sheet.classList.add("cherrie-filter-bar__sheet");
    if (madeSheet) {
      document.body.appendChild(sheet);
      Cherrie.init(sheet);
    }
    if (!givenId) root.setAttribute("data-sheet", sheetId);
    const body = sheet.querySelector(".cherrie-bottom-sheet__body");

    const givenToggle = root.querySelector(":scope > .cherrie-filter-bar__sheet-toggle");
    const toggle = givenToggle || (() => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-filter-bar__sheet-toggle";
      b.innerHTML = `${FILTER_ICON}<span class="cherrie-filter-bar__sheet-label">필터</span>`;
      const search = root.querySelector(":scope > .cherrie-filter-bar__search");
      root.insertBefore(b, search ? search.nextSibling : root.firstChild);
      return b;
    })();
    toggle.setAttribute("aria-haspopup", "dialog");
    toggle.setAttribute("aria-controls", sheetId);
    const label = toggle.querySelector(".cherrie-filter-bar__sheet-label") || toggle;

    /* 시트가 열려 있는 동안만 값이 있다: 묶음마다 원래 자리를 가리키는 표식(주석 노드) */
    let parked = [];

    function updateCount() {
      const n = countActive(groups);
      label.textContent = n ? `필터 ${n}` : "필터";
      toggle.setAttribute("aria-pressed", n ? "true" : "false");
      toggle.toggleAttribute("data-pressed", n > 0);
    }
    function settle() { queueMicrotask(updateCount); }

    function openSheet() {
      if (parked.length || !body) return;
      parked = groups.map(g => {
        const mark = document.createComment("cherrie-filter-bar group");
        g.parentNode.insertBefore(mark, g);
        return { group: g, mark };
      });
      parked.forEach(p => { body.appendChild(p.group); });
      Cherrie.bottomSheet.open(sheet);
    }
    function restore() {
      parked.forEach(p => {
        if (p.mark.parentNode) { p.mark.parentNode.insertBefore(p.group, p.mark); p.mark.remove(); }
      });
      parked = [];
      updateCount();
    }

    function onToggle() { openSheet(); }
    function onSheetClick(e) {
      const reset = e.target.closest && e.target.closest("[data-filter-reset]");
      if (reset && sheet.contains(reset)) { resetGroups(groups); settle(); }
    }
    function onSheetClose() { restore(); }

    const watch = typeof MutationObserver === "function" ? new MutationObserver(settle) : null;
    groups.forEach(g => {
      g.addEventListener("click", settle);
      g.addEventListener("change", settle);
      g.addEventListener("input", settle);
      g.addEventListener("cherrie-multi-select:change", settle);
      if (watch) watch.observe(g, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
    });
    toggle.addEventListener("click", onToggle);
    sheet.addEventListener("click", onSheetClick);
    sheet.addEventListener("cherrie-bottom-sheet:close", onSheetClose);
    updateCount();

    return function cleanup() {
      restore();
      // 시트가 열린 채 바가 빠지면 시트를 바로 닫는다. 닫지 않고 지우면 close 이벤트가 나지 않아 모달 층 기록에 남는다
      if (sheet.open) sheet.close();
      if (watch) watch.disconnect();
      groups.forEach(g => {
        g.removeEventListener("click", settle);
        g.removeEventListener("change", settle);
        g.removeEventListener("input", settle);
        g.removeEventListener("cherrie-multi-select:change", settle);
      });
      toggle.removeEventListener("click", onToggle);
      sheet.removeEventListener("click", onSheetClick);
      sheet.removeEventListener("cherrie-bottom-sheet:close", onSheetClose);
      if (!givenToggle) toggle.remove();
      if (madeSheet) sheet.remove();
    };
  }

  Cherrie.register("filter-bar", setup);
})();
