/* 생성물 — 고치지 않는다. 원천: src/headless/core/calendar.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, ref, bundle, flag, iconSlot } from "./machine.js";
import * as U from "./date.js";
export const DAY_FOCUS = '[data-cherrie-part="day"][tabindex="0"]';
const PANES = '[data-cherrie-part="panes"]';
const GHOST = '[data-cherrie-part="ghost"]';
let calSeq = 0;
export const calUid = (init) => init.idBase ? `${init.idBase}-cal` : `cherrie-cal-${++calSeq}`;
function cleanMarks(map) {
  const out = {};
  Object.keys(map || {}).forEach((k) => {
    if (U.parseISO(k)) out[k] = map[k];
  });
  return out;
}
function parseMarks(raw) {
  if (!raw) return {};
  if (typeof raw === "object") return (
    /** @type {Record<string, any>} */
    raw
  );
  try {
    return JSON.parse(String(raw));
  } catch {
    return {};
  }
}
export function calInit(o, uid) {
  const c = (
    /** @type {Cal} */
    {
      mode: o.mode === "range" ? "range" : "single",
      weekStart: o.weekStart === 1 ? 1 : 0,
      months: o.months === 2 ? 2 : 1,
      min: o.min || "",
      max: o.max || "",
      weekends: !!o.weekends,
      isDisabled: o.isDisabled || null,
      marks: cleanMarks(parseMarks(o.marks)),
      markLabel: o.markLabel || "",
      month: /^\d{4}-\d{2}$/.test(o.month || "") ? o.month : "",
      name: o.name || "",
      nameStart: o.nameStart || "",
      nameEnd: o.nameEnd || "",
      today: o.today || U.toISO(U.firstToday()),
      // 첫 그림의 오늘은 UTC 날짜(date.js firstToday)이고 오늘 표시(aria-current="date")는 붙은 뒤($mount)에 단다. 서버에서 그린 첫 화면과
      // 브라우저의 첫 그림이 두 쪽 시간대의 「오늘」로 갈리지 않게 한다(수화 어긋남). 붙은 뒤 calLive 가 기기 시간대의 오늘로 바꾸고,
      // 값·시작 달이 없고 Tab 이 닿는 날이 아직 처음 자리면 그 날을 그 오늘로 다시 잡는다(보는 달 규칙은 calRefocus). 오늘을 고정하려면 today 옵션(data-today)을 준다. 계약 변경(0.2 7단계 input)
      live: false,
      uid,
      view: "days",
      value: o.value || "",
      start: o.start || "",
      end: o.end || "",
      hover: "",
      focus: "",
      vy: 0,
      vm: 0,
      py: 0,
      ys: 0,
      dir: null,
      drawn: true,
      ghost: null,
      seq: 0
    }
  );
  return initFocus(c);
}
export function calLive(c, today) {
  if (c.live && c.today === today) return c;
  return calRefocus(c, { ...c, live: true, today });
}
function calRefocus(prev, next) {
  if (prev.value || prev.start || prev.month || next.value || next.start || next.month) return next;
  const was = initFocus({ ...prev, focus: "" });
  if (prev.focus !== was.focus) return next;
  const n = initFocus({ ...next, focus: "" });
  if (n.focus === next.focus) return next;
  const follow = next.view === "days" && prev.vy === was.vy && prev.vm === was.vm;
  return follow ? n : { ...next, focus: n.focus };
}
export function calDisabled(c, iso) {
  if (c.min && iso < c.min || c.max && iso > c.max) return true;
  const d = U.parseISO(iso);
  if (c.weekends && d && (d.getDay() === 0 || d.getDay() === 6)) return true;
  return !!(c.isDisabled && d && c.isDisabled(d, iso));
}
const isRange = (c) => c.mode === "range";
const inView = (c, d) => {
  const idx = (d.getFullYear() - c.vy) * 12 + d.getMonth() - c.vm;
  return idx >= 0 && idx < c.months;
};
const withView = (c, d) => ({ ...c, vy: d.getFullYear(), vm: d.getMonth() });
function clampFocus(c, d) {
  const iso = U.toISO(d);
  const x = U.clampISO(iso, c.min, c.max);
  return x === iso ? d : (
    /** @type {Date} */
    U.parseISO(x)
  );
}
function initFocus(c) {
  const base = c.value || c.start || c.focus || (c.month ? `${c.month}-01` : c.today);
  const raw = (
    /** @type {Date} */
    U.parseISO(base) || U.parseISO(c.today)
  );
  let d = clampFocus(c, raw);
  let found = !calDisabled(c, U.toISO(d));
  for (let i = 0; i < 62 && !found; i++) {
    const nx = U.addDays(d, 1);
    if (c.max && U.toISO(nx) > c.max) break;
    d = nx;
    found = !calDisabled(c, U.toISO(d));
  }
  if (!found) d = raw;
  return withView({ ...c, focus: U.toISO(d) }, d);
}
function redraw(prev, c, dir, fx, part) {
  let next = { ...c, drawn: true };
  if (dir && dir !== "none" && prev.drawn) {
    const n = c.seq + 1;
    next = { ...next, seq: n, ghost: { n, dir, snap: { ...prev, ghost: null } } };
    fx.push({ type: "exit", target: ref(part, GHOST), then: { type: "cal", act: "ghost-done", n } });
  }
  if (dir) {
    next = { ...next, dir };
    fx.push({ type: "replay", target: ref(part, PANES), attr: "data-enter" });
  }
  return next;
}
const focusDay = (fx, part) => fx.push({ type: "focus", target: ref(part, DAY_FOCUS) });
function focusPick(fx, part) {
  const first = ref(part, '[data-cherrie-part="pick"]');
  fx.push({ type: "focus-initial", strategies: [{ match: "ref", ref: ref(part, '[data-cherrie-part="pick"][aria-pressed="true"]') }, { match: "ref", ref: first }], fallback: first });
}
export function calDetail(c) {
  return isRange(c) ? { start: c.start, end: c.end, complete: !!(c.start && c.end) } : { value: c.value };
}
export function calStep(c, e, fx, part) {
  switch (e.act) {
    case "choose": {
      const iso = e.iso;
      if (calDisabled(c, iso)) return { cal: c };
      const d = (
        /** @type {Date} */
        U.parseISO(iso)
      );
      let n = { ...c, focus: iso };
      if (isRange(n)) {
        if (!n.start || n.end) n = { ...n, start: iso, end: "", hover: "" };
        else n = iso < n.start ? { ...n, end: n.start, start: iso, hover: "" } : { ...n, end: iso, hover: "" };
      } else n = { ...n, value: iso };
      if (!inView(n, d)) {
        const dir = iso > U.toISO(new Date(n.vy, n.vm + n.months - 1, 1)) ? "next" : "prev";
        n = redraw(c, withView(n, d), dir, fx, part);
      }
      focusDay(fx, part);
      return { cal: n, changed: true };
    }
    case "move": {
      const d = clampFocus(c, e.date);
      const iso = U.toISO(d);
      let n = { ...c, focus: iso };
      if (isRange(n) && n.start && !n.end) n = { ...n, hover: iso };
      if (!inView(n, d)) {
        const after = iso > U.toISO(new Date(n.vy, n.vm + n.months, 0));
        const target = after ? new Date(d.getFullYear(), d.getMonth() - (n.months - 1), 1) : new Date(d.getFullYear(), d.getMonth(), 1);
        n = redraw(c, withView(n, target), after ? "next" : "prev", fx, part);
      }
      focusDay(fx, part);
      return { cal: n };
    }
    case "shift": {
      const k = e.n;
      if (c.view === "days") {
        let n = withView(c, new Date(c.vy, c.vm + k, 1));
        n = { ...n, focus: U.toISO(clampFocus(n, U.addMonths(U.parseISO(c.focus) || new Date(c.vy, c.vm, 1), k))) };
        return { cal: redraw(c, n, k > 0 ? "next" : "prev", fx, part) };
      }
      if (c.view === "months") return { cal: redraw(c, { ...c, py: c.py + k }, k > 0 ? "next" : "prev", fx, part) };
      return { cal: redraw(c, { ...c, ys: c.ys + k * 12 }, k > 0 ? "next" : "prev", fx, part) };
    }
    case "title": {
      let n;
      if (c.view === "days") n = { ...c, view: "months", py: new Date(c.vy, c.vm + e.i, 1).getFullYear() };
      else if (c.view === "months") n = { ...c, view: "years", ys: c.py - 4 };
      else n = { ...c, view: "days" };
      n = redraw(c, n, "none", fx, part);
      if (n.view === "days") focusDay(fx, part);
      else focusPick(fx, part);
      return { cal: n };
    }
    case "pick-month": {
      const m = e.m;
      const f = U.parseISO(c.focus) || new Date(c.py, m, 1);
      const nf = clampFocus(c, new Date(c.py, m, Math.min(f.getDate(), U.daysInMonth(c.py, m))));
      const n = redraw(c, withView({ ...c, focus: U.toISO(nf), view: "days" }, nf), "none", fx, part);
      focusDay(fx, part);
      return { cal: n };
    }
    case "pick-year": {
      const n = redraw(c, { ...c, py: e.y, view: "months" }, "none", fx, part);
      focusPick(fx, part);
      return { cal: n };
    }
    case "pick-key":
      fx.push({ type: "focus", target: ref(part, e.sel) });
      return { cal: c };
    case "back": {
      const n = redraw(c, { ...c, view: "days" }, "none", fx, part);
      focusDay(fx, part);
      return { cal: n };
    }
    case "hover":
      return { cal: e.iso === c.hover ? c : { ...c, hover: e.iso } };
    case "focus-day":
      return { cal: e.iso === c.focus ? c : { ...c, focus: e.iso } };
    case "ghost-done":
      return { cal: c.ghost && c.ghost.n === e.n ? { ...c, ghost: null } : c };
    default:
      return { cal: c };
  }
}
export function calReset(c) {
  const n = initFocus({ ...c, view: "days", hover: "" });
  return withView(
    n,
    /** @type {Date} */
    U.parseISO(n.focus)
  );
}
export function calSetValue(c, iso) {
  let n = { ...c, value: iso || "", view: (
    /** @type {"days"} */
    "days"
  ) };
  if (iso) n = { ...n, focus: iso };
  const d = U.parseISO(n.focus);
  return d && !inView(n, d) ? withView(n, d) : n;
}
export function calSetRange(c, s, e) {
  let n = { ...c, start: s || "", end: e || "", hover: "", view: (
    /** @type {"days"} */
    "days"
  ) };
  if (s) n = { ...n, focus: s };
  const d = U.parseISO(n.focus);
  return d && !inView(n, d) ? withView(n, d) : n;
}
export function calPatch(c, patch) {
  const n = (
    /** @type {Record<string, any>} */
    { ...c }
  );
  Object.keys(patch || {}).forEach((k) => {
    const v = patch[k];
    if (k === "weekStart") n.weekStart = v === 1 || v === "1" ? 1 : 0;
    else if (k === "months") n.months = v === 2 || v === "2" ? 2 : 1;
    else if (k === "mode") n.mode = v === "range" ? "range" : "single";
    else if (k === "marks") n.marks = cleanMarks(parseMarks(v));
    else if (k === "disableWeekends" || k === "weekends") n.weekends = !!v;
    else if (["min", "max", "markLabel", "name", "nameStart", "nameEnd", "month", "today"].includes(k)) n[k] = v || "";
    else if (k === "isDisabled") n.isDisabled = typeof v === "function" ? v : null;
    else if (["value", "start", "end"].includes(k)) n[k] = v || "";
  });
  const moved = n.today !== c.today || n.min !== c.min || n.max !== c.max;
  return moved ? calRefocus(
    c,
    /** @type {Cal} */
    n
  ) : (
    /** @type {Cal} */
    n
  );
}
function markCount(v) {
  if (v && typeof v === "object") v = v.count;
  if (v === true) return 1;
  v = Number(v);
  return v > 0 ? Math.floor(v) : 0;
}
function markText(c, iso) {
  const v = c.marks[iso], n = markCount(v);
  if (!n) return "";
  if (v && typeof v === "object" && v.label) return String(v.label).replace(
    "{n}",
    /** @type {string} */
    /** @type {unknown} */
    n
  );
  if (v === true) return c.markLabel ? c.markLabel.replace(
    "{n}",
    /** @type {string} */
    /** @type {unknown} */
    1
  ) : "표시 있음";
  return (c.markLabel || "{n}건").replace(
    "{n}",
    /** @type {string} */
    /** @type {unknown} */
    n
  );
}
function rangeKind(c, iso) {
  const s = c.start;
  let e = c.end;
  let preview = false;
  if (!s) return null;
  if (!e) {
    if (!c.hover) return iso === s ? { kind: "single", preview: false } : null;
    e = c.hover;
    preview = true;
  }
  const lo = s < e ? s : e, hi = s < e ? e : s;
  if (iso < lo || iso > hi) return null;
  const kind = lo === hi ? "single" : iso === lo ? "start" : iso === hi ? "end" : "middle";
  return { kind, preview: preview && iso !== s };
}
function headNodes(c, send, ghost) {
  const n = c.view === "days" ? c.months : 1;
  const unit = c.view === "days" ? "달" : c.view === "months" ? "해" : "12년";
  let pm, nm;
  if (c.view === "days") {
    pm = c.min && U.toISO(new Date(c.vy, c.vm, 1)).slice(0, 7) <= c.min.slice(0, 7);
    nm = c.max && U.toISO(new Date(c.vy, c.vm + c.months - 1, 1)).slice(0, 7) >= c.max.slice(0, 7);
  } else if (c.view === "months") {
    pm = c.min && c.py <= +c.min.slice(0, 4);
    nm = c.max && c.py >= +c.max.slice(0, 4);
  } else {
    pm = c.min && c.ys <= +c.min.slice(0, 4);
    nm = c.max && c.ys + 11 >= +c.max.slice(0, 4);
  }
  const title = (i) => {
    const attrs = { type: "button", "data-cherrie-part": "title", "data-i": String(i), "aria-live": "polite", id: `${c.uid}-t${i}`, hidden: flag(i >= n) };
    let text = "";
    if (i < n) {
      if (c.view === "days") {
        const d = new Date(c.vy, c.vm + i, 1);
        text = `${d.getFullYear()}년 ${d.getMonth() + 1}월`;
        Object.assign(attrs, { "aria-label": `연·월 고르기, 현재 ${d.getFullYear()}년 ${d.getMonth() + 1}월`, "aria-expanded": "false" });
      } else if (c.view === "months") {
        text = `${c.py}년`;
        Object.assign(attrs, { "aria-label": `연도 고르기, 현재 ${c.py}년`, "aria-expanded": "true" });
      } else {
        text = `${c.ys}년 – ${c.ys + 11}년`;
        Object.assign(attrs, { "aria-label": "달력으로 돌아가기", "aria-expanded": "true" });
      }
    }
    return { tag: "button", key: `title${i}`, attrs, on: { click: () => send({ type: "cal", act: "title", i }) }, children: [text] };
  };
  return {
    tag: "div",
    key: "head",
    attrs: { "data-cherrie-part": "head" },
    children: [
      { tag: "button", key: "prev", attrs: { type: "button", "data-cherrie-part": "prev", "aria-label": `이전 ${unit}`, disabled: flag(pm) }, on: { click: () => send({ type: "cal", act: "shift", n: -1 }) }, children: [iconSlot("caret-left")] },
      title(0),
      title(1),
      { tag: "button", key: "next", attrs: { type: "button", "data-cherrie-part": "next", "aria-label": `다음 ${unit}`, disabled: flag(nm) }, on: { click: () => send({ type: "cal", act: "shift", n: 1 }) }, children: [iconSlot("caret-right")] }
    ]
  };
}
function paneNodes(c, send, ghost) {
  if (c.view !== "days") return [pickerNode(c, send, ghost)];
  const out = [];
  const rows = [];
  for (let i = 0; i < c.months; i++) {
    const first = new Date(c.vy, c.vm + i, 1);
    const from = U.startOfWeek(first, c.weekStart);
    const pm = `${first.getFullYear()}-${U.pad(first.getMonth() + 1)}`;
    const cells = [];
    for (let k = 0; k < 42; k++) {
      const d = U.addDays(from, k);
      const iso = U.toISO(d);
      cells.push({ d, iso, outside: iso.slice(0, 7) !== pm, dis: calDisabled(c, iso) });
    }
    rows.push({ first, pm, cells });
  }
  const all = rows.flatMap((r) => r.cells);
  let tab = all.find((x) => x.iso === c.focus && !x.outside);
  if (!tab) tab = all.find((x) => !x.outside && !x.dis) || all[0];
  rows.forEach(({ first, pm, cells }, i) => {
    const head = [];
    for (let k = 0; k < 7; k++) {
      const wd = (c.weekStart + k) % 7;
      head.push({ tag: "th", key: `w${k}`, attrs: { scope: "col", abbr: U.weekdayLong(wd) }, children: [U.weekdayShort(wd)] });
    }
    const body = [];
    for (let r = 0; r < 6; r++) {
      const tds = cells.slice(r * 7, r * 7 + 7).map((x) => {
        let sel = false, kind = null, pv = false;
        if (isRange(c)) {
          const rk = rangeKind(c, x.iso);
          if (rk) {
            kind = rk.kind;
            pv = rk.preview;
          }
          sel = !!(kind && !pv);
        } else sel = x.iso === c.value;
        const n = markCount(c.marks[x.iso]);
        const base = U.fullName(x.d);
        const iso = x.iso;
        return {
          tag: "td",
          key: iso,
          attrs: {
            role: "gridcell",
            "data-cherrie-part": "cell",
            "data-date": iso,
            "data-outside": flag(x.outside),
            "aria-selected": sel ? "true" : "false",
            "data-selected": flag(sel),
            "data-range": kind || null,
            "data-preview": flag(pv),
            "data-mark": n ? String(Math.min(n, 3)) : null
          },
          children: [{
            tag: "button",
            key: "b",
            attrs: {
              type: "button",
              "data-cherrie-part": "day",
              "data-date": iso,
              tabindex: !ghost && x === tab ? "0" : "-1",
              "aria-label": n ? `${base}, ${markText(c, iso)}` : base,
              "aria-disabled": x.dis ? "true" : null,
              "data-disabled": flag(x.dis),
              "aria-current": c.live && iso === c.today ? "date" : null,
              "data-current": flag(c.live && iso === c.today)
            },
            on: ghost ? {} : {
              click: () => send({ type: "cal", act: "choose", iso }),
              keydown: (ev) => {
                const d = x.d;
                let to = null;
                switch (ev.key) {
                  case "ArrowLeft":
                    to = U.addDays(d, -1);
                    break;
                  case "ArrowRight":
                    to = U.addDays(d, 1);
                    break;
                  case "ArrowUp":
                    to = U.addDays(d, -7);
                    break;
                  case "ArrowDown":
                    to = U.addDays(d, 7);
                    break;
                  case "PageUp":
                    to = U.addMonths(d, ev.shiftKey ? -12 : -1);
                    break;
                  case "PageDown":
                    to = U.addMonths(d, ev.shiftKey ? 12 : 1);
                    break;
                  case "Home":
                    to = U.startOfWeek(d, c.weekStart);
                    break;
                  case "End":
                    to = U.endOfWeek(d, c.weekStart);
                    break;
                  default:
                    return;
                }
                ev.preventDefault();
                send({ type: "cal", act: "move", date: to });
              },
              focusin: () => send({ type: "cal", act: "focus-day", iso }),
              pointerover: () => {
                if (isRange(c) && c.start && !c.end) send({ type: "cal", act: "hover", iso });
              }
            },
            children: [String(x.d.getDate())]
          }]
        };
      });
      body.push({ tag: "tr", key: `r${r}`, children: tds });
    }
    const gattrs = { role: "grid", "data-cherrie-part": "grid", "data-pane-month": pm };
    if (!ghost) gattrs["aria-labelledby"] = `${c.uid}-t${i}`;
    out.push({
      tag: "div",
      key: `pane-${pm}`,
      attrs: { "data-cherrie-part": "pane" },
      children: [{
        tag: "table",
        key: "t",
        attrs: gattrs,
        children: [
          { tag: "thead", key: "h", children: [{ tag: "tr", key: "r", children: head }] },
          { tag: "tbody", key: "b", children: body }
        ]
      }]
    });
  });
  return out;
}
function pickerNode(c, send, ghost) {
  const months = c.view === "months";
  const picks = [];
  const cols = c.months === 2 ? 4 : 3;
  for (let i = 0; i < 12; i++) {
    let attrs, text, act, sel;
    if (months) {
      const ym = `${c.py}-${U.pad(i + 1)}`;
      const dis = c.max && ym > c.max.slice(0, 7) || c.min && ym < c.min.slice(0, 7);
      const on = c.py === c.vy && i === c.vm;
      sel = `[data-cherrie-part="pick"][data-month="${i}"]`;
      attrs = {
        type: "button",
        "data-cherrie-part": "pick",
        "data-month": String(i),
        "aria-pressed": on ? "true" : "false",
        "data-pressed": flag(on),
        "aria-current": c.live && ym === c.today.slice(0, 7) ? "date" : null,
        "data-current": flag(c.live && ym === c.today.slice(0, 7)),
        "aria-disabled": dis ? "true" : null,
        "data-disabled": flag(dis)
      };
      text = `${i + 1}월`;
      act = dis ? null : { type: "cal", act: "pick-month", m: i };
    } else {
      const y = c.ys + i;
      const dis = c.max && y > +c.max.slice(0, 4) || c.min && y < +c.min.slice(0, 4);
      sel = `[data-cherrie-part="pick"][data-year="${y}"]`;
      attrs = {
        type: "button",
        "data-cherrie-part": "pick",
        "data-year": String(y),
        "aria-pressed": y === c.vy ? "true" : "false",
        "data-pressed": flag(y === c.vy),
        "aria-current": c.live && y === +c.today.slice(0, 4) ? "date" : null,
        "data-current": flag(c.live && y === +c.today.slice(0, 4)),
        "aria-disabled": dis ? "true" : null,
        "data-disabled": flag(dis)
      };
      text = `${y}년`;
      act = dis ? null : { type: "cal", act: "pick-year", y };
    }
    picks.push({ attrs, text, act, sel });
  }
  return {
    tag: "div",
    key: months ? "months" : "years",
    attrs: { "data-cherrie-part": "picker", role: "group", "aria-label": months ? `${c.py}년의 월` : "연도" },
    children: picks.map((p, i) => ({
      tag: "button",
      key: `p${i}`,
      attrs: ghost ? { ...p.attrs, tabindex: "-1" } : p.attrs,
      on: ghost ? {} : {
        click: () => {
          if (p.act) send(p.act);
        },
        keydown: (ev) => {
          let step = (
            /** @type {Record<string, number | undefined>} */
            { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[
              /** @type {string} */
              ev.key
            ]
          );
          if (ev.key === "Home") step = -i;
          if (ev.key === "End") step = picks.length - 1 - i;
          if (step == null) return;
          ev.preventDefault();
          const j = Math.max(0, Math.min(picks.length - 1, i + step));
          send({ type: "cal", act: "pick-key", sel: picks[j].sel });
        }
      },
      children: [p.text]
    }))
  };
}
export function calNodes(c, send) {
  const body = [{
    tag: "div",
    key: "panes",
    attrs: { "data-cherrie-part": "panes", "data-dir": c.dir || null },
    children: paneNodes(c, send, false)
  }];
  if (c.ghost) {
    body.push({
      tag: "div",
      key: `ghost${c.ghost.n}`,
      attrs: { "data-cherrie-part": "ghost", "aria-hidden": "true", "data-dir": c.ghost.dir, inert: true },
      children: paneNodes(c.ghost.snap, send, true)
    });
  }
  return [
    headNodes(c, send, false),
    {
      tag: "div",
      key: "body",
      attrs: { "data-cherrie-part": "body" },
      on: { pointerleave: () => {
        if (isRange(c) && c.hover) send({ type: "cal", act: "hover", iso: "" });
      } },
      children: body
    }
  ];
}
export const calAttrs = (c) => ({ "data-view": c.view, "data-months": String(c.months) });
export function calKeydown(c, send) {
  return (ev) => {
    if (ev.key === "Escape" && c.view !== "days") {
      ev.stopPropagation();
      ev.preventDefault();
      send({ type: "cal", act: "back" });
    }
  };
}
const calValue = (c) => isRange(c) ? c.start || c.end ? `${c.start}/${c.end}` : "" : c.value;
export const calendar = {
  name: "calendar",
  parts: { root: { find: [{ self: true }], tag: "div" } },
  options: {
    mode: { attr: "data-mode" },
    weekStart: { attr: "data-week-start" },
    months: { attr: "data-months" },
    min: { attr: "data-min" },
    max: { attr: "data-max" },
    value: { attr: "data-value" },
    start: { attr: "data-start" },
    end: { attr: "data-end" },
    name: { attr: "data-name" },
    nameStart: { attr: "data-name-start" },
    nameEnd: { attr: "data-name-end" },
    weekends: { attr: "data-disable-weekends", present: true },
    marks: { attr: "data-marks" },
    markLabel: { attr: "data-mark-label" },
    month: { attr: "data-month" },
    // 오늘: 이 달력이나 조상의 data-today, 없으면 문서의 기준 시각(<html data-cherrie-now>), 그것도 없으면 기기 시계
    today: { ancestor: "[data-today]", attr: "data-today" },
    now: { ancestor: "[data-cherrie-now]", attr: "data-cherrie-now" }
  },
  controls: {
    value: {
      type: "string",
      get: (s) => calValue(s.cal),
      set: (v) => ({ type: "set", value: v }),
      normalize: (v) => v == null ? "" : String(v)
    }
  },
  create: (init) => createCalendar(init)
};
const todayOf = (o) => U.toISO(U.today({ today: o.today, now: o.now }));
const firstTodayOf = (o) => U.toISO(U.firstToday({ today: o.today, now: o.now }));
const optsOf = (o) => ({
  mode: o.mode,
  weekStart: o.weekStart === "1" ? 1 : 0,
  months: o.months === "2" ? 2 : 1,
  min: o.min,
  max: o.max,
  value: o.value,
  start: o.start,
  end: o.end,
  name: o.name,
  nameStart: o.nameStart,
  nameEnd: o.nameEnd,
  weekends: !!o.weekends,
  marks: o.marks,
  markLabel: o.markLabel,
  month: o.month,
  today: firstTodayOf(o)
});
function createCalendar(init) {
  const o = (
    /** @type {Record<string, any>} */
    init.options
  );
  const uid = calUid(init);
  const initial = { cal: calInit(optsOf(o), uid), attrs: o };
  const P = "root";
  function emit(s, fx) {
    const detail = calDetail(s.cal);
    fx.push({ type: "emit", target: ref(P), name: `cherrie-${init.name}:change`, detail });
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount": {
        const cal = calLive(s.cal, todayOf(s.attrs));
        return cal === s.cal ? s : { ...s, cal };
      }
      case "cal": {
        const r = calStep(s.cal, e, fx, P);
        const next = r.cal === s.cal ? s : { ...s, cal: r.cal };
        if (r.changed) emit(next, fx);
        return next;
      }
      case "set": {
        const v = String(e.value || "");
        if (calValue(s.cal) === v) return s;
        if (isRange(s.cal)) {
          const [a, b] = v.split("/");
          return { ...s, cal: calSetRange(s.cal, U.parseISO(a) ? a : "", U.parseISO(b) ? b : "") };
        }
        return { ...s, cal: calSetValue(s.cal, U.parseISO(v) ? v : "") };
      }
      case "set-single":
        return { ...s, cal: calSetValue(
          s.cal,
          /** @type {string} */
          e.value
        ) };
      case "set-range":
        return { ...s, cal: calSetRange(
          s.cal,
          /** @type {string} */
          e.start,
          /** @type {string} */
          e.end
        ) };
      case "patch":
        return { ...s, cal: calPatch(
          s.cal,
          /** @type {Record<string, any>} */
          e.patch
        ) };
      case "view":
        return { ...s, cal: withView({ ...s.cal, view: "days" }, new Date(
          /** @type {number} */
          e.y,
          /** @type {number} */
          e.m - 1,
          1
        )) };
      case "reset":
        return { ...s, cal: calReset(s.cal) };
      case "focus": {
        const d = (
          /** @type {Date} */
          U.parseISO(s.cal.focus) || U.parseISO(s.cal.today)
        );
        focusDay(fx, P);
        return inView(s.cal, d) ? s : { ...s, cal: withView(s.cal, d) };
      }
      case "$options": {
        const n = (
          /** @type {Record<string, any>} */
          e.options
        );
        const was = s.attrs;
        const patch = {};
        Object.keys(n).forEach((k) => {
          if (n[k] !== was[k]) patch[k] = n[k];
        });
        if (!Object.keys(patch).length) return s;
        const p = optsOf(n);
        const change = {};
        Object.keys(patch).forEach((k) => {
          if (k === "today" || k === "now") change.today = s.cal.live ? todayOf(n) : p.today;
          else change[k] = p[k];
        });
        let cal = calPatch(s.cal, change);
        if ("value" in change) cal = calSetValue(cal, U.parseISO(change.value) ? change.value : "");
        if ("start" in change || "end" in change) cal = calSetRange(cal, p.start, p.end);
        return { ...s, attrs: n, cal };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    if (part !== "root") return bundle();
    return bundle(calAttrs(s.cal), { keydown: calKeydown(s.cal, send) });
  }
  function children(s, part, send) {
    if (part !== "root") return void 0;
    const c = s.cal;
    const kids = calNodes(c, send);
    const hidden = (key, name, value) => name ? [{ tag: "input", key, attrs: { type: "hidden", name, value: value || "" } }] : [];
    if (isRange(c)) kids.push(...hidden("hs", c.nameStart, c.start), ...hidden("he", c.nameEnd, c.end));
    else kids.push(...hidden("h", c.name, c.value));
    return kids;
  }
  return createMachine({
    controls: calendar.controls,
    mount: true,
    initial,
    transition,
    props,
    children,
    api: (send, get) => ({
      getValue: () => get().cal.value,
      getRange: () => ({ start: get().cal.start, end: get().cal.end }),
      setValue: (iso) => send({ type: "set-single", value: iso || "" }),
      setRange: (a, b) => send({ type: "set-range", start: a || "", end: b || "" }),
      setMarks: (map, opts) => send({ type: "patch", patch: { marks: map || {}, ...opts && opts.label !== void 0 ? { markLabel: opts.label || "" } : {} } }),
      mark: (map, opts) => send({ type: "patch", patch: { marks: map || {}, ...opts && opts.label !== void 0 ? { markLabel: opts.label || "" } : {} } }),
      setView: (y, m) => send({ type: "view", y, m }),
      setOptions: (patch) => send({ type: "patch", patch: patch || {} }),
      reset: () => send({ type: "reset" }),
      focus: () => send({ type: "focus" })
    })
  });
}
