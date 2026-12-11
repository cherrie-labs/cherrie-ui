/* 생성물 — 고치지 않는다. 원천: src/headless/core/date.js. 다시 만들기: node scripts/build_packages.mjs */
export function pad(n, w) {
  let s = String(n);
  while (s.length < (w || 2)) s = `0${s}`;
  return s;
}
export function make(y, m, d) {
  return new Date(y, m, d);
}
export function valid(y, mo, d) {
  if (y < 1e3 || y > 9999) return null;
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return dt;
}
export function toISO(d) {
  return `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function parseISO(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s == null ? "" : s).trim());
  return m ? valid(+m[1], +m[2], +m[3]) : null;
}
export function toDateValue(v) {
  if (v == null || v === "") return null;
  const d = v instanceof Date ? new Date(v.getTime()) : new Date(
    /** @type {any} */
    v
  );
  return Number.isNaN(d.getTime()) ? null : d;
}
export function today(o = {}) {
  const own = parseISO(o.today);
  if (own) return own;
  const n = toDateValue(o.now) || /* @__PURE__ */ new Date();
  return make(n.getFullYear(), n.getMonth(), n.getDate());
}
export function firstToday(o = {}) {
  if (parseISO(o.today) || toDateValue(o.now)) return today(o);
  const n = /* @__PURE__ */ new Date();
  return make(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
}
export function addDays(d, n) {
  return make(d.getFullYear(), d.getMonth(), d.getDate() + n);
}
export function daysInMonth(y, m) {
  return new Date(y, m + 1, 0).getDate();
}
export function addMonths(d, n) {
  const t = d.getMonth() + n;
  const y = d.getFullYear() + Math.floor(t / 12);
  const m = (t % 12 + 12) % 12;
  return make(y, m, Math.min(d.getDate(), daysInMonth(y, m)));
}
export function startOfWeek(d, weekStart) {
  return addDays(d, -((d.getDay() - weekStart + 7) % 7));
}
export function endOfWeek(d, weekStart) {
  return addDays(startOfWeek(d, weekStart), 6);
}
export function startOfMonth(d) {
  return make(d.getFullYear(), d.getMonth(), 1);
}
export function endOfMonth(d) {
  return make(d.getFullYear(), d.getMonth() + 1, 0);
}
let WEEKDAY_SHORT = null;
let WEEKDAY_LONG = null;
let FULL_FMT = null;
function weekdayNames() {
  if (WEEKDAY_SHORT) return;
  const s = new Intl.DateTimeFormat("ko-KR", { weekday: "short" });
  const l = new Intl.DateTimeFormat("ko-KR", { weekday: "long" });
  const short = [];
  const long = [];
  for (let i = 0; i < 7; i++) {
    const d = make(2026, 9, 18 + i);
    short.push(s.format(d));
    long.push(l.format(d));
  }
  WEEKDAY_SHORT = short;
  WEEKDAY_LONG = long;
  FULL_FMT = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" });
}
export function weekdayShort(i) {
  weekdayNames();
  return (
    /** @type {string[]} */
    WEEKDAY_SHORT[i]
  );
}
export function weekdayLong(i) {
  weekdayNames();
  return (
    /** @type {string[]} */
    WEEKDAY_LONG[i]
  );
}
export function fullName(d) {
  weekdayNames();
  return (
    /** @type {Intl.DateTimeFormat} */
    FULL_FMT.format(d)
  );
}
export function format(d, kind) {
  if (kind === "long") return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${weekdayShort(d.getDay())})`;
  return toISO(d);
}
export function parseDateText(text) {
  const t = String(text == null ? "" : text).trim();
  if (!t) return { empty: true };
  const m = /^(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D*$/.exec(t) || /^(\d{4})(\d{2})(\d{2})$/.exec(t);
  if (!m) return { error: "format" };
  const d = valid(+m[1], +m[2], +m[3]);
  return d ? { date: d } : { error: "invalid" };
}
export function toHHMM(h, m) {
  return `${pad(h)}:${pad(m)}`;
}
export function parseHHMM(s) {
  const m = /^(\d{2}):(\d{2})$/.exec(String(s == null ? "" : s).trim());
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return { h: +m[1], m: +m[2] };
}
export function formatTime(t, hour12) {
  if (!hour12) return toHHMM(t.h, t.m);
  const h = t.h % 12 === 0 ? 12 : t.h % 12;
  return `${(t.h < 12 ? "오전 " : "오후 ") + h}:${pad(t.m)}`;
}
export function parseTimeText(text) {
  let t = String(text == null ? "" : text).trim().toLowerCase();
  if (!t) return { empty: true };
  let mer = null;
  if (/(오전|a\.?m\.?)/.test(t)) mer = "am";
  else if (/(오후|p\.?m\.?)/.test(t)) mer = "pm";
  t = t.replace(/오전|오후|a\.?m\.?|p\.?m\.?/g, "").trim();
  let h;
  let mi;
  let m;
  if (m = /^(\d{1,2})\s*(?:[:.]\s*(\d{1,2})|시\s*(?:(\d{1,2})\s*분?)?)?\s*$/.exec(t)) {
    h = +m[1];
    mi = m[2] != null ? +m[2] : m[3] != null ? +m[3] : 0;
  } else if (m = /^(\d{1,2})(\d{2})$/.exec(t)) {
    h = +m[1];
    mi = +m[2];
  } else return { error: "format" };
  if (mi > 59) return { error: "invalid" };
  if (mer) {
    if (h < 1 || h > 12) return { error: "invalid" };
    if (mer === "pm" && h < 12) h += 12;
    if (mer === "am" && h === 12) h = 0;
  } else if (h > 23) return { error: "invalid" };
  return { h, m: mi };
}
export function splitDateTime(s) {
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(String(s == null ? "" : s).trim());
  return m ? { date: m[1], time: m[2] } : null;
}
const ZONE_LABEL = { "Asia/Seoul": ["한국 표준시", "KST"], "Asia/Tokyo": ["일본 표준시", "JST"] };
export function timeZoneLabel(zone) {
  let id;
  try {
    id = zone || Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    id = "UTC";
  }
  if (ZONE_LABEL[id]) return `${ZONE_LABEL[id][0]}(${ZONE_LABEL[id][1]})`;
  try {
    const now = /* @__PURE__ */ new Date();
    const long = new Intl.DateTimeFormat("ko-KR", { timeZone: id, timeZoneName: "long" }).formatToParts(now).filter((p) => p.type === "timeZoneName")[0];
    const off = new Intl.DateTimeFormat("en-US", { timeZone: id, timeZoneName: "shortOffset" }).formatToParts(now).filter((p) => p.type === "timeZoneName")[0];
    const o = off ? off.value.replace("GMT", "UTC") : "";
    return (long ? long.value : id) + (o ? `(${o})` : "");
  } catch {
    return id;
  }
}
export function clampISO(iso, min, max) {
  if (min && iso < min) return min;
  if (max && iso > max) return max;
  return iso;
}
