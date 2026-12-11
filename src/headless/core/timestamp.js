/* Timestamp — <time datetime> 의 글자를 상대 시각(「3분 전」)이나 정한 꼴로 쓰고, 상대 시각이면 60초마다 다시 센다. DOM 을 모른다.
   원천은 마크업이다: datetime, data-style, 기준 시각(조상의 data-now → config({ now }) → <html data-cherrie-now> → 지금. 옛 00-core 와 같은 차례).
   앱이 datetime 을 바꾸면 연결 층이 다시 읽어 보내고($options) 코어가 새 글자를 쓴다. 글자가 바뀌면 data-swap 을 잠깐 단다(디자인 CSS 의 바뀜 움직임).
   글자는 붙은 뒤(start)에 처음 센다. 그 전(서버 그리기·수화 첫 그림)에는 비어 있다. 서버와 브라우저의 「지금」·시간대가 달라 글자가 어긋나지 않게 하려는 것이고, 옛 마크업도 스크립트가 돌기 전에는 비어 있었다.
   옛 스크립트와 다른 점: 화면에 보일 때만 세던 것(IntersectionObserver)은 하지 않는다. 숨어 있어도 60초마다 센다(글자만 바뀐다). */

import { createMachine, flag, bundle } from "./machine.js";
import { createFormat, toDate } from "./format.js";
import { configuredNow } from "./config.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {{ options: Record<string, any>, text: string, swap: boolean, rev: number, connected: boolean }} TimestampState */

const INTERVAL = 60000;

/**
 * 명령형 API
 * @typedef {{ refresh: () => void }} TimestampApi
 */

/** @type {import("./contract").ComponentSpec<TimestampApi, import("./contract").NoEvents>} */
export const timestamp = {
  name: "timestamp",
  parts: {
    root: { find: [{ self: true }], tag: "time" }
  },
  options: {
    datetime: { attr: "datetime" },
    // 꼴. React prop 이름 style 과 겹치지 않게 옵션 이름은 format 이다
    format: { attr: "data-style", default: "relative" },
    // 기준 시각: 가까운 조상의 data-now. React 는 Date 도 받는다(propType)
    now: { ancestor: "[data-now]", attr: "data-now", propType: "Date | string" },
    // 문서의 기준 시각. config({ now }) 가 이것보다 먼저다(그래서 now 와 따로 읽는다). 공개 prop 이 아니다
    pageNow: { ancestor: "html", attr: "data-cherrie-now", internal: true }
  },
  create: init => createTimestamp(init)
};

/** @param {import("./contract").MachineInit} init */
function createTimestamp(init) {
  /** 기준 시각: 요소·조상의 data-now → config 의 now(함수면 불러서) → 문서의 data-cherrie-now → 지금 @param {Record<string, any>} o */
  const nowOf = o => toDate(o.now) || configuredNow() || toDate(o.pageNow) || new Date();
  // 옛 Cherrie.format 처럼 로캘은 ko-KR 하나다(문서 lang 을 따르지 않는다)
  const f = createFormat();

  /** @param {Record<string, any>} o */
  function textOf(o) {
    const style = o.format || "relative";
    return style === "relative" ? f.relative(o.datetime, nowOf(o)) : f.date(o.datetime, style);
  }

  const o0 = init.options;
  /** @type {TimestampState} */
  const initial = { options: o0, text: "", swap: false, rev: 0, connected: false };
  /** @param {TimestampState} s */
  const relative = s => (s.options.format || "relative") === "relative";

  /** 글자를 다시 센다. 바뀌었으면 data-swap 을 달고 움직임이 끝나면 뗀다 */
  /** @param {TimestampState} s @param {import("./contract").Effect[]} fx @param {boolean} animate @returns {TimestampState} */
  function recount(s, fx, animate) {
    const text = textOf(s.options);
    if (text === s.text) return s;
    if (!animate) return { ...s, text };
    fx.push({ type: "exit", target: { $part: "root" }, then: { type: "swap-end", rev: s.rev + 1 } });
    return { ...s, text, swap: true, rev: s.rev + 1 };
  }

  /** @param {TimestampState} s @param {import("./contract").Effect[]} fx */
  function arm(s, fx) {
    if (relative(s)) fx.push({ type: "timer", id: "tick", ms: INTERVAL, then: { type: "tick" } });
    else fx.push({ type: "cancel-timer", id: "tick" });
  }

  /** @param {TimestampState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {TimestampState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "start": {
        // 붙은 순간 처음 센다(움직임 없이)
        const next = recount({ ...s, connected: true }, fx, false);
        arm(next, fx);
        return next;
      }
      case "tick": {
        const next = recount(s, fx, true);
        arm(next, fx);
        return next;
      }
      case "refresh":
        return s.connected ? recount(s, fx, true) : s;
      case "$options": {
        const next = { ...s, options: /** @type {any} */ (e.options) };
        if (!s.connected) return next;
        const out = recount(next, fx, true);
        if (relative(out) !== relative(s)) arm(out, fx);
        return out;
      }
      case "swap-end":
        return e.rev === s.rev ? { ...s, swap: false } : s;
      default:
        return s;
    }
  }

  return createMachine({
    initial,
    transition,
    props: (s, part) => (part === "root" ? bundle({ "data-swap": flag(s.swap) }) : bundle()),
    children: (s, part) => (part === "root" ? [s.text] : undefined),
    onConnect: send => { send({ type: "start" }); return () => {}; },
    /** @type {(send: (e: import("./contract").MachineEvent) => void, get: () => TimestampState) => TimestampApi} */
    api: send => ({ refresh: () => send({ type: "refresh" }) })
  });
}
