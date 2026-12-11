/* 생성물 — 고치지 않는다. 원천: src/headless/core/code-block.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, bundle } from "./machine.js";
import { overflowFlags, sameFlags, overflowAttrs, NO_OVERFLOW } from "./overflow.js";
const RESTORE_MS = 1500;
const CLIP_TIMEOUT = 1e3;
const MSG = {
  ok: "코드를 복사했습니다.",
  fail: "복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요."
};
export const codeBlock = {
  name: "code-block",
  parts: {
    root: { find: [{ self: true }] },
    code: { find: [{ native: "pre" }], tag: "pre" },
    copy: { find: [{ part: true }], tag: "button" },
    "copy-label": { find: [{ part: true }], tag: "span" },
    status: { find: [{ part: true }], tag: "span" },
    expand: { find: [{ part: true }], tag: "button" },
    "expand-label": { find: [{ part: true }], tag: "span" }
  },
  options: {
    // 그리기가 펼칠 만큼 길다고 잰 표시
    collapsible: { attr: "data-collapsible", present: true }
  },
  create: (init) => createCodeBlock(init)
};
function createCodeBlock(init) {
  const initial = { collapsible: !!init.options.collapsible, open: false, copied: false, label: "복사", status: "", over: NO_OVERFLOW };
  function restore(s, fx) {
    fx.push({ type: "cancel-timer", id: "restore" });
    fx.push({ type: "timer", id: "restore", ms: RESTORE_MS, then: { type: "restore" } });
    return s;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
        fx.push({ type: "observe-overflow", id: "code", target: { $part: "code" }, then: "code-metrics", content: true, children: true });
        return s;
      case "code-metrics": {
        const over = overflowFlags(
          /** @type {any} */
          e
        );
        return sameFlags(s.over, over) ? s : { ...s, over };
      }
      case "copy":
        fx.push({ type: "clipboard", from: { $part: "code" }, timeout: CLIP_TIMEOUT, then: { type: "copied" }, otherwise: { type: "copy-failed" } });
        return s;
      case "copied":
        return restore({ ...s, copied: true, label: "복사했습니다", status: MSG.ok }, fx);
      case "copy-failed":
        fx.push({ type: "select-text", target: { $part: "code" } });
        return restore({ ...s, label: "선택했습니다", status: MSG.fail }, fx);
      case "restore":
        return { ...s, copied: false, label: "복사", status: "" };
      case "toggle":
        return { ...s, open: !s.open };
      case "$options": {
        const collapsible = !!/** @type {any} */
        e.options.collapsible;
        return collapsible === s.collapsible ? s : { ...s, collapsible };
      }
      default:
        return s;
    }
  }
  function props(s, part, _key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-collapsed": flag(s.collapsible && !s.open) });
      case "code":
        return bundle(overflowAttrs(s.over));
      case "copy":
        return bundle({ "data-copied": flag(s.copied) }, { click: () => send({ type: "copy" }) });
      case "expand":
        return bundle({ "aria-expanded": s.open ? "true" : "false" }, { click: () => send({ type: "toggle" }) });
      default:
        return bundle();
    }
  }
  function children(s, part) {
    if (part === "copy-label") return [s.label];
    if (part === "status") return s.status ? [s.status] : [];
    if (part === "expand-label") return [s.open ? "접기" : "펼치기"];
    return void 0;
  }
  return createMachine({
    initial,
    transition,
    props,
    children,
    onConnect: (send) => {
      send({ type: "connect" });
      return () => {
      };
    },
    api: (send) => ({
      copy: () => send({ type: "copy" }),
      toggle: () => send({ type: "toggle" })
    })
  });
}
