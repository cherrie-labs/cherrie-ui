/* 생성물 — 고치지 않는다. 원천: src/headless/core/format.js. 다시 만들기: node scripts/build_packages.mjs */
import { josa, particle } from "./text.js";
export const DASH = "—";
export function toDate(v) {
  if (v === null || v === void 0 || v === "") return null;
  const d = v instanceof Date ? v : new Date(
    /** @type {any} */
    v
  );
  return isNaN(d.getTime()) ? null : d;
}
function num(n) {
  if (n === null || n === void 0 || n === "") return null;
  const x = Number(n);
  return isFinite(x) ? x : null;
}
function dec(o) {
  const d = o && o.decimals;
  return (
    /** @type {number} */
    d > 0 ? Math.min(20, Math.floor(
      /** @type {number} */
      d
    )) : 0
  );
}
const LATIN_UNITS = [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]];
const KOREAN_UNITS = [[1e16, "경"], [1e12, "조"], [1e8, "억"], [1e4, "만"]];
export function createFormat(opts = {}) {
  const locale = opts.locale || "ko-KR";
  const timeZone = opts.timeZone || void 0;
  const korean = /^ko/i.test(locale);
  const cache = {};
  function dtf(key, o) {
    if (!cache[`d${key}`]) cache[`d${key}`] = new Intl.DateTimeFormat(locale, timeZone ? { ...o, timeZone } : o);
    return cache[`d${key}`];
  }
  function nf(key, o) {
    if (!cache[`n${key}`]) cache[`n${key}`] = new Intl.NumberFormat(locale, o);
    return cache[`n${key}`];
  }
  function parts(d) {
    const f = dtf("parts", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const out = {};
    f.formatToParts(d).forEach(
      /** @param {Intl.DateTimeFormatPart} p */
      (p) => {
        out[p.type] = p.value;
      }
    );
    if (out.hour === "24") out.hour = "00";
    return out;
  }
  function date(v, style) {
    const d = toDate(v);
    if (!d) return DASH;
    const p = parts(d);
    switch (style || "datetime") {
      case "short":
        return `${p.month}-${p.day}`;
      case "full":
        return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
      case "time":
        return `${p.hour}:${p.minute}`;
      case "long":
        if (korean) return `${p.year}년 ${Number(p.month)}월 ${Number(p.day)}일`;
        return dtf("long", { dateStyle: "long" }).format(d);
      default:
        return `${p.month}-${p.day} ${p.hour}:${p.minute}`;
    }
  }
  function day(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || /* @__PURE__ */ new Date();
    const p = parts(d);
    const same = p.year === parts(base).year;
    if (korean) return `${same ? "" : `${p.year}년 `}${Number(p.month)}월 ${Number(p.day)}일`;
    return dtf(same ? "md" : "ymd", same ? { month: "short", day: "numeric" } : { year: "numeric", month: "short", day: "numeric" }).format(d);
  }
  function relative(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || /* @__PURE__ */ new Date();
    const diff = d.getTime() - base.getTime();
    const abs = Math.abs(diff);
    if (abs < 6e4) return "방금";
    const suffix = diff > 0 ? " 후" : " 전";
    const min = Math.floor(abs / 6e4);
    if (min < 60) return `${min}분${suffix}`;
    const hour = Math.floor(abs / 36e5);
    if (hour < 24) return `${hour}시간${suffix}`;
    return day(d, base);
  }
  function number(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`n${d}`, { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }
  function percent(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`p${d}`, { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }
  function currency(n, code) {
    const x = num(n);
    if (x === null) return DASH;
    const c = code || "KRW";
    if (c === "KRW") return `${number(Math.round(x))}원`;
    try {
      return nf(`c${c}`, { style: "currency", currency: c }).format(x);
    } catch {
      return DASH;
    }
  }
  function compact(n, o = {}) {
    const x = num(n);
    if (x === null) return DASH;
    const loc = o.locale || locale;
    const style = o.style || "auto";
    const ko = style === "korean" || style === "auto" && /^ko/i.test(loc);
    const units = ko ? KOREAN_UNITS : LATIN_UNITS;
    const d = o.decimals === void 0 ? 1 : Math.max(0, Math.min(3, Math.floor(o.decimals)));
    const sign = x < 0 ? "-" : "";
    const a = Math.abs(x);
    const fmt = new Intl.NumberFormat(ko ? "ko-KR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    for (let i = 0; i < units.length; i++) {
      let size = units[i][0];
      if (a < size) continue;
      let v = Math.round(a / /** @type {number} */
      size * Math.pow(10, d)) / Math.pow(10, d);
      if (i > 0 && v * /** @type {number} */
      size >= /** @type {number} */
      units[i - 1][0]) {
        size = units[i - 1][0];
        v = Math.round(a / /** @type {number} */
        size * Math.pow(10, d)) / Math.pow(10, d);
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
export function bytes(n) {
  let x = num(n);
  if (x === null || x < 0) return DASH;
  const units = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  while (x >= 1024 && i < units.length - 1) {
    x /= 1024;
    i++;
  }
  if (i === 0) return `${Math.round(x)}B`;
  let s = x.toFixed(1);
  if (s === "1024.0" && i < units.length - 1) {
    s = "1.0";
    i++;
  }
  return s.replace(/\.0$/, "") + units[i];
}
export function duration(ms) {
  const x = num(ms);
  if (x === null || x < 0) return DASH;
  const total = Math.floor(x / 1e3);
  const h = Math.floor(total / 3600);
  const m = Math.floor(total % 3600 / 60);
  const s = total % 60;
  const out = [];
  if (h) out.push(`${h}시간`);
  if (m) out.push(`${m}분`);
  if (s && !h) out.push(`${s}초`);
  return out.length ? out.join(" ") : "0초";
}
export function clock(sec, withHours) {
  const pad = (n) => n < 10 ? `0${n}` : String(n);
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  return withHours || h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
export const format = createFormat();
