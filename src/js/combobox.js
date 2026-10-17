/* Combobox — 검색되는 선택 상자 (WAI-ARIA combobox + listbox, 목록 자동 완성).
   마크업: <div class="ui-combobox" data-ui="combobox" data-name="폼이름"> 안에 .ui-combobox__control > input.ui-combobox__input,
   그리고 옵션 원천 <select class="ui-combobox__source" hidden>. 목록 상자는 listbox.js 가 준다. */
(function () {
  var inst = new WeakMap();

  function setup(root) {
    var LB = Armatura.listbox;
    var control = root.querySelector(".ui-combobox__control");
    var input = root.querySelector(".ui-combobox__input");
    if (!control || !input) return null;
    var src = root.querySelector(".ui-combobox__source");
    var isAsync = root.hasAttribute("data-async");
    var creatable = root.hasAttribute("data-creatable");
    var debounceMs = parseInt(root.getAttribute("data-debounce") || "150", 10);
    var options = LB.parseSource(src);
    var sel = null;
    options.forEach(function (o) { if (o.selected && !sel) sel = o; });
    var dirty = false;      // 사용자가 글자를 쳐서 걸러 보는 중
    var loading = false;
    var timer = 0;

    input.setAttribute("role", "combobox");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");

    var hidden = root.querySelector('input[type="hidden"]');
    if (!hidden) {
      hidden = document.createElement("input");
      hidden.type = "hidden";
      root.insertBefore(hidden, control.nextSibling);
    }
    var name = root.getAttribute("data-name") || input.getAttribute("name");
    if (name) { hidden.name = name; input.removeAttribute("name"); }

    var clear = document.createElement("button");
    clear.type = "button"; clear.className = "ui-combobox__clear"; clear.tabIndex = -1; clear.hidden = true;
    clear.setAttribute("aria-label", "선택 지우기");
    clear.appendChild(Armatura.icon("x", { weight: "bold" }));
    var toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "ui-combobox__toggle"; toggle.tabIndex = -1;
    toggle.setAttribute("aria-label", "목록 열기");
    toggle.appendChild(Armatura.icon("caret-down", { weight: "bold" }));
    control.appendChild(clear);
    control.appendChild(toggle);

    var lb = LB.create({
      input: input, anchor: root, id: (input.id || "ui-cb-" + Math.random().toString(36).slice(2, 7)) + "-list",
      onOpen: function () { if (isAsync && !options.length && !loading) request(); renderList(); },
      onSelect: choose
    });

    function query() { return dirty ? input.value : ""; }
    function inactive() { return input.disabled || input.readOnly; }

    function createText() {
      var q = query().trim();
      if (!creatable || !q) return "";
      var same = options.some(function (o) { return o.label.toLowerCase() === q.toLowerCase(); });
      return same ? "" : q;
    }

    function renderList() {
      var q = query();
      var items = isAsync ? options : LB.filter(options, q);
      lb.render(items, {
        query: q, loading: loading, create: loading ? "" : createText(),
        emptyText: root.getAttribute("data-empty") || "결과가 없습니다",
        loadingText: root.getAttribute("data-loading-text") || "검색하는 중"
      });
      lb.setSelected(sel ? [sel.value] : []);
      if (lb.isOpen() && dirty && q.trim() && !loading) lb.setActive(0, false);
    }

    function sync() {
      hidden.value = sel ? sel.value : "";
      clear.hidden = !(sel || input.value);
      lb.setSelected(sel ? [sel.value] : []);
    }

    function request() {
      loading = true;
      root.setAttribute("data-loading", "");
      root.setAttribute("aria-busy", "true");
      if (lb.isOpen()) renderList();
      root.dispatchEvent(new CustomEvent("ui-combobox:query", { bubbles: true, detail: { q: query() } }));
    }

    function choose(opt, meta) {
      var o = opt;
      if (meta && meta.create) {
        var ev = new CustomEvent("ui-combobox:create", { bubbles: true, cancelable: true, detail: { value: opt.value, label: opt.label } });
        if (!root.dispatchEvent(ev)) { dirty = false; lb.close(); return; }
        o = { value: opt.value, label: opt.label, created: true };
        if (!isAsync) options.push(o);
      }
      sel = o;
      dirty = false;
      input.value = o.label;
      sync();
      lb.close();
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
      root.dispatchEvent(new CustomEvent("ui-combobox:select", { bubbles: true, detail: { value: o.value, label: o.label, option: o, created: !!o.created } }));
    }

    function revert() {
      dirty = false;
      input.value = sel ? sel.label : "";
      sync();
    }

    function clearAll() {
      var had = !!sel;
      sel = null; dirty = false; input.value = "";
      sync();
      if (had) {
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        root.dispatchEvent(new CustomEvent("ui-combobox:select", { bubbles: true, detail: { value: "", label: "", option: null, created: false } }));
      }
      if (lb.isOpen()) { if (isAsync) request(); else renderList(); }
    }

    function onInput() {
      if (inactive()) return;
      dirty = true;
      if (input.value === "" && sel) {
        sel = null;
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        root.dispatchEvent(new CustomEvent("ui-combobox:select", { bubbles: true, detail: { value: "", label: "", option: null, created: false } }));
      }
      clear.hidden = !(sel || input.value);
      if (isAsync) {
        clearTimeout(timer);
        loading = true;
        root.setAttribute("data-loading", "");
        if (!lb.isOpen()) lb.open(); else renderList();
        timer = setTimeout(request, debounceMs);
      } else if (lb.isOpen()) renderList();
      else lb.open();
    }

    function onKey(e) {
      if (inactive()) return;
      if (lb.keydown(e)) return;
      if (e.key === "Escape" && !lb.isOpen() && dirty) { e.preventDefault(); revert(); }
    }

    function onInputClick() { if (!inactive() && !lb.isOpen()) lb.open(); }

    function onControlDown(e) {
      if (inactive()) return;
      if (e.target === input || (e.target.closest && e.target.closest("button"))) return;
      e.preventDefault();
      input.focus();
    }

    function onFocusOut(e) {
      if (e.relatedTarget && root.contains(e.relatedTarget)) return;
      clearTimeout(timer);
      lb.close();
      if (dirty || (sel && input.value !== sel.label)) revert();
    }

    function btnDown(e) { e.preventDefault(); }
    function onToggle() {
      if (inactive()) return;
      if (lb.isOpen()) lb.close(); else { input.focus(); lb.open(); }
    }
    function onClear() { clearAll(); input.focus(); }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    input.addEventListener("click", onInputClick);
    control.addEventListener("mousedown", onControlDown);
    root.addEventListener("focusout", onFocusOut);
    toggle.addEventListener("mousedown", btnDown);
    clear.addEventListener("mousedown", btnDown);
    toggle.addEventListener("click", onToggle);
    clear.addEventListener("click", onClear);

    if (sel) input.value = sel.label;
    sync();

    var api = {
      setOptions: function (list) {
        options = (list || []).slice();
        loading = false;
        root.removeAttribute("data-loading");
        root.removeAttribute("aria-busy");
        if (lb.isOpen()) renderList();
      },
      setLoading: function (on) {
        loading = !!on;
        if (on) { root.setAttribute("data-loading", ""); root.setAttribute("aria-busy", "true"); }
        else { root.removeAttribute("data-loading"); root.removeAttribute("aria-busy"); }
        if (lb.isOpen()) renderList();
      },
      setValue: function (value, label) {
        var found = null;
        options.forEach(function (o) { if (String(o.value) === String(value)) found = o; });
        sel = value === "" || value == null ? null : (found || { value: value, label: label || String(value) });
        dirty = false;
        input.value = sel ? sel.label : "";
        sync();
      },
      getValue: function () { return hidden.value; },
      open: function () { if (!inactive()) { input.focus(); lb.open(); } },
      close: function () { lb.close(); },
      clear: clearAll
    };
    inst.set(root, api);

    return function cleanup() {
      clearTimeout(timer);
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
      clear.remove(); toggle.remove();
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".ui-combobox") || t;
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Armatura.register("combobox", function (root) {
    if (Armatura.listbox) return setup(root);
    var cleanup = null, dead = false;
    Promise.resolve().then(function () { if (!dead) cleanup = setup(root); });
    return function () { dead = true; if (cleanup) cleanup(); };
  });

  Armatura.combobox = {
    setOptions: function (el, list) { var a = get(el); if (a) a.setOptions(list); },
    setLoading: function (el, on) { var a = get(el); if (a) a.setLoading(on); },
    setValue: function (el, v, label) { var a = get(el); if (a) a.setValue(v, label); },
    getValue: function (el) { var a = get(el); return a ? a.getValue() : ""; },
    open: function (el) { var a = get(el); if (a) a.open(); },
    close: function (el) { var a = get(el); if (a) a.close(); },
    clear: function (el) { var a = get(el); if (a) a.clear(); }
  };
})();
