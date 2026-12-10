/* Calendar — 달력(WAI-ARIA grid).
   <div class="cherrie-calendar" data-cherrie="calendar" data-value="2026-10-17"></div>
   data-value · data-min · data-max (YYYY-MM-DD) · data-mode="single|range" · data-start/data-end(범위) · data-week-start="0|1"
   data-months="1|2" · data-disable-weekends · data-name(숨은 입력 이름) · data-name-start/data-name-end(범위)
   data-month="YYYY-MM"(값이 없을 때 처음 보이는 달. 없으면 이번 달)
   data-today="YYYY-MM-DD"(「오늘」 표시의 기준일. 없으면 Cherrie.config({now}) · <html data-cherrie-now>, 그것도 없으면 기기 시계)
   data-marks='{"2026-12-05":3}' · data-mark-label="일정 {n}건"(날마다 점·개수 표시와 낭독 문구)
   명령형: Cherrie.calendar.mount(el, opts) → 제어기. DateInput·DateRangeInput 이 이것을 쓴다.
          Cherrie.calendar.mark(el, { "2026-12-05": 3 }, { label: "일정 {n}건" }) → 날마다 표시. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // data-cherrie 달력이 문서에서 빠질 때의 상태(snapshot). 다시 붙으면 이어받는다
  let seq = 0;
  let U;

  function mount(el, userOpts) {
    U = Cherrie.dateUtil;
    const o = {
      mode: "single", weekStart: 0, months: 1, min: "", max: "", isDisabled: null,
      value: "", start: "", end: "", name: "", nameStart: "", nameEnd: "",
      onChange: null, onHover: null, onView: null, marks: null, markLabel: "", month: ""
    };
    Object.keys(userOpts || {}).forEach(k => { if (userOpts[k] !== undefined) o[k] = userOpts[k]; });

    const uid = `cherrie-cal-${++seq}`;
    const todayISO = U.toISO(U.today(el));
    const st = {
      mode: "days",                 /* days | months | years */
      value: o.value || "",         /* 단일 선택 */
      start: o.start || "", end: o.end || "",
      hover: "",
      focus: "",                    /* 포커스를 받는 날(ISO) */
      vy: 0, vm: 0,                 /* 보이는 첫 달 */
      py: 0,                        /* 달 고르기 보기의 연도 */
      ys: 0                         /* 연 고르기 보기의 첫 연도 */
    };

    /* ── 뼈대 ── */
    el.classList.add("cherrie-calendar");
    el.innerHTML =
      '<div class="cherrie-calendar__head">' +
        '<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--prev"><i class="cherrie-icon" data-icon="caret-left"></i></button>' +
        '<button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-calendar__title" data-i="0" aria-live="polite"></button>' +
        '<button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-calendar__title" data-i="1" aria-live="polite"></button>' +
        '<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--next"><i class="cherrie-icon" data-icon="caret-right"></i></button>' +
      '</div>' +
      '<div class="cherrie-calendar__body"><div class="cherrie-calendar__panes"></div></div>';
    Cherrie.init(el.querySelector(".cherrie-calendar__head"));
    const head = el.querySelector(".cherrie-calendar__head");
    const prevBtn = el.querySelector(".cherrie-calendar__nav--prev");
    const nextBtn = el.querySelector(".cherrie-calendar__nav--next");
    const titles = [].slice.call(el.querySelectorAll(".cherrie-calendar__title"));
    const body = el.querySelector(".cherrie-calendar__body");
    const panes = el.querySelector(".cherrie-calendar__panes");
    let hiddenA = null, hiddenB = null;
    let marks = {};

    /* ── 날짜 판정 ── */
    function disabledISO(iso) {
      if ((o.min && iso < o.min) || (o.max && iso > o.max)) return true;
      return !!(o.isDisabled && o.isDisabled(U.parseISO(iso), iso));
    }
    function isRange() { return o.mode === "range"; }
    function viewFirst() { return new Date(st.vy, st.vm, 1); }
    function inView(d) {
      const idx = (d.getFullYear() - st.vy) * 12 + d.getMonth() - st.vm;
      return idx >= 0 && idx < o.months;
    }
    function setView(d) { st.vy = d.getFullYear(); st.vm = d.getMonth(); }
    function clampFocus(d) {
      const iso = U.toISO(d);
      const c = U.clampISO(iso, o.min, o.max);
      return c === iso ? d : U.parseISO(c);
    }
    function initFocus() {
      const base = st.value || st.start || (st.focus) || (o.month ? `${o.month}-01` : todayISO);
      const raw = U.parseISO(base) || U.today(el);
      let d = clampFocus(raw);
      /* 시작 날이 꺼져 있으면 가까운 앞날 중 고를 수 있는 날로. 62일 안에 없으면 처음 날(이번 달)에 둔다 */
      let found = !disabledISO(U.toISO(d));
      for (let i = 0; i < 62 && !found; i++) {
        const nx = U.addDays(d, 1);
        if (o.max && U.toISO(nx) > o.max) break;
        d = nx;
        found = !disabledISO(U.toISO(d));
      }
      if (!found) d = raw; /* 고를 수 있는 날이 없으면 마지막 달이 아니라 이번 달(data-month)을 보인다 */
      st.focus = U.toISO(d);
      setView(d);
    }

    /* ── 그리기 ── */
    function daysHTML(y, m, paneIdx) {
      const first = new Date(y, m, 1);
      const from = U.startOfWeek(first, o.weekStart);
      let h = `<div class="cherrie-calendar__pane"><table class="cherrie-calendar__grid" role="grid" aria-labelledby="${uid}-t${paneIdx}" data-pane-month="${y}-${U.pad(m + 1)}"><thead><tr>`;
      for (let i = 0; i < 7; i++) {
        const wd = (o.weekStart + i) % 7;
        h += `<th scope="col" abbr="${U.weekdayLong(wd)}">${U.weekdayShort(wd)}</th>`;
      }
      h += '</tr></thead><tbody>';
      for (let r = 0; r < 6; r++) {
        h += '<tr>';
        for (let c = 0; c < 7; c++) {
          const d = U.addDays(from, r * 7 + c);
          const iso = U.toISO(d);
          h += `<td role="gridcell" data-date="${iso}"${d.getMonth() !== m ? ' data-outside' : ''}><button type="button" class="cherrie-calendar__day" tabindex="-1" data-date="${iso}" aria-label="${U.fullName(d)}">${d.getDate()}</button></td>`;
        }
        h += '</tr>';
      }
      return `${h}</tbody></table></div>`;
    }
    function monthsHTML() {
      let h = `<div class="cherrie-calendar__picker" role="group" aria-label="${st.py}년의 월">`;
      for (let m = 0; m < 12; m++) {
        const dis = o.max && `${st.py}-${U.pad(m + 1)}` > o.max.slice(0, 7) || o.min && `${st.py}-${U.pad(m + 1)}` < o.min.slice(0, 7);
        h += `<button type="button" class="cherrie-calendar__pick" data-month="${m}"${st.py === st.vy && m === st.vm ? ' aria-pressed="true"' : ' aria-pressed="false"'}${`${st.py}-${U.pad(m + 1)}` === todayISO.slice(0, 7) ? ' aria-current="date"' : ''}${dis ? ' aria-disabled="true"' : ''}>${m + 1}월</button>`;
      }
      return `${h}</div>`;
    }
    function yearsHTML() {
      let h = '<div class="cherrie-calendar__picker" role="group" aria-label="연도">';
      for (let i = 0; i < 12; i++) {
        const y = st.ys + i;
        const dis = o.max && y > +o.max.slice(0, 4) || o.min && y < +o.min.slice(0, 4);
        h += `<button type="button" class="cherrie-calendar__pick" data-year="${y}"${y === st.vy ? ' aria-pressed="true"' : ' aria-pressed="false"'}${y === +todayISO.slice(0, 4) ? ' aria-current="date"' : ''}${dis ? ' aria-disabled="true"' : ''}>${y}년</button>`;
      }
      return `${h}</div>`;
    }

    function renderHead() {
      el.setAttribute("data-view", st.mode); // 보는 판(날·달·연). 선택 방식 data-mode(single·range)와 겹치지 않게 이름을 따로 둔다
      el.setAttribute("data-months", String(o.months));
      const n = st.mode === "days" ? o.months : 1;
      titles.forEach((t, i) => {
        t.hidden = i >= n;
        t.id = `${uid}-t${i}`;
        if (i >= n) return;
        if (st.mode === "days") {
          const d = new Date(st.vy, st.vm + i, 1);
          t.textContent = `${d.getFullYear()}년 ${d.getMonth() + 1}월`;
          t.setAttribute("aria-label", `연·월 고르기, 현재 ${d.getFullYear()}년 ${d.getMonth() + 1}월`);
          t.setAttribute("aria-expanded", "false");
        } else if (st.mode === "months") {
          t.textContent = `${st.py}년`;
          t.setAttribute("aria-label", `연도 고르기, 현재 ${st.py}년`);
          t.setAttribute("aria-expanded", "true");
        } else {
          t.textContent = `${st.ys}년 – ${st.ys + 11}년`;
          t.setAttribute("aria-label", "달력으로 돌아가기");
          t.setAttribute("aria-expanded", "true");
        }
      });
      const unit = st.mode === "days" ? "달" : st.mode === "months" ? "해" : "12년";
      prevBtn.setAttribute("aria-label", `이전 ${unit}`);
      nextBtn.setAttribute("aria-label", `다음 ${unit}`);
      let pm, nm;
      if (st.mode === "days") {
        pm = o.min && U.toISO(viewFirst()).slice(0, 7) <= o.min.slice(0, 7);
        nm = o.max && U.toISO(new Date(st.vy, st.vm + o.months - 1, 1)).slice(0, 7) >= o.max.slice(0, 7);
      } else if (st.mode === "months") {
        pm = o.min && st.py <= +o.min.slice(0, 4);
        nm = o.max && st.py >= +o.max.slice(0, 4);
      } else {
        pm = o.min && st.ys <= +o.min.slice(0, 4);
        nm = o.max && st.ys + 11 >= +o.max.slice(0, 4);
      }
      prevBtn.disabled = !!pm;
      nextBtn.disabled = !!nm;
    }

    /* dir: "next" | "prev" | "none" | null(움직임 없음). 바뀐 쪽에서 들어오고 이전 쪽은 반대로 나간다. */
    function renderBody(dir) {
      let ghost = null;
      if (dir && dir !== "none" && panes.firstChild && !Cherrie.motion.reduced()) {
        ghost = document.createElement("div");
        ghost.className = "cherrie-calendar__ghost";
        ghost.setAttribute("aria-hidden", "true");
        ghost.setAttribute("data-dir", dir);
        ghost.innerHTML = panes.innerHTML;
        [].forEach.call(ghost.querySelectorAll("[tabindex],[id],[aria-labelledby]"), n => {
          n.removeAttribute("id"); n.removeAttribute("aria-labelledby"); n.setAttribute("tabindex", "-1");
        });
        ghost.inert = true;
      }
      if (st.mode === "days") {
        let h = "";
        for (let i = 0; i < o.months; i++) {
          const d = new Date(st.vy, st.vm + i, 1);
          h += daysHTML(d.getFullYear(), d.getMonth(), i);
        }
        panes.innerHTML = h;
      } else {
        panes.innerHTML = st.mode === "months" ? monthsHTML() : yearsHTML();
      }
      renderHead();
      refresh();
      if (dir) {
        panes.setAttribute("data-dir", dir);
        if (!Cherrie.motion.reduced()) Cherrie.motion.replay(panes, "cherrie-calendar__enter");
      }
      if (ghost) {
        body.appendChild(ghost);
        const gone = () => { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); };
        ghost.addEventListener("animationend", gone);
        setTimeout(gone, 600);
      }
    }

    function rangeKind(iso) {
      const s = st.start;
      let e = st.end;
      let preview = false;
      if (!s) return null;
      if (!e) {
        if (!st.hover) return iso === s ? { kind: "single" } : null;
        e = st.hover; preview = true;
      }
      const lo = s < e ? s : e, hi = s < e ? e : s;
      if (iso < lo || iso > hi) return null;
      const kind = lo === hi ? "single" : iso === lo ? "start" : iso === hi ? "end" : "middle";
      return { kind, preview: preview && iso !== s };
    }

    function refresh() {
      if (st.mode !== "days") return;
      const cells = panes.querySelectorAll("td[data-date]");

      for (const td of cells) {
        const btn = td.firstChild, iso = td.getAttribute("data-date");
        /* 다른 달 날짜 표시는 그릴 때뿐 아니라 갱신 때마다 표의 달(data-pane-month)과 견줘 다시 붙인다 */
        const paneMonth = td.closest("table")?.getAttribute("data-pane-month");
        if (paneMonth) iso.slice(0, 7) !== paneMonth ? td.setAttribute("data-outside", "") : td.removeAttribute("data-outside");
        let sel = false, kind = null, pv = false;
        if (isRange()) {
          const rk = rangeKind(iso);
          if (rk) { kind = rk.kind; pv = !!rk.preview; sel = kind !== "middle" && !pv; }
        } else sel = iso === st.value;
        const ariaSel = isRange() ? !!(kind && !pv) : sel;
        td.setAttribute("aria-selected", ariaSel ? "true" : "false");
        sel ? td.setAttribute("data-selected", "") : td.removeAttribute("data-selected");
        kind ? td.setAttribute("data-range", kind) : td.removeAttribute("data-range");
        pv ? td.setAttribute("data-preview", "") : td.removeAttribute("data-preview");
        const dis = disabledISO(iso);
        dis ? btn.setAttribute("aria-disabled", "true") : btn.removeAttribute("aria-disabled");
        iso === todayISO ? btn.setAttribute("aria-current", "date") : btn.removeAttribute("aria-current");
        markCell(td, btn, iso);
        btn.setAttribute("tabindex", iso === st.focus && !td.hasAttribute("data-outside") ? "0" : "-1");
      }

      /* 포커스 날이 이 화면에 없으면(2달 보기의 바깥 날 등) 첫 날이 받는다 */
      if (!panes.querySelector('.cherrie-calendar__day[tabindex="0"]')) {
        const first = panes.querySelector("td:not([data-outside]) .cherrie-calendar__day:not([aria-disabled])") || panes.querySelector(".cherrie-calendar__day");
        if (first) first.setAttribute("tabindex", "0");
      }
    }

    /* ── 날마다 표시 ── */
    function markCount(v) {
      if (v && typeof v === "object") v = v.count;
      if (v === true) return 1;
      v = Number(v);
      return v > 0 ? Math.floor(v) : 0;
    }
    function markText(iso) {
      const v = marks[iso], n = markCount(v);
      if (!n) return "";
      if (v && typeof v === "object" && v.label) return String(v.label).replace("{n}", n);
      if (v === true) return o.markLabel ? o.markLabel.replace("{n}", 1) : "표시 있음";
      return (o.markLabel || "{n}건").replace("{n}", n);
    }
    function markCell(td, btn, iso) {
      const n = markCount(marks[iso]);
      const base = btn.getAttribute("data-label") || btn.getAttribute("aria-label");
      if (!btn.hasAttribute("data-label")) btn.setAttribute("data-label", base);
      if (n) {
        td.setAttribute("data-mark", String(Math.min(n, 3)));
        btn.setAttribute("aria-label", `${base}, ${markText(iso)}`);
      } else {
        td.removeAttribute("data-mark");
        btn.setAttribute("aria-label", base);
      }
    }
    function setMarks(map, opts) {
      marks = {};
      Object.keys(map || {}).forEach(k => { if (U.parseISO(k)) marks[k] = map[k]; });
      if (opts && opts.label !== undefined) o.markLabel = opts.label || "";
      if (st.mode === "days") refresh();
    }

    function focusDay() {
      const b = panes.querySelector('.cherrie-calendar__day[tabindex="0"]');
      if (b) b.focus();
    }
    function focusPick() {
      const b = panes.querySelector('.cherrie-calendar__pick[aria-pressed="true"]') || panes.querySelector(".cherrie-calendar__pick");
      if (b) b.focus();
    }

    /* ── 값 바꾸기 ── */
    function syncHidden() {
      function put(node, name, v) {
        if (!name) { if (node) node.remove(); return null; }
        if (!node) { node = document.createElement("input"); node.type = "hidden"; el.appendChild(node); }
        node.name = name; node.value = v || "";
        return node;
      }
      if (isRange()) {
        hiddenA = put(hiddenA, o.nameStart, st.start);
        hiddenB = put(hiddenB, o.nameEnd, st.end);
      } else hiddenA = put(hiddenA, o.name, st.value);
    }
    function emit(extra) {
      syncHidden();
      const detail = isRange() ? { start: st.start, end: st.end, complete: !!(st.start && st.end) } : { value: st.value };
      if (extra) for (const k in extra) detail[k] = extra[k];
      o.onChange && o.onChange(detail);
      el.dispatchEvent(new CustomEvent("cherrie-calendar:change", { bubbles: true, detail })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ el.dispatchEvent(new CustomEvent("calendar:change", { bubbles: true, detail }));
    }

    function goToMonth(d, dir) {
      setView(d);
      renderBody(dir);
    }
    function choose(iso) {
      if (disabledISO(iso)) return;
      const d = U.parseISO(iso);
      st.focus = iso;
      if (isRange()) {
        if (!st.start || st.end) { st.start = iso; st.end = ""; st.hover = ""; }
        else {
          if (iso < st.start) { st.end = st.start; st.start = iso; } else st.end = iso;
          st.hover = "";
        }
      } else st.value = iso;
      if (!inView(d)) {
        goToMonth(d, iso > U.toISO(new Date(st.vy, st.vm + o.months - 1, 1)) ? "next" : "prev");
      } else refresh();
      focusDay();
      emit();
    }

    function moveFocus(d) {
      d = clampFocus(d);
      const iso = U.toISO(d);
      st.focus = iso;
      if (isRange() && st.start && !st.end) { st.hover = iso; o.onHover && o.onHover(iso); }
      if (!inView(d)) {
        const after = iso > U.toISO(new Date(st.vy, st.vm + o.months, 0));
        const target = after ? new Date(d.getFullYear(), d.getMonth() - (o.months - 1), 1) : new Date(d.getFullYear(), d.getMonth(), 1);
        setView(target);
        renderBody(after ? "next" : "prev");
      } else refresh();
      focusDay();
    }

    function shift(n) {
      if (st.mode === "days") {
        setView(new Date(st.vy, st.vm + n, 1));
        /* 포커스 날도 같은 만큼 옮겨 화면 안에 둔다(없는 날이면 말일) */
        st.focus = U.toISO(clampFocus(U.addMonths(U.parseISO(st.focus) || viewFirst(), n)));
        renderBody(n > 0 ? "next" : "prev");
        o.onView && o.onView({ year: st.vy, month: st.vm + 1 });
      } else if (st.mode === "months") {
        st.py += n; renderBody(n > 0 ? "next" : "prev");
      } else {
        st.ys += n * 12; renderBody(n > 0 ? "next" : "prev");
      }
    }

    function openPicker(paneIdx) {
      if (st.mode === "days") { st.mode = "months"; st.py = new Date(st.vy, st.vm + paneIdx, 1).getFullYear(); renderBody("none"); }
      else if (st.mode === "months") { st.mode = "years"; st.ys = st.py - 4; renderBody("none"); }
      else { st.mode = "days"; renderBody("none"); }
      if (st.mode === "days") focusDay(); else focusPick();
    }
    function backToDays(refocusTitle) {
      st.mode = "days";
      renderBody("none");
      if (refocusTitle) titles[0].focus(); else focusDay();
    }

    /* ── 이벤트 ── */
    function onClick(e) {
      const t = e.target;
      const day = t.closest && t.closest(".cherrie-calendar__day");
      if (day && panes.contains(day)) { choose(day.getAttribute("data-date")); return; }
      const pick = t.closest && t.closest(".cherrie-calendar__pick");
      if (pick && panes.contains(pick)) {
        if (pick.getAttribute("aria-disabled") === "true") return;
        if (pick.hasAttribute("data-month")) {
          const m = +pick.getAttribute("data-month");
          const f = U.parseISO(st.focus) || new Date(st.py, m, 1);
          const nf = clampFocus(new Date(st.py, m, Math.min(f.getDate(), U.daysInMonth(st.py, m))));
          st.focus = U.toISO(nf);
          setView(nf);
          st.mode = "days";
          renderBody("none");
          focusDay();
          o.onView && o.onView({ year: st.vy, month: st.vm + 1 });
        } else {
          st.py = +pick.getAttribute("data-year");
          st.mode = "months";
          renderBody("none");
          focusPick();
        }
        return;
      }
      if (t.closest(".cherrie-calendar__nav--prev")) { shift(-1); return; }
      if (t.closest(".cherrie-calendar__nav--next")) { shift(1); return; }
      const title = t.closest(".cherrie-calendar__title");
      if (title) openPicker(+title.getAttribute("data-i"));
    }

    function onKeyDown(e) {
      const t = e.target;
      if (e.key === "Escape" && st.mode !== "days") { e.stopPropagation(); e.preventDefault(); backToDays(false); return; }
      if (t.closest && t.closest(".cherrie-calendar__pick")) {
        const picks = [].slice.call(panes.querySelectorAll(".cherrie-calendar__pick"));
        const i = picks.indexOf(t.closest(".cherrie-calendar__pick"));
        const cols = o.months === 2 ? 4 : 3;
        let step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
        if (e.key === "Home") step = -i;
        if (e.key === "End") step = picks.length - 1 - i;
        if (step == null) return;
        e.preventDefault();
        const j = Math.max(0, Math.min(picks.length - 1, i + step));
        picks[j].focus();
        return;
      }
      const btn = t.closest && t.closest(".cherrie-calendar__day");
      if (!btn) return;
      const d = U.parseISO(btn.getAttribute("data-date"));
      let n = null;
      switch (e.key) {
        case "ArrowLeft": n = U.addDays(d, -1); break;
        case "ArrowRight": n = U.addDays(d, 1); break;
        case "ArrowUp": n = U.addDays(d, -7); break;
        case "ArrowDown": n = U.addDays(d, 7); break;
        case "PageUp": n = U.addMonths(d, e.shiftKey ? -12 : -1); break;
        case "PageDown": n = U.addMonths(d, e.shiftKey ? 12 : 1); break;
        case "Home": n = U.startOfWeek(d, o.weekStart); break;
        case "End": n = U.endOfWeek(d, o.weekStart); break;
        default: return;
      }
      e.preventDefault();
      moveFocus(n);
    }

    function onOver(e) {
      if (!isRange() || !st.start || st.end) return;
      const b = e.target.closest && e.target.closest(".cherrie-calendar__day");
      const iso = b ? b.getAttribute("data-date") : "";
      if (!iso || iso === st.hover) return;
      st.hover = iso; refresh();
      o.onHover && o.onHover(iso);
    }
    function onLeave() {
      if (!isRange() || !st.hover) return;
      st.hover = ""; refresh();
      o.onHover && o.onHover("");
    }
    function onFocusIn(e) {
      const b = e.target.closest && e.target.closest(".cherrie-calendar__day");
      if (!b) return;
      const iso = b.getAttribute("data-date");
      if (iso !== st.focus) {
        const old = panes.querySelector('.cherrie-calendar__day[tabindex="0"]');
        if (old) old.setAttribute("tabindex", "-1");
        b.setAttribute("tabindex", "0");
        st.focus = iso;
      }
    }

    el.addEventListener("click", onClick);
    el.addEventListener("keydown", onKeyDown);
    body.addEventListener("pointerover", onOver);
    body.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);

    /* ── 제어기 ── */
    function focusStart() {
      const d = U.parseISO(st.focus) || U.today(el);
      if (!inView(d)) { setView(d); renderBody(null); }
      focusDay();
    }
    function reset() {
      st.mode = "days"; st.hover = "";
      initFocus();
      const f = U.parseISO(st.focus);
      /* 범위 보기에서는 시작 달이 첫 달이 되게 */
      setView(f);
      renderBody(null);
    }
    const api = {
      el,
      getValue() { return st.value; },
      getRange() { return { start: st.start, end: st.end }; },
      setValue(iso) { st.value = iso || ""; if (iso) st.focus = iso; st.mode = "days"; const d = U.parseISO(st.focus); if (d && !inView(d)) setView(d); renderBody(null); syncHidden(); },
      setRange(s, e2) {
        st.start = s || ""; st.end = e2 || ""; st.hover = ""; st.mode = "days";
        if (s) st.focus = s;
        const d = U.parseISO(st.focus);
        if (d && !inView(d)) setView(d);
        renderBody(null); syncHidden();
      },
      setMarks,
      setView(y, m) { st.mode = "days"; setView(new Date(y, m - 1, 1)); renderBody(null); },
      setOptions(patch) {
        Object.keys(patch).forEach(k => { o[k] = patch[k]; });
        renderBody(null); syncHidden();
      },
      reset,
      focus: focusStart,
      /* 지금 설정·값·표시·보는 달. data-cherrie 달력이 문서에서 빠졌다가 다시 붙을 때 이것으로 다시 만든다 */
      snapshot() {
        const opts = {};
        Object.keys(o).forEach(k => { opts[k] = o[k]; });
        opts.value = st.value; opts.start = st.start; opts.end = st.end;
        opts.marks = Object.assign({}, marks);
        return { opts, vy: st.vy, vm: st.vm };
      },
      destroy() {
        el.removeEventListener("click", onClick);
        el.removeEventListener("keydown", onKeyDown);
        body.removeEventListener("pointerover", onOver);
        body.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("focusin", onFocusIn);
        inst.delete(el);
      }
    };
    inst.set(el, api);
    if (o.marks) setMarks(o.marks);
    initFocus();
    renderBody(null);
    syncHidden();
    return api;
  }

  function fromData(el) {
    const d = el.dataset;
    const opts = {
      mode: d.mode === "range" ? "range" : "single",
      weekStart: d.weekStart === "1" ? 1 : 0,
      months: d.months === "2" ? 2 : 1,
      min: d.min || "", max: d.max || "",
      value: d.value || "", start: d.start || "", end: d.end || "",
      name: d.name || "", nameStart: d.nameStart || "", nameEnd: d.nameEnd || ""
    };
    if (d.disableWeekends !== undefined) opts.isDisabled = dt => { const w = dt.getDay(); return w === 0 || w === 6; };
    if (d.marks) { try { opts.marks = JSON.parse(d.marks); } catch (e) { /* 깨진 JSON 은 무시 */ } }
    if (d.markLabel) opts.markLabel = d.markLabel;
    if (/^\d{4}-\d{2}$/.test(d.month || "")) opts.month = d.month;
    return opts;
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    return el && inst.get(el);
  }

  Cherrie.dateUtil ? boot() : Promise.resolve().then(boot);
  function boot() {
    Cherrie.register("calendar", el => {
      // 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 떼기 직전의 설정(setOptions 포함)·고른 값·표시·보는 달을 잇는다
      const was = kept.get(el);
      kept.delete(el);
      const api = mount(el, was ? was.opts : fromData(el));
      if (was) api.setView(was.vy, was.vm + 1);
      return function cleanup() {
        kept.set(el, api.snapshot());
        api.destroy();
      };
    });
  }
  /* 날마다 표시를 건다. map: { "YYYY-MM-DD": 개수 | true | { count, label } }. 이전 표시는 모두 바뀐다. */
  function mark(idOrEl, map, opts) {
    const api = get(idOrEl);
    if (api) api.setMarks(map, opts);
    return api;
  }
  Cherrie.calendar = { mount, get, mark };
})();
