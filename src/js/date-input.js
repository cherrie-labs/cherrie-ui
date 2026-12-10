/* DateInput — 날짜 칸. 직접 입력하거나 달력 팝오버에서 고른다. 폼에는 ISO(YYYY-MM-DD)가 숨은 입력으로 간다.
   <div class="cherrie-field cherrie-date-input" data-cherrie="date-input" data-name="visit" data-value="2026-10-17"
        data-min="2026-10-01" data-max="2026-12-31" data-format="iso|long" data-quick="today,tomorrow" data-week-start="1">
     <label class="cherrie-field__label" for="visit">예약일</label>
     <input class="cherrie-input" id="visit">
   </div>
   명령형: Cherrie.dateInput.get(el) → {getValue, setValue, setOptions, open, close, setDisabled, setReadOnly}. */
(() => {
  const inst = new WeakMap();
  let U;

  const QUICK = {
    today: { label: "오늘", at(el) { return U.today(el); } },
    tomorrow: { label: "내일", at(el) { return U.addDays(U.today(el), 1); } },
    yesterday: { label: "어제", at(el) { return U.addDays(U.today(el), -1); } }
  };

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;
    const o = { isDisabled: null };
    if (d.disableWeekends !== undefined) o.isDisabled = dt => { const w = dt.getDay(); return w === 0 || w === 6; };

    /* ── 뼈대 만들기 ── */
    let input = host.querySelector("input:not([type=hidden])");
    if (!input) { input = document.createElement("input"); host.appendChild(input); }
    input.classList.add("cherrie-input");
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    if (!input.id) input.id = U.uid("cherrie-date");
    const label = host.querySelector(".cherrie-field__label");
    if (label && !label.getAttribute("for")) label.setAttribute("for", input.id);

    const ownName = input.getAttribute("name");
    const name = d.name || ownName || "";
    input.removeAttribute("name");
    const hidden = document.createElement("input");
    hidden.type = "hidden"; if (name) hidden.name = name;
    host.appendChild(hidden);

    const box = document.createElement("div");
    box.className = "cherrie-input-wrap cherrie-date-input__box";
    input.parentNode.insertBefore(box, input);
    box.appendChild(input);

    const clearBtn = U.button("cherrie-date-input__clear", "x", "날짜 지우기");
    const openBtn = U.button("cherrie-date-input__open", "calendar-blank", "달력 열기");
    openBtn.setAttribute("aria-haspopup", "dialog");
    openBtn.setAttribute("aria-expanded", "false");
    clearBtn.hidden = true;
    box.appendChild(clearBtn);
    box.appendChild(openBtn);

    const pop = document.createElement("div");
    pop.className = "cherrie-popover cherrie-date-input__pop";
    pop.id = U.uid("cherrie-date-pop");
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", `${label ? `${label.textContent.replace(/\(선택\)/, "").trim()} ` : ""}날짜 고르기`);
    pop.hidden = true;
    openBtn.setAttribute("aria-controls", pop.id);
    const calEl = document.createElement("div");
    pop.appendChild(calEl);
    const quickKeys = (d.quick || "").split(/[\s,]+/).filter(k => QUICK[k]);
    let quickBox = null;
    if (quickKeys.length) {
      quickBox = document.createElement("div");
      quickBox.className = "cherrie-date-input__quick";
      quickKeys.forEach(k => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "cherrie-btn cherrie-btn--text cherrie-btn--sm"; b.setAttribute("data-pick", k);
        b.textContent = QUICK[k].label;
        quickBox.appendChild(b);
      });
      pop.appendChild(quickBox);
    }
    box.appendChild(pop);
    Cherrie.init(box);

    /* ── 값과 옵션 ── */
    let value = "";
    let touched = false;
    function min() { return d.min || ""; }
    function max() { return d.max || ""; }
    function kind() { return d.format === "long" ? "long" : "iso"; }
    function example() { return kind() === "long" ? "2026년 10월 17일" : "2026-10-17"; }
    function show(iso) { return iso ? U.format(U.parseISO(iso), kind()) : ""; }
    function blocked(iso) {
      return !!(o.isDisabled && o.isDisabled(U.parseISO(iso), iso));
    }
    function rangeMessage() {
      if (min() && max()) return `${show(min())}부터 ${show(max())}까지 고를 수 있습니다.`;
      return min() ? `${show(min())}부터 고를 수 있습니다.` : `${show(max())}까지 고를 수 있습니다.`;
    }
    function problem(iso) {
      if ((min() && iso < min()) || (max() && iso > max())) return rangeMessage();
      if (blocked(iso)) return "이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.";
      return "";
    }

    function setError(msg) { U.showError(host, input, msg, box); }

    /* 지우기(×)는 칸에 글자가 있으면 보인다. 잘못 친 날짜로 오류가 난 동안에도 한 번에 비울 수 있게 한다 */
    function syncClear() {
      clearBtn.hidden = !(value || input.value.trim()) || input.disabled || input.readOnly;
    }
    function render() {
      input.value = show(value);
      hidden.value = value;
      syncClear();
    }
    function emit() {
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
      host.dispatchEvent(new CustomEvent("cherrie-date-input:change", { bubbles: true, detail: { value, date: value ? U.parseISO(value) : null } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("date-input:change", { bubbles: true, detail: { value, date: value ? U.parseISO(value) : null } }));
    }
    function set(iso, notify) {
      const changed = iso !== value;
      value = iso;
      render();
      setError("");
      if (changed && notify) emit();
    }

    /* 입력한 글자를 읽어 값으로 확정한다. 잘못이면 값을 비우고 오류 문장을 보인다. */
    function commit() {
      const r = U.parseDateText(input.value);
      if (r.empty) {
        set("", true);
        if (touched && (input.required || d.required !== undefined)) setError("날짜를 입력해 주세요.");
        return;
      }
      if (r.error) {
        const changed = value !== "";
        value = ""; hidden.value = ""; syncClear();
        setError(r.error === "invalid" ? "없는 날짜입니다. 월과 일을 확인해 주세요." : `날짜 형식이 맞지 않습니다. ${example()} 꼴로 입력해 주세요.`);
        if (changed) emit();
        return;
      }
      const iso = U.toISO(r.date);
      const msg = problem(iso);
      if (msg) {
        const ch = value !== "";
        value = ""; hidden.value = ""; syncClear();
        setError(msg);
        if (ch) emit();
        return;
      }
      set(iso, true);
    }

    /* ── 달력 ── */
    const cal = Cherrie.calendar.mount(calEl, {
      weekStart: d.weekStart === "1" ? 1 : 0,
      min: min(), max: max(), isDisabled: o.isDisabled,
      onChange(detail) {
        set(detail.value, true);
        pv.close(true);
      }
    });
    const pv = U.floating(box, pop, {
      field: host,
      focusEl: input,
      onOpen() {
        openBtn.setAttribute("aria-expanded", "true");
        cal.setOptions({ min: min(), max: max(), isDisabled: o.isDisabled, weekStart: d.weekStart === "1" ? 1 : 0 });
        cal.setValue(value);
        cal.reset();
        refreshQuick();
        setTimeout(() => { cal.focus(); }, 0);
      },
      onClose() { openBtn.setAttribute("aria-expanded", "false"); }
    });
    function refreshQuick() {
      if (!quickBox) return;
      [].forEach.call(quickBox.querySelectorAll("[data-pick]"), b => {
        const iso = U.toISO(QUICK[b.getAttribute("data-pick")].at(host));
        b.disabled = !!problem(iso);
      });
    }

    /* ── 이벤트 ── */
    function canEdit() { return !input.disabled && !input.readOnly; }
    function onOpenClick() { if (canEdit()) (pv.isOpen() ? pv.close(true) : pv.open()); }
    function onClear() { set("", true); input.focus(); }
    function onKey(e) {
      if (e.key === "Enter") {
        /* 글자를 확정한 Enter 는 폼을 보내지 않는다. 한 번 더 누르면 보낸다. */
        const before = input.value;
        commit();
        if (canEdit() && (input.value !== before || input.getAttribute("aria-invalid") === "true")) e.preventDefault();
      } else if (e.key === "ArrowDown" && canEdit()) {
        e.preventDefault(); pv.open();
      }
    }
    function onQuick(e) {
      const b = e.target.closest && e.target.closest("[data-pick]");
      if (!b || b.disabled) return;
      set(U.toISO(QUICK[b.getAttribute("data-pick")].at(host)), true);
      pv.close(true);
    }
    function onInput() {
      syncClear();
      if (input.getAttribute("aria-invalid") === "true") {
        const r = U.parseDateText(input.value);
        if (r.date && !problem(U.toISO(r.date))) setError("");
      }
    }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      if (!pv.isOpen() && touched && value === "" && input.value.trim() === "" && (input.required || d.required !== undefined)) setError("날짜를 입력해 주세요.");
    }
    function onFocusIn() { touched = true; }

    input.addEventListener("change", commit);
    input.addEventListener("keydown", onKey);
    input.addEventListener("input", onInput);
    clearBtn.addEventListener("click", onClear);
    openBtn.addEventListener("click", onOpenClick);
    pop.addEventListener("click", onQuick);
    host.addEventListener("focusout", onFocusOut);
    host.addEventListener("focusin", onFocusIn);

    function applyState() {
      const off = input.disabled || input.readOnly;
      openBtn.disabled = off;
      clearBtn.disabled = off;
      syncClear();
      if (off && pv.isOpen()) pv.close(false);
    }
    const mo = new MutationObserver(applyState);
    mo.observe(input, { attributes: true, attributeFilter: ["disabled", "readonly"] });

    /* 처음 값 */
    const first = d.value || input.value;
    if (first) {
      const r0 = U.parseDateText(first);
      const iso0 = r0.date ? U.toISO(r0.date) : "";
      if (iso0 && !problem(iso0)) { value = iso0; }
    }
    if (value || !input.value) render(); else hidden.value = "";
    applyState();

    const api = {
      el: host,
      getValue() { return value; },
      setValue(iso) { set(U.parseISO(iso) ? iso : "", false); },
      setOptions(patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; }
        if ("isDisabled" in patch) o.isDisabled = patch.isDisabled;
        if ("format" in patch) d.format = patch.format;
        render();
      },
      open() { if (canEdit()) pv.open(); },
      close() { pv.close(false); },
      setDisabled(on) { input.disabled = !!on; },
      setReadOnly(on) { input.readOnly = !!on; },
      validate() { commit(); return !input.hasAttribute("aria-invalid"); }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect(); pv.destroy(); cal.destroy();
      input.removeEventListener("change", commit);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      host.removeEventListener("focusout", onFocusOut);
      host.removeEventListener("focusin", onFocusIn);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 처음 마크업으로 되돌리고 지금 값은 data-value 로 넘긴다 */
      box.before(input); box.remove(); hidden.remove();
      if (ownName !== null) input.setAttribute("name", ownName);
      if (value) d.value = value; else delete d.value;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  function boot() { Cherrie.register("date-input", setup); }
  Promise.resolve().then(boot);
  Cherrie.dateInput = {
    get,
    open(id) { const a = get(id); a && a.open(); },
    close(id) { const a = get(id); a && a.close(); }
  };
})();
