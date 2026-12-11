/* CodeBlock — 복사와 펼치기. DOM 을 모른다.
   줄 나누기·칠하기·머리줄 만들기·펼칠 만큼 긴지 재기는 디자인 층(그리기)이 맡는다. 그리기가 단 부위 이름으로 조작부를 찾는다:
   copy(복사 단추)·copy-label(단추 글자)·status(알림 칸)·expand(펼치기 단추)·expand-label(그 글자). 코드 칸은 네이티브 pre 다.
   복사: 코드 칸의 글자(effect clipboard 의 from)를 1초 안에 쓴다. 되면 단추에 data-copied, 글자 「복사했습니다」, 알림 「코드를 복사했습니다.」.
   안 되면 코드 칸 글자를 골라 두고(select-text) 「선택했습니다」와 직접 복사하라는 알림. 1.5초 뒤 되돌린다.
   펼치기: 그리기가 data-collapsible 을 달면(최대 높이를 넘을 때) 접힌 채(data-collapsed)로 시작하고, 단추가 aria-expanded 와 글자를 바꾼다.
   넘침: 코드 칸이 가로로 넘치면 data-overflow-start·end 를 단다(넘침 명세 overflow 와 같은 셈). 옛 00-core 의 넘침 감시를 옮겼다.
   복사할 글자는 코드 칸의 줄마다 글자를 "\n" 으로 이어 읽는다(DOM 실행기의 lineText). 빈 줄도 남아 옛 스크립트가 쥔 원문과 같고,
   diff 의 기호 칸이 앞에 붙은 줄도 원문과 같다. innerText 는 빈 줄(높이만 CSS 로 준 빈 블록)을 버려 쓰지 않는다. */

import { createMachine, flag, bundle } from "./machine.js";
import { overflowFlags, sameFlags, overflowAttrs, NO_OVERFLOW } from "./overflow.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

const RESTORE_MS = 1500;
const CLIP_TIMEOUT = 1000;
const MSG = {
  ok: "코드를 복사했습니다.",
  fail: "복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요."
};

/**
 * 명령형 API
 * @typedef {{ copy: () => void, toggle: () => void }} CodeBlockApi
 */

/** @type {import("./contract").ComponentSpec<CodeBlockApi, import("./contract").NoEvents>} */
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
  create: init => createCodeBlock(init)
};

/** @typedef {{ collapsible: boolean, open: boolean, copied: boolean, label: string, status: string, over: import("./overflow.js").OverflowFlags }} CodeBlockState */

/** @param {import("./contract").MachineInit} init */
function createCodeBlock(init) {
  /** @type {CodeBlockState} */
  const initial = { collapsible: !!init.options.collapsible, open: false, copied: false, label: "복사", status: "", over: NO_OVERFLOW };

  /** @param {CodeBlockState} s @param {import("./contract").Effect[]} fx */
  function restore(s, fx) {
    fx.push({ type: "cancel-timer", id: "restore" });
    fx.push({ type: "timer", id: "restore", ms: RESTORE_MS, then: { type: "restore" } });
    return s;
  }

  /** @param {CodeBlockState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {CodeBlockState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
        fx.push({ type: "observe-overflow", id: "code", target: { $part: "code" }, then: "code-metrics", content: true, children: true });
        return s;
      case "code-metrics": {
        const over = overflowFlags(/** @type {any} */ (e));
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
        const collapsible = !!(/** @type {any} */ (e.options).collapsible);
        return collapsible === s.collapsible ? s : { ...s, collapsible };
      }
      default:
        return s;
    }
  }

  /** @param {CodeBlockState} s @param {string} part @param {string | undefined} _key @param {(e: import("./contract").MachineEvent) => void} send */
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

  /** @param {CodeBlockState} s @param {string} part */
  function children(s, part) {
    if (part === "copy-label") return [s.label];
    if (part === "status") return s.status ? [s.status] : [];
    if (part === "expand-label") return [s.open ? "접기" : "펼치기"];
    return undefined;
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    onConnect: send => { send({ type: "connect" }); return () => {}; },
    /** @type {(send: (e: import("./contract").MachineEvent) => void, get: () => CodeBlockState) => CodeBlockApi} */
    api: send => ({
      copy: () => send({ type: "copy" }),
      toggle: () => send({ type: "toggle" })
    })
  });
}
