/* 생성물 — 고치지 않는다. 원천: src/headless/core/stat.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, VISUALLY_HIDDEN } from "./machine.js";
import { createFormat } from "./format.js";
export const stat = {
  name: "stat",
  parts: {
    root: { find: [{ self: true }], tag: "span" }
  },
  options: {
    // 처음 글자. 코어가 칸으로 나눠 다시 쓴 뒤의 글자는 다시 읽지 않는다(처음 한 번만 쓴다)
    text: { text: true },
    format: { ancestor: "[data-format]", attr: "data-format", default: "exact" },
    decimals: { attr: "data-decimals" },
    locale: { ancestor: "[lang]", attr: "lang", default: "ko" }
  },
  create: (init) => createStat(init)
};
function parse(text) {
  const n = Number(String(text).replace(/,/g, ""));
  return text !== "" && Number.isFinite(n) ? n : null;
}
export function statText(value, o) {
  if (typeof value !== "number") return String(value);
  const d = o.decimals;
  if (o.format === "compact") {
    return createFormat().compact(value, { locale: o.locale || "ko", decimals: d === null || d === void 0 ? 1 : Number(d), trim: true });
  }
  const n = Number(d || 0);
  return new Intl.NumberFormat("ko-KR", { minimumFractionDigits: n, maximumFractionDigits: n }).format(value);
}
function shownText(s) {
  if (s.value !== void 0) return statText(s.value, s.options);
  const n = s.options.format === "compact" ? parse(s.raw) : null;
  return n === null ? s.raw : statText(n, s.options);
}
function createStat(init) {
  const o = init.options;
  const initial = { options: o, raw: String(o.text ?? "").trim(), value: void 0, pop: false, rev: 0 };
  function transition(s, e) {
    switch (e.type) {
      case "set":
        return { ...s, value: e.value, pop: true, rev: s.rev + 1 };
      case "$options": {
        const { text, ...rest } = (
          /** @type {any} */
          e.options
        );
        const next = { ...s, options: { ...s.options, ...rest } };
        const t = String(text ?? "").trim();
        const shown = shownText(s);
        if (t === "" || t === s.raw || t === shown || t === shown + shown) return next;
        const known = s.raw !== "" || s.value !== void 0;
        return { ...next, raw: t, value: void 0, pop: known, rev: known ? s.rev + 1 : s.rev };
      }
      default:
        return s;
    }
  }
  function digits(s) {
    if (s.raw === "" && s.value === void 0) return void 0;
    const text = shownText(s);
    const out = [{ tag: "span", key: "sr", attrs: { "data-cherrie-part": "sr" }, style: { ...VISUALLY_HIDDEN }, children: [text] }];
    for (let i = 0; i < text.length; i++) {
      out.push({
        tag: "span",
        key: `d${s.rev}-${i}`,
        attrs: { "data-cherrie-part": "digit", "aria-hidden": "true", "data-pop": s.pop },
        style: { "--_i": String(i) },
        children: [text.charAt(i)]
      });
    }
    return out;
  }
  return createMachine({
    initial,
    transition,
    props: () => bundle(),
    children: (s, part) => part === "root" ? digits(s) : void 0,
    api: (send) => ({ set: (
      /** @param {unknown} value */
      (value) => send({ type: "set", value })
    ) })
  });
}
