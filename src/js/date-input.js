/* DateInput — 날짜 칸. 직접 입력하거나 달력 팝오버에서 고른다. 폼에는 ISO(YYYY-MM-DD)가 숨은 입력으로 간다.
   <div class="ui-field ui-date-input" data-ui="date-input" data-name="visit" data-value="2026-10-17"
        data-min="2026-10-01" data-max="2026-12-31" data-format="iso|long" data-quick="today,tomorrow" data-week-start="1">
     <label class="ui-field__label" for="visit">예약일</label>
     <input class="ui-input" id="visit">
   </div>
   명령형: Armatura.dateInput.get(el) → {getValue, setValue, setOptions, open, close, setDisabled, setReadOnly}. */
(function () {
  var inst = new WeakMap();
  var U;

  var QUICK = {
    today: { label: "오늘", at: function () { return U.today(); } },
    tomorrow: { label: "내일", at: function () { return U.addDays(U.today(), 1); } },
    yesterday: { label: "어제", at: function () { return U.addDays(U.today(), -1); } }
  };

  function setup(host) {
    U = Armatura.dateUtil;
    var d = host.dataset;
    var o = { isDisabled: null };
    if (d.disableWeekends !== undefined) o.isDisabled = function (dt) { var w = dt.getDay(); return w === 0 || w === 6; };

    /* ── 뼈대 만들기 ── */
    var input = host.querySelector("input:not([type=hidden])");
    if (!input) { input = document.createElement("input"); host.appendChild(input); }
    input.classList.add("ui-input");
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    if (!input.id) input.id = U.uid("ui-date");
    var label = host.querySelector(".ui-field__label");
    if (label && !label.getAttribute("for")) label.setAttribute("for", input.id);

    var name = d.name || input.name || "";
    input.removeAttribute("name");
    var hidden = document.createElement("input");
    hidden.type = "hidden"; if (name) hidden.name = name;
    host.appendChild(hidden);

    var box = document.createElement("div");
    box.className = "ui-input-wrap ui-date-input__box";
    input.parentNode.insertBefore(box, input);
    box.appendChild(input);

    var clearBtn = U.button("ui-date-input__clear", "x", "날짜 지우기");
    var openBtn = U.button("ui-date-input__open", "calendar-blank", "달력 열기");
    openBtn.setAttribute("aria-haspopup", "dialog");
    openBtn.setAttribute("aria-expanded", "false");
    clearBtn.hidden = true;
    box.appendChild(clearBtn);
    box.appendChild(openBtn);

    var pop = document.createElement("div");
    pop.className = "ui-popover ui-date-input__pop";
    pop.id = U.uid("ui-date-pop");
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", (label ? label.textContent.replace(/\(선택\)/, "").trim() + " " : "") + "날짜 고르기");
    pop.hidden = true;
    openBtn.setAttribute("aria-controls", pop.id);
    var calEl = document.createElement("div");
    pop.appendChild(calEl);
    var quickKeys = (d.quick || "").split(/[\s,]+/).filter(function (k) { return QUICK[k]; });
    var quickBox = null;
    if (quickKeys.length) {
      quickBox = document.createElement("div");
      quickBox.className = "ui-date-input__quick";
      quickKeys.forEach(function (k) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "ui-btn ui-btn--ghost ui-btn--sm"; b.setAttribute("data-pick", k);
        b.textContent = QUICK[k].label;
        quickBox.appendChild(b);
      });
      pop.appendChild(quickBox);
    }
    box.appendChild(pop);
    Armatura.init(box);

    /* ── 값과 옵션 ── */
    var value = "";
    var touched = false;
    function min() { return d.min || ""; }
    function max() { return d.max || ""; }
    function kind() { return d.format === "long" ? "long" : "iso"; }
    function example() { return kind() === "long" ? "2026년 10월 17일" : "2026-10-17"; }
    function show(iso) { return iso ? U.format(U.parseISO(iso), kind()) : ""; }
    function blocked(iso) {
      return !!(o.isDisabled && o.isDisabled(U.parseISO(iso), iso));
    }
    function rangeMessage() {
      if (min() && max()) return show(min()) + "부터 " + show(max()) + "까지 고를 수 있습니다.";
      return min() ? show(min()) + "부터 고를 수 있습니다." : show(max()) + "까지 고를 수 있습니다.";
    }
    function problem(iso) {
      if ((min() && iso < min()) || (max() && iso > max())) return rangeMessage();
      if (blocked(iso)) return "이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.";
      return "";
    }

    function setError(msg) { U.showError(host, input, msg, box); }

    function render() {
      input.value = show(value);
      hidden.value = value;
      clearBtn.hidden = !value || input.disabled || input.readOnly;
    }
    function emit() {
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
      host.dispatchEvent(new CustomEvent("ui-date-input:change", { bubbles: true, detail: { value: value, date: value ? U.parseISO(value) : null } })); /* 옛 이름도 보낸다(다음 큰 판에서 뺀다) */ host.dispatchEvent(new CustomEvent("date-input:change", { bubbles: true, detail: { value: value, date: value ? U.parseISO(value) : null } }));
    }
    function set(iso, notify) {
      var changed = iso !== value;
      value = iso;
      render();
      setError("");
      if (changed && notify) emit();
    }

    /* 입력한 글자를 읽어 값으로 확정한다. 잘못이면 값을 비우고 오류 문장을 보인다. */
    function commit() {
      var r = U.parseDateText(input.value);
      if (r.empty) {
        set("", true);
        if (touched && (input.required || d.required !== undefined)) setError("날짜를 입력해 주세요.");
        return;
      }
      if (r.error) {
        var changed = value !== "";
        value = ""; hidden.value = ""; clearBtn.hidden = true;
        setError(r.error === "invalid" ? "없는 날짜입니다. 월과 일을 확인해 주세요." : "날짜 형식이 맞지 않습니다. " + example() + " 꼴로 입력해 주세요.");
        if (changed) emit();
        return;
      }
      var iso = U.toISO(r.date);
      var msg = problem(iso);
      if (msg) {
        var ch = value !== "";
        value = ""; hidden.value = ""; clearBtn.hidden = true;
        setError(msg);
        if (ch) emit();
        return;
      }
      set(iso, true);
    }

    /* ── 달력 ── */
    var cal = Armatura.calendar.mount(calEl, {
      weekStart: d.weekStart === "1" ? 1 : 0,
      min: min(), max: max(), isDisabled: o.isDisabled,
      onChange: function (detail) {
        set(detail.value, true);
        pv.close(true);
      }
    });
    var pv = U.floating(box, pop, {
      field: host,
      focusEl: input,
      onOpen: function () {
        openBtn.setAttribute("aria-expanded", "true");
        cal.setOptions({ min: min(), max: max(), isDisabled: o.isDisabled, weekStart: d.weekStart === "1" ? 1 : 0 });
        cal.setValue(value);
        cal.reset();
        refreshQuick();
        setTimeout(function () { cal.focus(); }, 0);
      },
      onClose: function () { openBtn.setAttribute("aria-expanded", "false"); }
    });
    function refreshQuick() {
      if (!quickBox) return;
      [].forEach.call(quickBox.querySelectorAll("[data-pick]"), function (b) {
        var iso = U.toISO(QUICK[b.getAttribute("data-pick")].at());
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
        var before = input.value;
        commit();
        if (canEdit() && (input.value !== before || input.getAttribute("aria-invalid") === "true")) e.preventDefault();
      } else if (e.key === "ArrowDown" && canEdit()) {
        e.preventDefault(); pv.open();
      }
    }
    function onQuick(e) {
      var b = e.target.closest && e.target.closest("[data-pick]");
      if (!b || b.disabled) return;
      set(U.toISO(QUICK[b.getAttribute("data-pick")].at()), true);
      pv.close(true);
    }
    function onInput() {
      if (input.getAttribute("aria-invalid") === "true") {
        var r = U.parseDateText(input.value);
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
      var off = input.disabled || input.readOnly;
      openBtn.disabled = off;
      clearBtn.disabled = off;
      clearBtn.hidden = !value || off;
      if (off && pv.isOpen()) pv.close(false);
    }
    var mo = new MutationObserver(applyState);
    mo.observe(input, { attributes: true, attributeFilter: ["disabled", "readonly"] });

    /* 처음 값 */
    var first = d.value || input.value;
    if (first) {
      var r0 = U.parseDateText(first);
      var iso0 = r0.date ? U.toISO(r0.date) : "";
      if (iso0 && !problem(iso0)) { value = iso0; }
    }
    if (value || !input.value) render(); else hidden.value = "";
    applyState();

    var api = {
      el: host,
      getValue: function () { return value; },
      setValue: function (iso) { set(U.parseISO(iso) ? iso : "", false); },
      setOptions: function (patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; }
        if ("isDisabled" in patch) o.isDisabled = patch.isDisabled;
        if ("format" in patch) d.format = patch.format;
        render();
      },
      open: function () { if (canEdit()) pv.open(); },
      close: function () { pv.close(false); },
      setDisabled: function (on) { input.disabled = !!on; },
      setReadOnly: function (on) { input.readOnly = !!on; },
      validate: function () { commit(); return !input.hasAttribute("aria-invalid"); }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect(); pv.destroy(); cal.destroy();
      input.removeEventListener("change", commit);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      inst.delete(host);
    };
  }

  function get(idOrEl) {
    var el = Armatura.byId(idOrEl);
    if (el && !inst.get(el)) Armatura.init(el.parentNode || document);
    return el && inst.get(el);
  }

  function boot() { Armatura.register("date-input", setup); }
  Promise.resolve().then(boot);
  Armatura.dateInput = {
    get: get,
    open: function (id) { var a = get(id); a && a.open(); },
    close: function (id) { var a = get(id); a && a.close(); }
  };
})();
