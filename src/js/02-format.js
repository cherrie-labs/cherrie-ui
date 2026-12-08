/* Armatura.format — 날짜·숫자·크기·시간 길이와 한국어 조사를 한 곳에서 같은 꼴로 만든다.
   Intl 만 쓴다. 기본 로캘 ko-KR, 시간대는 실행 환경. 잘못된 값은 「—」. */
(() => {
  const DASH = "—";
  let locale = "ko-KR";
  let timeZone; // undefined = 실행 환경
  let cache = {};

  function setLocale(l, tz) {
    if (l) locale = l;
    timeZone = tz || undefined;
    cache = {};
  }

  function toDate(v) {
    if (v === null || v === undefined || v === "") return null;
    const d = v instanceof Date ? v : new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }

  function dtf(key, opts) {
    const k = `${key}|${locale}|${timeZone || ""}`;
    if (!cache[k]) {
      const o = {};
      for (const p in opts) o[p] = opts[p];
      if (timeZone) o.timeZone = timeZone;
      cache[k] = new Intl.DateTimeFormat(locale, o);
    }
    return cache[k];
  }

  /* 시간대를 반영한 연·월·일·시·분 (숫자 문자열, 두 자리) */
  function parts(d) {
    const f = dtf("parts", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const out = {};
    f.formatToParts(d).forEach(p => { out[p.type] = p.value; });
    if (out.hour === "24") out.hour = "00";
    return out;
  }

  function date(v, style) {
    const d = toDate(v);
    if (!d) return DASH;
    const p = parts(d);
    switch (style || "datetime") {
      case "short": return `${p.month}-${p.day}`;
      case "full": return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
      case "time": return `${p.hour}:${p.minute}`;
      case "long":
        if (/^ko/i.test(locale)) return `${p.year}년 ${Number(p.month)}월 ${Number(p.day)}일`;
        return dtf("long", { dateStyle: "long" }).format(d);
      default: return `${p.month}-${p.day} ${p.hour}:${p.minute}`;
    }
  }

  function relative(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || Armatura.now();
    const diff = d.getTime() - base.getTime();
    const abs = Math.abs(diff);
    const future = diff > 0;
    if (abs < 60000) return "방금";
    const suffix = future ? " 후" : " 전";
    const min = Math.floor(abs / 60000);
    if (min < 60) return `${min}분${suffix}`;
    const hour = Math.floor(abs / 3600000);
    if (hour < 24) return `${hour}시간${suffix}`;
    return day(d, base);
  }

  /* 하루가 넘은 시각은 날짜로 쓴다: 「12월 3일」, 해가 다르면 「2025년 12월 3일」.
     「10일 전」은 날짜를 찾기 어렵고, 전체 시각을 title 말풍선에 숨기면 손가락 화면에서 볼 수 없다 */
  function day(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || Armatura.now();
    const p = parts(d);
    const same = p.year === parts(base).year;
    if (/^ko/i.test(locale)) return `${same ? "" : `${p.year}년 `}${Number(p.month)}월 ${Number(p.day)}일`;
    return dtf(same ? "md" : "ymd", same ? { month: "short", day: "numeric" } : { year: "numeric", month: "short", day: "numeric" }).format(d);
  }

  function nf(key, opts) {
    const k = `${key}|${locale}`;
    if (!cache[k]) cache[k] = new Intl.NumberFormat(locale, opts);
    return cache[k];
  }

  function num(n) {
    if (n === null || n === undefined || n === "") return null;
    const x = Number(n);
    return isFinite(x) ? x : null;
  }

  function dec(o) {
    const d = o && o.decimals;
    return d > 0 ? Math.min(20, Math.floor(d)) : 0;
  }

  function number(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`n${d}`, { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  /* n 은 비율이다(0.256 → 25.6%). Intl 의 percent 와 같다 */
  function percent(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`p${d}`, { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  function currency(n, code) {
    const x = num(n);
    if (x === null) return DASH;
    code = code || "KRW";
    if (code === "KRW") return `${number(Math.round(x))}원`;
    try {
      return nf(`c${code}`, { style: "currency", currency: code }).format(x);
    } catch (e) { return DASH; }
  }

  function bytes(n) {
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

  function duration(ms) {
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


  /* 큰 수를 줄여 쓴다. 영어 1,234 → 1.2K · 10,000 → 10.0K · 2,500,000 → 2.5M (K·M·B·T)
     한국어 12,345 → 1.2만 · 350,000,000 → 3.5억 (만·억·조·경)
     o.locale: 기본은 setLocale 값. o.style: "auto"(로캘 따라) | "latin"(늘 K·M) | "korean"(늘 만·억)
     o.decimals: 기본 1. o.trim: true 면 끝의 .0 을 뗀다(10.0K → 10K).
     단위보다 작은 수(영어 1,000 미만·한국어 1만 미만)는 줄이지 않고 천 단위 쉼표로 쓴다. */
  const LATIN_UNITS = [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]];
  const KOREAN_UNITS = [[1e16, "경"], [1e12, "조"], [1e8, "억"], [1e4, "만"]];

  function compact(n, o) {
    o ??= {};
    const x = num(n);
    if (x === null) return DASH;
    const loc = o.locale || locale;
    const style = o.style || "auto";
    const korean = style === "korean" || (style === "auto" && /^ko/i.test(loc));
    const units = korean ? KOREAN_UNITS : LATIN_UNITS;
    const d = o.decimals === undefined ? 1 : Math.max(0, Math.min(3, Math.floor(o.decimals)));
    const sign = x < 0 ? "-" : "";
    const a = Math.abs(x);
    const fmt = new Intl.NumberFormat(korean ? "ko-KR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    for (let i = 0; i < units.length; i++) {
      let size = units[i][0];
      if (a < size) continue;
      let v = Math.round(a / size * Math.pow(10, d)) / Math.pow(10, d);
      // 반올림해서 다음 단위에 닿으면(999,950 → 1000.0K) 한 단위 올린다
      if (i > 0 && v * size >= units[i - 1][0]) { size = units[i - 1][0]; v = Math.round(a / size * Math.pow(10, d)) / Math.pow(10, d); i = i - 1; }
      let text = fmt.format(v);
      if (o.trim) text = text.replace(/\.0+$/, "");
      return sign + text + units[i][1];
    }
    return sign + new Intl.NumberFormat(korean ? "ko-KR" : "en-US").format(Math.round(a));
  }

  /* 조사: 낱말 끝 받침에 맞춰 「은/는」「이/가」「을/를」「과/와」「으로/로」 가운데 하나를 붙인다.
     particle("국그릇", "은/는") → "국그릇은". 받침 있는 쪽을 앞에 쓴다. 「으로/로」는 ㄹ 받침도 「로」다.
     한글로 끝나지 않으면(영문·숫자·기호) 받침을 알 수 없어 「은(는)」처럼 둘을 적는 대신 받침 없는 쪽을 쓴다.
     화면에 「은(는)」을 그대로 내면 템플릿 문자열을 보인 티가 난다.
     josa(word, pair) 는 조사만 돌려준다 — 낱말과 조사 사이에 따옴표가 낄 때 쓴다: `「${t}」${josa(t, "은/는")}` */
  function josa(word, pair) {
    const w = String(word == null ? "" : word), p = String(pair).split("/");
    const code = w.charCodeAt(w.length - 1) - 0xac00;
    if (!(code >= 0 && code < 11172)) return p[1];
    const jong = code % 28;
    const useFirst = p[0] === "으로" ? jong !== 0 && jong !== 8 : jong !== 0;
    return useFirst ? p[0] : p[1];
  }
  function particle(word, pair) {
    return String(word == null ? "" : word) + josa(word, pair);
  }

  Armatura.format = {
    date, relative, day, number, percent,
    currency, bytes, duration, compact, particle, josa, setLocale
  };
})();
