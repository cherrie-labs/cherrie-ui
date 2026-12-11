/* 날짜·시각 계산 — 날짜·시각 부품(Calendar·DateInput·DateRangeInput·TimeInput·DateTimeInput)이 함께 쓴다. DOM 을 모른다.
   src/js/04-date-util.js 의 계산 부분을 옮겼다. DOM 이 필요한 부분(오류 칸, 떠 있는 상자, 단추 만들기, 분기점 읽기)은
   코어의 부위·효과(field-error.js, popover 효과)로 바뀌었으므로 옮기지 않는다.
   모든 날짜는 사용자 기기의 시간대 기준 「벽시계 날짜」다. 문자열 꼴: 날짜 YYYY-MM-DD, 시각 HH:MM, 날짜+시각 YYYY-MM-DDTHH:MM. */

/** @param {number | string} n @param {number} [w] */
export function pad(n, w) {
  let s = String(n);
  while (s.length < (w || 2)) s = `0${s}`;
  return s;
}

/* ── 날짜 ── */
/** @param {number} y @param {number} m @param {number} d */
export function make(y, m, d) { return new Date(y, m, d); }
/** @param {number} y @param {number} mo @param {number} d */
export function valid(y, mo, d) {
  if (y < 1000 || y > 9999) return null;
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return dt;
}
/** @param {Date} d */
export function toISO(d) { return `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
/** @param {unknown} s */
export function parseISO(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s == null ? "" : s).trim());
  return m ? valid(+m[1], +m[2], +m[3]) : null;
}

/** Date·밀리초·ISO 글자를 Date 로. 못 읽으면 null */
/** @param {unknown} v */
export function toDateValue(v) {
  if (v == null || v === "") return null;
  const d = v instanceof Date ? new Date(v.getTime()) : new Date(/** @type {any} */ (v));
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * 오늘. 옛 스크립트의 today(el) 와 같은 차례로 본다: 부품이나 조상의 data-today(YYYY-MM-DD) → 기준 시각(data-cherrie-now 등) → 기기 시계.
 * 코어는 요소를 읽지 않으므로 연결 층이 옵션으로 읽어 준 글자(today, now)를 받는다
 * @param {{ today?: unknown, now?: unknown }} [o]
 */
export function today(o = {}) {
  const own = parseISO(o.today);
  if (own) return own;
  const n = toDateValue(o.now) || new Date();
  return make(n.getFullYear(), n.getMonth(), n.getDate());
}
/**
 * 오늘을 아직 모를 때 상태가 쥐는 자리 날. 화면에 오늘로 나오지 않는다(오늘 표시는 붙은 뒤에 달고, 이 날로 정한 달은 달력이 감춘다)
 */
export const NO_TODAY = "2000-01-01";
/**
 * 첫 그림의 오늘. today·now 를 받았으면 today() 와 같고, 없으면 null 이다(아직 모른다).
 * 그리는 중에는 기기 시계를 읽지 않는다: 서버와 브라우저의 첫 그림이 같고(수화가 어긋나지 않는다),
 * 그리는 중의 시계 읽기를 막는 정적 생성(Next.js cacheComponents)도 지난다. 붙은 뒤($mount)에 today() 로 정한다
 * @param {{ today?: unknown, now?: unknown }} [o]
 * @returns {Date | null}
 */
export function firstToday(o = {}) {
  return parseISO(o.today) || toDateValue(o.now) ? today(o) : null;
}
/** @param {Date} d @param {number} n */
export function addDays(d, n) { return make(d.getFullYear(), d.getMonth(), d.getDate() + n); }
/** @param {number} y @param {number} m */
export function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
/** 같은 날짜를 유지하되 그 달에 없으면 말일로 줄인다(1월 31일 + 1달 = 2월 28일)
 * @param {Date} d @param {number} n */
export function addMonths(d, n) {
  const t = d.getMonth() + n;
  const y = d.getFullYear() + Math.floor(t / 12);
  const m = ((t % 12) + 12) % 12;
  return make(y, m, Math.min(d.getDate(), daysInMonth(y, m)));
}
/** @param {Date} d @param {number} weekStart */
export function startOfWeek(d, weekStart) { return addDays(d, -((d.getDay() - weekStart + 7) % 7)); }
/** @param {Date} d @param {number} weekStart */
export function endOfWeek(d, weekStart) { return addDays(startOfWeek(d, weekStart), 6); }
/** @param {Date} d */
export function startOfMonth(d) { return make(d.getFullYear(), d.getMonth(), 1); }
/** @param {Date} d */
export function endOfMonth(d) { return make(d.getFullYear(), d.getMonth() + 1, 0); }

/** @type {string[] | null} */
let WEEKDAY_SHORT = null;
/** @type {string[] | null} */
let WEEKDAY_LONG = null;
/** @type {Intl.DateTimeFormat | null} */
let FULL_FMT = null;
function weekdayNames() {
  if (WEEKDAY_SHORT) return;
  const s = new Intl.DateTimeFormat("ko-KR", { weekday: "short" });
  const l = new Intl.DateTimeFormat("ko-KR", { weekday: "long" });
  /** @type {string[]} */
  const short = [];
  /** @type {string[]} */
  const long = [];
  for (let i = 0; i < 7; i++) {
    const d = make(2026, 9, 18 + i); // 2026-10-18 은 일요일
    short.push(s.format(d));
    long.push(l.format(d));
  }
  WEEKDAY_SHORT = short; WEEKDAY_LONG = long;
  FULL_FMT = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" });
}
/** @param {number} i */
export function weekdayShort(i) { weekdayNames(); return /** @type {string[]} */ (WEEKDAY_SHORT)[i]; }
/** @param {number} i */
export function weekdayLong(i) { weekdayNames(); return /** @type {string[]} */ (WEEKDAY_LONG)[i]; }
/** 화면 낭독기용 전체 이름: 2026년 10월 17일 토요일
 * @param {Date} d */
export function fullName(d) { weekdayNames(); return /** @type {Intl.DateTimeFormat} */ (FULL_FMT).format(d); }

/** 화면에 보이는 꼴. iso = 2026-10-17, long = 2026년 10월 17일 (토)
 * @param {Date} d @param {string} [kind] */
export function format(d, kind) {
  if (kind === "long") return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${weekdayShort(d.getDay())})`;
  return toISO(d);
}

/**
 * 직접 입력한 글자를 날짜로 읽는다. 2026-10-17 · 2026. 10. 17. · 2026/10/17 · 20261017 · 2026년 10월 17일
 * @param {unknown} text
 * @returns {{ empty: true } | { date: Date } | { error: "format" | "invalid" }}
 */
export function parseDateText(text) {
  const t = String(text == null ? "" : text).trim();
  if (!t) return { empty: true };
  const m = /^(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D*$/.exec(t) || /^(\d{4})(\d{2})(\d{2})$/.exec(t);
  if (!m) return { error: "format" };
  const d = valid(+m[1], +m[2], +m[3]);
  return d ? { date: d } : { error: "invalid" };
}

/* ── 시각 ── */
/** @param {number} h @param {number} m */
export function toHHMM(h, m) { return `${pad(h)}:${pad(m)}`; }
/** @param {unknown} s */
export function parseHHMM(s) {
  const m = /^(\d{2}):(\d{2})$/.exec(String(s == null ? "" : s).trim());
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return { h: +m[1], m: +m[2] };
}
/** 24시간 14:30, 12시간 오후 2:30
 * @param {{ h: number, m: number }} t @param {boolean} [hour12] */
export function formatTime(t, hour12) {
  if (!hour12) return toHHMM(t.h, t.m);
  const h = t.h % 12 === 0 ? 12 : t.h % 12;
  return `${(t.h < 12 ? "오전 " : "오후 ") + h}:${pad(t.m)}`;
}
/**
 * 14:30 · 1430 · 14 · 2:30 · 오후 2:30 · 오후 2시 30분 · 2:30 PM · 14시 30분 을 읽는다
 * @param {unknown} text
 * @returns {{ empty: true } | { h: number, m: number } | { error: "format" | "invalid" }}
 */
export function parseTimeText(text) {
  let t = String(text == null ? "" : text).trim().toLowerCase();
  if (!t) return { empty: true };
  let mer = null;
  if (/(오전|a\.?m\.?)/.test(t)) mer = "am";
  else if (/(오후|p\.?m\.?)/.test(t)) mer = "pm";
  t = t.replace(/오전|오후|a\.?m\.?|p\.?m\.?/g, "").trim();
  /** @type {number} */ let h;
  /** @type {number} */ let mi;
  /** @type {RegExpExecArray | null} */ let m;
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
/** @param {unknown} s */
export function splitDateTime(s) {
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(String(s == null ? "" : s).trim());
  return m ? { date: m[1], time: m[2] } : null;
}

/* ── 시간대 이름 ──
   Intl 이 주는 긴 이름(대한민국 표준시)이 제품 용어와 다른 두 곳만 이름표를 고친다. 나머지는 Intl 그대로다. */
/** @type {Record<string, string[]>} */
const ZONE_LABEL = { "Asia/Seoul": ["한국 표준시", "KST"], "Asia/Tokyo": ["일본 표준시", "JST"] };
/** @param {string} [zone] */
export function timeZoneLabel(zone) {
  /** @type {string} */ let id;
  try { id = zone || Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { id = "UTC"; }
  if (ZONE_LABEL[id]) return `${ZONE_LABEL[id][0]}(${ZONE_LABEL[id][1]})`;
  try {
    const now = new Date();
    const long = new Intl.DateTimeFormat("ko-KR", { timeZone: id, timeZoneName: "long" }).formatToParts(now).filter(p => p.type === "timeZoneName")[0];
    const off = new Intl.DateTimeFormat("en-US", { timeZone: id, timeZoneName: "shortOffset" }).formatToParts(now).filter(p => p.type === "timeZoneName")[0];
    const o = off ? off.value.replace("GMT", "UTC") : "";
    return (long ? long.value : id) + (o ? `(${o})` : "");
  } catch { return id; }
}

/* ── 어림 ── */
/** @param {string} iso @param {string} [min] @param {string} [max] */
export function clampISO(iso, min, max) {
  if (min && iso < min) return min;
  if (max && iso > max) return max;
  return iso;
}
