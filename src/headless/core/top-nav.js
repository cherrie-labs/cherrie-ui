/* TopNav — 위 막대. 내용이 스크롤되면 data-scrolled 를 단다(그림자). DOM 을 모른다.
   스크롤 상자: 뿌리의 data-scroll-target 이 가리키는 요소, 없으면 뿌리에서 가장 가까운 스크롤 상자, 그것도 없으면 창. */

import { createMachine, flag, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/**
 * 명령형 API
 * @typedef {{ refresh: () => void }} TopNavApi
 */
/** 사건(cherrie-top-nav:<사건>)과 detail. 알리는 사건이 없다 @typedef {import("./contract").NoEvents} TopNavEvents */

/** @type {import("./contract").ComponentSpec<TopNavApi, TopNavEvents>} */
export const topNav = {
  name: "top-nav",
  parts: {
    root: { find: [{ self: true }], tag: "header" },
    /** 스크롤 상자(뿌리의 data-scroll-target 이 가리키는 요소). 없으면 가장 가까운 스크롤 상자를 본다 */
    scroller: { find: [{ idref: "data-scroll-target" }], tag: "div" }
  },
  options: {
    target: { attr: "data-scroll-target" }
  },
  create: init => createMachine({
    initial: { scrolled: false, target: /** @type {string} */ (init.options.target) || "" },
    transition(s, e, fx) {
      switch (e.type) {
        case "watch":
          return watch(s, fx);
        case "scroll": {
          const on = /** @type {import("./contract").ScrollState} */ (e.scroll).scrollTop > 0;
          return on === s.scrolled ? s : { ...s, scrolled: on };
        }
        case "$options": {
          const target = /** @type {string} */ (/** @type {Record<string, unknown>} */ (e.options).target) || "";
          if (target === s.target) return s;
          return watch({ ...s, target }, fx);
        }
        default:
          return s;
      }
    },
    props(s, part) {
      return part === "root" ? bundle({ "data-scrolled": flag(s.scrolled) }) : bundle();
    },
    onConnect: send => { send({ type: "watch" }); return () => {}; },
    /** @type {(send: (e: import("./contract").MachineEvent) => void, get: () => { scrolled: boolean, target: string }) => TopNavApi} */
    api: send => ({ refresh: () => send({ type: "watch" }) })
  })
};

/** 스크롤 상자가 바뀌면 다시 지켜본다
 * @template {{ target: string }} S @param {S} s @param {import("./contract").Effect[]} fx @returns {S} */
function watch(s, fx) {
  fx.push(s.target
    ? { type: "observe", id: "scroll", on: "scroll", target: ref("scroller"), orWindow: ref("root"), then: { type: "scroll" } }
    : { type: "observe", id: "scroll", on: "scroll", target: ref("root"), scroller: "nearest", then: { type: "scroll" } });
  return s;
}
