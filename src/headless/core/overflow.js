/* Overflow — 스크롤 칸이 넘치는지 알린다. DOM 을 모른다.
   칸의 크기·스크롤 치수를 효과 observe-overflow 로 받아, 앞(start)·뒤(end)로 더 있는지와 아래(bottom)에 더 있는지를 셈한다.
   결과는 칸에 data-overflow-start·data-overflow-end·data-overflow-bottom 으로 단다. CSS 가 끝을 흐리게 하거나 그림자를 그린다.
   바닐라 00-core 의 넘침 감시(Cherrie.overflow)와 같은 규칙이다: 8px 넘게 넘칠 때만 넘침으로 보고(반올림·오른쪽 여백 몇 px 는 뺀다),
   오른쪽에서 왼쪽으로 쓰는 문서의 음수 scrollLeft 는 절댓값으로 읽는다.
   이 명세(overflow)는 표 감싸개(Table.Wrap)가 쓰고, 셈하는 함수(overflowFlags)는 같은 표시를 다는 다른 코어(CodeBlock 의 코드 칸)가 함께 쓴다. */

import { createMachine, flag, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {{ start: boolean, end: boolean, bottom: boolean }} OverflowFlags */
/** @typedef {{ scrollTop: number, scrollLeft: number, scrollWidth: number, scrollHeight: number, clientWidth: number, clientHeight: number }} OverflowMetrics */

/** 넘침으로 볼 최소 폭(px) */
export const OVERFLOW_SLACK = 8;

/** @type {OverflowFlags} */
export const NO_OVERFLOW = Object.freeze({ start: false, end: false, bottom: false });

/**
 * 치수에서 넘침 표시를 셈한다
 * @param {OverflowMetrics} m
 * @returns {OverflowFlags}
 */
export function overflowFlags(m) {
  const max = m.scrollWidth - m.clientWidth;
  const x = Math.abs(m.scrollLeft);
  const maxY = m.scrollHeight - m.clientHeight;
  return {
    start: max > OVERFLOW_SLACK && x > 1,
    end: max > OVERFLOW_SLACK && x < max - 1,
    bottom: maxY > OVERFLOW_SLACK && m.scrollTop < maxY - 1
  };
}

/** @param {OverflowFlags} a @param {OverflowFlags} b */
export const sameFlags = (a, b) => a.start === b.start && a.end === b.end && a.bottom === b.bottom;

/** 넘침 표시 속성 @param {OverflowFlags} f */
export const overflowAttrs = f => ({
  "data-overflow-start": flag(f.start),
  "data-overflow-end": flag(f.end),
  "data-overflow-bottom": flag(f.bottom)
});

/** @type {import("./contract").ComponentSpec<import("./contract").NoApi, import("./contract").NoEvents>} */
export const overflow = {
  name: "overflow",
  parts: {
    root: { find: [{ self: true }], tag: "div" }
  },
  create: () => createOverflow()
};

function createOverflow() {
  /** @type {OverflowFlags} */
  const initial = NO_OVERFLOW;

  /** @param {OverflowFlags} s @param {any} e @param {import("./contract").Effect[]} fx @returns {OverflowFlags} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
        // 칸 크기는 그대로인데 안의 내용만 넓어지는 경우(표 행이 바뀜, 코드가 들어옴)도 잰다: 자식 크기와 더해지는 내용도 본다
        fx.push({ type: "observe-overflow", id: "box", target: { $part: "root" }, then: "metrics", content: true, children: true });
        return s;
      case "metrics": {
        const next = overflowFlags(e);
        return sameFlags(s, next) ? s : next;
      }
      default:
        return s;
    }
  }

  /** @param {OverflowFlags} s @param {string} part */
  function props(s, part) {
    // data-overflow-headless: 이 칸의 넘침 표시는 헤드리스 명세가 맡는다. 바닐라 00-core 의 넘침 감시는 이 표시가 있으면 건너뛴다
    // (SSR 쪽에서 바닐라 감시가 수화 전에 data-overflow-* 를 적어 서버 HTML 과 어긋나지 않게)
    return part === "root" ? bundle({ "data-overflow-headless": "", ...overflowAttrs(s) }) : bundle();
  }

  return createMachine({
    initial, transition, props, api: () => ({}),
    /** @param {(e: any) => void} send */
    onConnect: send => { send({ type: "connect" }); return () => {}; }
  });
}
