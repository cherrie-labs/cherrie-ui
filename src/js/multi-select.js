/* MultiSelect — 여러 개를 골라 칸 안 태그로 보이는 선택 상자 (WAI-ARIA combobox + 다중 선택 listbox).
   마크업: <div class="ui-multi-select" data-ui="multi-select" data-name="폼이름" data-max-visible="3"> 안에
   .ui-multi-select__control > .ui-multi-select__tags > input.ui-multi-select__input, 옵션 원천 <select class="ui-multi-select__source" hidden multiple>. */
(function () {
  var inst = new WeakMap();

  function setup(root) {
    var LB = Armatura.listbox;
    var control = root.querySelector(".ui-multi-select__control");
    var tagsBox = root.querySelector(".ui-multi-select__tags");
    var input = root.querySelector(".ui-multi-select__input");
    if (!control || !tagsBox || !input) return null;
    var options = LB.parseSource(root.querySelector(".ui-multi-select__source"));
    var picked = options.filter(function (o) { return o.selected; });
    var maxVisible = parseInt(root.getAttribute("data-max-visible") || "3", 10);
    var max = parseInt(root.getAttribute("data-max") || "0", 10);
    var placeholder = input.getAttribute("placeholder") || "";
    var name = root.getAttribute("data-name") || input.getAttribute("name");
    input.removeAttribute("name");

    input.setAttribute("role", "combobox");
    input.setAttribute("autocomplete", "off");

    var more = document.createElement("span");
    more.className = "ui-tag ui-multi-select__more";
    more.hidden = true;
    tagsBox.insertBefore(more, input);

    var values = document.createElement("span");
    values.hidden = true;
    root.appendChild(values);

    var clear = document.createElement("button");
    clear.type = "button"; clear.className = "ui-multi-select__clear"; clear.tabIndex = -1; clear.hidden = true;
    clear.setAttribute("aria-label", "모두 지우기");
    clear.setAttribute("title", "모두 지우기");
    clear.appendChild(Armatura.icon("x", { weight: "bold" }));
    var toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "ui-multi-select__toggle"; toggle.tabIndex = -1;
    toggle.setAttribute("aria-label", "목록 열기");
    toggle.appendChild(Armatura.icon("caret-down", { weight: "bold" }));
    control.appendChild(clear);
    control.appendChild(toggle);

    var lb = LB.create({
      input: input, anchor: root, multiple: true, id: (input.id || "ui-ms-" + Math.random().toString(36).slice(2, 7)) + "-list",
      onOpen: function () { renderList(); },
      onSelect: function (opt) { toggleOpt(opt); }
    });

    function inactive() { return input.disabled || input.readOnly; }
    function isPicked(v) { return picked.some(function (o) { return String(o.value) === String(v); }); }

    function renderList() {
      var q = input.value;
      var items = LB.filter(options, q).map(function (o) {
        // 개수 상한에 닿으면 안 고른 항목은 꺼 둔다.
        if (max && picked.length >= max && !isPicked(o.value)) return Object.assign({}, o, { disabled: true });
        return o;
      });
      var prev = lb.hasActive();
      lb.render(items, { query: q, emptyText: root.getAttribute("data-empty") || "결과가 없습니다" });
      lb.setSelected(picked.map(function (o) { return o.value; }));
      if (lb.isOpen() && q.trim()) lb.setActive(0, false);
      return prev;
    }

    function drawTags() {
      Array.prototype.slice.call(tagsBox.querySelectorAll(".ui-multi-select__tag")).forEach(function (n) { n.remove(); });
      picked.forEach(function (o, i) {
        var t = document.createElement("span");
        t.className = "ui-tag ui-multi-select__tag";
        if (i >= maxVisible) t.setAttribute("data-extra", "");
        var txt = document.createElement("span");
        txt.className = "ui-tag__text";
        txt.textContent = o.label;
        var rm = document.createElement("button");
        rm.type = "button"; rm.className = "ui-tag__remove";
        rm.setAttribute("aria-label", o.label + " 지우기");
        rm.appendChild(Armatura.icon("x", { weight: "bold" }));
        rm.addEventListener("mousedown", function (e) { e.preventDefault(); });
        rm.addEventListener("click", function () { if (!inactive()) { removeOpt(o); input.focus(); } });
        t.appendChild(txt);
        t.appendChild(rm);
        tagsBox.insertBefore(t, more);
      });
      var extra = picked.length - maxVisible;
      more.hidden = extra <= 0;
      more.textContent = extra > 0 ? "+" + extra : "";
      more.setAttribute("aria-label", extra > 0 ? "외 " + extra + "개 더 선택됨" : "");
      input.setAttribute("placeholder", picked.length ? "" : placeholder);
      clear.hidden = !picked.length;
    }

    function syncValues() {
      values.textContent = "";
      if (name) picked.forEach(function (o) {
        var h = document.createElement("input");
        h.type = "hidden"; h.name = name; h.value = o.value;
        values.appendChild(h);
      });
      drawTags();
      lb.setSelected(picked.map(function (o) { return o.value; }));
      var ev = new CustomEvent("ui-multi-select:change", { bubbles: true, detail: { values: picked.map(function (o) { return o.value; }), options: picked.slice() } });
      root.dispatchEvent(ev);
    }

    function toggleOpt(opt) {
      if (isPicked(opt.value)) { removeOpt(opt); return; }
      if (max && picked.length >= max) return;
      var keep = input.value === "" ? lb.activeIndex() : -1; // 입력 없이 고르는 중이면 활성 행을 그 자리에 둔다
      picked = picked.concat([opt]);
      input.value = "";
      syncValues();
      renderList();
      if (keep >= 0) lb.setActive(Math.min(keep, lb.rowCount() - 1));
      lb.announce(opt.label + " 선택함. 현재 " + picked.length + "개");
    }

    function removeOpt(opt) {
      var keep = lb.isOpen() && input.value === "" ? lb.activeIndex() : -1;
      picked = picked.filter(function (o) { return String(o.value) !== String(opt.value); });
      syncValues();
      if (lb.isOpen()) { renderList(); if (keep >= 0) lb.setActive(Math.min(keep, lb.rowCount() - 1)); }
      lb.announce(opt.label + " 지움. 현재 " + picked.length + "개");
    }

    function clearAll() {
      if (!picked.length) return;
      picked = [];
      syncValues();
      if (lb.isOpen()) renderList();
      lb.announce("모두 지움");
    }

    function onInput() { if (inactive()) return; if (lb.isOpen()) renderList(); else lb.open(); }

    function onKey(e) {
      if (inactive()) return;
      if (lb.keydown(e)) return;
      if (e.key === "Backspace" && input.value === "" && picked.length && !e.isComposing) {
        e.preventDefault();
        removeOpt(picked[picked.length - 1]);
      }
    }

    function onControlDown(e) {
      if (inactive()) return;
      if (e.target === input || (e.target.closest && e.target.closest("button"))) return;
      e.preventDefault();
      input.focus();
    }
    function onInputClick() { if (!inactive() && !lb.isOpen()) lb.open(); }
    function onFocusOut(e) {
      if (e.relatedTarget && root.contains(e.relatedTarget)) return;
      lb.close();
      input.value = "";
    }
    function btnDown(e) { e.preventDefault(); }
    function onToggle() { if (inactive()) return; if (lb.isOpen()) lb.close(); else { input.focus(); lb.open(); } }
    function onClear() { if (inactive()) return; clearAll(); input.focus(); }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    input.addEventListener("click", onInputClick);
    control.addEventListener("mousedown", onControlDown);
    root.addEventListener("focusout", onFocusOut);
    toggle.addEventListener("mousedown", btnDown);
    clear.addEventListener("mousedown", btnDown);
    toggle.addEventListener("click", onToggle);
    clear.addEventListener("click", onClear);

    drawTags();
    if (name) picked.forEach(function (o) {
      var h = document.createElement("input");
      h.type = "hidden"; h.name = name; h.value = o.value;
      values.appendChild(h);
    });

    var api = {
      setOptions: function (list) { options = (list || []).slice(); if (lb.isOpen()) renderList(); },
      setValue: function (vals) {
        picked = [];
        (vals || []).forEach(function (v) {
          var f = options.filter(function (o) { return String(o.value) === String(v); })[0];
          if (f) picked.push(f);
        });
        syncValues();
        if (lb.isOpen()) renderList();
      },
      getValue: function () { return picked.map(function (o) { return o.value; }); },
      open: function () { if (!inactive()) { input.focus(); lb.open(); } },
      close: function () { lb.close(); },
      clear: clearAll
    };
    inst.set(root, api);

    return function cleanup() {
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("click", onInputClick);
      control.removeEventListener("mousedown", onControlDown);
      root.removeEventListener("focusout", onFocusOut);
      toggle.removeEventListener("mousedown", btnDown);
      clear.removeEventListener("mousedown", btnDown);
      toggle.removeEventListener("click", onToggle);
      clear.removeEventListener("click", onClear);
      lb.destroy();
      clear.remove(); toggle.remove(); more.remove(); values.remove();
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".ui-multi-select") || t;
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Armatura.register("multi-select", function (root) {
    if (Armatura.listbox) return setup(root);
    var cleanup = null, dead = false;
    Promise.resolve().then(function () { if (!dead) cleanup = setup(root); });
    return function () { dead = true; if (cleanup) cleanup(); };
  });

  Armatura.multiSelect = {
    setOptions: function (el, list) { var a = get(el); if (a) a.setOptions(list); },
    setValue: function (el, vals) { var a = get(el); if (a) a.setValue(vals); },
    getValue: function (el) { var a = get(el); return a ? a.getValue() : []; },
    open: function (el) { var a = get(el); if (a) a.open(); },
    close: function (el) { var a = get(el); if (a) a.close(); },
    clear: function (el) { var a = get(el); if (a) a.clear(); }
  };
})();
