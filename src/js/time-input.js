/* TimeInput — 시각 칸. 직접 입력(14:30 · 오후 2:30)하거나 간격 목록에서 고른다. 폼 값은 HH:MM 이다.
   <div class="cherrie-field cherrie-time-input" data-cherrie="time-input" data-name="start" data-value="14:30"
        data-step="30" data-min="09:00" data-max="18:00" data-hour12>
     <label class="cherrie-field__label" for="start">시작 시각</label>
     <input class="cherrie-input" id="start">
   </div>
   명령형: Cherrie.timeInput.get(el) → {getValue, setValue, setOptions, open, close, setDisabled, setReadOnly}. */
(() => {
  const inst = new WeakMap();
  let U;

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;

    let input = host.querySelector("input:not([type=hidden])");
    if (!input) { input = document.createElement("input"); host.appendChild(input); }
    input.classList.add("cherrie-input");
    input.type = "text"; input.autocomplete = "off"; input.spellcheck = false;
    if (!input.id) input.id = U.uid("cherrie-time");
    const label = host.querySelector(".cherrie-field__label");
    if (label && !label.getAttribute("for")) label.setAttribute("for", input.id);

    const ownName = input.getAttribute("name");
    const name = d.name || ownName || "";
    input.removeAttribute("name");
    const hidden = document.createElement("input");
    hidden.type = "hidden"; if (name) hidden.name = name;
    host.appendChild(hidden);

    const box = document.createElement("div");
    box.className = "cherrie-input-wrap cherrie-time-input__box";
    input.parentNode.insertBefore(box, input);
    box.appendChild(input);

    const openBtn = U.button("cherrie-time-input__open", "clock", "시각 목록 열기");
    openBtn.tabIndex = -1;
    box.appendChild(openBtn);

    const pop = document.createElement("div");
    pop.className = "cherrie-popover cherrie-time-input__pop";
    pop.hidden = true;
    const list = document.createElement("ul");
    list.className = "cherrie-time-input__list";
    list.id = U.uid("cherrie-time-list");
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", `${label ? `${label.textContent.replace(/\(선택\)/, "").trim()} ` : ""}시각 목록`);
    pop.appendChild(list);
    box.appendChild(pop);
    Cherrie.init(box);

    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "none");
    input.setAttribute("aria-haspopup", "listbox");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-controls", list.id);

    let value = "";
    let touched = false;
    let active = null;

    function hour12() { return d.hour12 !== undefined && d.hour12 !== "false"; }
    function step() { const n = parseInt(d.step, 10); return n > 0 && n <= 120 ? n : 30; }
    function min() { return d.min || ""; }
    function max() { return d.max || ""; }
    function show(hhmm) { const t = U.parseHHMM(hhmm); return t ? U.formatTime(t, hour12()) : ""; }
    function example() { return hour12() ? "오후 2:30" : "14:30"; }
    function problem(hhmm) {
      if ((min() && hhmm < min()) || (max() && hhmm > max())) {
        if (min() && max()) return `${show(min())}부터 ${show(max())}까지 고를 수 있습니다.`;
        return min() ? `${show(min())}부터 고를 수 있습니다.` : `${show(max())}까지 고를 수 있습니다.`;
      }
      return "";
    }
    function setError(msg) { U.showError(host, input, msg, box); }

    function render() {
      input.value = show(value);
      hidden.value = value;
    }
    function emit() {
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
      host.dispatchEvent(new CustomEvent("cherrie-time-input:change", { bubbles: true, detail: { value } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("time-input:change", { bubbles: true, detail: { value } }));
    }
    function set(hhmm, notify) {
      const changed = hhmm !== value;
      value = hhmm;
      render();
      setError("");
      if (changed && notify) emit();
    }
    function commit() {
      const r = U.parseTimeText(input.value);
      if (r.empty) {
        set("", true);
        if (touched && (input.required || d.required !== undefined)) setError("시각을 입력해 주세요.");
        return;
      }
      let msg = "";
      if (r.error) msg = r.error === "invalid" ? "없는 시각입니다. 시는 0~23, 분은 0~59로 입력해 주세요." : "시각 형식이 맞지 않습니다. 14:30 또는 오후 2:30 꼴로 입력해 주세요.";
      else msg = problem(U.toHHMM(r.h, r.m));
      if (msg) {
        const had = value !== "";
        value = ""; hidden.value = "";
        setError(msg);
        if (had) emit();
        return;
      }
      set(U.toHHMM(r.h, r.m), true);
    }

    /* ── 목록 ── */
    function toMin(hhmm) { const t = U.parseHHMM(hhmm); return t.h * 60 + t.m; }
    function build() {
      const from = min() && U.parseHHMM(min()) ? toMin(min()) : 0;
      const to = max() && U.parseHHMM(max()) ? toMin(max()) : 24 * 60 - 1;
      const st = step();
      const start = Math.ceil(from / st) * st;
      let h = "";
      for (let m = start; m <= to; m += st) {
        const hhmm = U.toHHMM(Math.floor(m / 60), m % 60);
        h += `<li role="option" class="cherrie-time-input__option" id="${list.id}-${m}" data-value="${hhmm}" aria-selected="false">${U.formatTime({ h: Math.floor(m / 60), m: m % 60 }, hour12())}</li>`;
      }
      list.innerHTML = h;
    }
    function options() { return [].slice.call(list.children); }
    function setActive(li, scroll) {
      if (active) active.removeAttribute("data-highlighted");
      active = li || null;
      if (active) {
        active.setAttribute("data-highlighted", "");
        input.setAttribute("aria-activedescendant", active.id);
        if (scroll !== false) {
          const top = active.offsetTop, bottom = top + active.offsetHeight;
          if (top < list.scrollTop) list.scrollTop = top;
          else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
        }
      } else input.removeAttribute("aria-activedescendant");
    }
    function nearest(hhmm) {
      const opts = options();
      if (!hhmm || !opts.length) return null;
      for (let i = 0; i < opts.length; i++) if (opts[i].getAttribute("data-value") >= hhmm) return opts[i];
      return opts[opts.length - 1];
    }
    function markSelected() {
      options().forEach(li => { li.setAttribute("aria-selected", li.getAttribute("data-value") === value ? "true" : "false"); });
    }
    const pv = U.floating(box, pop, {
      field: host,
      focusEl: input,
      onOpen() {
        input.setAttribute("aria-expanded", "true");
        build();
        markSelected();
        let base = value;
        if (!base) { const n = Cherrie.now(); base = U.toHHMM(n.getHours(), n.getMinutes()); }
        const target = nearest(base);
        setActive(target, false);
        if (target) list.scrollTop = Math.max(0, target.offsetTop - list.clientHeight / 2 + target.offsetHeight / 2);
      },
      onClose() { input.setAttribute("aria-expanded", "false"); setActive(null); }
    });

    function pick(li) {
      if (!li) return;
      set(li.getAttribute("data-value"), true);
      pv.close(true);
    }

    /* ── 이벤트 ── */
    function canEdit() { return !input.disabled && !input.readOnly; }
    function move(delta) {
      const opts = options();
      if (!opts.length) return;
      let i = active ? opts.indexOf(active) : -1;
      i = Math.max(0, Math.min(opts.length - 1, i + delta));
      setActive(opts[i]);
    }
    function onKey(e) {
      if (!canEdit()) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!pv.isOpen()) { pv.open(); return; }
        move(e.key === "ArrowDown" ? 1 : -1);
      } else if (e.key === "Enter") {
        if (pv.isOpen() && active) { e.preventDefault(); pick(active); return; }
        const before = input.value;
        commit();
        if (input.value !== before || input.getAttribute("aria-invalid") === "true") e.preventDefault();
      } else if (e.key === "PageDown" && pv.isOpen()) { e.preventDefault(); move(4); }
      else if (e.key === "PageUp" && pv.isOpen()) { e.preventDefault(); move(-4); }
    }
    function onInput() {
      const r = U.parseTimeText(input.value);
      if (input.getAttribute("aria-invalid") === "true" && r.h != null && !problem(U.toHHMM(r.h, r.m))) setError("");
      if (pv.isOpen() && r.h != null) setActive(nearest(U.toHHMM(r.h, r.m)));
    }
    function onListDown(e) { e.preventDefault(); }  /* 목록을 눌러도 입력 칸의 포커스를 지킨다 */
    function onListClick(e) { pick(e.target.closest && e.target.closest("[role=option]")); }
    function onInputClick() { if (canEdit() && !pv.isOpen()) pv.open(); }
    function onBtn() { if (!canEdit()) return; if (pv.isOpen()) pv.close(true); else { input.focus(); pv.open(); } }
    function onFocusIn() { touched = true; }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      if (!pv.isOpen() && touched && value === "" && input.value.trim() === "" && (input.required || d.required !== undefined)) setError("시각을 입력해 주세요.");
    }

    input.addEventListener("change", commit);
    input.addEventListener("keydown", onKey);
    input.addEventListener("input", onInput);
    input.addEventListener("click", onInputClick);
    list.addEventListener("mousedown", onListDown);
    list.addEventListener("click", onListClick);
    openBtn.addEventListener("mousedown", e => { e.preventDefault(); });
    openBtn.addEventListener("click", onBtn);
    host.addEventListener("focusin", onFocusIn);
    host.addEventListener("focusout", onFocusOut);

    function applyState() {
      const off = input.disabled || input.readOnly;
      openBtn.disabled = off;
      if (off && pv.isOpen()) pv.close(false);
    }
    const mo = new MutationObserver(applyState);
    mo.observe(input, { attributes: true, attributeFilter: ["disabled", "readonly"] });

    const r0 = U.parseTimeText(d.value || input.value || "");
    if (r0.h != null && !problem(U.toHHMM(r0.h, r0.m))) value = U.toHHMM(r0.h, r0.m);
    // 못 읽은 글자(떼었다 다시 붙은 칸에 남은 잘못 친 시각 등)는 지우지 않고 둔다. DateInput 과 같다
    if (value || !input.value) render(); else hidden.value = "";
    applyState();

    const api = {
      el: host,
      getValue() { return value; },
      setValue(hhmm) { set(U.parseHHMM(hhmm) ? hhmm : "", false); },
      setOptions(patch) {
        ["min", "max", "step"].forEach(k => { if (k in patch) { patch[k] ? d[k] = String(patch[k]) : delete d[k]; } });
        if ("hour12" in patch) { patch.hour12 ? d.hour12 = "true" : delete d.hour12; }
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
      mo.disconnect(); pv.destroy();
      input.removeEventListener("change", commit);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      input.removeEventListener("click", onInputClick);
      host.removeEventListener("focusin", onFocusIn);
      host.removeEventListener("focusout", onFocusOut);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 처음 마크업으로 되돌리고 지금 값은 data-value 로 넘긴다 */
      box.before(input); box.remove(); hidden.remove();
      ["role", "aria-autocomplete", "aria-haspopup", "aria-expanded", "aria-controls", "aria-activedescendant"].forEach(a => { input.removeAttribute(a); });
      if (ownName !== null) input.setAttribute("name", ownName);
      if (value) d.value = value; else delete d.value;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  Promise.resolve().then(() => { Cherrie.register("time-input", setup); });
  Cherrie.timeInput = {
    get,
    open(id) { const a = get(id); a && a.open(); },
    close(id) { const a = get(id); a && a.close(); }
  };
})();
