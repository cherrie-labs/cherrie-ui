/* TagInput — 자유 입력 태그 (Tokenizer). Enter·쉼표로 태그를 만들고, 붙여넣은 글은 쉼표·줄바꿈으로 나눈다.
   마크업: <div class="cherrie-tag-input" data-cherrie="tag-input" data-name="폼이름" data-max="5" data-validate="email"> 안에
   .cherrie-tag-input__control > input.cherrie-tag-input__input. 제안 목록은 <select class="cherrie-tag-input__source" hidden>. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 태그·제안·검사 함수. 다시 붙으면 이어받는다
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setup(root) {
    const LB = Cherrie.listbox;
    const control = root.querySelector(".cherrie-tag-input__control");
    const input = root.querySelector(".cherrie-tag-input__input");
    if (!control || !input) return null;
    const src = root.querySelector(".cherrie-tag-input__source");
    const was = kept.get(root);
    kept.delete(root);
    let suggestions = was ? was.suggestions : LB.parseSource(src);
    const max = parseInt(root.getAttribute("data-max") || "0", 10);
    const kind = root.getAttribute("data-validate") || "";
    const pattern = root.getAttribute("data-pattern") ? new RegExp(root.getAttribute("data-pattern")) : null;
    const invalidText = root.getAttribute("data-invalid-text") || "";
    const ownName = input.getAttribute("name");
    const name = root.getAttribute("data-name") || ownName;
    input.removeAttribute("name");
    const basePlaceholder = input.getAttribute("placeholder") || "";
    let customValidator = was ? was.customValidator : null;
    let tags = was ? was.tags : [];  // { text, error }
    let transient = "";      // 중복·상한 안내(다음 입력에서 사라진다)
    const field = root.closest(".cherrie-field");

    const values = document.createElement("span");
    values.hidden = true;
    root.appendChild(values);

    // 오류 문장 자리: 같은 cherrie-field 안의 .cherrie-field__error 를 쓰고, 없으면 만든다.
    let errBox = field && field.querySelector(".cherrie-field__error");
    const ownErrBox = !errBox;
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "cherrie-field__error";
      errBox.hidden = true;
      errBox.id = `${input.id || `cherrie-ti-${Math.random().toString(36).slice(2, 7)}`}-err`;
      errBox.setAttribute("role", "alert");
      errBox.appendChild(Cherrie.icon("warning-circle"));
      errBox.appendChild(document.createElement("span"));
    }
    Cherrie.fieldError.place(errBox, field, root);
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (errBox.id && !ids.includes(errBox.id)) { ids.push(errBox.id); input.setAttribute("aria-describedby", ids.join(" ")); }

    const hasList = suggestions.length > 0;
    let lb = null;
    if (hasList) {
      input.setAttribute("role", "combobox");
      input.setAttribute("autocomplete", "off");
      lb = LB.create({
        input, anchor: root, id: `${input.id || `cherrie-ti-${Math.random().toString(36).slice(2, 7)}`}-list`,
        onOpen() { renderList(); },
        onSelect(opt) { addMany([opt.label], true); input.value = ""; renderList(); }
      });
    }

    function inactive() { return input.disabled || input.readOnly; }
    function normalize(t) { return t.replace(/\s+/g, " ").trim(); }

    function validate(text) {
      if (customValidator) { const c = customValidator(text); if (c) return String(c); }
      if (kind === "email" && !EMAIL.test(text)) return invalidText || `“${text}”${Cherrie.format.josa(text, "은/는")} 이메일 주소 형식이 아닙니다. name@example.com 처럼 입력해 주세요.`;
      if (pattern && !pattern.test(text)) return invalidText || `“${text}”${Cherrie.format.josa(text, "은/는")} 형식이 맞지 않습니다. 다시 확인해 주세요.`;
      return "";
    }

    function renderList() {
      if (!lb) return;
      const q = input.value;
      const have = {};
      tags.forEach(t => { have[t.text.toLowerCase()] = true; });
      const items = LB.filter(suggestions, q).filter(o => !have[o.label.toLowerCase()]);
      lb.render(items, { query: q, emptyText: "추천할 항목이 없습니다" });
    }

    function drawTags() {
      Array.prototype.slice.call(control.querySelectorAll(".cherrie-tag-input__tag")).forEach(n => { n.remove(); });
      tags.forEach((t, i) => {
        const n = document.createElement("span");
        n.className = "cherrie-tag cherrie-tag-input__tag";
        if (t.error) n.setAttribute("aria-invalid", "true");
        const txt = document.createElement("span");
        txt.className = "cherrie-tag__text";
        txt.textContent = t.text;
        const rm = document.createElement("button");
        rm.type = "button"; rm.className = "cherrie-tag__remove";
        rm.setAttribute("aria-label", `${t.text} 지우기`);
        rm.appendChild(Cherrie.icon("x", { weight: "bold" }));
        rm.addEventListener("mousedown", e => { e.preventDefault(); });
        rm.addEventListener("click", () => { if (!inactive()) { removeAt(i); input.focus(); } });
        n.appendChild(txt);
        n.appendChild(rm);
        control.insertBefore(n, input);
      });
    }

    function refresh() {
      drawTags();
      values.textContent = "";
      if (name) tags.forEach(t => {
        if (t.error) return;
        const h = document.createElement("input");
        h.type = "hidden"; h.name = name; h.value = t.text;
        values.appendChild(h);
      });
      const bad = tags.filter(t => t.error);
      const msg = transient || (bad.length ? (bad.length > 1 ? `${bad[0].error} 외 ${bad.length - 1}개도 지우거나 고쳐 주세요.` : bad[0].error) : "");
      errBox.querySelector("span").textContent = msg;
      errBox.hidden = !msg;
      if (bad.length) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
      input.setAttribute("placeholder", tags.length ? "" : basePlaceholder);
      root.dispatchEvent(new CustomEvent("cherrie-tag-input:change", {
        bubbles: true,
        detail: { values: tags.filter(t => !t.error).map(t => t.text), invalid: bad.map(t => t.text) }
      }));
    }

    function shake(msg) {
      transient = msg;
      refresh();
      Cherrie.motion.replay(control, "cherrie-shake");
    }

    /* 글 여러 조각을 태그로 만든다. 중복·상한에 걸린 조각은 건너뛰고 안내만 남긴다. */
    function addMany(parts, fromList) {
      let skipped = "";
      let added = 0;
      parts.forEach(raw => {
        const text = normalize(raw);
        if (!text) return;
        if (tags.some(t => t.text.toLowerCase() === text.toLowerCase())) { skipped = `“${text}”${Cherrie.format.josa(text, "은/는")} 이미 추가했습니다.`; return; }
        if (max && tags.length >= max) { skipped = `최대 ${max}개까지 추가할 수 있습니다.`; return; }
        tags.push({ text, error: fromList ? "" : validate(text) });
        added++;
      });
      transient = skipped;
      refresh();
      if (skipped) Cherrie.motion.replay(control, "cherrie-shake");
      return added;
    }

    function removeAt(i) {
      const t = tags[i];
      tags.splice(i, 1);
      transient = "";
      refresh();
      if (lb && lb.isOpen()) renderList();
      if (t && lb) lb.announce(`${t.text} 지움`);
    }

    function commit() {
      const text = input.value;
      if (!normalize(text)) { input.value = ""; return; }
      addMany([text]);
      input.value = "";
    }

    function onKey(e) {
      if (inactive()) return;
      if (lb && lb.keydown(e)) return;
      if (e.isComposing) return;
      if (e.key === "Enter" || e.key === ",") {
        if (e.key === "Enter" && !normalize(input.value)) return; // 빈 칸의 Enter 는 폼에 맡긴다
        e.preventDefault();
        commit();
        if (lb && lb.isOpen()) renderList();
      } else if (e.key === "Backspace" && input.value === "" && tags.length) {
        e.preventDefault();
        removeAt(tags.length - 1);
      }
    }

    function onInput() {
      if (inactive()) return;
      if (transient) { transient = ""; refresh(); }
      // 한글 조합 중이 아닐 때 입력 칸에 쉼표가 들어오면(붙여넣기 포함) 그 자리에서 나눈다.
      if (input.value.includes(",") && !isComposing) {
        const parts = input.value.split(/[,\n;]+/);
        const rest = parts.pop();
        addMany(parts);
        input.value = rest;
      }
      if (lb) { if (input.value.trim()) { if (lb.isOpen()) renderList(); else lb.open(); } else lb.close(); }
    }
    let isComposing = false;
    function onCompStart() { isComposing = true; }
    function onCompEnd() { isComposing = false; onInput(); }

    function onPaste(e) {
      if (inactive()) return;
      const text = (e.clipboardData || window.clipboardData).getData("text");
      if (!/[,\n;]/.test(text)) return;
      e.preventDefault();
      const start = input.selectionStart, end = input.selectionEnd;
      const merged = input.value.slice(0, start) + text + input.value.slice(end);
      const parts = merged.split(/[,\n;]+/);
      const rest = parts.pop();
      addMany(parts);
      input.value = rest;
    }

    function onControlDown(e) {
      if (inactive()) return;
      if (e.target === input || (e.target.closest && e.target.closest("button"))) return;
      e.preventDefault();
      input.focus();
    }
    function onFocusOut(e) {
      if (e.relatedTarget && root.contains(e.relatedTarget)) return;
      if (lb) lb.close();
      if (normalize(input.value) && !inactive()) commit();
    }

    input.addEventListener("keydown", onKey);
    input.addEventListener("input", onInput);
    input.addEventListener("paste", onPaste);
    input.addEventListener("compositionstart", onCompStart);
    input.addEventListener("compositionend", onCompEnd);
    control.addEventListener("mousedown", onControlDown);
    root.addEventListener("focusout", onFocusOut);

    // 처음에 들어 있는 태그: data-initial="a,b,c". 다시 붙은 칸은 떼기 직전의 태그를 그대로 쓴다
    const init = root.getAttribute("data-initial");
    if (!was && init) addMany(init.split(","));
    else refresh();

    const api = {
      getValue() { return tags.filter(t => !t.error).map(t => t.text); },
      setValue(arr) { tags = []; transient = ""; addMany(arr || []); transient = ""; refresh(); },
      add(arr) { return addMany(arr); },
      clear() { tags = []; transient = ""; refresh(); },
      setValidator(fn) { customValidator = fn; tags.forEach(t => { t.error = validate(t.text); }); refresh(); },
      setSuggestions(list) { suggestions = list || []; if (lb && lb.isOpen()) renderList(); }
    };
    inst.set(root, api);

    return function cleanup() {
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      input.removeEventListener("paste", onPaste);
      input.removeEventListener("compositionstart", onCompStart);
      input.removeEventListener("compositionend", onCompEnd);
      control.removeEventListener("mousedown", onControlDown);
      root.removeEventListener("focusout", onFocusOut);
      if (lb) lb.destroy();
      values.remove();
      control.querySelectorAll(".cherrie-tag-input__tag").forEach(n => { n.remove(); });
      if (ownErrBox) {
        errBox.remove();
        const rest = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(t => t && t !== errBox.id);
        if (rest.length) input.setAttribute("aria-describedby", rest.join(" ")); else input.removeAttribute("aria-describedby");
      }
      if (basePlaceholder) input.setAttribute("placeholder", basePlaceholder); else input.removeAttribute("placeholder");
      if (ownName !== null) input.setAttribute("name", ownName);
      inst.delete(root);
      kept.set(root, { tags, suggestions, customValidator });
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-tag-input") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Cherrie.register("tag-input", root => {
    if (Cherrie.listbox) return setup(root);
    let cleanup = null, dead = false;
    Promise.resolve().then(() => { if (!dead) cleanup = setup(root); });
    return () => { dead = true; if (cleanup) cleanup(); };
  });

  Cherrie.tagInput = {
    getValue(el) { const a = get(el); return a ? a.getValue() : []; },
    setValue(el, arr) { const a = get(el); if (a) a.setValue(arr); },
    add(el, arr) { const a = get(el); return a ? a.add(arr) : 0; },
    clear(el) { const a = get(el); if (a) a.clear(); },
    setValidator(el, fn) { const a = get(el); if (a) a.setValidator(fn); },
    setSuggestions(el, list) { const a = get(el); if (a) a.setSuggestions(list); }
  };
})();
