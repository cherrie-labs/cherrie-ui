/* date-util — 날짜·시각 컴포넌트(Calendar·DateInput·DateRangeInput·TimeInput·DateTimeInput)의 공통 계산.
   외부 라이브러리 없이 Date 와 Intl 만 쓴다. 모든 날짜는 사용자 기기의 시간대 기준 「벽시계 날짜」다.
   문자열 꼴: 날짜 YYYY-MM-DD, 시각 HH:MM, 날짜+시각 YYYY-MM-DDTHH:MM (시간대 표시 없음). */
(() => {
  function pad(n, w) {
    let s = String(n);
    while (s.length < (w || 2)) s = `0${s}`;
    return s;
  }

  /* ── 날짜 ── */
  function make(y, m, d) { return new Date(y, m, d); }
  function valid(y, mo, d) {
    if (y < 1000 || y > 9999) return null;
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return dt;
  }
  function toISO(d) { return `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function parseISO(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s == null ? "" : s).trim());
    return m ? valid(+m[1], +m[2], +m[3]) : null;
  }
  /* 오늘. 기준 시각(Armatura.config({now}) · <html data-ui-now>)을 따르고, el 을 주면 그 요소나 조상의
     data-today="YYYY-MM-DD" 가 먼저다. 설정이 없으면 기기의 실제 시계다. */
  function today(el) {
    const host = el && el.closest ? el.closest("[data-today]") : null;
    const own = host && parseISO(host.getAttribute("data-today"));
    if (own) return own;
    const n = Armatura.now();
    return make(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function addDays(d, n) { return make(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
  /* 같은 날짜를 유지하되 그 달에 없으면 말일로 줄인다(1월 31일 + 1달 = 2월 28일). */
  function addMonths(d, n) {
    const t = d.getMonth() + n;
    const y = d.getFullYear() + Math.floor(t / 12);
    const m = ((t % 12) + 12) % 12;
    return make(y, m, Math.min(d.getDate(), daysInMonth(y, m)));
  }
  function startOfWeek(d, weekStart) { return addDays(d, -((d.getDay() - weekStart + 7) % 7)); }
  function endOfWeek(d, weekStart) { return addDays(startOfWeek(d, weekStart), 6); }
  function startOfMonth(d) { return make(d.getFullYear(), d.getMonth(), 1); }
  function endOfMonth(d) { return make(d.getFullYear(), d.getMonth() + 1, 0); }

  let WEEKDAY_SHORT = null, WEEKDAY_LONG = null, FULL_FMT = null;
  function weekdayNames() {
    if (WEEKDAY_SHORT) return;
    const s = new Intl.DateTimeFormat("ko-KR", { weekday: "short" });
    const l = new Intl.DateTimeFormat("ko-KR", { weekday: "long" });
    WEEKDAY_SHORT = []; WEEKDAY_LONG = [];
    for (let i = 0; i < 7; i++) {
      const d = make(2026, 9, 18 + i); /* 2026-10-18 은 일요일 */
      WEEKDAY_SHORT.push(s.format(d));
      WEEKDAY_LONG.push(l.format(d));
    }
    FULL_FMT = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" });
  }
  function weekdayShort(i) { weekdayNames(); return WEEKDAY_SHORT[i]; }
  function weekdayLong(i) { weekdayNames(); return WEEKDAY_LONG[i]; }
  /* 화면 낭독기용 전체 이름: 2026년 10월 17일 토요일 */
  function fullName(d) { weekdayNames(); return FULL_FMT.format(d); }

  /* 화면에 보이는 꼴. iso = 2026-10-17, long = 2026년 10월 17일 (토). 제품 안에서 한 꼴만 쓴다. */
  function format(d, kind) {
    if (kind === "long") return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${weekdayShort(d.getDay())})`;
    return toISO(d);
  }

  /* 직접 입력한 글자를 날짜로 읽는다. 2026-10-17 · 2026. 10. 17. · 2026/10/17 · 20261017 · 2026년 10월 17일.
     돌려주는 값: {empty:true} | {date} | {error:"format"|"invalid"} */
  function parseDateText(text) {
    const t = String(text == null ? "" : text).trim();
    if (!t) return { empty: true };
    const m = /^(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D*$/.exec(t) || /^(\d{4})(\d{2})(\d{2})$/.exec(t);
    if (!m) return { error: "format" };
    const d = valid(+m[1], +m[2], +m[3]);
    return d ? { date: d } : { error: "invalid" };
  }

  /* ── 시각 ── */
  function toHHMM(h, m) { return `${pad(h)}:${pad(m)}`; }
  function parseHHMM(s) {
    const m = /^(\d{2}):(\d{2})$/.exec(String(s == null ? "" : s).trim());
    if (!m || +m[1] > 23 || +m[2] > 59) return null;
    return { h: +m[1], m: +m[2] };
  }
  /* 24시간 14:30, 12시간 오후 2:30 */
  function formatTime(t, hour12) {
    if (!hour12) return toHHMM(t.h, t.m);
    const h = t.h % 12 === 0 ? 12 : t.h % 12;
    return `${(t.h < 12 ? "오전 " : "오후 ") + h}:${pad(t.m)}`;
  }
  /* 14:30 · 1430 · 14 · 2:30 · 오후 2:30 · 오후 2시 30분 · 2:30 PM · 14시 30분 을 읽는다.
     돌려주는 값: {empty:true} | {h,m} | {error:"format"|"invalid"} */
  function parseTimeText(text) {
    let t = String(text == null ? "" : text).trim().toLowerCase();
    if (!t) return { empty: true };
    let mer = null;
    if (/(오전|a\.?m\.?)/.test(t)) mer = "am";
    else if (/(오후|p\.?m\.?)/.test(t)) mer = "pm";
    t = t.replace(/오전|오후|a\.?m\.?|p\.?m\.?/g, "").trim();
    let h, mi, m;
    if ((m = /^(\d{1,2})\s*(?:[:.]\s*(\d{1,2})|시\s*(?:(\d{1,2})\s*분?)?)?\s*$/.exec(t))) {
      h = +m[1]; mi = m[2] != null ? +m[2] : (m[3] != null ? +m[3] : 0);
    } else if ((m = /^(\d{1,2})(\d{2})$/.exec(t))) {
      h = +m[1]; mi = +m[2];
    } else return { error: "format" };
    if (mi > 59) return { error: "invalid" };
    if (mer) {
      if (h < 1 || h > 12) return { error: "invalid" };
      if (mer === "pm" && h < 12) h += 12;
      if (mer === "am" && h === 12) h = 0;
    } else if (h > 23) return { error: "invalid" };
    return { h, m: mi };
  }

  /* ── 날짜+시각 ── */
  function splitDateTime(s) {
    const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(String(s == null ? "" : s).trim());
    return m ? { date: m[1], time: m[2] } : null;
  }

  /* ── 시간대 이름 ──
     Intl 이 주는 긴 이름(대한민국 표준시)이 제품 용어와 다른 두 곳만 이름표를 고친다. 나머지는 Intl 그대로다. */
  const ZONE_LABEL = { "Asia/Seoul": ["한국 표준시", "KST"], "Asia/Tokyo": ["일본 표준시", "JST"] };
  function timeZoneLabel(zone) {
    let id;
    try { id = zone || Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { id = "UTC"; }
    if (ZONE_LABEL[id]) return `${ZONE_LABEL[id][0]}(${ZONE_LABEL[id][1]})`;
    try {
      const now = new Date();
      const long = new Intl.DateTimeFormat("ko-KR", { timeZone: id, timeZoneName: "long" }).formatToParts(now).filter(p => p.type === "timeZoneName")[0];
      const off = new Intl.DateTimeFormat("en-US", { timeZone: id, timeZoneName: "shortOffset" }).formatToParts(now).filter(p => p.type === "timeZoneName")[0];
      const o = off ? off.value.replace("GMT", "UTC") : "";
      return (long ? long.value : id) + (o ? `(${o})` : "");
    } catch (e) { return id; }
  }

  /* ── 어림 ── */
  function clampISO(iso, min, max) {
    if (min && iso < min) return min;
    if (max && iso > max) return max;
    return iso;
  }
  let seq = 0;
  function uid(prefix) { return `${prefix || "ui-date"}-${++seq}`; }

  /* 오류 문장 칸. field.js 와 같은 모양(ui-field__error)을 쓰고, 입력 칸에 aria-describedby 로 잇는다. */
  function errorBox(field, input) {
    let box = field.querySelector(":scope > .ui-field__error");
    if (!box) {
      box = document.createElement("div");
      box.className = "ui-field__error";
      box.id = uid("ui-date-err");
      box.hidden = true;
      const icon = document.createElement("i");
      icon.className = "ui-icon"; icon.setAttribute("data-icon", "warning-circle");
      box.appendChild(icon);
      box.appendChild(document.createElement("span"));
      field.appendChild(box);
      Armatura.init(box);
    } else if (!box.id) box.id = uid("ui-date-err");
    Armatura.fieldError.place(box, field);
    return box;
  }
  function describe(input, id, on) {
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    const at = ids.indexOf(id);
    if (on && at < 0) ids.push(id);
    if (!on && at >= 0) ids.splice(at, 1);
    if (ids.length) input.setAttribute("aria-describedby", ids.join(" ")); else input.removeAttribute("aria-describedby");
  }
  /* 오류를 보이거나(message 가 글자) 지운다. shakeEl 은 흔들릴 칸. inputs 는 aria-invalid 를 거는 칸들.
     같은 문장을 입력 칸의 setCustomValidity 에도 걸어, FieldValidate 가 제출 때 이 오류를 알아본다. */
  function showError(field, inputs, message, shakeEl) {
    inputs = [].concat(inputs);
    const box = errorBox(field, inputs[0]);
    if (message) {
      box.querySelector("span").textContent = message;
      const was = !box.hidden;
      box.hidden = false;
      inputs.forEach(i => { i.setAttribute("aria-invalid", "true"); i.setCustomValidity(message); describe(i, box.id, true); });
      if (shakeEl && !was) Armatura.motion.replay(shakeEl, "ui-shake");
    } else {
      box.hidden = true;
      inputs.forEach(i => { i.removeAttribute("aria-invalid"); i.setCustomValidity(""); describe(i, box.id, false); });
    }
  }

  /* ── 떠 있는 상자 ──
     host(위치 기준이 되는 position:relative 상자) 안의 pop 을 연다. 아래에 자리가 없고 위가 넓으면 위로,
     오른쪽이 잘리면 오른쪽 끝에 맞추고, 그래도 왼쪽이 잘리면 화면 안으로 민다.
     opts: {focusEl: 닫을 때 포커스를 돌려줄 요소, onOpen, onClose} */
  function floating(host, pop, opts) {
    opts ??= {};
    let isOpen = false;
    const field = opts.field || host;

    function place() {
      pop.classList.remove("ui-popover--top", "ui-popover--end");
      pop.style.left = ""; pop.style.right = "";
      const a = host.getBoundingClientRect();
      let p = pop.getBoundingClientRect();
      const vw = document.documentElement.clientWidth, vh = window.innerHeight;
      if (p.height + 16 > vh - a.bottom && a.top > vh - a.bottom) pop.classList.add("ui-popover--top");
      if (p.right > vw - 8) {
        pop.classList.add("ui-popover--end");
        p = pop.getBoundingClientRect();
        if (p.left < 8) {
          pop.classList.remove("ui-popover--end");
          pop.style.left = `${8 - a.left}px`;
        }
      }
    }
    function onDown(e) { if (!field.contains(e.target)) close(false); }
    function onKey(e) {
      if (e.key === "Escape" && isOpen) { e.stopPropagation(); e.preventDefault(); close(true); }
    }
    function onOut(e) {
      const to = e.relatedTarget;
      if (isOpen && to && !field.contains(to)) close(false);
    }
    function open() {
      if (isOpen) return;
      isOpen = true;
      pop.removeAttribute("data-state");
      pop.hidden = false;
      opts.onOpen && opts.onOpen();
      place();
      document.addEventListener("pointerdown", onDown, true);
      window.addEventListener("resize", place);
      field.addEventListener("keydown", onKey);
      field.addEventListener("focusout", onOut);
    }
    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      document.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("resize", place);
      field.removeEventListener("keydown", onKey);
      field.removeEventListener("focusout", onOut);
      Armatura.motion.leave(pop, () => { if (!isOpen) pop.hidden = true; });
      opts.onClose && opts.onClose();
      if (returnFocus && opts.focusEl) opts.focusEl.focus();
    }
    function destroy() {
      document.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("resize", place);
      field.removeEventListener("keydown", onKey);
      field.removeEventListener("focusout", onOut);
    }
    return { open, close, place, destroy, isOpen() { return isOpen; } };
  }

  /* 칸 틀을 만든다: 입력 칸을 .ui-date-box 로 감싸고 단추를 붙인다. */
  function button(cls, icon, label) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm ${cls}`;
    b.setAttribute("aria-label", label);
    const i = document.createElement("i");
    i.className = "ui-icon"; i.setAttribute("data-icon", icon);
    b.appendChild(i);
    return b;
  }

  function breakpoint(name) {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--bp-${name}`));
    return v > 0 ? v : 768;
  }
  function microtask(fn) { Promise.resolve().then(fn); }

  Armatura.dateUtil = {
    pad, toISO, parseISO, today, addDays, addMonths,
    daysInMonth, startOfWeek, endOfWeek, startOfMonth, endOfMonth,
    weekdayShort, weekdayLong, fullName, format, parseDateText,
    toHHMM, parseHHMM, formatTime, parseTimeText, splitDateTime,
    timeZoneLabel, clampISO, uid, showError, floating, button,
    breakpoint, microtask
  };
})();
