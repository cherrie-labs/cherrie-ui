/* DateRangeInput — 시작일~종료일 칸. 직접 입력하거나 두 달 달력·빠른 범위에서 고른다.
   폼에는 숨은 입력 둘(ISO)이 간다. 끝이 시작보다 앞이면 자리를 바꾼다.
   <div class="cherrie-field cherrie-date-range-input" data-cherrie="date-range-input" data-name-start="from" data-name-end="to"
        data-start="2026-10-01" data-end="2026-10-17" data-min data-max data-format="iso|long"
        data-presets="today,last7,last30,thisMonth,lastMonth" data-week-start="1">
   data-presets 이름: 과거 today·last7·last30·thisMonth·lastMonth, 미래 tomorrow·next7·next30·thisWeek·nextWeek·weekend·nextMonth.
   기본 묶음은 과거 다섯 개다. data-today="YYYY-MM-DD" 로 기준일을 고정할 수 있다.
     <span class="cherrie-field__label">조회 기간</span>
   </div>
   명령형: Cherrie.dateRangeInput.get(el) → {getValue, setValue(start,end), setOptions, open, close}. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때 두 칸에 친 글자와 오류 문장. 다시 붙으면 이어받는다(값은 data-start·data-end 로 넘긴다)
  let U;

  const PRESETS = {
    today: { label: "오늘", at(t) { return [t, t]; } },
    last7: { label: "지난 7일", at(t) { return [U.addDays(t, -6), t]; } },
    last30: { label: "지난 30일", at(t) { return [U.addDays(t, -29), t]; } },
    thisMonth: { label: "이번 달", at(t) { return [U.startOfMonth(t), U.endOfMonth(t)]; } },
    lastMonth: { label: "지난달", at(t) { const p = U.addMonths(U.startOfMonth(t), -1); return [p, U.endOfMonth(p)]; } },
    /* 미래 쪽 — 기본 묶음에는 없고 data-presets 로 고른다. ws 는 한 주의 시작 요일(0 일, 1 월) */
    tomorrow: { label: "내일", at(t) { const n = U.addDays(t, 1); return [n, n]; } },
    next7: { label: "다음 7일", at(t) { return [t, U.addDays(t, 6)]; } },
    next30: { label: "다음 30일", at(t) { return [t, U.addDays(t, 29)]; } },
    thisWeek: { label: "이번 주", at(t, ws) { return [U.startOfWeek(t, ws), U.endOfWeek(t, ws)]; } },
    nextWeek: { label: "다음 주", at(t, ws) { const n = U.addDays(U.startOfWeek(t, ws), 7); return [n, U.endOfWeek(n, ws)]; } },
    weekend: { label: "이번 주말", at(t) {
      const w = t.getDay();
      if (w === 0) return [t, t];                       /* 일요일: 남은 주말은 오늘뿐 */
      const sat = U.addDays(t, w === 6 ? 0 : 6 - w);
      return [sat, U.addDays(sat, 1)];
    } },
    nextMonth: { label: "다음 달", at(t) { const n = U.addMonths(U.startOfMonth(t), 1); return [n, U.endOfMonth(n)]; } }
  };
  const DEFAULT_PRESETS = "today,last7,last30,thisMonth,lastMonth";

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;

    /* ── 뼈대 ── */
    const label = host.querySelector(".cherrie-field__label");
    const idBase = U.uid("cherrie-range");
    if (label) { if (!label.id) label.id = `${idBase}-l`; }

    const box = document.createElement("div");
    box.className = "cherrie-date-range-input__box";
    box.setAttribute("role", "group");
    if (label) box.setAttribute("aria-labelledby", label.id);
    function field(which, text) {
      const i = document.createElement("input");
      i.type = "text"; i.className = "cherrie-date-range-input__field"; i.autocomplete = "off"; i.spellcheck = false;
      i.id = `${idBase}-${which}`; i.setAttribute("aria-label", text); i.placeholder = text;
      i.setAttribute("data-which", which);
      return i;
    }
    const startIn = field("start", "시작일");
    const endIn = field("end", "종료일");
    const sep = document.createElement("span");
    sep.className = "cherrie-date-range-input__sep"; sep.setAttribute("aria-hidden", "true"); sep.textContent = "~";
    const clearBtn = U.button("cherrie-date-range-input__clear", "x", "기간 지우기");
    const openBtn = U.button("cherrie-date-range-input__open", "calendar-blank", "달력 열기");
    openBtn.setAttribute("aria-haspopup", "dialog"); openBtn.setAttribute("aria-expanded", "false");
    clearBtn.hidden = true;
    box.appendChild(startIn); box.appendChild(sep); box.appendChild(endIn); box.appendChild(clearBtn); box.appendChild(openBtn);
    if (label && label.tagName === "LABEL") label.setAttribute("for", startIn.id);

    const hiddenS = document.createElement("input"); hiddenS.type = "hidden";
    const hiddenE = document.createElement("input"); hiddenE.type = "hidden";
    if (d.nameStart) hiddenS.name = d.nameStart;
    if (d.nameEnd) hiddenE.name = d.nameEnd;

    const pop = document.createElement("div");
    pop.className = "cherrie-popover cherrie-date-range-input__pop";
    pop.id = `${idBase}-pop`;
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", `${label ? `${label.textContent.replace(/\(선택\)/, "").trim()} ` : ""}기간 고르기`);
    pop.hidden = true;
    openBtn.setAttribute("aria-controls", pop.id);
    const presetKeys = (d.presets === undefined ? DEFAULT_PRESETS : d.presets).split(/[\s,]+/).filter(k => PRESETS[k]);
    let presetBox = null;
    if (presetKeys.length) {
      presetBox = document.createElement("div");
      presetBox.className = "cherrie-date-range-input__presets";
      presetBox.setAttribute("role", "group"); presetBox.setAttribute("aria-label", "빠른 범위");
      presetKeys.forEach(k => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "cherrie-toggle-button cherrie-toggle-button--sm"; b.setAttribute("data-preset", k);
        b.setAttribute("aria-pressed", "false");
        b.textContent = PRESETS[k].label;
        presetBox.appendChild(b);
      });
      pop.appendChild(presetBox);
    }
    const main = document.createElement("div");
    main.className = "cherrie-date-range-input__main";
    const calEl = document.createElement("div");
    const status = document.createElement("p");
    status.className = "cherrie-date-range-input__status";
    status.innerHTML = '<span data-msg role="status"></span><span data-hover aria-hidden="true"></span>';
    main.appendChild(calEl); main.appendChild(status);
    pop.appendChild(main);
    box.appendChild(pop);

    const live = document.createElement("span");
    live.className = "cherrie-sr-only"; live.setAttribute("role", "status");
    const anchor = host.querySelector(".cherrie-field__help");
    // 떼었다 다시 붙은 칸에는 오류 문장이 남아 있다. 칸은 도움말·오류 문장보다 앞에 둔다
    host.insertBefore(box, host.querySelector(":scope > .cherrie-field__help, :scope > .cherrie-field__error") || anchor || null);
    host.appendChild(hiddenS); host.appendChild(hiddenE); host.appendChild(live);
    if (anchor && anchor.id) { startIn.setAttribute("aria-describedby", anchor.id); endIn.setAttribute("aria-describedby", anchor.id); }
    Cherrie.init(box);

    /* ── 값과 옵션 ── */
    let value = { start: "", end: "" };   /* 확정된 값 */
    const o = { isDisabled: null };
    if (d.disableWeekends !== undefined) o.isDisabled = dt => { const w = dt.getDay(); return w === 0 || w === 6; };
    let touched = false, lastIn = startIn;
    function min() { return d.min || ""; }
    function max() { return d.max || ""; }
    function kind() { return d.format === "long" ? "long" : "iso"; }
    function example() { return kind() === "long" ? "2026년 10월 17일" : "2026-10-17"; }
    function show(iso) { return iso ? U.format(U.parseISO(iso), kind()) : ""; }
    function rangeMessage() {
      if (min() && max()) return `${show(min())}부터 ${show(max())}까지 고를 수 있습니다.`;
      return min() ? `${show(min())}부터 고를 수 있습니다.` : `${show(max())}까지 고를 수 있습니다.`;
    }
    function problem(iso) {
      if ((min() && iso < min()) || (max() && iso > max())) return rangeMessage();
      if (o.isDisabled && o.isDisabled(U.parseISO(iso), iso)) return "이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.";
      return "";
    }
    let errText = "";
    function setError(msg) { errText = msg || ""; U.showError(host, [startIn, endIn], msg, box); }
    function isOff() { return startIn.disabled || startIn.readOnly; }

    function days(s, e) { return Math.round((U.parseISO(e) - U.parseISO(s)) / 86400000) + 1; }
    function render() {
      startIn.value = show(value.start);
      endIn.value = show(value.end);
      hiddenS.value = value.start; hiddenE.value = value.end;
      clearBtn.hidden = !(value.start || value.end) || isOff();
    }
    function emit() {
      hiddenS.dispatchEvent(new Event("change", { bubbles: true }));
      host.dispatchEvent(new CustomEvent("cherrie-date-range-input:change", { bubbles: true, detail: { start: value.start, end: value.end } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("date-range-input:change", { bubbles: true, detail: { start: value.start, end: value.end } }));
    }
    function setValue(s, e, notify) {
      let swapped = false;
      if (s && e && e < s) { const t = s; s = e; e = t; swapped = true; }
      const changed = s !== value.start || e !== value.end;
      value = { start: s || "", end: e || "" };
      render();
      setError("");
      if (swapped) live.textContent = `끝이 시작보다 앞서 순서를 바꿨습니다. ${show(s)}부터 ${show(e)}까지.`;
      if (changed && notify) emit();
    }

    /* 두 칸의 글자를 읽어 확정한다 */
    function commit() {
      const rs = U.parseDateText(startIn.value), re = U.parseDateText(endIn.value);
      function bad(r, who) {
        if (r.error) return who + (r.error === "invalid" ? "이 없는 날짜입니다. 월과 일을 확인해 주세요." : ` 형식이 맞지 않습니다. ${example()} 꼴로 입력해 주세요.`);
        if (r.date) { const m = problem(U.toISO(r.date)); if (m) return m; }
        return "";
      }
      const msg = bad(rs, "시작일") || bad(re, "종료일");
      if (msg) {
        const had = value.start || value.end;
        value = { start: "", end: "" };
        hiddenS.value = ""; hiddenE.value = ""; clearBtn.hidden = true;
        setError(msg);
        if (had) emit();
        return;
      }
      const s = rs.date ? U.toISO(rs.date) : "", e = re.date ? U.toISO(re.date) : "";
      setValue(s, e, true);
      if (!s && !e && touched && (startIn.required || d.required !== undefined)) setError("기간을 입력해 주세요.");
      else if ((s && !e) || (!s && e)) setError("");
    }

    /* ── 달력 ── */
    let wide = false;
    function wantWide() { return window.innerWidth >= U.breakpoint("lg"); }
    function layout() {
      wide = wantWide();
      pop.setAttribute("data-layout", wide ? "wide" : "narrow");
      cal.setOptions({ months: wide ? 2 : 1 });
      U.microtask(() => { pv.place(); });
    }
    function describePick(st) {
      const msg = status.querySelector("[data-msg]");
      if (!st.start) msg.textContent = "시작일을 고르세요.";
      else if (!st.end) msg.textContent = `${show(st.start)}부터. 종료일을 고르세요.`;
      else msg.textContent = `${show(st.start)} ~ ${show(st.end)} · ${days(st.start, st.end)}일`;
      status.querySelector("[data-hover]").textContent = "";
    }
    function markPresets() {
      if (!presetBox) return;
      [].forEach.call(presetBox.querySelectorAll("[data-preset]"), b => {
        const r = presetRange(b.getAttribute("data-preset"));
        b.disabled = !r;
        b.setAttribute("aria-pressed", r && r[0] === value.start && r[1] === value.end ? "true" : "false");
      });
    }
    function presetRange(key) {
      const r = PRESETS[key].at(U.today(host), d.weekStart === "1" ? 1 : 0);
      let s = U.toISO(r[0]), e = U.toISO(r[1]);
      s = U.clampISO(s, min(), max()); e = U.clampISO(e, min(), max());
      if (s > e) return null;
      /* 범위 밖으로 잘렸는데 그 끝이 통째로 범위 밖이면 쓸 수 없다 */
      if ((min() && U.toISO(r[1]) < min()) || (max() && U.toISO(r[0]) > max())) return null;
      return [s, e];
    }

    const cal = Cherrie.calendar.mount(calEl, {
      mode: "range", months: 1, weekStart: d.weekStart === "1" ? 1 : 0,
      min: min(), max: max(), isDisabled: o.isDisabled,
      onChange(st) {
        describePick(st);
        if (st.complete) {
          setValue(st.start, st.end, true);
          markPresets();
          pv.close(true);
        } else {
          startIn.value = show(st.start); endIn.value = "";
        }
      },
      onHover(iso) {
        const hv = status.querySelector("[data-hover]");
        const r = cal.getRange();
        if (!iso || !r.start || r.end) { hv.textContent = ""; return; }
        const lo = iso < r.start ? iso : r.start, hi = iso < r.start ? r.start : iso;
        hv.textContent = ` → ${show(lo)} ~ ${show(hi)} · ${days(lo, hi)}일`;
      }
    });
    const pv = U.floating(box, pop, {
      field: host,
      get focusEl() { return lastIn; },
      onOpen() {
        openBtn.setAttribute("aria-expanded", "true");
        cal.setOptions({ min: min(), max: max(), isDisabled: o.isDisabled, weekStart: d.weekStart === "1" ? 1 : 0 });
        layout();
        cal.setRange(value.start, value.end);
        cal.reset();
        describePick({ start: "", end: "" });
        markPresets();
        setTimeout(() => { cal.focus(); }, 0);
      },
      onClose() { openBtn.setAttribute("aria-expanded", "false"); render(); }
    });
    function onResize() { if (pv.isOpen() && wantWide() !== wide) layout(); }
    window.addEventListener("resize", onResize);

    /* ── 이벤트 ── */
    function canEdit() { return !isOff(); }
    function onKey(e) {
      if (e.key === "Enter") {
        const before = `${startIn.value}|${endIn.value}`;
        commit();
        if (canEdit() && (`${startIn.value}|${endIn.value}` !== before || startIn.getAttribute("aria-invalid") === "true")) e.preventDefault();
      } else if (e.key === "ArrowDown" && canEdit()) {
        e.preventDefault(); lastIn = e.target; pv.open();
      }
    }
    function onPreset(e) {
      const b = e.target.closest && e.target.closest("[data-preset]");
      if (!b || b.disabled) return;
      const r = presetRange(b.getAttribute("data-preset"));
      if (!r) return;
      setValue(r[0], r[1], true);
      pv.close(true);
    }
    function onFocusIn(e) { touched = true; if (e.target === startIn || e.target === endIn) lastIn = e.target; }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      if (!pv.isOpen() && touched && !value.start && !value.end && !startIn.value.trim() && !endIn.value.trim() && (startIn.required || d.required !== undefined)) setError("기간을 입력해 주세요.");
    }
    function onInput() {
      if (startIn.getAttribute("aria-invalid") !== "true") return;
      const a = U.parseDateText(startIn.value), b = U.parseDateText(endIn.value);
      if (!a.error && !b.error && (!a.date || !problem(U.toISO(a.date))) && (!b.date || !problem(U.toISO(b.date)))) setError("");
    }
    startIn.addEventListener("change", commit); endIn.addEventListener("change", commit);
    startIn.addEventListener("keydown", onKey); endIn.addEventListener("keydown", onKey);
    startIn.addEventListener("input", onInput); endIn.addEventListener("input", onInput);
    clearBtn.addEventListener("click", () => { setValue("", "", true); startIn.focus(); });
    openBtn.addEventListener("click", () => { if (canEdit()) (pv.isOpen() ? pv.close(true) : (lastIn = startIn, pv.open())); });
    pop.addEventListener("click", onPreset);
    host.addEventListener("focusin", onFocusIn);
    host.addEventListener("focusout", onFocusOut);

    function applyState() {
      const off = host.hasAttribute("data-disabled"), ro = host.hasAttribute("data-readonly");
      startIn.disabled = endIn.disabled = off;
      startIn.readOnly = endIn.readOnly = ro;
      openBtn.disabled = off || ro; clearBtn.disabled = off || ro;
      box.toggleAttribute("data-disabled", off); box.toggleAttribute("data-readonly", ro);
      clearBtn.hidden = !(value.start || value.end) || off || ro;
      if ((off || ro) && pv.isOpen()) pv.close(false);
    }
    const mo = new MutationObserver(applyState);
    mo.observe(host, { attributes: true, attributeFilter: ["data-disabled", "data-readonly"] });

    const s0 = U.parseDateText(d.start || ""), e0 = U.parseDateText(d.end || "");
    let si = s0.date ? U.toISO(s0.date) : "", ei = e0.date ? U.toISO(e0.date) : "";
    if (si && ei && ei < si) { const tt = si; si = ei; ei = tt; }
    value = { start: si, end: ei };
    render();
    const was = kept.get(host);
    kept.delete(host);
    if (was) {
      // 잘못 친 글자는 값이 되지 못해 data-* 로 넘어오지 않는다. 친 글자와 오류 문장을 그대로 되살린다
      startIn.value = was.startText; endIn.value = was.endText;
      if (was.error) setError(was.error);
    }
    applyState();

    const api = {
      el: host,
      getValue() { return { start: value.start, end: value.end }; },
      setValue(s, e) { setValue(U.parseISO(s) ? s : "", U.parseISO(e) ? e : "", false); },
      setOptions(patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; }
        if ("isDisabled" in patch) o.isDisabled = patch.isDisabled;
        if ("format" in patch) d.format = patch.format;
        render();
      },
      open() { if (canEdit()) { lastIn = startIn; pv.open(); } },
      close() { pv.close(false); },
      setDisabled(on) { on ? host.setAttribute("data-disabled", "") : host.removeAttribute("data-disabled"); },
      setReadOnly(on) { on ? host.setAttribute("data-readonly", "") : host.removeAttribute("data-readonly"); },
      validate() { commit(); return !startIn.hasAttribute("aria-invalid"); }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect(); pv.destroy(); cal.destroy();
      window.removeEventListener("resize", onResize);
      host.removeEventListener("focusin", onFocusIn);
      host.removeEventListener("focusout", onFocusOut);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 지은 칸을 걷고 지금 값은 data-start·data-end 로 넘긴다 */
      kept.set(host, { startText: startIn.value, endText: endIn.value, error: errText });
      box.remove(); hiddenS.remove(); hiddenE.remove(); live.remove();
      if (value.start) d.start = value.start; else delete d.start;
      if (value.end) d.end = value.end; else delete d.end;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  Promise.resolve().then(() => { Cherrie.register("date-range-input", setup); });
  Cherrie.dateRangeInput = {
    get,
    open(id) { const a = get(id); a && a.open(); },
    close(id) { const a = get(id); a && a.close(); }
  };
})();
