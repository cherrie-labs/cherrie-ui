/* TreeList — 단일 선택 또는 체크 선택, 가시 노드 사이를 이동한다. */
(function () {
  var states = new WeakMap();
  Armatura.register("tree-list", function (root) {
    var checking = root.hasAttribute("data-checkable"), typed = "", timer;
    function items() { return [].slice.call(root.querySelectorAll('[role="treeitem"]')).filter(function (i) { return i.closest('[role="tree"]') === root; }); }
    function visible() { return items().filter(function (i) { return !i.closest('[hidden]'); }); }
    function group(i) { return [].filter.call(i.children, function (n) { return n.getAttribute("role") === "group"; })[0]; }
    function row(i) { return [].filter.call(i.children, function (n) { return n.classList.contains("ui-tree__row"); })[0]; }
    function box(i) { return row(i).querySelector('input[type="checkbox"]'); }
    function parent(i) { return i.parentElement.closest('[role="treeitem"]'); }
    function name(i) { var label = row(i).querySelector(".ui-tree__label"); return (label ? label.textContent : row(i).textContent).trim(); }
    function emit(action, i) { root.dispatchEvent(new CustomEvent("ui-tree:" + action, { bubbles: true, detail: { item: i, value: i.getAttribute("data-value"), checked: i.getAttribute("aria-checked") } })); }
    function focus(i) { if (!i) return; items().forEach(function (n) { n.tabIndex = n === i ? 0 : -1; }); i.focus(); }
    function expand(i, open) {
      var g = group(i); if (!g) return;
      if (!open && g.contains(document.activeElement)) focus(i);
      i.setAttribute("aria-expanded", open ? "true" : "false"); g.hidden = !open;
      var icon = row(i).querySelector(".ui-tree__folder");
      if (icon) icon.replaceWith(Armatura.icon(open ? "folder-open" : "folder", { weight: "fill", className: "ui-tree__folder" }));
      emit("toggle", i);
    }
    function writeCheck(i, state) { i.setAttribute("aria-checked", state); var b = box(i); if (b) { b.checked = state === "true"; b.indeterminate = state === "mixed"; } }
    function reconcile(i) {
      var g = group(i); if (!g) return;
      var children = [].filter.call(g.children, function (n) { return n.getAttribute("role") === "treeitem"; });
      var values = children.map(function (n) { return n.getAttribute("aria-checked"); });
      writeCheck(i, values.every(function (v) { return v === "true"; }) ? "true" : values.every(function (v) { return v === "false"; }) ? "false" : "mixed");
    }
    function select(i) {
      if (checking) {
        var state = i.getAttribute("aria-checked") !== "true" ? "true" : "false";
        writeCheck(i, state); [].forEach.call(i.querySelectorAll('[role="treeitem"]'), function (n) { writeCheck(n, state); });
        for (var p = parent(i); p && root.contains(p); p = parent(p)) reconcile(p);
        emit("check", i);
      } else { items().forEach(function (n) { n.setAttribute("aria-selected", n === i ? "true" : "false"); }); emit("select", i); }
    }
    items().forEach(function (i) {
      i.tabIndex = -1;
      if (checking) { i.removeAttribute("aria-selected"); writeCheck(i, i.getAttribute("aria-checked") || "false"); }
      else if (!i.hasAttribute("aria-selected")) i.setAttribute("aria-selected", "false");
      var g = group(i); if (g) expand(i, i.getAttribute("aria-expanded") === "true"); else i.removeAttribute("aria-expanded");
      if (!i.hasAttribute("aria-label") && !i.hasAttribute("aria-labelledby")) i.setAttribute("aria-label", name(i));
    });
    if (checking) { root.setAttribute("aria-multiselectable", "true"); items().slice().reverse().forEach(reconcile); }
    var first = visible().filter(function (i) { return i.getAttribute("aria-selected") === "true" || i.getAttribute("aria-checked") === "true"; })[0] || visible()[0];
    if (first) first.tabIndex = 0;
    function click(e) {
      var r = e.target.closest(".ui-tree__row"), i = r && r.parentElement;
      if (!i || items().indexOf(i) < 0) return;
      focus(i);
      if (e.target.closest(".ui-tree__caret")) expand(i, i.getAttribute("aria-expanded") !== "true"); else select(i);
    }
    function key(e) {
      var i = e.target.closest('[role="treeitem"]'), all = visible(), index = all.indexOf(i), next;
      if (index < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowDown") next = all[Math.min(index + 1, all.length - 1)];
      else if (e.key === "ArrowUp") next = all[Math.max(index - 1, 0)];
      else if (e.key === "Home") next = all[0];
      else if (e.key === "End") next = all[all.length - 1];
      else if (e.key === "ArrowRight") { if (group(i)) { if (i.getAttribute("aria-expanded") !== "true") expand(i, true); else next = group(i).querySelector('[role="treeitem"]'); } }
      else if (e.key === "ArrowLeft") { if (i.getAttribute("aria-expanded") === "true") expand(i, false); else next = parent(i); }
      else if (e.key === "Enter" || e.key === " ") select(i);
      else if (e.key.length === 1 && !e.isComposing) {
        clearTimeout(timer); typed += e.key.toLocaleLowerCase(); timer = setTimeout(function () { typed = ""; }, 700);
        var query = typed.split("").every(function (c) { return c === typed[0]; }) ? typed[0] : typed;
        for (var j = 1; j <= all.length; j++) { var candidate = all[(index + j) % all.length]; if (name(candidate).toLocaleLowerCase().indexOf(query) === 0) { next = candidate; break; } }
      } else return;
      e.preventDefault(); if (next) focus(next);
    }
    root.addEventListener("click", click); root.addEventListener("keydown", key);
    states.set(root, { expand: expand, select: select });
    return function () { clearTimeout(timer); root.removeEventListener("click", click); root.removeEventListener("keydown", key); states.delete(root); };
  });
  Armatura.treeList = {
    expand: function (item, open) { item = Armatura.byId(item); var root = item && item.closest('[data-ui~="tree-list"]'); if (states.has(root)) states.get(root).expand(item, open !== false); },
    select: function (item) { item = Armatura.byId(item); var root = item && item.closest('[data-ui~="tree-list"]'); if (states.has(root)) states.get(root).select(item); }
  };
})();
