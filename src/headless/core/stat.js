/* Stat — 큰 숫자를 글자 한 칸씩 나눠 쓰고, 값이 바뀌면 칸마다 튀어 오르게 한다. DOM 을 모른다.
   뿌리는 큰 숫자 요소(data-cherrie="stat")다. 처음 글자는 마크업에 쓴 글자다. 바꿀 때는 api.set(value).
   숫자 꼴은 가장 가까운 data-format 조상(묶음)이 정한다: exact(기본) 3,012,345 · compact 301.2만(문서 lang 이 ko 가 아니면 3M).
   data-decimals 는 exact 의 소수 자릿수, compact 의 줄임 소수 자릿수(기본 1).
   화면 낭독기는 숨긴 글자 하나(sr 부위)를 읽고, 칸(digit 부위)은 aria-hidden 이다. 튀어 오름(data-pop)은 set 으로 바꿀 때만 단다.
   옛 스크립트는 묶음을 클래스(.cherrie-stat-group)로 찾았다. 헤드리스는 data-format 을 단 조상을 찾는다(꼴이 없는 묶음은 exact).
   원천은 작성자가 쓴 글자다. 글자를 아직 모르면(React 의 첫 그림: 문서를 읽기 전) 칸을 그리지 않아 작성자 자식이 그대로 보이고,
   붙은 뒤 문서에서 읽은 글자·묶음 꼴($options)로 칸을 그린다. 꼴이 바뀌면 보일 글자를 다시 센다.
   다시 읽은 글자가 코어가 쓴 것(숨긴 칸 + 칸들 = 보인 글자 두 번)이면 받지 않는다. 다른 글자면 작성자가 바꾼 것이라 받고 튀어 오른다. */

import { createMachine, bundle, VISUALLY_HIDDEN } from "./machine.js";
import { createFormat } from "./format.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").VNode} VNode */
/**
 * raw: 작성자가 쓴 글자(마크업·자식). value: api.set 으로 준 값(없으면 undefined, 그때는 raw 를 꼴에 맞춰 보인다)
 * @typedef {{ options: Record<string, unknown>, raw: string, value: unknown, pop: boolean, rev: number }} StatState
 */

/**
 * 명령형 API
 * @typedef {{ set: (value: number | string) => void }} StatApi
 */

/** @type {import("./contract").ComponentSpec<StatApi, import("./contract").NoEvents>} */
export const stat = {
  name: "stat",
  parts: {
    root: { find: [{ self: true }], tag: "span" }
  },
  options: {
    // 처음 글자. 코어가 칸으로 나눠 다시 쓴 뒤의 글자는 다시 읽지 않는다(처음 한 번만 쓴다)
    text: { text: true },
    format: { ancestor: "[data-format]", attr: "data-format", default: "exact", propType: '"exact" | "compact"' },
    decimals: { attr: "data-decimals" },
    locale: { ancestor: "[lang]", attr: "lang", default: "ko" }
  },
  create: init => createStat(init)
};

/** 마크업에 쓴 「3,012,345」를 수로. 수가 아니면(「—」 등) null @param {unknown} text */
function parse(text) {
  const n = Number(String(text).replace(/,/g, ""));
  return text !== "" && Number.isFinite(n) ? n : null;
}

/**
 * 값 → 보일 글자
 * @param {unknown} value @param {Record<string, any>} o
 */
export function statText(value, o) {
  if (typeof value !== "number") return String(value);
  const d = o.decimals;
  if (o.format === "compact") {
    return createFormat().compact(value, { locale: o.locale || "ko", decimals: d === null || d === undefined ? 1 : Number(d), trim: true });
  }
  const n = Number(d || 0);
  return new Intl.NumberFormat("ko-KR", { minimumFractionDigits: n, maximumFractionDigits: n }).format(value);
}

/**
 * 보일 글자. set 으로 준 값은 묶음 꼴로, 작성자 글자는 줄인 꼴(compact)이면 정확한 값을 줄여 쓰고 exact 면 쓴 글자 그대로
 * @param {StatState} s
 */
function shownText(s) {
  if (s.value !== undefined) return statText(s.value, s.options);
  const n = s.options.format === "compact" ? parse(s.raw) : null;
  return n === null ? s.raw : statText(n, s.options);
}

/** @param {import("./contract").MachineInit} init */
function createStat(init) {
  const o = init.options;
  /** @type {StatState} */
  const initial = { options: o, raw: String(o.text ?? "").trim(), value: undefined, pop: false, rev: 0 };

  /** @param {StatState} s @param {any} e @returns {StatState} */
  function transition(s, e) {
    switch (e.type) {
      case "set":
        return { ...s, value: e.value, pop: true, rev: s.rev + 1 };
      case "$options": {
        const { text, ...rest } = /** @type {any} */ (e.options);
        const next = { ...s, options: { ...s.options, ...rest } };
        const t = String(text ?? "").trim();
        const shown = shownText(s);
        // 코어가 쓴 글자(보인 글자 두 번·한 번)와 지금 원문은 다시 받지 않는다. 빈 글자도 받지 않는다(그리기 전)
        if (t === "" || t === s.raw || t === shown || t === shown + shown) return next;
        // 처음 알게 된 글자(React: 문서를 읽기 전에는 몰랐다)는 튀지 않는다. 작성자가 바꾼 글자는 set 처럼 튄다
        const known = s.raw !== "" || s.value !== undefined;
        return { ...next, raw: t, value: undefined, pop: known, rev: known ? s.rev + 1 : s.rev };
      }
      default:
        return s;
    }
  }

  /** @param {StatState} s @returns {VNode[] | undefined} */
  function digits(s) {
    // 글자를 아직 모른다: 그리지 않는다(작성자 자식이 그대로 보인다)
    if (s.raw === "" && s.value === undefined) return undefined;
    const text = shownText(s);
    /** @type {VNode[]} */
    const out = [{ tag: "span", key: "sr", attrs: { "data-cherrie-part": "sr" }, style: { ...VISUALLY_HIDDEN }, children: [text] }];
    for (let i = 0; i < text.length; i++) {
      // 값이 바뀔 때마다 새 칸(열쇠에 rev)이라 튀어 오름이 처음부터 다시 돈다
      out.push({
        tag: "span", key: `d${s.rev}-${i}`,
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
    children: (s, part) => (part === "root" ? digits(s) : undefined),
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {StatApi} */ ({ set: (/** @type {string | number} */ value) => send({ type: "set", value }) })
  });
}
