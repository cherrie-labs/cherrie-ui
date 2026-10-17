/* Armatura.format — 날짜·숫자·크기·시간 길이를 한 곳에서 같은 꼴로 만든다.
   Intl 만 쓴다. 기본 로캘 ko-KR, 시간대는 실행 환경. 잘못된 값은 「—」. */
(function () {
  var DASH = "—";
  var locale = "ko-KR";
  var timeZone; // undefined = 실행 환경
  var cache = {};

  function setLocale(l, tz) {
    if (l) locale = l;
    timeZone = tz || undefined;
    cache = {};
  }

  function toDate(v) {
    if (v === null || v === undefined || v === "") return null;
    var d = v instanceof Date ? v : new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }

  function dtf(key, opts) {
    var k = key + "|" + locale + "|" + (timeZone || "");
    if (!cache[k]) {
      var o = {};
      for (var p in opts) o[p] = opts[p];
      if (timeZone) o.timeZone = timeZone;
      cache[k] = new Intl.DateTimeFormat(locale, o);
    }
    return cache[k];
  }

  /* 시간대를 반영한 연·월·일·시·분 (숫자 문자열, 두 자리) */
  function parts(d) {
    var f = dtf("parts", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    var out = {};
    f.formatToParts(d).forEach(function (p) { out[p.type] = p.value; });
    if (out.hour === "24") out.hour = "00";
    return out;
  }

  function date(v, style) {
    var d = toDate(v);
    if (!d) return DASH;
    var p = parts(d);
    switch (style || "datetime") {
      case "short": return p.month + "-" + p.day;
      case "full": return p.year + "-" + p.month + "-" + p.day + " " + p.hour + ":" + p.minute;
      case "time": return p.hour + ":" + p.minute;
      case "long":
        if (/^ko/i.test(locale)) return p.year + "년 " + Number(p.month) + "월 " + Number(p.day) + "일";
        return dtf("long", { dateStyle: "long" }).format(d);
      default: return p.month + "-" + p.day + " " + p.hour + ":" + p.minute;
    }
  }

  function relative(v, now) {
    var d = toDate(v);
    if (!d) return DASH;
    var base = toDate(now) || new Date();
    var diff = d.getTime() - base.getTime();
    var abs = Math.abs(diff);
    var future = diff > 0;
    if (abs < 60000) return "방금";
    var suffix = future ? " 후" : " 전";
    var min = Math.floor(abs / 60000);
    if (min < 60) return min + "분" + suffix;
    var hour = Math.floor(abs / 3600000);
    if (hour < 24) return hour + "시간" + suffix;
    var day = Math.floor(abs / 86400000);
    if (day === 1) return future ? "내일" : "어제";
    if (day <= 7) return day + "일" + suffix;
    return date(d, "short");
  }

  function nf(key, opts) {
    var k = key + "|" + locale;
    if (!cache[k]) cache[k] = new Intl.NumberFormat(locale, opts);
    return cache[k];
  }

  function num(n) {
    if (n === null || n === undefined || n === "") return null;
    var x = Number(n);
    return isFinite(x) ? x : null;
  }

  function dec(o) {
    var d = o && o.decimals;
    return d > 0 ? Math.min(20, Math.floor(d)) : 0;
  }

  function number(n, o) {
    var x = num(n);
    if (x === null) return DASH;
    var d = dec(o);
    return nf("n" + d, { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  /* n 은 비율이다(0.256 → 25.6%). Intl 의 percent 와 같다 */
  function percent(n, o) {
    var x = num(n);
    if (x === null) return DASH;
    var d = dec(o);
    return nf("p" + d, { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  function currency(n, code) {
    var x = num(n);
    if (x === null) return DASH;
    code = code || "KRW";
    if (code === "KRW") return number(Math.round(x)) + "원";
    try {
      return nf("c" + code, { style: "currency", currency: code }).format(x);
    } catch (e) { return DASH; }
  }

  function bytes(n) {
    var x = num(n);
    if (x === null || x < 0) return DASH;
    var units = ["B", "KB", "MB", "GB", "TB"];
    var i = 0;
    while (x >= 1024 && i < units.length - 1) { x /= 1024; i++; }
    if (i === 0) return Math.round(x) + "B";
    var s = x.toFixed(1);
    if (s === "1024.0" && i < units.length - 1) { s = "1.0"; i++; }
    return s.replace(/\.0$/, "") + units[i];
  }

  function duration(ms) {
    var x = num(ms);
    if (x === null || x < 0) return DASH;
    var total = Math.floor(x / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    var out = [];
    if (h) out.push(h + "시간");
    if (m) out.push(m + "분");
    if (s && !h) out.push(s + "초");
    return out.length ? out.join(" ") : "0초";
  }


  /* 큰 수를 줄여 쓴다. 영어 1,234 → 1.2K · 10,000 → 10.0K · 2,500,000 → 2.5M (K·M·B·T)
     한국어 12,345 → 1.2만 · 350,000,000 → 3.5억 (만·억·조·경)
     o.locale: 기본은 setLocale 값. o.style: "auto"(로캘 따라) | "latin"(늘 K·M) | "korean"(늘 만·억)
     o.decimals: 기본 1. o.trim: true 면 끝의 .0 을 뗀다(10.0K → 10K).
     단위보다 작은 수(영어 1,000 미만·한국어 1만 미만)는 줄이지 않고 천 단위 쉼표로 쓴다. */
  var LATIN_UNITS = [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]];
  var KOREAN_UNITS = [[1e16, "경"], [1e12, "조"], [1e8, "억"], [1e4, "만"]];

  function compact(n, o) {
    o = o || {};
    var x = num(n);
    if (x === null) return DASH;
    var loc = o.locale || locale;
    var style = o.style || "auto";
    var korean = style === "korean" || (style === "auto" && /^ko/i.test(loc));
    var units = korean ? KOREAN_UNITS : LATIN_UNITS;
    var d = o.decimals === undefined ? 1 : Math.max(0, Math.min(3, Math.floor(o.decimals)));
    var sign = x < 0 ? "-" : "";
    var a = Math.abs(x);
    var fmt = new Intl.NumberFormat(korean ? "ko-KR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    for (var i = 0; i < units.length; i++) {
      var size = units[i][0];
      if (a < size) continue;
      var v = Math.round(a / size * Math.pow(10, d)) / Math.pow(10, d);
      // 반올림해서 다음 단위에 닿으면(999,950 → 1000.0K) 한 단위 올린다
      if (i > 0 && v * size >= units[i - 1][0]) { size = units[i - 1][0]; v = Math.round(a / size * Math.pow(10, d)) / Math.pow(10, d); i = i - 1; }
      var text = fmt.format(v);
      if (o.trim) text = text.replace(/\.0+$/, "");
      return sign + text + units[i][1];
    }
    return sign + new Intl.NumberFormat(korean ? "ko-KR" : "en-US").format(Math.round(a));
  }

  Armatura.format = {
    date: date, relative: relative, number: number, percent: percent,
    currency: currency, bytes: bytes, duration: duration, compact: compact, setLocale: setLocale
  };
})();
