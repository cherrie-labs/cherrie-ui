/* 생성물 — 고치지 않는다. 원천: src/headless/core/overflow.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, bundle } from "./machine.js";
export const OVERFLOW_SLACK = 8;
export const NO_OVERFLOW = Object.freeze({ start: false, end: false, bottom: false });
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
export const sameFlags = (a, b) => a.start === b.start && a.end === b.end && a.bottom === b.bottom;
export const overflowAttrs = (f) => ({
  "data-overflow-start": flag(f.start),
  "data-overflow-end": flag(f.end),
  "data-overflow-bottom": flag(f.bottom)
});
export const overflow = {
  name: "overflow",
  parts: {
    root: { find: [{ self: true }], tag: "div" }
  },
  create: () => createOverflow()
};
function createOverflow() {
  const initial = NO_OVERFLOW;
  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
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
  function props(s, part) {
    return part === "root" ? bundle({ "data-overflow-headless": "", ...overflowAttrs(s) }) : bundle();
  }
  return createMachine({
    initial,
    transition,
    props,
    api: () => ({}),
    /** @param {(e: any) => void} send */
    onConnect: (send) => {
      send({ type: "connect" });
      return () => {
      };
    }
  });
}
