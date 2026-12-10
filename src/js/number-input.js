/* NumberInput — 숫자 입력 칸과 빼기·더하기 단추 (WAI-ARIA spinbutton).
   마크업: <div class="cherrie-number-input" data-cherrie="number-input" data-min="0" data-max="100000" data-step="1000" data-unit="원"> 안에 input.cherrie-number-input__input.
   보이는 칸은 천 단위 쉼표를 달고(입력 중에는 원값), 폼 값은 숨은 input 에 숫자만 담긴다. */
(() => {
  const inst = new WeakMap();

  function num(attr, d) {
    if (attr == null || attr === "") return d;
    const n = Number(attr);
    return isFinite(n) ? n : d;
  }
  function decimals(x) {
    const s = String(x);
    if (s.includes("e-")) return parseInt(s.split("e-")[1], 10);
    const i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  }
  function group(n) {
    let s = String(n);
    const neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    const p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "-" : "") + p.join(".");
  }

  function setup(root) {
    const input = root.querySelector(".cherrie-number-input__input");
    if (!input) return null;
    const min = num(root.getAttribute("data-min"), null);
    const max = num(root.getAttribute("data-max"), null);
    const step = num(root.getAttribute("data-step"), 1);
    const pageStep = num(root.getAttribute("data-page-step"), step * 10);
    const unit = root.getAttribute("data-unit") || "";
    const plain = root.getAttribute("data-format") === "plain";
    const precision = Math.max(decimals(step), min == null ? 0 : decimals(min), num(root.getAttribute("data-decimals"), 0));
    let value = null;
    let holdTimer = 0, holdIv = 0;

    const name = root.getAttribute("data-name") || input.getAttribute("name");
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    if (name) hidden.name = name;
    input.removeAttribute("name");
    root.appendChild(hidden);

    input.setAttribute("role", "spinbutton");
    input.setAttribute("inputmode", "decimal");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");
    if (min != null) input.setAttribute("aria-valuemin", String(min));
    if (max != null) input.setAttribute("aria-valuemax", String(max));

    function mkBtn(cls, label, icon) {
      const b = document.createElement("button");
      b.type = "button"; b.tabIndex = -1;
      b.className = `cherrie-number-input__btn ${cls}`;
      b.setAttribute("aria-label", label);
      b.appendChild(Cherrie.icon(icon, { weight: "bold" }));
      return b;
    }
    const minus = mkBtn("cherrie-number-input__minus", root.getAttribute("data-minus-label") || "값 줄이기", "minus");
    const plus = mkBtn("cherrie-number-input__plus", root.getAttribute("data-plus-label") || "값 늘리기", "plus");
    root.insertBefore(minus, input);
    let unitEl = null;
    if (unit) {
      unitEl = document.createElement("span");
      unitEl.className = "cherrie-number-input__unit";
      unitEl.textContent = unit;
      unitEl.setAttribute("aria-hidden", "true");
      root.setAttribute("data-has-unit", "");
      root.appendChild(unitEl);
    }
    root.appendChild(plus);

    const field = root.closest(".cherrie-field");
    let errBox = field && field.querySelector(".cherrie-field__error");
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "cherrie-field__error";
      errBox.hidden = true;
      errBox.id = `${input.id || `cherrie-num-${Math.random().toString(36).slice(2, 7)}`}-err`;
      errBox.appendChild(Cherrie.icon("warning-circle"));
      errBox.appendChild(document.createElement("span"));
    }
    Cherrie.fieldError.place(errBox, field, root);
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (errBox.id && !ids.includes(errBox.id)) { ids.push(errBox.id); input.setAttribute("aria-describedby", ids.join(" ")); }

    function inactive() { return input.disabled || input.readOnly; }
    function round(n) { return Number(n.toFixed(precision)); }
    function clamp(n) { if (min != null && n < min) n = min; if (max != null && n > max) n = max; return n; }
    function fmt(n) { return plain ? String(n) : group(n); }
    function outOfRange(n) { return n != null && ((min != null && n < min) || (max != null && n > max)); }

    function parse(str) {
      const s = str.replace(/[,\s]/g, "");
      if (s === "" || s === "-" || s === "." || s === "-.") return null;
      const n = Number(s);
      return isFinite(n) ? n : null;
    }

    function rangeText() {
      const custom = root.getAttribute("data-range-error");
      if (custom) return custom;
      if (min != null && max != null) return `${fmt(min) + unit} 이상 ${fmt(max)}${unit} 이하로 입력해 주세요.`;
      if (min != null) return `${fmt(min) + unit} 이상으로 입력해 주세요.`;
      return `${fmt(max) + unit} 이하로 입력해 주세요.`;
    }

    function showError(on) {
      if (on) {
        errBox.querySelector("span").textContent = rangeText();
        Cherrie.fieldError.place(errBox, field, root);
        errBox.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.setCustomValidity(errBox.textContent); /* FieldValidate 가 제출 때 이 오류를 알아본다 */
        input.setAttribute("data-range-invalid", "");
      } else if (input.hasAttribute("data-range-invalid")) {
        input.removeAttribute("data-range-invalid");
        input.removeAttribute("aria-invalid");
        input.setCustomValidity("");
        errBox.hidden = true;
      }
    }

    function syncAria() {
      hidden.value = value == null ? "" : String(value);
      if (value == null) { input.removeAttribute("aria-valuenow"); input.removeAttribute("aria-valuetext"); }
      else { input.setAttribute("aria-valuenow", String(value)); input.setAttribute("aria-valuetext", fmt(value) + unit); }
      const lock = inactive();
      minus.disabled = lock || (value != null && min != null && value <= min);
      plus.disabled = lock || (value != null && max != null && value >= max);
    }

    function show(focused) {
      input.value = value == null ? "" : (focused ? String(value) : fmt(value));
    }

    function emit() {
      root.dispatchEvent(new CustomEvent("cherrie-number-input:change", { bubbles: true, detail: { value, valid: !outOfRange(value) } }));
    }

    function commit(announce) {
      const n = parse(input.value);
      value = n == null ? null : round(n);
      show(document.activeElement === input);
      showError(outOfRange(value));
      syncAria();
      if (announce !== false) emit();
    }

    function stepBy(dir, mult) {
      if (inactive()) return;
      let next;
      if (value == null) next = clamp(0);
      else next = clamp(round(value + dir * step * (mult || 1)));
      value = next;
      show(document.activeElement === input);
      showError(false);
      syncAria();
      emit();
    }

    function jump(target) {
      if (inactive() || target == null) return;
      value = target;
      show(document.activeElement === input);
      showError(false);
      syncAria();
      emit();
    }

    function onInput() {
      let v = input.value.replace(/,/g, "");
      const neg = v.charAt(0) === "-" && (min == null || min < 0);
      v = v.replace(/[^\d.]/g, "");
      const dot = v.indexOf(".");
      if (dot >= 0) v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, "");
      if (precision === 0) v = v.replace(/\./g, "");
      else if (dot >= 0) v = v.slice(0, v.indexOf(".") + 1 + precision + 20); // 너무 긴 소수는 확정할 때 반올림한다
      v = (neg ? "-" : "") + v;
      if (v !== input.value) input.value = v;
      const n = parse(v);
      value = n;
      if (!outOfRange(value) && input.hasAttribute("data-range-invalid")) showError(false);
      syncAria();
    }

    function onKey(e) {
      if (inactive()) return;
      const k = e.key;
      if (k === "ArrowUp" || k === "ArrowDown") { e.preventDefault(); stepBy(k === "ArrowUp" ? 1 : -1, e.shiftKey ? 10 : 1); }
      else if (k === "PageUp" || k === "PageDown") { e.preventDefault(); stepBy(k === "PageUp" ? 1 : -1, pageStep / step); }
      else if (k === "Home" && min != null) { e.preventDefault(); jump(min); }
      else if (k === "End" && max != null) { e.preventDefault(); jump(max); }
      else if (k === "Enter") commit();
    }

    function onFocus() { if (!inactive()) { show(true); } }
    function onBlur() { commit(); }

    function stopHold() { clearTimeout(holdTimer); clearInterval(holdIv); holdTimer = 0; holdIv = 0; }
    function holdStart(dir) {
      return e => {
        if (e.button !== 0 || inactive()) return;
        e.preventDefault();
        stepBy(dir, 1);
        holdTimer = setTimeout(() => {
          holdIv = setInterval(() => {
            const b = dir > 0 ? plus : minus;
            if (b.disabled) { stopHold(); return; }
            stepBy(dir, 1);
          }, 80);
        }, 400);
      };
    }
    function btnKeyClick(dir) {
      return e => { if (e.detail === 0) stepBy(dir, 1); }; // 키보드·보조기기가 누른 경우
    }
    const downMinus = holdStart(-1), downPlus = holdStart(1), clickMinus = btnKeyClick(-1), clickPlus = btnKeyClick(1);
    minus.addEventListener("pointerdown", downMinus);
    plus.addEventListener("pointerdown", downPlus);
    minus.addEventListener("click", clickMinus);
    plus.addEventListener("click", clickPlus);
    document.addEventListener("pointerup", stopHold);
    document.addEventListener("pointercancel", stopHold);
    minus.addEventListener("pointerleave", stopHold);
    plus.addEventListener("pointerleave", stopHold);
    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    input.addEventListener("focus", onFocus);
    input.addEventListener("blur", onBlur);

    // 처음 값
    const n0 = parse(input.value);
    value = n0 == null ? null : round(n0);
    show(false);
    showError(outOfRange(value));
    syncAria();

    const api = {
      getValue() { return value; },
      setValue(v) {
        value = v == null || v === "" ? null : round(Number(v));
        show(document.activeElement === input);
        showError(outOfRange(value));
        syncAria();
      },
      refresh() { syncAria(); }
    };
    inst.set(root, api);

    return function cleanup() {
      stopHold();
      minus.removeEventListener("pointerdown", downMinus);
      plus.removeEventListener("pointerdown", downPlus);
      minus.removeEventListener("click", clickMinus);
      plus.removeEventListener("click", clickPlus);
      document.removeEventListener("pointerup", stopHold);
      document.removeEventListener("pointercancel", stopHold);
      minus.removeEventListener("pointerleave", stopHold);
      plus.removeEventListener("pointerleave", stopHold);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("focus", onFocus);
      input.removeEventListener("blur", onBlur);
      minus.remove(); plus.remove(); hidden.remove();
      if (unitEl) unitEl.remove();
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-number-input") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("number-input", setup);
  Cherrie.numberInput = {
    getValue(el) { const a = get(el); return a ? a.getValue() : null; },
    setValue(el, v) { const a = get(el); if (a) a.setValue(v); },
    refresh(el) { const a = get(el); if (a) a.refresh(); }
  };
})();
