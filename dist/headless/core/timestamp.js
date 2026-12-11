/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/timestamp.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, bundle } from "./machine.js";
import { createFormat, toDate } from "./format.js";
import { configuredNow } from "./config.js";
const INTERVAL = 6e4;
export const timestamp = { name: "timestamp", parts: { root: { find: [{ self: true }], tag: "time" } }, options: { datetime: { attr: "datetime" }, format: { attr: "data-style", default: "relative" }, now: { ancestor: "[data-now]", attr: "data-now", propType: "Date | string" }, pageNow: { ancestor: "html", attr: "data-cherrie-now", internal: true } }, create: (init) => createTimestamp(init) };
function createTimestamp(init) {
  const nowOf = (o) => toDate(o.now) || configuredNow() || toDate(o.pageNow) || /* @__PURE__ */ new Date();
  const f = createFormat();
  function textOf(o) {
    const style = o.format || "relative";
    return style === "relative" ? f.relative(o.datetime, nowOf(o)) : f.date(o.datetime, style);
  }
  const o0 = init.options;
  const initial = { options: o0, text: "", swap: false, rev: 0, connected: false };
  const relative = (s) => (s.options.format || "relative") === "relative";
  function recount(s, fx, animate) {
    const text = textOf(s.options);
    if (text === s.text) return s;
    if (!animate) return { ...s, text };
    fx.push({ type: "exit", target: { $part: "root" }, then: { type: "swap-end", rev: s.rev + 1 } });
    return { ...s, text, swap: true, rev: s.rev + 1 };
  }
  function arm(s, fx) {
    if (relative(s)) fx.push({ type: "timer", id: "tick", ms: INTERVAL, then: { type: "tick" } });
    else fx.push({ type: "cancel-timer", id: "tick" });
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "start": {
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
        const next = { ...s, options: e.options };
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
  return createMachine({ initial, transition, props: (s, part) => part === "root" ? bundle({ "data-swap": flag(s.swap) }) : bundle(), children: (s, part) => part === "root" ? [s.text] : void 0, onConnect: (send) => {
    send({ type: "start" });
    return () => {
    };
  }, api: (send) => ({ refresh: () => send({ type: "refresh" }) }) });
}
