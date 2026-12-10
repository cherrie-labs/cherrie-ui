/* MultiSelect — 여러 개를 골라 칸 안 태그로 보이는 선택 상자 (WAI-ARIA combobox + 다중 선택 listbox).
   마크업: <div class="cherrie-multi-select" data-cherrie="multi-select" data-name="폼이름" data-max-visible="3"> 안에
   .cherrie-multi-select__control > .cherrie-multi-select__tags > input.cherrie-multi-select__input, 옵션 원천 <select class="cherrie-multi-select__source" hidden multiple>. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 옵션·고른 값. 다시 붙으면 이어받는다

  function setup(root) {
    const LB = Cherrie.listbox;
    const control = root.querySelector(".cherrie-multi-select__control");
    const tagsBox = root.querySelector(".cherrie-multi-select__tags");
    const input = root.querySelector(".cherrie-multi-select__input");
    if (!control || !tagsBox || !input) return null;
    const was = kept.get(root);
    kept.delete(root);
    let options = was ? was.options : LB.parseSource(root.querySelector(".cherrie-multi-select__source"));
    let picked = was ? was.picked : options.filter(o => o.selected);
    const maxVisible = parseInt(root.getAttribute("data-max-visible") || "3", 10);
    const max = parseInt(root.getAttribute("data-max") || "0", 10);
    const placeholder = input.getAttribute("placeholder") || "";
    const ownName = input.getAttribute("name");
    const name = root.getAttribute("data-name") || ownName;
    input.removeAttribute("name");

    input.setAttribute("role", "combobox");
    input.setAttribute("autocomplete", "off");

    const more = document.createElement("span");
    more.className = "cherrie-tag cherrie-multi-select__more";
    more.hidden = true;
    tagsBox.insertBefore(more, input);

    const values = document.createElement("span");
    values.hidden = true;
    root.appendChild(values);

    const clear = document.createElement("button");
    clear.type = "button"; clear.className = "cherrie-multi-select__clear"; clear.tabIndex = -1; clear.hidden = true;
    clear.setAttribute("aria-label", "모두 지우기");
    clear.appendChild(Cherrie.icon("x", { weight: "bold" }));
    const toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "cherrie-multi-select__toggle"; toggle.tabIndex = -1;
    toggle.setAttribute("aria-label", "목록 열기");
    toggle.appendChild(Cherrie.icon("caret-down", { weight: "bold" }));
    control.appendChild(clear);
    control.appendChild(toggle);

    const lb = LB.create({
      input, anchor: root, multiple: true, id: `${input.id || `cherrie-ms-${Math.random().toString(36).slice(2, 7)}`}-list`,
      onOpen() { renderList(); },
      onSelect(opt) { toggleOpt(opt); }
    });

    function inactive() { return input.disabled || input.readOnly; }
    function isPicked(v) { return picked.some(o => String(o.value) === String(v)); }

    function renderList() {
      const q = input.value;
      const items = LB.filter(options, q).map(o => {
        // 개수 상한에 닿으면 안 고른 항목은 꺼 둔다.
        if (max && picked.length >= max && !isPicked(o.value)) return Object.assign({}, o, { disabled: true });
        return o;
      });
      const prev = lb.hasActive();
      lb.render(items, { query: q, emptyText: root.getAttribute("data-empty") || "결과가 없습니다" });
      lb.setSelected(picked.map(o => o.value));
      if (lb.isOpen() && q.trim()) lb.setActive(0, false);
      return prev;
    }

    function drawTags() {
      Array.prototype.slice.call(tagsBox.querySelectorAll(".cherrie-multi-select__tag")).forEach(n => { n.remove(); });
      picked.forEach((o, i) => {
        const t = document.createElement("span");
        t.className = "cherrie-tag cherrie-multi-select__tag";
        if (i >= maxVisible) t.setAttribute("data-extra", "");
        const txt = document.createElement("span");
        txt.className = "cherrie-tag__text";
        txt.textContent = o.label;
        const rm = document.createElement("button");
        rm.type = "button"; rm.className = "cherrie-tag__remove";
        rm.setAttribute("aria-label", `${o.label} 지우기`);
        rm.appendChild(Cherrie.icon("x", { weight: "bold" }));
        rm.addEventListener("mousedown", e => { e.preventDefault(); });
        rm.addEventListener("click", () => { if (!inactive()) { removeOpt(o); input.focus(); } });
        t.appendChild(txt);
        t.appendChild(rm);
        tagsBox.insertBefore(t, more);
      });
      const extra = picked.length - maxVisible;
      more.hidden = extra <= 0;
      more.textContent = extra > 0 ? `+${extra}` : "";
      more.setAttribute("aria-label", extra > 0 ? `외 ${extra}개 더 선택됨` : "");
      input.setAttribute("placeholder", picked.length ? "" : placeholder);
      clear.hidden = !picked.length;
    }

    function syncValues() {
      values.textContent = "";
      if (name) picked.forEach(o => {
        const h = document.createElement("input");
        h.type = "hidden"; h.name = name; h.value = o.value;
        values.appendChild(h);
      });
      drawTags();
      lb.setSelected(picked.map(o => o.value));
      const ev = new CustomEvent("cherrie-multi-select:change", { bubbles: true, detail: { values: picked.map(o => o.value), options: picked.slice() } });
      root.dispatchEvent(ev);
    }

    function toggleOpt(opt) {
      if (isPicked(opt.value)) { removeOpt(opt); return; }
      if (max && picked.length >= max) return;
      const keep = input.value === "" ? lb.activeIndex() : -1; // 입력 없이 고르는 중이면 활성 행을 그 자리에 둔다
      picked = picked.concat([opt]);
      input.value = "";
      syncValues();
      renderList();
      if (keep >= 0) lb.setActive(Math.min(keep, lb.rowCount() - 1));
      lb.announce(`${opt.label} 선택함. 현재 ${picked.length}개`);
    }

    function removeOpt(opt) {
      const keep = lb.isOpen() && input.value === "" ? lb.activeIndex() : -1;
      picked = picked.filter(o => String(o.value) !== String(opt.value));
      syncValues();
      if (lb.isOpen()) { renderList(); if (keep >= 0) lb.setActive(Math.min(keep, lb.rowCount() - 1)); }
      lb.announce(`${opt.label} 지움. 현재 ${picked.length}개`);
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
    if (name) picked.forEach(o => {
      const h = document.createElement("input");
      h.type = "hidden"; h.name = name; h.value = o.value;
      values.appendChild(h);
    });

    const api = {
      setOptions(list) { options = (list || []).slice(); if (lb.isOpen()) renderList(); },
      setValue(vals) {
        picked = [];
        (vals || []).forEach(v => {
          const f = options.filter(o => String(o.value) === String(v))[0];
          if (f) picked.push(f);
        });
        syncValues();
        if (lb.isOpen()) renderList();
      },
      getValue() { return picked.map(o => o.value); },
      open() { if (!inactive()) { input.focus(); lb.open(); } },
      close() { lb.close(); },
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
      tagsBox.querySelectorAll(".cherrie-multi-select__tag").forEach(n => { n.remove(); });
      inst.delete(root);
      kept.set(root, { options, picked });
      if (placeholder) input.setAttribute("placeholder", placeholder); else input.removeAttribute("placeholder");
      if (ownName !== null) input.setAttribute("name", ownName);
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-multi-select") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Cherrie.register("multi-select", root => {
    if (Cherrie.listbox) return setup(root);
    let cleanup = null, dead = false;
    Promise.resolve().then(() => { if (!dead) cleanup = setup(root); });
    return () => { dead = true; if (cleanup) cleanup(); };
  });

  Cherrie.multiSelect = {
    setOptions(el, list) { const a = get(el); if (a) a.setOptions(list); },
    setValue(el, vals) { const a = get(el); if (a) a.setValue(vals); },
    getValue(el) { const a = get(el); return a ? a.getValue() : []; },
    open(el) { const a = get(el); if (a) a.open(); },
    close(el) { const a = get(el); if (a) a.close(); },
    clear(el) { const a = get(el); if (a) a.clear(); }
  };
})();
