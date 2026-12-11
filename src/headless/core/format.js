/* 서식 — 날짜·숫자·크기·시간 길이를 한 곳에서 같은 꼴로 만든다. 옛 src/js/02-format.js(Cherrie.format)를 코어로 옮긴 것.
   Intl 만 쓴다. DOM 을 모른다. 기본 로캘 ko-KR, 시간대는 실행 환경. 잘못된 값은 「—」.
   옛 것과 다른 점: 기준 시각(Cherrie.now)을 읽지 않는다. relative·day 의 기준 시각은 부르는 쪽이 넘긴다(없으면 지금).
   로캘은 전역 하나가 아니라 createFormat({ locale, timeZone }) 으로 만든 묶음마다 따로다. 조사는 text.js 의 josa·particle 을 그대로 낸다. */

import { josa, particle } from "./text.js";

export const DASH = "—";

/** Date·밀리초·ISO 글자를 Date 로. 읽지 못하면 null @param {unknown} v @returns {Date | null} */
export function toDate(v) {
  if (v === null || v === undefined || v === "") return null;
  const d = v instanceof Date ? v : new Date(/** @type {any} */ (v));
  return isNaN(d.getTime()) ? null : d;
}

/** @param {unknown} n @returns {number | null} */
function num(n) {
  if (n === null || n === undefined || n === "") return null;
  const x = Number(n);
  return isFinite(x) ? x : null;
}

/** @param {FormatOptions} [o] */
function dec(o) {
  const d = o && o.decimals;
  return /** @type {number} */ (d) > 0 ? Math.min(20, Math.floor(/** @type {number} */ (d))) : 0;
}

/** @type {Array<[number, string]>} */
const LATIN_UNITS = [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]];
/** @type {Array<[number, string]>} */
const KOREAN_UNITS = [[1e16, "경"], [1e12, "조"], [1e8, "억"], [1e4, "만"]];

/** @typedef {{ decimals?: number, locale?: string, style?: string, trim?: boolean }} FormatOptions */

/**
 * 서식 묶음 하나. 옛 Cherrie.format 과 같은 함수를 낸다(setLocale 대신 새 묶음을 만든다)
 * @param {{ locale?: string, timeZone?: string }} [opts]
 */
export function createFormat(opts = {}) {
  const locale = opts.locale || "ko-KR";
  const timeZone = opts.timeZone || undefined;
  const korean = /^ko/i.test(locale);
  /** @type {Record<string, any>} */
  const cache = {};

  /** @param {string} key @param {Intl.DateTimeFormatOptions} o */
  function dtf(key, o) {
    if (!cache[`d${key}`]) cache[`d${key}`] = new Intl.DateTimeFormat(locale, timeZone ? { ...o, timeZone } : o);
    return cache[`d${key}`];
  }
  /** @param {string} key @param {Intl.NumberFormatOptions} o */
  function nf(key, o) {
    if (!cache[`n${key}`]) cache[`n${key}`] = new Intl.NumberFormat(locale, o);
    return cache[`n${key}`];
  }

  /** 시간대를 반영한 연·월·일·시·분(두 자리 글자) @param {Date} d */
  function parts(d) {
    const f = dtf("parts", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    /** @type {Record<string, string>} */
    const out = {};
    f.formatToParts(d).forEach(/** @param {Intl.DateTimeFormatPart} p */ p => { out[p.type] = p.value; });
    if (out.hour === "24") out.hour = "00";
    return out;
  }

  /** @param {unknown} v @param {string} [style] @returns {string} */
  function date(v, style) {
    const d = toDate(v);
    if (!d) return DASH;
    const p = parts(d);
    switch (style || "datetime") {
      case "short": return `${p.month}-${p.day}`;
      case "full": return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
      case "time": return `${p.hour}:${p.minute}`;
      case "long":
        if (korean) return `${p.year}년 ${Number(p.month)}월 ${Number(p.day)}일`;
        return dtf("long", { dateStyle: "long" }).format(d);
      default: return `${p.month}-${p.day} ${p.hour}:${p.minute}`;
    }
  }

  /** 하루가 넘은 시각은 날짜로: 「12월 3일」, 해가 다르면 「2025년 12월 3일」 @param {unknown} v @param {unknown} [now] @returns {string} */
  function day(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || new Date();
    const p = parts(d);
    const same = p.year === parts(base).year;
    if (korean) return `${same ? "" : `${p.year}년 `}${Number(p.month)}월 ${Number(p.day)}일`;
    return dtf(same ? "md" : "ymd", same ? { month: "short", day: "numeric" } : { year: "numeric", month: "short", day: "numeric" }).format(d);
  }

  /** 「방금」·「3분 전」·「2시간 후」, 하루가 넘으면 날짜. now 가 없으면 지금 @param {unknown} v @param {unknown} [now] @returns {string} */
  function relative(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || new Date();
    const diff = d.getTime() - base.getTime();
    const abs = Math.abs(diff);
    if (abs < 60000) return "방금";
    const suffix = diff > 0 ? " 후" : " 전";
    const min = Math.floor(abs / 60000);
    if (min < 60) return `${min}분${suffix}`;
    const hour = Math.floor(abs / 3600000);
    if (hour < 24) return `${hour}시간${suffix}`;
    return day(d, base);
  }

  /** @param {unknown} n @param {FormatOptions} [o] @returns {string} */
  function number(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`n${d}`, { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  /** n 은 비율이다(0.256 → 25.6%) @param {unknown} n @param {FormatOptions} [o] @returns {string} */
  function percent(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`p${d}`, { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  /** @param {unknown} n @param {string} [code] @returns {string} */
  function currency(n, code) {
    const x = num(n);
    if (x === null) return DASH;
    const c = code || "KRW";
    if (c === "KRW") return `${number(Math.round(x))}원`;
    try { return nf(`c${c}`, { style: "currency", currency: c }).format(x); } catch { return DASH; }
  }

  /**
   * 큰 수 줄이기. 영어 1,234 → 1.2K, 한국어 12,345 → 1.2만.
   * o.locale(기본 이 묶음의 로캘), o.style "auto"|"latin"|"korean", o.decimals(기본 1), o.trim(끝의 .0 떼기)
   * @param {unknown} n @param {FormatOptions} [o]
   */
  function compact(n, o = {}) {
    const x = num(n);
    if (x === null) return DASH;
    const loc = o.locale || locale;
    const style = o.style || "auto";
    const ko = style === "korean" || (style === "auto" && /^ko/i.test(loc));
    const units = ko ? KOREAN_UNITS : LATIN_UNITS;
    const d = o.decimals === undefined ? 1 : Math.max(0, Math.min(3, Math.floor(o.decimals)));
    const sign = x < 0 ? "-" : "";
    const a = Math.abs(x);
    const fmt = new Intl.NumberFormat(ko ? "ko-KR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    for (let i = 0; i < units.length; i++) {
      let size = units[i][0];
      if (a < size) continue;
      let v = Math.round(a / /** @type {number} */ (size) * Math.pow(10, d)) / Math.pow(10, d);
      // 반올림해서 다음 단위에 닿으면(999,950 → 1000.0K) 한 단위 올린다
      if (i > 0 && v * /** @type {number} */ (size) >= /** @type {number} */ (units[i - 1][0])) {
        size = units[i - 1][0];
        v = Math.round(a / /** @type {number} */ (size) * Math.pow(10, d)) / Math.pow(10, d);
        i -= 1;
      }
      let text = fmt.format(v);
      if (o.trim) text = text.replace(/\.0+$/, "");
      return sign + text + units[i][1];
    }
    return sign + new Intl.NumberFormat(ko ? "ko-KR" : "en-US").format(Math.round(a));
  }

  return { locale, date, relative, day, number, percent, currency, bytes, duration, compact, particle, josa };
}

/** 크기: 1536 → 1.5KB @param {unknown} n */
export function bytes(n) {
  let x = num(n);
  if (x === null || x < 0) return DASH;
  const units = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  while (x >= 1024 && i < units.length - 1) { x /= 1024; i++; }
  if (i === 0) return `${Math.round(x)}B`;
  let s = x.toFixed(1);
  if (s === "1024.0" && i < units.length - 1) { s = "1.0"; i++; }
  return s.replace(/\.0$/, "") + units[i];
}

/** 시간 길이: 3723000 → 「1시간 2분」 @param {unknown} ms */
export function duration(ms) {
  const x = num(ms);
  if (x === null || x < 0) return DASH;
  const total = Math.floor(x / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const out = [];
  if (h) out.push(`${h}시간`);
  if (m) out.push(`${m}분`);
  if (s && !h) out.push(`${s}초`);
  return out.length ? out.join(" ") : "0초";
}

/** 시계 꼴: 65 → 「01:05」, 시가 있거나 withHours 면 「00:01:05」 @param {number} sec @param {boolean} [withHours] */
export function clock(sec, withHours) {
  /** @param {number} n */
  const pad = n => (n < 10 ? `0${n}` : String(n));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return withHours || h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

/** 기본 묶음(ko-KR, 실행 환경 시간대) */
export const format = createFormat();
