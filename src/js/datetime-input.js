/* DateTimeInput — 날짜 칸과 시각 칸을 한 칸으로 묶는다. 폼 값은 ISO YYYY-MM-DDTHH:MM (시간대 표시 없음).
   아래에 이 기기의 시간대를 Intl 로 읽어 한 줄로 보인다.
   <div class="cherrie-field cherrie-datetime-input" data-cherrie="datetime-input" data-name="starts-at" data-value="2026-10-17T14:30"
        data-min="2026-10-01" data-max="2026-12-31" data-time-step="30" data-hour12 data-quick="today,tomorrow">
     <span class="cherrie-field__label">회의 시작</span>
   </div>
   명령형: Cherrie.datetimeInput.get(el) → {getValue, setValue, setOptions, setDisabled, setReadOnly}. */
(() => {
  const inst = new WeakMap();
  let U;

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;
    const idBase = U.uid("cherrie-dt");

    const label = host.querySelector(".cherrie-field__label");
    if (label && !label.id) label.id = `${idBase}-l`;

    const row = document.createElement("div");
    row.className = "cherrie-datetime-input__row";
    row.setAttribute("role", "group");
    if (label) row.setAttribute("aria-labelledby", label.id);

    const minDate = (d.min || "").slice(0, 10), maxDate = (d.max || "").slice(0, 10);
    const dv = U.splitDateTime(d.value || "");
    const dateHost = document.createElement("div");
    dateHost.className = "cherrie-field cherrie-date-input";
    dateHost.setAttribute("data-cherrie", "date-input");
    if (dv) dateHost.setAttribute("data-value", dv.date);
    if (minDate) dateHost.setAttribute("data-min", minDate);
    if (maxDate) dateHost.setAttribute("data-max", maxDate);
    if (d.format) dateHost.setAttribute("data-format", d.format);
    if (d.quick) dateHost.setAttribute("data-quick", d.quick);
    if (d.weekStart) dateHost.setAttribute("data-week-start", d.weekStart);
    const dateIn = document.createElement("input");
    dateIn.className = "cherrie-input"; dateIn.setAttribute("aria-label", "날짜"); dateIn.placeholder = d.format === "long" ? "2026년 10월 17일" : "YYYY-MM-DD";
    dateHost.appendChild(dateIn);

    const timeHost = document.createElement("div");
    timeHost.className = "cherrie-field cherrie-time-input";
    timeHost.setAttribute("data-cherrie", "time-input");
    if (dv) timeHost.setAttribute("data-value", dv.time);
    if (d.timeStep) timeHost.setAttribute("data-step", d.timeStep);
    if (d.timeMin) timeHost.setAttribute("data-min", d.timeMin);
    if (d.timeMax) timeHost.setAttribute("data-max", d.timeMax);
    if (d.hour12 !== undefined) timeHost.setAttribute("data-hour12", d.hour12 || "true");
    const timeIn = document.createElement("input");
    timeIn.className = "cherrie-input"; timeIn.setAttribute("aria-label", "시각"); timeIn.placeholder = d.hour12 !== undefined ? "오후 2:30" : "14:30";
    timeHost.appendChild(timeIn);

    row.appendChild(dateHost); row.appendChild(timeHost);

    /* 시간대: 기본은 칸 아래 도움말 줄. 라벨 안 등에 [data-tz-slot] 이 있으면 그 자리에 보조 글자로 넣는다 */
    const slot = host.querySelector("[data-tz-slot]");
    const slotWas = slot && { className: slot.className, id: slot.id, html: slot.innerHTML };
    const tz = slot || document.createElement("p");
    tz.className = slot ? `${slot.className} cherrie-datetime-input__tz-inline`.trim() : "cherrie-field__help cherrie-datetime-input__tz";
    tz.id = tz.id || `${idBase}-tz`;
    tz.innerHTML = slot ? "<span></span>" : '<i class="cherrie-icon cherrie-icon--sm" data-icon="globe-hemisphere-east"></i><span></span>';
    tz.querySelector("span").textContent = `시간대: ${U.timeZoneLabel(d.timezone)}`;
    dateIn.setAttribute("aria-describedby", tz.id); timeIn.setAttribute("aria-describedby", tz.id);

    const hidden = document.createElement("input");
    hidden.type = "hidden"; if (d.name) hidden.name = d.name;

    const anchor = host.querySelector(".cherrie-field__help");
    host.insertBefore(row, anchor || null);
    if (!slot) host.insertBefore(tz, anchor || null);
    host.appendChild(hidden);
    Cherrie.init(row);
    Cherrie.init(tz);

    const dateApi = Cherrie.dateInput.get(dateHost);
    const timeApi = Cherrie.timeInput.get(timeHost);
    let value = "";

    /* 시각 칸에도 날짜 칸과 같은 지우기(×)를 둔다. 글자가 있고 바꿀 수 있을 때만 보인다 */
    const timeBox = timeHost.querySelector(".cherrie-time-input__box");
    const timeClear = U.button("cherrie-datetime-input__clear", "x", "시각 지우기");
    timeClear.hidden = true;
    if (timeBox) { timeBox.insertBefore(timeClear, timeBox.querySelector(".cherrie-time-input__open")); Cherrie.init(timeClear); }
    function syncTimeClear() { timeClear.hidden = !timeIn.value.trim() || timeIn.disabled || timeIn.readOnly; }
    function onTimeClear() { timeApi.setValue(""); timeIn.value = ""; syncTimeClear(); combine(); timeIn.focus(); }
    timeClear.addEventListener("click", onTimeClear);
    timeIn.addEventListener("input", syncTimeClear);

    /* 오류 테두리는 문제가 있는 칸에만 건다: which 가 "date"·"time" 이면 그 칸, 없으면 두 칸 */
    function setError(msg, which) {
      const all = [dateIn, timeIn];
      const bad = !msg || !which ? all : which === "date" ? [dateIn] : [timeIn];
      U.showError(host, bad, msg, row);
      if (msg) all.filter(i => !bad.includes(i)).forEach(i => { i.removeAttribute("aria-invalid"); i.setCustomValidity(""); });
    }
    function show(iso) {
      const p = U.splitDateTime(iso);
      if (!p) return U.format(U.parseISO(iso.slice(0, 10)), d.format === "long" ? "long" : "iso");
      return `${U.format(U.parseISO(p.date), d.format === "long" ? "long" : "iso")} ${U.formatTime(U.parseHHMM(p.time), d.hour12 !== undefined)}`;
    }
    /* 범위 밖이면 { msg, which }. 날짜가 경계일과 같으면 시각이, 아니면 날짜가 문제다 */
    function problem(v) {
      const lo = d.min && d.min.length > 10 ? d.min : "", hi = d.max && d.max.length > 10 ? d.max : "";
      const day = v.slice(0, 10);
      if (lo && v < lo) return { msg: `${show(lo)} 이후로 고를 수 있습니다.`, which: day === lo.slice(0, 10) ? "time" : "date" };
      if (hi && v > hi) return { msg: `${show(hi)} 이전으로 고를 수 있습니다.`, which: day === hi.slice(0, 10) ? "time" : "date" };
      return null;
    }
    function combine() {
      const dvv = dateApi.getValue(), tvv = timeApi.getValue();
      let v = dvv && tvv ? `${dvv}T${tvv}` : "";
      syncTimeClear();
      const bad = v ? problem(v) : null;
      if (bad) { v = ""; setError(bad.msg, bad.which); } else if (host.querySelector(":scope > .cherrie-field__error:not([hidden])")) setError("");
      hidden.value = v;
      if (v !== value) {
        value = v;
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        host.dispatchEvent(new CustomEvent("cherrie-datetime-input:change", { bubbles: true, detail: { value: v } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("datetime-input:change", { bubbles: true, detail: { value: v } }));
      }
    }
    function onChild(e) { if (e.target !== host) combine(); }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      const a = !!dateApi.getValue(), b = !!timeApi.getValue();
      if (d.required !== undefined && (a !== b) ) setError(a ? "시각을 입력해 주세요." : "날짜를 입력해 주세요.", a ? "time" : "date");
    }
    host.addEventListener("cherrie-date-input:change", onChild);
    host.addEventListener("cherrie-time-input:change", onChild);
    host.addEventListener("focusout", onFocusOut);

    function applyState() {
      const off = host.hasAttribute("data-disabled"), ro = host.hasAttribute("data-readonly");
      dateApi.setDisabled(off); timeApi.setDisabled(off);
      dateApi.setReadOnly(ro); timeApi.setReadOnly(ro);
      syncTimeClear();
    }
    const mo = new MutationObserver(applyState);
    mo.observe(host, { attributes: true, attributeFilter: ["data-disabled", "data-readonly"] });
    applyState();
    combine();

    const api = {
      el: host,
      getValue() { return value; },
      setValue(iso) {
        const p = U.splitDateTime(iso);
        dateApi.setValue(p ? p.date : ""); timeApi.setValue(p ? p.time : "");
        combine();
      },
      setOptions(patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; dateApi.setOptions({ min: (patch.min || "").slice(0, 10) }); }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; dateApi.setOptions({ max: (patch.max || "").slice(0, 10) }); }
        if ("isDisabled" in patch) dateApi.setOptions({ isDisabled: patch.isDisabled });
        const t = {};
        if ("timeMin" in patch) t.min = patch.timeMin;
        if ("timeMax" in patch) t.max = patch.timeMax;
        if ("timeStep" in patch) t.step = patch.timeStep;
        if (Object.keys(t).length) timeApi.setOptions(t);
      },
      setDisabled(on) { on ? host.setAttribute("data-disabled", "") : host.removeAttribute("data-disabled"); },
      setReadOnly(on) { on ? host.setAttribute("data-readonly", "") : host.removeAttribute("data-readonly"); },
      validate() { const a = dateApi.validate(), b = timeApi.validate(); return a && b; }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect();
      host.removeEventListener("cherrie-date-input:change", onChild);
      host.removeEventListener("cherrie-time-input:change", onChild);
      host.removeEventListener("focusout", onFocusOut);
      timeClear.removeEventListener("click", onTimeClear);
      timeIn.removeEventListener("input", syncTimeClear);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 지은 칸을 걷고 지금 값은 data-value 로 넘긴다 */
      row.remove(); hidden.remove();
      if (slotWas) { slot.className = slotWas.className; slot.innerHTML = slotWas.html; if (slotWas.id) slot.id = slotWas.id; else slot.removeAttribute("id"); }
      else tz.remove();
      if (value) d.value = value; else delete d.value;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  Promise.resolve().then(() => { Cherrie.register("datetime-input", setup); });
  Cherrie.datetimeInput = { get };
})();
