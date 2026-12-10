/* Combobox — 검색되는 선택 상자 (WAI-ARIA combobox + listbox, 목록 자동 완성).
   마크업: <div class="cherrie-combobox" data-cherrie="combobox" data-name="폼이름"> 안에 .cherrie-combobox__control > input.cherrie-combobox__input,
   그리고 옵션 원천 <select class="cherrie-combobox__source" hidden>. 목록 상자는 listbox.js 가 준다. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 옵션(setOptions 로 받은 목록 포함)과 고른 값. 다시 붙으면 이어받는다

  function setup(root) {
    const LB = Cherrie.listbox;
    const control = root.querySelector(".cherrie-combobox__control");
    const input = root.querySelector(".cherrie-combobox__input");
    if (!control || !input) return null;
    const src = root.querySelector(".cherrie-combobox__source");
    const isAsync = root.hasAttribute("data-async");
    const creatable = root.hasAttribute("data-creatable");
    const debounceMs = parseInt(root.getAttribute("data-debounce") || "150", 10);
    const was = kept.get(root);
    kept.delete(root);
    let options = was ? was.options : LB.parseSource(src);
    let sel = null;
    /* 다시 붙은 칸은 떼기 직전에 고른 값(지운 경우 빈 값)을 쓴다. 원문의 <option selected> 로 돌아가지 않는다 */
    if (was) sel = was.sel;
    else options.forEach(o => { if (o.selected && !sel) sel = o; });
    let dirty = false;      // 사용자가 글자를 쳐서 걸러 보는 중
    let loading = false;
    let timer = 0;

    input.setAttribute("role", "combobox");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");

    let hidden = root.querySelector('input[type="hidden"]');
    if (!hidden) {
      hidden = document.createElement("input");
      hidden.type = "hidden";
      root.insertBefore(hidden, control.nextSibling);
    }
    const name = root.getAttribute("data-name") || input.getAttribute("name");
    const ownName = input.getAttribute("name");
    if (name) { hidden.name = name; input.removeAttribute("name"); }
    /* 숨은 칸에 값이 이미 있으면(문서에서 빠졌다가 다시 붙은 칸, 서버가 채운 값) 그 값을 고른 값으로 이어받는다 */
    if (!was && !sel && hidden.value) {
      sel = options.find(o => String(o.value) === hidden.value) || (input.value ? { value: hidden.value, label: input.value } : null);
    }

    const clear = document.createElement("button");
    clear.type = "button"; clear.className = "cherrie-combobox__clear"; clear.tabIndex = -1; clear.hidden = true;
    clear.setAttribute("aria-label", "선택 지우기");
    clear.appendChild(Cherrie.icon("x", { weight: "bold" }));
    const toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "cherrie-combobox__toggle"; toggle.tabIndex = -1;
    toggle.setAttribute("aria-label", "목록 열기");
    toggle.appendChild(Cherrie.icon("caret-down", { weight: "bold" }));
    control.appendChild(clear);
    control.appendChild(toggle);

    const lb = LB.create({
      input, anchor: root, id: `${input.id || `cherrie-cb-${Math.random().toString(36).slice(2, 7)}`}-list`,
      onOpen() { if (isAsync && !options.length && !loading) request(); renderList(); },
      onSelect: choose
    });

    function query() { return dirty ? input.value : ""; }
    function inactive() { return input.disabled || input.readOnly; }

    function createText() {
      const q = query().trim();
      if (!creatable || !q) return "";
      const same = options.some(o => o.label.toLowerCase() === q.toLowerCase());
      return same ? "" : q;
    }

    function renderList() {
      const q = query();
      const items = isAsync ? options : LB.filter(options, q);
      lb.render(items, {
        query: q, loading, create: loading ? "" : createText(),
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

    /* 불러오는 중: ARIA(aria-busy)와 값 없는 data-busy 를 늘 한 번에 붙이고 뗀다. 디자인 CSS 는 aria-busy 를 읽는다 */
    function setBusy(on) {
      if (on) root.setAttribute("aria-busy", "true"); else root.removeAttribute("aria-busy");
      root.toggleAttribute("data-busy", !!on);
    }

    function request() {
      timer = 0;
      loading = true;
      setBusy(true);
      if (lb.isOpen()) renderList();
      root.dispatchEvent(new CustomEvent("cherrie-combobox:query", { bubbles: true, detail: { q: query() } }));
    }

    function choose(opt, meta) {
      let o = opt;
      if (meta && meta.create) {
        const ev = new CustomEvent("cherrie-combobox:create", { bubbles: true, cancelable: true, detail: { value: opt.value, label: opt.label } });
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
      root.dispatchEvent(new CustomEvent("cherrie-combobox:select", { bubbles: true, detail: { value: o.value, label: o.label, option: o, created: !!o.created } }));
    }

    function revert() {
      dirty = false;
      input.value = sel ? sel.label : "";
      sync();
    }

    function clearAll() {
      const had = !!sel;
      sel = null; dirty = false; input.value = "";
      sync();
      if (had) {
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        root.dispatchEvent(new CustomEvent("cherrie-combobox:select", { bubbles: true, detail: { value: "", label: "", option: null, created: false } }));
      }
      if (lb.isOpen()) { if (isAsync) request(); else renderList(); }
    }

    function onInput() {
      if (inactive()) return;
      dirty = true;
      if (input.value === "" && sel) {
        sel = null;
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        root.dispatchEvent(new CustomEvent("cherrie-combobox:select", { bubbles: true, detail: { value: "", label: "", option: null, created: false } }));
      }
      clear.hidden = !(sel || input.value);
      if (isAsync) {
        clearTimeout(timer);
        loading = true;
        setBusy(true);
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
      /* 기다리던 요청을 버리면 불러오는 중 표시도 거둔다(남기면 aria-busy 가 계속 켜져 있고 다시 열어도 요청하지 않는다) */
      if (timer) { clearTimeout(timer); timer = 0; if (loading) { loading = false; setBusy(false); } }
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

    const api = {
      setOptions(list) {
        options = (list || []).slice();
        loading = false;
        setBusy(false);
        if (lb.isOpen()) renderList();
      },
      setLoading(on) {
        loading = !!on;
        setBusy(on);
        if (lb.isOpen()) renderList();
      },
      setValue(value, label) {
        let found = null;
        options.forEach(o => { if (String(o.value) === String(value)) found = o; });
        sel = value === "" || value == null ? null : (found || { value, label: label || String(value) });
        dirty = false;
        input.value = sel ? sel.label : "";
        sync();
      },
      getValue() { return hidden.value; },
      open() { if (!inactive()) { input.focus(); lb.open(); } },
      close() { lb.close(); },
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
      kept.set(root, { options, sel });
      if (ownName !== null) input.setAttribute("name", ownName);
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-combobox") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Cherrie.register("combobox", root => {
    if (Cherrie.listbox) return setup(root);
    let cleanup = null, dead = false;
    Promise.resolve().then(() => { if (!dead) cleanup = setup(root); });
    return () => { dead = true; if (cleanup) cleanup(); };
  });

  Cherrie.combobox = {
    setOptions(el, list) { const a = get(el); if (a) a.setOptions(list); },
    setLoading(el, on) { const a = get(el); if (a) a.setLoading(on); },
    setValue(el, v, label) { const a = get(el); if (a) a.setValue(v, label); },
    getValue(el) { const a = get(el); return a ? a.getValue() : ""; },
    open(el) { const a = get(el); if (a) a.open(); },
    close(el) { const a = get(el); if (a) a.close(); },
    clear(el) { const a = get(el); if (a) a.clear(); }
  };
})();
