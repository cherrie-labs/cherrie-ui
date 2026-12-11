/* Calendar — 달력(WAI-ARIA grid). DOM 을 모른다. 옛 행동: src/js/calendar.js
   뿌리(data-cherrie="calendar") 안은 코어가 그린다(children("root")): 머리(이전·제목 둘·다음), 몸(판 묶음 + 나가는 판), 숨은 값 칸.
   고름은 칸(td)의 aria-selected 와 data-selected, 오늘은 날 단추의 aria-current="date". 기간 고르기의 칸 표시는 data-range(start·middle·end·single)와
   data-preview(종료일을 고르기 전 마우스·초점으로 미리 보는 범위)이고, aria-selected 는 미리보기가 아닌 범위 안 칸(가운데 포함)이다(옛 스크립트와 같다).
   날짜 칸(DateInput·DateRangeInput)이 같은 달력을 팝오버 안에 그린다. 그래서 상태·전이·그리기를 아래 cal* 함수로 내고, 부품은 그것을 품는다.
   초점은 Tab 이 닿는 날 하나(tabindex 0)에만 있고, 코어는 id 를 달지 않고 속성 선택자 열쇠로 그 날을 부른다(ref(부위, "[…]")). */

import { createMachine, ref, bundle, flag, iconSlot } from "./machine.js";
import * as U from "./date.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").NeutralEvent} NeutralEvent */
/** @typedef {(e: MachineEvent) => void} Send */

/** 초점 받을 날·고르기 판의 단추를 부르는 열쇠(속성 선택자) */
export const DAY_FOCUS = '[data-cherrie-part="day"][tabindex="0"]';
const PANES = '[data-cherrie-part="panes"]';
const GHOST = '[data-cherrie-part="ghost"]';

/**
 * @typedef {{
 *   mode: "single" | "range", weekStart: number, months: number, min: string, max: string,
 *   weekends: boolean, isDisabled: ((d: Date, iso: string) => boolean) | null,
 *   marks: Record<string, any>, markLabel: string, month: string,
 *   name: string, nameStart: string, nameEnd: string, today: string, live: boolean, pending: boolean, uid: string,
 *   view: "days" | "months" | "years", value: string, start: string, end: string, hover: string, focus: string,
 *   vy: number, vm: number, py: number, ys: number,
 *   dir: string | null, drawn: boolean, ghost: { n: number, dir: string, snap: Cal } | null, seq: number,
 * }} Cal
 */

/**
 * 달력 id 접두(제목 단추 id 의 앞). 옛 스크립트처럼 달력마다 cherrie-cal-<차례> 로 짓는다(Calendar·DateInput·DateRangeInput 이 한 차례를 나눈다).
 * 서버 그림과 이름이 같아야 하는 연결 층(React)은 idBase 를 준다
 */
let calSeq = 0;
/** @param {{ idBase?: string }} init */
export const calUid = init => (init.idBase ? `${init.idBase}-cal` : `cherrie-cal-${++calSeq}`);

/**
 * 날마다 표시 지도: 날짜 꼴이 맞는 열쇠만
 * @param {Record<string, any>} map
 */
function cleanMarks(map) {
  /** @type {Record<string, any>} */
  const out = {};
  Object.keys(map || {}).forEach(k => { if (U.parseISO(k)) out[k] = map[k]; });
  return out;
}

/**
 * 깨진 JSON 은 무시한다(옛 스크립트와 같다)
 * @param {unknown} raw
 * @returns {Record<string, any>}
 */
function parseMarks(raw) {
  if (!raw) return {};
  if (typeof raw === "object") return /** @type {Record<string, any>} */ (raw);
  try { return JSON.parse(String(raw)); } catch { return {}; }
}

/**
 * 달력 상태 하나. o 는 옵션(옛 mount 의 opts 와 같은 이름)
 * @param {Record<string, any>} o
 * @param {string} uid
 * @returns {Cal}
 */
export function calInit(o, uid) {
  const c = /** @type {Cal} */ ({
    mode: o.mode === "range" ? "range" : "single",
    weekStart: o.weekStart === 1 ? 1 : 0,
    months: o.months === 2 ? 2 : 1,
    min: o.min || "", max: o.max || "",
    weekends: !!o.weekends, isDisabled: o.isDisabled || null,
    marks: cleanMarks(parseMarks(o.marks)), markLabel: o.markLabel || "",
    month: /^\d{4}-\d{2}$/.test(o.month || "") ? o.month : "",
    name: o.name || "", nameStart: o.nameStart || "", nameEnd: o.nameEnd || "",
    today: o.today || U.NO_TODAY,
    // 붙기 전에는 기기 시계를 읽지 않는다. 오늘을 받지 않았으면(today·now 옵션 없음) 자리 날(date.js NO_TODAY)을 쥐고 pending 을 켠다.
    // 값·시작일·시작 달도 없으면 보는 달을 정할 수 없어 뿌리에 data-today-pending 을 달고(calAttrs) CSS 가 달력 안을 감춘다(자리는 그대로).
    // 오늘 표시(aria-current="date")도 붙은 뒤($mount)에 단다. 서버에서 그린 첫 화면과 브라우저의 첫 그림이 같다(수화 어긋남 없음).
    // 붙은 뒤 calLive 가 기기 시간대의 오늘로 바꾸고, 값·시작 달이 없고 Tab 이 닿는 날이 아직 처음 자리면 그 날을 그 오늘로 다시 잡는다
    // (보는 달 규칙은 calRefocus). 오늘을 고정하려면 today 옵션(data-today)을 준다. 계약 변경(0.2 7단계 input, 0.2 그리는 중 시계 읽기 없앰)
    pending: !o.today,
    live: false,
    uid,
    view: "days", value: o.value || "", start: o.start || "", end: o.end || "", hover: "", focus: "",
    vy: 0, vm: 0, py: 0, ys: 0,
    dir: null, drawn: true, ghost: null, seq: 0
  });
  return initFocus(c);
}

/**
 * 붙은 뒤: 이 기기의 시계로 오늘을 다시 정하고 오늘 표시를 켠다(calInit 의 live).
 * 첫 그림(오늘을 몰라 자리 날이거나 받은 오늘)에서 잡은 Tab 날이 아직 처음 자리면 기기의 오늘로 다시 잡는다(보는 달까지 따라가는 조건은 calRefocus)
 * @param {Cal} c
 * @param {string} today
 * @returns {Cal}
 */
export function calLive(c, today) {
  if (c.live && c.today === today) return c;
  return calRefocus(c, { ...c, live: true, pending: false, today });
}

/**
 * 오늘·범위(min·max)가 바뀐 뒤 Tab 날을 다시 잡는다. 붙기 전이든 뒤든 같다.
 * - 값·시작일·시작 달이 있으면 아무것도 옮기지 않는다(옛 스크립트와 같다).
 * - 바뀌기 전 Tab 날이 처음 자리(오늘에서 나온 자리)였을 때만 다시 잡는다. 사람이 옮긴 Tab 날은 그대로 둔다.
 * - 보는 달은 날 판을 보고 있고 사람·API(setView)가 옮기지 않았을 때(처음 자리의 달)만 Tab 날을 따라간다.
 *   달·연 고르기 판이면 숨은 보는 달을 옮기지 않는다.
 * 첫 그림의 오늘이 기기의 오늘과 다르면(오늘을 받지 않아 몰랐을 때), 붙은 뒤 오늘과 그 오늘로 정한 범위
 * (React 예시의 max={오늘})가 차례로 들어온다. 그때마다 Tab 날이 기기의 오늘을 따른다
 * @param {Cal} prev 바뀌기 전 @param {Cal} next 바뀐 뒤 @returns {Cal}
 */
function calRefocus(prev, next) {
  if (prev.value || prev.start || prev.month || next.value || next.start || next.month) return next;
  const was = initFocus({ ...prev, focus: "" });
  if (prev.focus !== was.focus) return next;
  const n = initFocus({ ...next, focus: "" });
  if (n.focus === next.focus) return next;
  const follow = next.view === "days" && prev.vy === was.vy && prev.vm === was.vm;
  return follow ? n : { ...next, focus: n.focus };
}

/* ── 판정 ── */
/** @param {Cal} c @param {string} iso */
export function calDisabled(c, iso) {
  if ((c.min && iso < c.min) || (c.max && iso > c.max)) return true;
  const d = U.parseISO(iso);
  if (c.weekends && d && (d.getDay() === 0 || d.getDay() === 6)) return true;
  return !!(c.isDisabled && d && c.isDisabled(d, iso));
}
/** @param {Cal} c */
const isRange = c => c.mode === "range";
/** @param {Cal} c @param {Date} d */
const inView = (c, d) => {
  const idx = (d.getFullYear() - c.vy) * 12 + d.getMonth() - c.vm;
  return idx >= 0 && idx < c.months;
};
/** @param {Cal} c @param {Date} d @returns {Cal} */
const withView = (c, d) => ({ ...c, vy: d.getFullYear(), vm: d.getMonth() });
/** @param {Cal} c @param {Date} d @returns {Date} */
function clampFocus(c, d) {
  const iso = U.toISO(d);
  const x = U.clampISO(iso, c.min, c.max);
  return x === iso ? d : /** @type {Date} */ (U.parseISO(x));
}
/** @param {Cal} c @returns {Cal} */
function initFocus(c) {
  const base = c.value || c.start || c.focus || (c.month ? `${c.month}-01` : c.today);
  const raw = /** @type {Date} */ (U.parseISO(base) || U.parseISO(c.today));
  let d = clampFocus(c, raw);
  // 시작 날이 꺼져 있으면 가까운 앞날 중 고를 수 있는 날로. 62일 안에 없으면 처음 날(이번 달)에 둔다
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

/**
 * 판을 다시 그린다. dir: "next" | "prev" | "none" 이면 들어오는 움직임, null 이면 움직임 없음.
 * 옆으로 넘길 때(next·prev)는 이전 판을 나가는 판(ghost)으로 남겨 반대로 내보낸다
 * @param {Cal} prev 넘기기 전 상태 @param {Cal} c 넘긴 뒤 상태 @param {string | null} dir @param {Effect[]} fx @param {string} part 달력을 그린 부위
 * @returns {Cal}
 */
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

/** @param {Effect[]} fx @param {string} part */
const focusDay = (fx, part) => fx.push({ type: "focus", target: ref(part, DAY_FOCUS) });
/** @param {Effect[]} fx @param {string} part */
function focusPick(fx, part) {
  const first = ref(part, '[data-cherrie-part="pick"]');
  fx.push({ type: "focus-initial", strategies: [{ match: "ref", ref: ref(part, '[data-cherrie-part="pick"][aria-pressed="true"]') }, { match: "ref", ref: first }], fallback: first });
}

/** 바뀐 값의 알림 내용(옛 cherrie-calendar:change 의 detail)
 * @param {Cal} c */
export function calDetail(c) {
  return isRange(c) ? { start: c.start, end: c.end, complete: !!(c.start && c.end) } : { value: c.value };
}

/**
 * 사건 하나. 값을 바꾼 고르기면 changed 가 참이다(품은 부품이 알림·닫기를 정한다)
 * @param {Cal} c @param {any} e @param {Effect[]} fx @param {string} part 달력을 그린 부위(초점 효과의 기준)
 * @returns {{ cal: Cal, changed?: boolean }}
 */
export function calStep(c, e, fx, part) {
  switch (e.act) {
    case "choose": {
      const iso = e.iso;
      if (calDisabled(c, iso)) return { cal: c };
      const d = /** @type {Date} */ (U.parseISO(iso));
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
        // 초점 날도 같은 만큼 옮겨 화면 안에 둔다(없는 날이면 말일)
        n = { ...n, focus: U.toISO(clampFocus(n, U.addMonths(U.parseISO(c.focus) || new Date(c.vy, c.vm, 1), k))) };
        return { cal: redraw(c, n, k > 0 ? "next" : "prev", fx, part) };
      }
      if (c.view === "months") return { cal: redraw(c, { ...c, py: c.py + k }, k > 0 ? "next" : "prev", fx, part) };
      return { cal: redraw(c, { ...c, ys: c.ys + k * 12 }, k > 0 ? "next" : "prev", fx, part) };
    }
    case "title": {
      /** @type {Cal} */
      let n;
      if (c.view === "days") n = { ...c, view: "months", py: new Date(c.vy, c.vm + e.i, 1).getFullYear() };
      else if (c.view === "months") n = { ...c, view: "years", ys: c.py - 4 };
      else n = { ...c, view: "days" };
      n = redraw(c, n, "none", fx, part);
      if (n.view === "days") focusDay(fx, part); else focusPick(fx, part);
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

/** 처음으로: 날 판, 미리보기 없음, 값(없으면 오늘)의 달
 * @param {Cal} c @returns {Cal} */
export function calReset(c) {
  const n = initFocus({ ...c, view: "days", hover: "" });
  return withView(n, /** @type {Date} */ (U.parseISO(n.focus)));
}

/** 값 바꾸기(명령형). 단일
 * @param {Cal} c @param {string | null | undefined} iso @returns {Cal} */
export function calSetValue(c, iso) {
  let n = { ...c, value: iso || "", view: /** @type {"days"} */ ("days") };
  if (iso) n = { ...n, focus: iso };
  const d = U.parseISO(n.focus);
  return d && !inView(n, d) ? withView(n, d) : n;
}

/** 값 바꾸기(명령형). 기간
 * @param {Cal} c @param {string | null | undefined} s @param {string | null | undefined} e @returns {Cal} */
export function calSetRange(c, s, e) {
  let n = { ...c, start: s || "", end: e || "", hover: "", view: /** @type {"days"} */ ("days") };
  if (s) n = { ...n, focus: s };
  const d = U.parseISO(n.focus);
  return d && !inView(n, d) ? withView(n, d) : n;
}

/** 옵션 바꾸기(setOptions). 옛 옵션 이름: min, max, isDisabled, weekStart, months, mode, marks, markLabel, name…
 * @param {Cal} c @param {Record<string, any>} patch @returns {Cal} */
export function calPatch(c, patch) {
  const n = /** @type {Record<string, any>} */ ({ ...c });
  Object.keys(patch || {}).forEach(k => {
    const v = patch[k];
    if (k === "weekStart") n.weekStart = v === 1 || v === "1" ? 1 : 0;
    else if (k === "months") n.months = v === 2 || v === "2" ? 2 : 1;
    else if (k === "mode") n.mode = v === "range" ? "range" : "single";
    else if (k === "marks") n.marks = cleanMarks(parseMarks(v));
    else if (k === "disableWeekends" || k === "weekends") n.weekends = !!v;
    else if (k === "today") {
      // 빈 값은 「모른다」다. 붙기 전이면 자리 날로 두고 기다린다(calInit 의 pending). 붙은 뒤에는 부르는 쪽이 기기의 오늘을 준다
      n.today = v || (c.live ? c.today : U.NO_TODAY);
      n.pending = !v && !c.live;
    }
    else if (["min", "max", "markLabel", "name", "nameStart", "nameEnd", "month"].includes(k)) n[k] = v || "";
    else if (k === "isDisabled") n.isDisabled = typeof v === "function" ? v : null;
    else if (["value", "start", "end"].includes(k)) n[k] = v || "";
  });
  // 오늘·범위가 바뀌면 처음 자리의 Tab 날을 다시 잡는다(calRefocus)
  const moved = n.today !== c.today || n.min !== c.min || n.max !== c.max;
  return moved ? calRefocus(c, /** @type {Cal} */ (n)) : /** @type {Cal} */ (n);
}

/* ── 그리기 ── */

/** @param {any} v @returns {number} */
function markCount(v) {
  if (v && typeof v === "object") v = v.count;
  if (v === true) return 1;
  v = Number(v);
  return v > 0 ? Math.floor(v) : 0;
}
/** @param {Cal} c @param {string} iso @returns {string} */
function markText(c, iso) {
  const v = c.marks[iso], n = markCount(v);
  if (!n) return "";
  if (v && typeof v === "object" && v.label) return String(v.label).replace("{n}", /** @type {string} */ (/** @type {unknown} */ (n)));
  if (v === true) return c.markLabel ? c.markLabel.replace("{n}", /** @type {string} */ (/** @type {unknown} */ (1))) : "표시 있음";
  return (c.markLabel || "{n}건").replace("{n}", /** @type {string} */ (/** @type {unknown} */ (n)));
}
/** @param {Cal} c @param {string} iso */
function rangeKind(c, iso) {
  const s = c.start;
  let e = c.end;
  let preview = false;
  if (!s) return null;
  if (!e) {
    if (!c.hover) return iso === s ? { kind: "single", preview: false } : null;
    e = c.hover; preview = true;
  }
  const lo = s < e ? s : e, hi = s < e ? e : s;
  if (iso < lo || iso > hi) return null;
  const kind = lo === hi ? "single" : iso === lo ? "start" : iso === hi ? "end" : "middle";
  return { kind, preview: preview && iso !== s };
}

/**
 * 머리의 단추 묶음
 * @param {Cal} c @param {Send} send @param {boolean} ghost
 * @returns {VNode}
 */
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
  /** @param {number} i @returns {VNode} */
  const title = i => {
    /** @type {Record<string, any>} */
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
    tag: "div", key: "head", attrs: { "data-cherrie-part": "head" },
    children: [
      { tag: "button", key: "prev", attrs: { type: "button", "data-cherrie-part": "prev", "aria-label": `이전 ${unit}`, disabled: flag(pm) }, on: { click: () => send({ type: "cal", act: "shift", n: -1 }) }, children: [iconSlot("caret-left")] },
      title(0), title(1),
      { tag: "button", key: "next", attrs: { type: "button", "data-cherrie-part": "next", "aria-label": `다음 ${unit}`, disabled: flag(nm) }, on: { click: () => send({ type: "cal", act: "shift", n: 1 }) }, children: [iconSlot("caret-right")] }
    ]
  };
}

/**
 * 판 묶음의 안(날 표 또는 달·연 고르기). ghost 면 나가는 판의 사본(초점·id·처리기 없음)
 * @param {Cal} c @param {Send} send @param {boolean} ghost
 * @returns {VNode[]}
 */
function paneNodes(c, send, ghost) {
  if (c.view !== "days") return [pickerNode(c, send, ghost)];
  /** @type {VNode[]} */
  const out = [];
  // 이 화면에 Tab 이 닿는 날이 있는가(없으면 이번 달의 첫 고를 수 있는 날, 그것도 없으면 첫 날)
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
  const all = rows.flatMap(r => r.cells);
  let tab = all.find(x => x.iso === c.focus && !x.outside);
  if (!tab) tab = all.find(x => !x.outside && !x.dis) || all[0];

  rows.forEach(({ first, pm, cells }, i) => {
    const head = [];
    for (let k = 0; k < 7; k++) {
      const wd = (c.weekStart + k) % 7;
      head.push({ tag: "th", key: `w${k}`, attrs: { scope: "col", abbr: U.weekdayLong(wd) }, children: [U.weekdayShort(wd)] });
    }
    const body = [];
    for (let r = 0; r < 6; r++) {
      const tds = cells.slice(r * 7, r * 7 + 7).map(x => {
        let sel = false, kind = null, pv = false;
        if (isRange(c)) {
          const rk = rangeKind(c, x.iso);
          if (rk) { kind = rk.kind; pv = rk.preview; }
          sel = !!(kind && !pv);
        } else sel = x.iso === c.value;
        const n = markCount(c.marks[x.iso]);
        const base = U.fullName(x.d);
        const iso = x.iso;
        return {
          tag: "td", key: iso,
          attrs: {
            role: "gridcell", "data-cherrie-part": "cell", "data-date": iso, "data-outside": flag(x.outside),
            "aria-selected": sel ? "true" : "false", "data-selected": flag(sel),
            "data-range": kind || null, "data-preview": flag(pv), "data-mark": n ? String(Math.min(n, 3)) : null
          },
          children: [{
            tag: "button", key: "b",
            attrs: {
              type: "button", "data-cherrie-part": "day", "data-date": iso,
              tabindex: !ghost && x === tab ? "0" : "-1",
              "aria-label": n ? `${base}, ${markText(c, iso)}` : base,
              "aria-disabled": x.dis ? "true" : null, "data-disabled": flag(x.dis),
              "aria-current": c.live && iso === c.today ? "date" : null, "data-current": flag(c.live && iso === c.today)
            },
            on: ghost ? {} : {
              click: () => send({ type: "cal", act: "choose", iso }),
              keydown: (/** @type {NeutralEvent} */ ev) => {
                const d = x.d;
                let to = null;
                switch (ev.key) {
                  case "ArrowLeft": to = U.addDays(d, -1); break;
                  case "ArrowRight": to = U.addDays(d, 1); break;
                  case "ArrowUp": to = U.addDays(d, -7); break;
                  case "ArrowDown": to = U.addDays(d, 7); break;
                  case "PageUp": to = U.addMonths(d, ev.shiftKey ? -12 : -1); break;
                  case "PageDown": to = U.addMonths(d, ev.shiftKey ? 12 : 1); break;
                  case "Home": to = U.startOfWeek(d, c.weekStart); break;
                  case "End": to = U.endOfWeek(d, c.weekStart); break;
                  default: return;
                }
                ev.preventDefault();
                send({ type: "cal", act: "move", date: to });
              },
              focusin: () => send({ type: "cal", act: "focus-day", iso }),
              pointerover: () => { if (isRange(c) && c.start && !c.end) send({ type: "cal", act: "hover", iso }); }
            },
            children: [String(x.d.getDate())]
          }]
        };
      });
      body.push({ tag: "tr", key: `r${r}`, children: tds });
    }
    /** @type {Record<string, any>} */
    const gattrs = { role: "grid", "data-cherrie-part": "grid", "data-pane-month": pm };
    if (!ghost) gattrs["aria-labelledby"] = `${c.uid}-t${i}`;
    out.push({
      tag: "div", key: `pane-${pm}`, attrs: { "data-cherrie-part": "pane" },
      children: [{
        tag: "table", key: "t", attrs: gattrs,
        children: [
          { tag: "thead", key: "h", children: [{ tag: "tr", key: "r", children: head }] },
          { tag: "tbody", key: "b", children: body }
        ]
      }]
    });
  });
  return out;
}

/**
 * 달·연 고르기 판
 * @param {Cal} c @param {Send} send @param {boolean} ghost
 * @returns {VNode}
 */
function pickerNode(c, send, ghost) {
  const months = c.view === "months";
  /** @type {Array<{ attrs: Record<string, import("./contract").AttrValue>, text: string, act: MachineEvent | null, sel: string }>} */
  const picks = [];
  const cols = c.months === 2 ? 4 : 3;
  for (let i = 0; i < 12; i++) {
    let attrs, text, act, sel;
    if (months) {
      const ym = `${c.py}-${U.pad(i + 1)}`;
      const dis = (c.max && ym > c.max.slice(0, 7)) || (c.min && ym < c.min.slice(0, 7));
      const on = c.py === c.vy && i === c.vm;
      sel = `[data-cherrie-part="pick"][data-month="${i}"]`;
      attrs = { type: "button", "data-cherrie-part": "pick", "data-month": String(i), "aria-pressed": on ? "true" : "false", "data-pressed": flag(on),
        "aria-current": c.live && ym === c.today.slice(0, 7) ? "date" : null, "data-current": flag(c.live && ym === c.today.slice(0, 7)), "aria-disabled": dis ? "true" : null, "data-disabled": flag(dis) };
      text = `${i + 1}월`;
      act = dis ? null : { type: "cal", act: "pick-month", m: i };
    } else {
      const y = c.ys + i;
      const dis = (c.max && y > +c.max.slice(0, 4)) || (c.min && y < +c.min.slice(0, 4));
      sel = `[data-cherrie-part="pick"][data-year="${y}"]`;
      attrs = { type: "button", "data-cherrie-part": "pick", "data-year": String(y), "aria-pressed": y === c.vy ? "true" : "false", "data-pressed": flag(y === c.vy),
        "aria-current": c.live && y === +c.today.slice(0, 4) ? "date" : null, "data-current": flag(c.live && y === +c.today.slice(0, 4)), "aria-disabled": dis ? "true" : null, "data-disabled": flag(dis) };
      text = `${y}년`;
      act = dis ? null : { type: "cal", act: "pick-year", y };
    }
    picks.push({ attrs, text, act, sel });
  }
  return {
    tag: "div", key: months ? "months" : "years",
    attrs: { "data-cherrie-part": "picker", role: "group", "aria-label": months ? `${c.py}년의 월` : "연도" },
    children: picks.map((p, i) => ({
      tag: "button", key: `p${i}`, attrs: ghost ? { ...p.attrs, tabindex: "-1" } : p.attrs,
      on: ghost ? {} : {
        click: () => { if (p.act) send(p.act); },
        keydown: (/** @type {NeutralEvent} */ ev) => {
          let step = /** @type {Record<string, number | undefined>} */ ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols })[/** @type {string} */ (ev.key)];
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

/**
 * 달력의 안: 머리와 몸. 품은 부품은 이것을 달력 상자 VNode 의 자식으로 쓴다
 * @param {Cal} c @param {(e: any) => void} send
 * @returns {VNode[]}
 */
export function calNodes(c, send) {
  /** @type {Array<VNode>} */
  const body = [{
    tag: "div", key: "panes",
    attrs: { "data-cherrie-part": "panes", "data-dir": c.dir || null },
    children: paneNodes(c, send, false)
  }];
  if (c.ghost) {
    body.push({
      tag: "div", key: `ghost${c.ghost.n}`,
      attrs: { "data-cherrie-part": "ghost", "aria-hidden": "true", "data-dir": c.ghost.dir, inert: true },
      children: paneNodes(c.ghost.snap, send, true)
    });
  }
  return [
    headNodes(c, send, false),
    {
      tag: "div", key: "body", attrs: { "data-cherrie-part": "body" },
      on: { pointerleave: () => { if (isRange(c) && c.hover) send({ type: "cal", act: "hover", iso: "" }); } },
      children: body
    }
  ];
}

/** 달력 상자(뿌리 또는 팝오버 안 상자)의 속성: 보는 판·달 수
 * @param {Cal} c */
export const calAttrs = c => ({
  "data-view": c.view, "data-months": String(c.months),
  // 오늘을 아직 몰라 보는 달을 정하지 못했다(붙기 전). 값·시작일·시작 달이 있으면 그 달을 그리므로 달지 않는다
  "data-today-pending": flag(c.pending && !c.value && !c.start && !c.month)
});

/** 달력 상자의 keydown: 달·연 고르기 판에서 Esc 는 날 판으로(팝오버를 닫지 않는다)
 * @param {Cal} c @param {Send} send
 * @returns {(ev: NeutralEvent) => void} */
export function calKeydown(c, send) {
  return ev => {
    if (ev.key === "Escape" && c.view !== "days") {
      ev.stopPropagation(); ev.preventDefault();
      send({ type: "cal", act: "back" });
    }
  };
}

/* ── 부품: Calendar ── */

/** 값 글자(제어 값). 단일은 ISO 날짜, 기간은 ISO 8601 구간 「시작/끝」(한쪽이 비면 빈 글자) */
/** @param {Cal} c */
const calValue = c => (isRange(c) ? (c.start || c.end ? `${c.start}/${c.end}` : "") : c.value);

/**
 * 명령형 API. 날짜는 ISO 글자(YYYY-MM-DD)
 * @typedef {{
 *   getValue: () => string,
 *   getRange: () => { start: string, end: string },
 *   setValue: (iso?: string | null) => void,
 *   setRange: (start?: string | null, end?: string | null) => void,
 *   setMarks: (map?: Record<string, number | boolean | { count?: number }> | null, opts?: { label?: string }) => void,
 *   mark: (map?: Record<string, number | boolean | { count?: number }> | null, opts?: { label?: string }) => void,
 *   setView: (year: number, month: number) => void,
 *   setOptions: (patch?: {
 *     mode?: "single" | "range", weekStart?: number, months?: number, min?: string, max?: string,
 *     isDisabled?: ((d: Date, iso: string) => boolean) | null, weekends?: boolean, disableWeekends?: boolean,
 *     marks?: Record<string, number | boolean | { count?: number }>, markLabel?: string,
 *     name?: string, nameStart?: string, nameEnd?: string, month?: string, today?: string,
 *     value?: string, start?: string, end?: string,
 *   }) => void,
 *   reset: () => void,
 *   focus: () => void,
 * }} CalendarApi
 */
/**
 * 사건(cherrie-calendar:<사건>)과 detail. 단일은 value, 기간은 start·end·complete 가 온다
 * @typedef {{ change: { value?: string, start?: string, end?: string, complete?: boolean } }} CalendarEvents
 */

/** @type {import("./contract").ComponentSpec<CalendarApi, CalendarEvents>} */
export const calendar = {
  name: "calendar",
  parts: { root: { find: [{ self: true }], tag: "div" } },
  options: {
    mode: { attr: "data-mode", propType: '"single" | "range"' },
    weekStart: { attr: "data-week-start" },
    months: { attr: "data-months" },
    min: { attr: "data-min" }, max: { attr: "data-max" },
    value: { attr: "data-value" }, start: { attr: "data-start" }, end: { attr: "data-end" },
    name: { attr: "data-name" }, nameStart: { attr: "data-name-start" }, nameEnd: { attr: "data-name-end" },
    weekends: { attr: "data-disable-weekends", present: true },
    marks: { attr: "data-marks" }, markLabel: { attr: "data-mark-label" },
    month: { attr: "data-month" },
    // 오늘: 이 달력이나 조상의 data-today, 없으면 문서의 기준 시각(<html data-cherrie-now>), 그것도 없으면 기기 시계
    today: { ancestor: "[data-today]", attr: "data-today" },
    now: { ancestor: "[data-cherrie-now]", attr: "data-cherrie-now" }
  },
  controls: {
    value: {
      type: "string",
      get: (/** @type {CalState} */ s) => calValue(s.cal),
      set: v => ({ type: "set", value: v }),
      normalize: v => (v == null ? "" : String(v))
    }
  },
  create: init => createCalendar(init)
};

/** @param {Record<string, any>} o */
const todayOf = o => U.toISO(U.today({ today: o.today, now: o.now }));
/** 첫 그림의 오늘(붙기 전, date.js firstToday) @param {Record<string, any>} o */
const firstTodayOf = o => { const d = U.firstToday({ today: o.today, now: o.now }); return d ? U.toISO(d) : ""; };
/** @param {Record<string, any>} o @returns {Record<string, any>} */
const optsOf = o => ({
  mode: o.mode, weekStart: o.weekStart === "1" ? 1 : 0, months: o.months === "2" ? 2 : 1,
  min: o.min, max: o.max, value: o.value, start: o.start, end: o.end,
  name: o.name, nameStart: o.nameStart, nameEnd: o.nameEnd, weekends: !!o.weekends,
  marks: o.marks, markLabel: o.markLabel, month: o.month, today: firstTodayOf(o)
});

/** @typedef {{ cal: Cal, attrs: Record<string, any> }} CalState */

/** @param {import("./contract").MachineInit} init */
function createCalendar(init) {
  const o = /** @type {Record<string, any>} */ (init.options);
  const uid = calUid(init);
  /** @type {CalState} */
  const initial = { cal: calInit(optsOf(o), uid), attrs: o };
  const P = "root";

  /** @param {CalState} s @param {Effect[]} fx */
  function emit(s, fx) {
    const detail = calDetail(s.cal);
    fx.push(/** @satisfies {import("./contract").Emit<CalendarEvents, "change">} */ ({ type: "emit", target: ref(P), name: `cherrie-${init.name}:change`, detail }));
  }

  /** @param {CalState} s @param {MachineEvent} e @param {Effect[]} fx */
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
        // 제어 값·명령형: 단일은 ISO, 기간은 「시작/끝」
        const v = String(e.value || "");
        if (calValue(s.cal) === v) return s;
        if (isRange(s.cal)) {
          const [a, b] = v.split("/");
          return { ...s, cal: calSetRange(s.cal, U.parseISO(a) ? a : "", U.parseISO(b) ? b : "") };
        }
        return { ...s, cal: calSetValue(s.cal, U.parseISO(v) ? v : "") };
      }
      case "set-single":
        return { ...s, cal: calSetValue(s.cal, /** @type {string} */ (e.value)) };
      case "set-range":
        return { ...s, cal: calSetRange(s.cal, /** @type {string} */ (e.start), /** @type {string} */ (e.end)) };
      case "patch":
        return { ...s, cal: calPatch(s.cal, /** @type {Record<string, any>} */ (e.patch)) };
      case "view":
        return { ...s, cal: withView({ ...s.cal, view: "days" }, new Date(/** @type {number} */ (e.y), /** @type {number} */ (e.m) - 1, 1)) };
      case "reset":
        return { ...s, cal: calReset(s.cal) };
      case "focus": {
        const d = /** @type {Date} */ (U.parseISO(s.cal.focus) || U.parseISO(s.cal.today));
        focusDay(fx, P);
        return inView(s.cal, d) ? s : { ...s, cal: withView(s.cal, d) };
      }
      case "$options": {
        // 마크업 속성이 바뀌면 그 옵션만 따른다. 값 속성(data-value·data-start·data-end)도 바뀐 것만 받는다
        const n = /** @type {Record<string, any>} */ (e.options);
        const was = s.attrs;
        /** @type {Record<string, any>} */
        const patch = {};
        Object.keys(n).forEach(k => { if (n[k] !== was[k]) patch[k] = n[k]; });
        if (!Object.keys(patch).length) return s;
        const p = optsOf(n);
        /** @type {Record<string, any>} */
        const change = {};
        Object.keys(patch).forEach(k => {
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

  /** @param {CalState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    if (part !== "root") return bundle();
    return bundle(calAttrs(s.cal), { keydown: calKeydown(s.cal, send) });
  }

  /** @param {CalState} s @param {string} part @param {Send} send */
  function children(s, part, send) {
    if (part !== "root") return undefined;
    const c = s.cal;
    const kids = calNodes(c, send);
    /** @param {string} key @param {string} name @param {string} value @returns {VNode[]} */
    const hidden = (key, name, value) => (name ? [{ tag: "input", key, attrs: { type: "hidden", name, value: value || "" } }] : []);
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
    /** @param {(e: MachineEvent) => void} send @param {() => CalState} get */
    api: (send, get) => /** @satisfies {CalendarApi} */ ({
      getValue: () => get().cal.value,
      getRange: () => ({ start: get().cal.start, end: get().cal.end }),
      setValue: (/** @type {string | null | undefined} */ iso) => send({ type: "set-single", value: iso || "" }),
      setRange: (/** @type {string | null | undefined} */ a, /** @type {string | null | undefined} */ b) => send({ type: "set-range", start: a || "", end: b || "" }),
      setMarks: (/** @type {Record<string, number | boolean | { count?: number; }> | null | undefined} */ map, /** @type {{ label?: string } | undefined} */ opts) => send({ type: "patch", patch: { marks: map || {}, ...(opts && opts.label !== undefined ? { markLabel: opts.label || "" } : {}) } }),
      mark: (/** @type {Record<string, number | boolean | { count?: number; }> | null | undefined} */ map, /** @type {{ label?: string } | undefined} */ opts) => send({ type: "patch", patch: { marks: map || {}, ...(opts && opts.label !== undefined ? { markLabel: opts.label || "" } : {}) } }),
      setView: (/** @type {number} */ y, /** @type {number} */ m) => send({ type: "view", y, m }),
      setOptions: (/** @type {{ mode?: "single" | "range"; weekStart?: number; months?: number; min?: string; max?: string; isDisabled?: ((d: Date, iso: string) => boolean) | null; weekends?: boolean; disableWeekends?: boolean; marks?: Record<string, number | boolean | { count?: number; }>; markLabel?: string; name?: string; nameStart?: string; nameEnd?: string; month?: string; today?: string; value?: string; start?: string; end?: string; } | undefined} */ patch) => send({ type: "patch", patch: patch || {} }),
      reset: () => send({ type: "reset" }),
      focus: () => send({ type: "focus" })
    })
  });
}
