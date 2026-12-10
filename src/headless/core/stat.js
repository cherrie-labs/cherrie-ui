/* Stat — 큰 숫자를 글자 한 칸씩 나눠 쓰고, 값이 바뀌면 칸마다 튀어 오르게 한다. DOM 을 모른다.
   뿌리는 큰 숫자 요소(data-cherrie="stat")다. 처음 글자는 마크업에 쓴 글자다. 바꿀 때는 api.set(value).
   숫자 꼴은 가장 가까운 data-format 조상(묶음)이 정한다: exact(기본) 3,012,345 · compact 301.2만(문서 lang 이 ko 가 아니면 3M).
   data-decimals 는 exact 의 소수 자릿수, compact 의 줄임 소수 자릿수(기본 1).
   화면 낭독기는 숨긴 글자 하나(sr 부위)를 읽고, 칸(digit 부위)은 aria-hidden 이다. 튀어 오름(data-pop)은 set 으로 바꿀 때만 단다.
   옛 스크립트는 묶음을 클래스(.cherrie-stat-group)로 찾았다. 헤드리스는 data-format 을 단 조상을 찾는다(꼴이 없는 묶음은 exact). */

import { createMachine, bundle, VISUALLY_HIDDEN } from "./machine.js";
import { createFormat } from "./format.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {{ options: Record<string, unknown>, text: string, pop: boolean, rev: number }} StatState */

/** @type {ComponentSpec} */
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

/** @param {import("./contract").MachineInit} init */
function createStat(init) {
  const o = init.options;
  const first = String(o.text || "").trim();
  // 줄인 꼴(compact)은 마크업의 정확한 값을 줄여 쓴다. exact 는 쓴 글자 그대로
  const n = o.format === "compact" ? parse(first) : null;
  /** @type {StatState} */
  const initial = { options: o, text: n === null ? first : statText(n, o), pop: false, rev: 0 };

  /** @param {StatState} s @param {any} e @returns {StatState} */
  function transition(s, e) {
    switch (e.type) {
      case "set":
        return { ...s, text: statText(e.value, s.options), pop: true, rev: s.rev + 1 };
      case "$options": {
        // 글자(text)는 코어가 쓴 것이라 다시 받지 않는다. 꼴만 받는다
        const { text, ...rest } = /** @type {any} */ (e.options);
        return { ...s, options: { ...s.options, ...rest } };
      }
      default:
        return s;
    }
  }

  /** @param {StatState} s @returns {VNode[]} */
  function digits(s) {
    /** @type {VNode[]} */
    const out = [{ tag: "span", key: "sr", attrs: { "data-cherrie-part": "sr" }, style: { ...VISUALLY_HIDDEN }, children: [s.text] }];
    for (let i = 0; i < s.text.length; i++) {
      // 값이 바뀔 때마다 새 칸(열쇠에 rev)이라 튀어 오름이 처음부터 다시 돈다
      out.push({
        tag: "span", key: `d${s.rev}-${i}`,
        attrs: { "data-cherrie-part": "digit", "aria-hidden": "true", "data-pop": s.pop },
        style: { "--_i": String(i) },
        children: [s.text.charAt(i)]
      });
    }
    return out;
  }

  return createMachine({
    initial,
    transition,
    props: () => bundle(),
    children: (s, part) => (part === "root" ? digits(s) : undefined),
    api: send => ({ set: /** @param {unknown} value */ value => send({ type: "set", value }) })
  });
}
