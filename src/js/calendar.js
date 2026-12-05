/* Calendar — 달력(WAI-ARIA grid).
   <div class="ui-calendar" data-ui="calendar" data-value="2026-10-17"></div>
   data-value · data-min · data-max (YYYY-MM-DD) · data-mode="single|range" · data-start/data-end(범위) · data-week-start="0|1"
   data-months="1|2" · data-disable-weekends · data-name(숨은 입력 이름) · data-name-start/data-name-end(범위)
   명령형: Armatura.calendar.mount(el, opts) → 제어기. DateInput·DateRangeInput 이 이것을 쓴다. */
(function () {
  var inst = new WeakMap();
  var seq = 0;
  var U;

  function mount(el, userOpts) {
    U = Armatura.dateUtil;
    var o = {
      mode: "single", weekStart: 0, months: 1, min: "", max: "", isDisabled: null,
      value: "", start: "", end: "", name: "", nameStart: "", nameEnd: "",
      onChange: null, onHover: null, onView: null
    };
    Object.keys(userOpts || {}).forEach(function (k) { if (userOpts[k] !== undefined) o[k] = userOpts[k]; });

    var uid = "ui-cal-" + (++seq);
    var todayISO = U.toISO(U.today());
    var st = {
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
    el.classList.add("ui-calendar");
    el.innerHTML =
      '<div class="ui-calendar__head">' +
        '<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm ui-calendar__nav ui-calendar__nav--prev"><i class="ui-icon" data-icon="caret-left"></i></button>' +
        '<button type="button" class="ui-btn ui-btn--ghost ui-btn--sm ui-calendar__title" data-i="0" aria-live="polite"></button>' +
        '<button type="button" class="ui-btn ui-btn--ghost ui-btn--sm ui-calendar__title" data-i="1" aria-live="polite"></button>' +
        '<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm ui-calendar__nav ui-calendar__nav--next"><i class="ui-icon" data-icon="caret-right"></i></button>' +
      '</div>' +
      '<div class="ui-calendar__body"><div class="ui-calendar__panes"></div></div>';
    Armatura.init(el.querySelector(".ui-calendar__head"));
    var head = el.querySelector(".ui-calendar__head");
    var prevBtn = el.querySelector(".ui-calendar__nav--prev");
    var nextBtn = el.querySelector(".ui-calendar__nav--next");
    var titles = [].slice.call(el.querySelectorAll(".ui-calendar__title"));
    var body = el.querySelector(".ui-calendar__body");
    var panes = el.querySelector(".ui-calendar__panes");
    var hiddenA = null, hiddenB = null;

    /* ── 날짜 판정 ── */
    function disabledISO(iso) {
      if ((o.min && iso < o.min) || (o.max && iso > o.max)) return true;
      return !!(o.isDisabled && o.isDisabled(U.parseISO(iso), iso));
    }
    function isRange() { return o.mode === "range"; }
    function viewFirst() { return new Date(st.vy, st.vm, 1); }
    function inView(d) {
      var idx = (d.getFullYear() - st.vy) * 12 + d.getMonth() - st.vm;
      return idx >= 0 && idx < o.months;
    }
    function setView(d) { st.vy = d.getFullYear(); st.vm = d.getMonth(); }
    function clampFocus(d) {
      var iso = U.toISO(d);
      var c = U.clampISO(iso, o.min, o.max);
      return c === iso ? d : U.parseISO(c);
    }
    function initFocus() {
      var base = st.value || st.start || (st.focus) || todayISO;
      var d = clampFocus(U.parseISO(base) || U.today());
      /* 시작 날이 꺼져 있으면 가까운 앞날 중 고를 수 있는 날로 */
      for (var i = 0; i < 62 && disabledISO(U.toISO(d)); i++) {
        var nx = U.addDays(d, 1);
        if (o.max && U.toISO(nx) > o.max) break;
        d = nx;
      }
      st.focus = U.toISO(d);
      setView(d);
    }

    /* ── 그리기 ── */
    function daysHTML(y, m, paneIdx) {
      var first = new Date(y, m, 1);
      var from = U.startOfWeek(first, o.weekStart);
      var h = '<div class="ui-calendar__pane"><table class="ui-calendar__grid" role="grid" aria-labelledby="' + uid + '-t' + paneIdx + '"><thead><tr>';
      for (var i = 0; i < 7; i++) {
        var wd = (o.weekStart + i) % 7;
        h += '<th scope="col" abbr="' + U.weekdayLong(wd) + '"' + '>' + U.weekdayShort(wd) + '</th>';
      }
      h += '</tr></thead><tbody>';
      for (var r = 0; r < 6; r++) {
        h += '<tr>';
        for (var c = 0; c < 7; c++) {
          var d = U.addDays(from, r * 7 + c);
          var iso = U.toISO(d);
          h += '<td role="gridcell" data-date="' + iso + '"' + (d.getMonth() !== m ? ' data-outside' : '') + '>' +
            '<button type="button" class="ui-calendar__day" tabindex="-1" data-date="' + iso + '" aria-label="' + U.fullName(d) + '">' + d.getDate() + '</button></td>';
        }
        h += '</tr>';
      }
      return h + '</tbody></table></div>';
    }
    function monthsHTML() {
      var h = '<div class="ui-calendar__picker" role="group" aria-label="' + st.py + '년의 월">';
      for (var m = 0; m < 12; m++) {
        var dis = o.max && st.py + "-" + U.pad(m + 1) > o.max.slice(0, 7) || o.min && st.py + "-" + U.pad(m + 1) < o.min.slice(0, 7);
        h += '<button type="button" class="ui-calendar__pick" data-month="' + m + '"' +
          (st.py === st.vy && m === st.vm ? ' aria-pressed="true"' : ' aria-pressed="false"') +
          (st.py + "-" + U.pad(m + 1) === todayISO.slice(0, 7) ? ' aria-current="date"' : '') +
          (dis ? ' aria-disabled="true"' : '') + '>' + (m + 1) + '월</button>';
      }
      return h + '</div>';
    }
    function yearsHTML() {
      var h = '<div class="ui-calendar__picker" role="group" aria-label="연도">';
      for (var i = 0; i < 12; i++) {
        var y = st.ys + i;
        var dis = o.max && y > +o.max.slice(0, 4) || o.min && y < +o.min.slice(0, 4);
        h += '<button type="button" class="ui-calendar__pick" data-year="' + y + '"' +
          (y === st.vy ? ' aria-pressed="true"' : ' aria-pressed="false"') +
          (y === +todayISO.slice(0, 4) ? ' aria-current="date"' : '') +
          (dis ? ' aria-disabled="true"' : '') + '>' + y + '년</button>';
      }
      return h + '</div>';
    }

    function renderHead() {
      el.setAttribute("data-mode", st.mode);
      el.setAttribute("data-months", String(o.months));
      var n = st.mode === "days" ? o.months : 1;
      titles.forEach(function (t, i) {
        t.hidden = i >= n;
        t.id = uid + "-t" + i;
        if (i >= n) return;
        if (st.mode === "days") {
          var d = new Date(st.vy, st.vm + i, 1);
          t.textContent = d.getFullYear() + "년 " + (d.getMonth() + 1) + "월";
          t.setAttribute("aria-label", "연·월 고르기, 현재 " + d.getFullYear() + "년 " + (d.getMonth() + 1) + "월");
          t.setAttribute("aria-expanded", "false");
        } else if (st.mode === "months") {
          t.textContent = st.py + "년";
          t.setAttribute("aria-label", "연도 고르기, 현재 " + st.py + "년");
          t.setAttribute("aria-expanded", "true");
        } else {
          t.textContent = st.ys + "년 – " + (st.ys + 11) + "년";
          t.setAttribute("aria-label", "달력으로 돌아가기");
          t.setAttribute("aria-expanded", "true");
        }
      });
      var unit = st.mode === "days" ? "달" : st.mode === "months" ? "해" : "12년";
      prevBtn.setAttribute("aria-label", "이전 " + unit);
      nextBtn.setAttribute("aria-label", "다음 " + unit);
      var pm, nm;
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
      var ghost = null;
      if (dir && dir !== "none" && panes.firstChild && !Armatura.motion.reduced()) {
        ghost = document.createElement("div");
        ghost.className = "ui-calendar__ghost";
        ghost.setAttribute("aria-hidden", "true");
        ghost.setAttribute("data-dir", dir);
        ghost.innerHTML = panes.innerHTML;
        [].forEach.call(ghost.querySelectorAll("[tabindex],[id],[aria-labelledby]"), function (n) {
          n.removeAttribute("id"); n.removeAttribute("aria-labelledby"); n.setAttribute("tabindex", "-1");
        });
        ghost.inert = true;
      }
      if (st.mode === "days") {
        var h = "";
        for (var i = 0; i < o.months; i++) {
          var d = new Date(st.vy, st.vm + i, 1);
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
        if (!Armatura.motion.reduced()) Armatura.motion.replay(panes, "ui-calendar__enter");
      }
      if (ghost) {
        body.appendChild(ghost);
        var gone = function () { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); };
        ghost.addEventListener("animationend", gone);
        setTimeout(gone, 600);
      }
    }

    function rangeKind(iso) {
      var s = st.start, e = st.end, preview = false;
      if (!s) return null;
      if (!e) {
        if (!st.hover) return iso === s ? { kind: "single" } : null;
        e = st.hover; preview = true;
      }
      var lo = s < e ? s : e, hi = s < e ? e : s;
      if (iso < lo || iso > hi) return null;
      var kind = lo === hi ? "single" : iso === lo ? "start" : iso === hi ? "end" : "middle";
      return { kind: kind, preview: preview && iso !== s };
    }

    function refresh() {
      if (st.mode !== "days") return;
      var cells = panes.querySelectorAll("td[data-date]");
      for (var i = 0; i < cells.length; i++) {
        var td = cells[i], btn = td.firstChild, iso = td.getAttribute("data-date");
        var sel = false, kind = null, pv = false;
        if (isRange()) {
          var rk = rangeKind(iso);
          if (rk) { kind = rk.kind; pv = !!rk.preview; sel = kind !== "middle" && !pv; }
        } else sel = iso === st.value;
        var ariaSel = isRange() ? !!(kind && !pv) : sel;
        td.setAttribute("aria-selected", ariaSel ? "true" : "false");
        sel ? td.setAttribute("data-selected", "") : td.removeAttribute("data-selected");
        kind ? td.setAttribute("data-range", kind) : td.removeAttribute("data-range");
        pv ? td.setAttribute("data-preview", "") : td.removeAttribute("data-preview");
        var dis = disabledISO(iso);
        dis ? btn.setAttribute("aria-disabled", "true") : btn.removeAttribute("aria-disabled");
        iso === todayISO ? btn.setAttribute("aria-current", "date") : btn.removeAttribute("aria-current");
        btn.setAttribute("tabindex", iso === st.focus && !td.hasAttribute("data-outside") ? "0" : "-1");
      }
      /* 포커스 날이 이 화면에 없으면(2달 보기의 바깥 날 등) 첫 날이 받는다 */
      if (!panes.querySelector('.ui-calendar__day[tabindex="0"]')) {
        var first = panes.querySelector("td:not([data-outside]) .ui-calendar__day:not([aria-disabled])") || panes.querySelector(".ui-calendar__day");
        if (first) first.setAttribute("tabindex", "0");
      }
    }

    function focusDay() {
      var b = panes.querySelector('.ui-calendar__day[tabindex="0"]');
      if (b) b.focus();
    }
    function focusPick() {
      var b = panes.querySelector('.ui-calendar__pick[aria-pressed="true"]') || panes.querySelector(".ui-calendar__pick");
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
      var detail = isRange() ? { start: st.start, end: st.end, complete: !!(st.start && st.end) } : { value: st.value };
      if (extra) for (var k in extra) detail[k] = extra[k];
      o.onChange && o.onChange(detail);
      el.dispatchEvent(new CustomEvent("ui-calendar:change", { bubbles: true, detail: detail })); /* 옛 이름도 보낸다(다음 큰 판에서 뺀다) */ el.dispatchEvent(new CustomEvent("calendar:change", { bubbles: true, detail: detail }));
    }

    function goToMonth(d, dir) {
      setView(d);
      renderBody(dir);
    }
    function choose(iso) {
      if (disabledISO(iso)) return;
      var d = U.parseISO(iso);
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
      var iso = U.toISO(d);
      st.focus = iso;
      if (isRange() && st.start && !st.end) { st.hover = iso; o.onHover && o.onHover(iso); }
      if (!inView(d)) {
        var after = iso > U.toISO(new Date(st.vy, st.vm + o.months, 0));
        var target = after ? new Date(d.getFullYear(), d.getMonth() - (o.months - 1), 1) : new Date(d.getFullYear(), d.getMonth(), 1);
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
      var t = e.target;
      var day = t.closest && t.closest(".ui-calendar__day");
      if (day && panes.contains(day)) { choose(day.getAttribute("data-date")); return; }
      var pick = t.closest && t.closest(".ui-calendar__pick");
      if (pick && panes.contains(pick)) {
        if (pick.getAttribute("aria-disabled") === "true") return;
        if (pick.hasAttribute("data-month")) {
          var m = +pick.getAttribute("data-month");
          var f = U.parseISO(st.focus) || new Date(st.py, m, 1);
          var nf = clampFocus(new Date(st.py, m, Math.min(f.getDate(), U.daysInMonth(st.py, m))));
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
      if (t.closest(".ui-calendar__nav--prev")) { shift(-1); return; }
      if (t.closest(".ui-calendar__nav--next")) { shift(1); return; }
      var title = t.closest(".ui-calendar__title");
      if (title) openPicker(+title.getAttribute("data-i"));
    }

    function onKeyDown(e) {
      var t = e.target;
      if (e.key === "Escape" && st.mode !== "days") { e.stopPropagation(); e.preventDefault(); backToDays(false); return; }
      if (t.closest && t.closest(".ui-calendar__pick")) {
        var picks = [].slice.call(panes.querySelectorAll(".ui-calendar__pick"));
        var i = picks.indexOf(t.closest(".ui-calendar__pick"));
        var cols = o.months === 2 ? 4 : 3;
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
        if (e.key === "Home") step = -i;
        if (e.key === "End") step = picks.length - 1 - i;
        if (step == null) return;
        e.preventDefault();
        var j = Math.max(0, Math.min(picks.length - 1, i + step));
        picks[j].focus();
        return;
      }
      var btn = t.closest && t.closest(".ui-calendar__day");
      if (!btn) return;
      var d = U.parseISO(btn.getAttribute("data-date"));
      var n = null;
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
      var b = e.target.closest && e.target.closest(".ui-calendar__day");
      var iso = b ? b.getAttribute("data-date") : "";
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
      var b = e.target.closest && e.target.closest(".ui-calendar__day");
      if (!b) return;
      var iso = b.getAttribute("data-date");
      if (iso !== st.focus) {
        var old = panes.querySelector('.ui-calendar__day[tabindex="0"]');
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
      var d = U.parseISO(st.focus) || U.today();
      if (!inView(d)) { setView(d); renderBody(null); }
      focusDay();
    }
    function reset() {
      st.mode = "days"; st.hover = "";
      initFocus();
      var f = U.parseISO(st.focus);
      /* 범위 보기에서는 시작 달이 첫 달이 되게 */
      setView(f);
      renderBody(null);
    }
    var api = {
      el: el,
      getValue: function () { return st.value; },
      getRange: function () { return { start: st.start, end: st.end }; },
      setValue: function (iso) { st.value = iso || ""; if (iso) st.focus = iso; st.mode = "days"; var d = U.parseISO(st.focus); if (d && !inView(d)) setView(d); renderBody(null); syncHidden(); },
      setRange: function (s, e2) {
        st.start = s || ""; st.end = e2 || ""; st.hover = ""; st.mode = "days";
        if (s) st.focus = s;
        var d = U.parseISO(st.focus);
        if (d && !inView(d)) setView(d);
        renderBody(null); syncHidden();
      },
      setView: function (y, m) { st.mode = "days"; setView(new Date(y, m - 1, 1)); renderBody(null); },
      setOptions: function (patch) {
        Object.keys(patch).forEach(function (k) { o[k] = patch[k]; });
        renderBody(null); syncHidden();
      },
      reset: reset,
      focus: focusStart,
      destroy: function () {
        el.removeEventListener("click", onClick);
        el.removeEventListener("keydown", onKeyDown);
        body.removeEventListener("pointerover", onOver);
        body.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("focusin", onFocusIn);
        inst.delete(el);
      }
    };
    inst.set(el, api);
    initFocus();
    renderBody(null);
    syncHidden();
    return api;
  }

  function fromData(el) {
    var d = el.dataset;
    var opts = {
      mode: d.mode === "range" ? "range" : "single",
      weekStart: d.weekStart === "1" ? 1 : 0,
      months: d.months === "2" ? 2 : 1,
      min: d.min || "", max: d.max || "",
      value: d.value || "", start: d.start || "", end: d.end || "",
      name: d.name || "", nameStart: d.nameStart || "", nameEnd: d.nameEnd || ""
    };
    if (d.disableWeekends !== undefined) opts.isDisabled = function (dt) { var w = dt.getDay(); return w === 0 || w === 6; };
    return opts;
  }

  function get(idOrEl) {
    var el = Armatura.byId(idOrEl);
    return el && inst.get(el);
  }

  Armatura.dateUtil ? boot() : Promise.resolve().then(boot);
  function boot() {
    Armatura.register("calendar", function (el) {
      var api = mount(el, fromData(el));
      return function cleanup() { api.destroy(); };
    });
  }
  Armatura.calendar = { mount: mount, get: get };
})();
