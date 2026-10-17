/* CommandPalette — ⌘K / Ctrl+K 로 여는 검색 대화상자.
   마크업: <div class="ui-command-palette" id="id" data-ui="command-palette" hidden>
             <div class="ui-command-palette__panel"> 검색 칸(__search > input.__input) · 목록(div.__list) · 빈 상태(__empty) · 바닥 줄(__foot) </div></div>
   여는 단추 data-ui-open="id". 항목은 Armatura.commandPalette.setItems(el, items) 로 준다. 실행하면 ui-command:run 이 오른다. */
(function () {
  var inst = new WeakMap();   // overlay -> api
  var all = [];               // 등록된 팔레트(단축키 대상)
  var counter = 0;
  var openOne = null;         // 지금 열린 팔레트 api
  var prevOverflow = "";

  function lc(s) { return String(s == null ? "" : s).toLowerCase(); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(name, cls) {
    return name && Armatura.icon ? Armatura.icon(name, { className: cls }) : null;
  }
  function matches(item, q) {
    if (!q) return true;
    var kw = item.keywords;
    var hay = lc(item.name) + " " + lc(item.hint) + " " + lc(Array.isArray(kw) ? kw.join(" ") : kw);
    return hay.indexOf(q) >= 0;
  }
  function marked(parent, text, q) {
    var i = q ? lc(text).indexOf(q) : -1;
    if (i < 0) { parent.textContent = text; return; }
    parent.appendChild(document.createTextNode(text.slice(0, i)));
    parent.appendChild(el("mark", "ui-command-palette__mark", text.slice(i, i + q.length)));
    parent.appendChild(document.createTextNode(text.slice(i + q.length)));
  }

  function setup(root) {
    var panel = root.querySelector(".ui-command-palette__panel");
    var input = root.querySelector(".ui-command-palette__input");
    var list = root.querySelector(".ui-command-palette__list");
    if (!panel || !input || !list) return null;
    var uid = "ui-cp" + (++counter);
    var emptyEl = root.querySelector(".ui-command-palette__empty");
    var crumb = root.querySelector(".ui-command-palette__crumb");
    var status = root.querySelector(".ui-command-palette__status");
    if (!status) { status = el("div", "ui-command-palette__status"); status.setAttribute("role", "status"); panel.appendChild(status); }
    var baseHolder = input.getAttribute("placeholder") || "";
    var items = [], levels = [], rows = [], active = -1, isOpen = false, opener = null, release = null;

    root.hidden = !isOpen;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    if (!panel.hasAttribute("aria-label") && !panel.hasAttribute("aria-labelledby")) panel.setAttribute("aria-label", "명령 팔레트");
    list.id = list.id || uid + "-list";
    list.setAttribute("role", "listbox");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-controls", list.id);
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");

    function current() { return levels.length ? levels[levels.length - 1].items : items; }

    function render() {
      var q = lc(input.value.trim());
      var shown = current().filter(function (it) { return matches(it, q); });
      list.textContent = "";
      rows = [];
      var groups = [], byName = {};
      shown.forEach(function (it) {
        var g = it.group || "";
        if (!byName.hasOwnProperty(g)) { byName[g] = { label: g, list: [] }; groups.push(byName[g]); }
        byName[g].list.push(it);
      });
      groups.forEach(function (g, gi) {
        var wrap = el("div", "ui-command-palette__group");
        wrap.setAttribute("role", "group");
        if (g.label) {
          var h = el("div", "ui-command-palette__group-label", g.label);
          h.id = uid + "-g" + gi;
          h.setAttribute("role", "presentation");
          wrap.setAttribute("aria-labelledby", h.id);
          wrap.appendChild(h);
        }
        g.list.forEach(function (it) {
          var row = el("div", "ui-command-palette__item");
          row.id = uid + "-o" + rows.length;
          row.setAttribute("role", "option");
          row.setAttribute("aria-selected", "false");
          var ic = icon(it.icon, "ui-command-palette__icon");
          if (ic) row.appendChild(ic);
          var text = el("span", "ui-command-palette__text");
          var nm = el("span", "ui-command-palette__name");
          marked(nm, String(it.name), q);
          text.appendChild(nm);
          if (it.hint) text.appendChild(el("span", "ui-command-palette__hint", it.hint));
          row.appendChild(text);
          if (it.kbd) {
            var keys = el("span", "ui-command-palette__keys");
            (Array.isArray(it.kbd) ? it.kbd : String(it.kbd).split(" ")).forEach(function (k) { keys.appendChild(el("kbd", "ui-kbd", k)); });
            row.appendChild(keys);
          }
          if (it.children && it.children.length) {
            var nx = icon("caret-right", "ui-command-palette__next");
            if (nx) row.appendChild(nx);
          }
          rows.push({ item: it, el: row });
          wrap.appendChild(row);
        });
        list.appendChild(wrap);
      });
      var none = rows.length === 0;
      if (emptyEl) {
        emptyEl.hidden = !none;
        if (none) emptyEl.textContent = "「" + input.value.trim() + "」에 맞는 결과가 없습니다.";
      }
      status.textContent = none ? "결과가 없습니다." : "결과 " + rows.length + "개";
      active = -1;
      setActive(none ? -1 : 0, false);
    }

    function setActive(i, scroll) {
      if (active >= 0 && rows[active]) rows[active].el.setAttribute("aria-selected", "false");
      active = i;
      if (i >= 0 && rows[i]) {
        rows[i].el.setAttribute("aria-selected", "true");
        input.setAttribute("aria-activedescendant", rows[i].el.id);
        if (scroll !== false) rows[i].el.scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    }

    function syncLevel() {
      if (crumb) {
        crumb.hidden = !levels.length;
        crumb.textContent = levels.map(function (l) { return l.item.name; }).join(" › ");
      }
      var top = levels[levels.length - 1];
      input.placeholder = top ? (top.item.placeholder || top.item.name + " 안에서 검색") : baseHolder;
    }
    function enter(item) { levels.push({ item: item, items: item.children }); input.value = ""; syncLevel(); render(); }
    function back() { levels.pop(); input.value = ""; syncLevel(); render(); }

    function run(item) {
      if (item.children && item.children.length) { enter(item); return; }
      root.dispatchEvent(new CustomEvent("ui-command:run", { bubbles: true, detail: { id: item.id, item: item } }));
      close();
    }

    function onKey(e) {
      if (e.isComposing) return;
      var n = rows.length;
      if (e.key === "ArrowDown") { e.preventDefault(); if (n) setActive((active + 1) % n); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (n) setActive((active - 1 + n) % n); }
      else if (e.key === "Enter") { e.preventDefault(); if (rows[active]) run(rows[active].item); }
      else if (e.key === "Backspace" && input.value === "" && levels.length) { e.preventDefault(); back(); }
    }
    function onDocKey(e) {
      if (e.key === "Escape" && openOne === api) { e.preventDefault(); e.stopPropagation(); close(); }
    }
    function onListClick(e) {
      var t = e.target.closest && e.target.closest(".ui-command-palette__item");
      for (var i = 0; t && i < rows.length; i++) if (rows[i].el === t) { run(rows[i].item); return; }
    }
    function onListMove(e) {
      var t = e.target.closest && e.target.closest(".ui-command-palette__item");
      for (var i = 0; t && i < rows.length; i++) if (rows[i].el === t) { if (i !== active) setActive(i, false); return; }
    }
    function onRootClick(e) { if (e.target === root) close(); }
    function onInput() { render(); }

    function open() {
      if (isOpen) return;
      if (openOne && openOne !== api) openOne.close();
      isOpen = true; openOne = api;
      opener = document.activeElement;
      levels = []; input.value = ""; syncLevel(); render();
      root.removeAttribute("data-state");
      root.hidden = false;
      input.setAttribute("aria-expanded", "true");
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      release = Armatura.focus.trap(panel);
      document.addEventListener("keydown", onDocKey, true);
      input.focus();
      root.dispatchEvent(new CustomEvent("ui-command:open", { bubbles: true }));
    }
    function close() {
      if (!isOpen) return;
      isOpen = false;
      if (openOne === api) openOne = null;
      if (release) release();
      release = null;
      input.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onDocKey, true);
      Armatura.motion.leave(root, function () {
        if (isOpen) return;
        root.hidden = true;
        document.body.style.overflow = prevOverflow;
        if (opener && opener.focus && document.contains(opener)) opener.focus();
        root.dispatchEvent(new CustomEvent("ui-command:close", { bubbles: true }));
      });
    }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    list.addEventListener("mousedown", function (e) { e.preventDefault(); });
    list.addEventListener("click", onListClick);
    list.addEventListener("pointermove", onListMove);
    root.addEventListener("click", onRootClick);

    var api = {
      open: open, close: close, toggle: function () { isOpen ? close() : open(); },
      isOpen: function () { return isOpen; },
      setItems: function (next) { items = Array.isArray(next) ? next : []; if (isOpen) render(); }
    };
    inst.set(root, api);
    all.push(root);
    return function cleanup() {
      document.removeEventListener("keydown", onDocKey, true);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      root.removeEventListener("click", onRootClick);
      all.splice(all.indexOf(root), 1);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    var t = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (t && /(^|\s)command-palette(\s|$)/.test(t.getAttribute("data-ui") || "")) { e.preventDefault(); var a = get(t); if (a) a.open(); }
  });
  document.addEventListener("keydown", function (e) {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.isComposing || String(e.key).toLowerCase() !== "k") return;
    var target = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].getAttribute("data-shortcut") !== "off") { target = inst.get(all[i]); break; }
    }
    if (!target) return;
    e.preventDefault();
    target.toggle();
  });

  Armatura.register("command-palette", setup);
  Armatura.commandPalette = {
    open: function (idOrEl) { var a = get(idOrEl); if (a) a.open(); },
    close: function (idOrEl) { var a = get(idOrEl); if (a) a.close(); },
    toggle: function (idOrEl) { var a = get(idOrEl); if (a) a.toggle(); },
    setItems: function (idOrEl, items) { var a = get(idOrEl); if (a) a.setItems(items); }
  };
})();
