/* TreeList — 단일 선택 또는 체크 선택, 가시 노드 사이를 이동한다. */
(() => {
  const states = new WeakMap();
  Armatura.register("tree-list", root => {
    const checking = root.hasAttribute("data-checkable");
    let typed = "";
    let timer;
    function items() { return [].slice.call(root.querySelectorAll('[role="treeitem"]')).filter(i => i.closest('[role="tree"]') === root); }
    function visible() { return items().filter(i => !i.closest('[hidden]')); }
    function group(i) { return [].filter.call(i.children, n => n.getAttribute("role") === "group")[0]; }
    function row(i) { return [].filter.call(i.children, n => n.classList.contains("ui-tree__row"))[0]; }
    function box(i) { return row(i).querySelector('input[type="checkbox"]'); }
    function parent(i) { return i.parentElement.closest('[role="treeitem"]'); }
    function name(i) { const label = row(i).querySelector(".ui-tree__label"); return (label ? label.textContent : row(i).textContent).trim(); }
    function emit(action, i) { root.dispatchEvent(new CustomEvent(`ui-tree:${action}`, { bubbles: true, detail: { item: i, value: i.getAttribute("data-value"), checked: i.getAttribute("aria-checked") } })); }
    function focus(i) { if (!i) return; items().forEach(n => { n.tabIndex = n === i ? 0 : -1; }); i.focus(); }
    function expand(i, open) {
      const g = group(i); if (!g) return;
      if (!open && g.contains(document.activeElement)) focus(i);
      i.setAttribute("aria-expanded", open ? "true" : "false"); g.hidden = !open;
      const icon = row(i).querySelector(".ui-tree__folder");
      if (icon) icon.replaceWith(Armatura.icon(open ? "folder-open" : "folder", { weight: "fill", className: "ui-tree__folder" }));
      emit("toggle", i);
    }
    function writeCheck(i, state) { i.setAttribute("aria-checked", state); const b = box(i); if (b) { b.checked = state === "true"; b.indeterminate = state === "mixed"; } }
    function reconcile(i) {
      const g = group(i); if (!g) return;
      const children = [].filter.call(g.children, n => n.getAttribute("role") === "treeitem");
      const values = children.map(n => n.getAttribute("aria-checked"));
      writeCheck(i, values.every(v => v === "true") ? "true" : values.every(v => v === "false") ? "false" : "mixed");
    }
    function select(i) {
      if (checking) {
        const state = i.getAttribute("aria-checked") !== "true" ? "true" : "false";
        writeCheck(i, state); [].forEach.call(i.querySelectorAll('[role="treeitem"]'), n => { writeCheck(n, state); });
        for (let p = parent(i); p && root.contains(p); p = parent(p)) reconcile(p);
        emit("check", i);
      } else { items().forEach(n => { n.setAttribute("aria-selected", n === i ? "true" : "false"); }); emit("select", i); }
    }
    items().forEach(i => {
      i.tabIndex = -1;
      if (checking) { i.removeAttribute("aria-selected"); writeCheck(i, i.getAttribute("aria-checked") || "false"); }
      else if (!i.hasAttribute("aria-selected")) i.setAttribute("aria-selected", "false");
      const g = group(i); if (g) expand(i, i.getAttribute("aria-expanded") === "true"); else i.removeAttribute("aria-expanded");
      if (!i.hasAttribute("aria-label") && !i.hasAttribute("aria-labelledby")) i.setAttribute("aria-label", name(i));
    });
    if (checking) { root.setAttribute("aria-multiselectable", "true"); items().slice().reverse().forEach(reconcile); }
    const first = visible().filter(i => i.getAttribute("aria-selected") === "true" || i.getAttribute("aria-checked") === "true")[0] || visible()[0];
    if (first) first.tabIndex = 0;
    function click(e) {
      const r = e.target.closest(".ui-tree__row"), i = r && r.parentElement;
      if (!i || !items().includes(i)) return;
      focus(i);
      if (e.target.closest(".ui-tree__caret")) expand(i, i.getAttribute("aria-expanded") !== "true"); else select(i);
    }
    function key(e) {
      const i = e.target.closest('[role="treeitem"]');
      const all = visible();
      const index = all.indexOf(i);
      let next;
      if (index < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowDown") next = all[Math.min(index + 1, all.length - 1)];
      else if (e.key === "ArrowUp") next = all[Math.max(index - 1, 0)];
      else if (e.key === "Home") next = all[0];
      else if (e.key === "End") next = all[all.length - 1];
      else if (e.key === "ArrowRight") { if (group(i)) { if (i.getAttribute("aria-expanded") !== "true") expand(i, true); else next = group(i).querySelector('[role="treeitem"]'); } }
      else if (e.key === "ArrowLeft") { if (i.getAttribute("aria-expanded") === "true") expand(i, false); else next = parent(i); }
      else if (e.key === "Enter" || e.key === " ") select(i);
      else if (e.key.length === 1 && !e.isComposing) {
        clearTimeout(timer); typed += e.key.toLocaleLowerCase(); timer = setTimeout(() => { typed = ""; }, 700);
        const query = typed.split("").every(c => c === typed[0]) ? typed[0] : typed;
        for (let j = 1; j <= all.length; j++) { const candidate = all[(index + j) % all.length]; if (name(candidate).toLocaleLowerCase().indexOf(query) === 0) { next = candidate; break; } }
      } else return;
      e.preventDefault();if (next) focus(next);
    }
    /* 한 줄 말줄임으로 잘린 이름에만 title 로 전체 이름을 단다. 폭은 펼침·창 크기에 따라 바뀌므로 포인터가 오거나 초점이 올 때 잰다 */
    function hint(e) {
      const t = e.target;
      const r = t.closest?.(".ui-tree__row") || (t.getAttribute?.("role") === "treeitem" ? row(t) : null);
      const label = r && root.contains(r) && r.querySelector(".ui-tree__label");
      if (!label) return;
      if (label.scrollWidth > label.clientWidth) label.title = label.textContent.trim();
      else label.removeAttribute("title");
    }
    root.addEventListener("pointerover", hint); root.addEventListener("focusin", hint);
    root.addEventListener("click", click);root.addEventListener("keydown", key);
    states.set(root, { expand, select });
    return () => { clearTimeout(timer); root.removeEventListener("pointerover", hint); root.removeEventListener("focusin", hint); root.removeEventListener("click", click); root.removeEventListener("keydown", key); states.delete(root); };
  });
  Armatura.treeList = {
    expand(item, open) { item = Armatura.byId(item); const root = item && item.closest('[data-ui~="tree-list"]'); if (states.has(root)) states.get(root).expand(item, open !== false); },
    select(item) { item = Armatura.byId(item); const root = item && item.closest('[data-ui~="tree-list"]'); if (states.has(root)) states.get(root).select(item); }
  };
})();
