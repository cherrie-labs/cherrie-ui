/* 생성물 — 고치지 않는다. 원천: src/headless/core/top-nav.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle } from "./machine.js";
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
  create: (init) => createMachine({
    initial: { scrolled: false, target: (
      /** @type {string} */
      init.options.target || ""
    ) },
    transition(s, e, fx) {
      switch (e.type) {
        case "watch":
          return watch(s, fx);
        case "scroll": {
          const on = (
            /** @type {import("./contract").ScrollState} */
            e.scroll.scrollTop > 0
          );
          return on === s.scrolled ? s : { ...s, scrolled: on };
        }
        case "$options": {
          const target = (
            /** @type {string} */
            /** @type {Record<string, unknown>} */
            e.options.target || ""
          );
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
    onConnect: (send) => {
      send({ type: "watch" });
      return () => {
      };
    },
    api: (send) => ({ refresh: () => send({ type: "watch" }) })
  })
};
function watch(s, fx) {
  fx.push(s.target ? { type: "observe", id: "scroll", on: "scroll", target: ref("scroller"), orWindow: ref("root"), then: { type: "scroll" } } : { type: "observe", id: "scroll", on: "scroll", target: ref("root"), scroller: "nearest", then: { type: "scroll" } });
  return s;
}
