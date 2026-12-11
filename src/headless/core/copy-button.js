/* CopyButton — 단추를 누르면 글자를 클립보드에 넣는다. DOM 을 모른다.
   뿌리는 단추(data-cherrie="copy")다. 복사할 글자: 뿌리의 data-copy, 없으면 대상(data-copy-target 이 가리키는 요소, 없으면 단추 바로 앞 형제)의 값·글자.
   대상의 값은 누를 때 읽는다(read-text). 앞 형제가 앞 복사 단추의 말풍선·알림 칸이면 대상이 없다.
   연결 층이 단추 안 맨 앞에 아이콘 자리(복사·체크), 단추 뒤에 말풍선과 화면 낭독기 알림 칸을 만들어 넣는다.
   성공하면 1.5초 동안 단추에 data-copied 와 「복사했습니다」 말풍선, 실패하면(권한 거절·1초 안에 답 없음) 대상 글자를 골라 두고 3초 동안 「선택했습니다」.
   어느 쪽이든 cherrie-copy:done(detail.text, detail.ok)을 낸다. */

import { createMachine, flag, ref, bundle, iconSlot, VISUALLY_HIDDEN } from "./machine.js";
import { createAnchor } from "./float.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */

/**
 * @typedef {{
 *   copy: string | null, targetText: string, label: string | null, ownText: string, type: string | null,
 *   copied: boolean, flash: "" | "ok" | "fail", bubbleText: string,
 * }} CopyState
 */

const SHOW_MS = 1500;
const OK_TEXT = "복사했습니다.";
const FAIL_TEXT = "복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.";

/**
 * 명령형 API
 * @typedef {{ copy: () => void }} CopyButtonApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ done: { text: string, ok: boolean } }} CopyButtonEvents
 */

/** @type {import("./contract").ComponentSpec<CopyButtonApi, CopyButtonEvents>} */
export const copyButton = {
  name: "copy",
  parts: {
    root: { find: [{ self: true }], tag: "button" },
    /** 복사할 글자를 가진 요소 */
    target: { find: [{ idref: "data-copy-target" }, { sibling: "previous", notParts: ["bubble", "live"] }], tag: "code" },
    /** 단추 안 맨 앞의 아이콘 자리(복사·체크 둘). 작성자가 data-cherrie-part="icon" 으로 두었으면 그것을 쓴다 */
    icon: { find: [{ part: true }], generate: { tag: "span", near: "root", where: "prepend" } },
    /** 단추 위에 뜨는 말풍선(최상위 층) */
    bubble: { generate: { tag: "span", near: "root", where: "after" } },
    /** 화면 낭독기 알림 칸 */
    live: { generate: { tag: "span", near: "root", where: "after" } }
  },
  options: {
    copy: { attr: "data-copy" },
    targetText: { any: [{ part: "target", prop: "value" }, { part: "target", text: true }], default: "" },
    label: { attr: "aria-label" },
    ownText: { text: true, default: "" },
    type: { attr: "type" },
    copied: { attr: "data-copied", present: true }
  },
  create: init => createCopyButton(init)
};

/** @param {MachineInit} init */
export function createCopyButton(init) {
  const anchor = createAnchor(init);
  const o0 = /** @type {Record<string, string | null | undefined>} */ (init.options);

  /** @type {CopyState} */
  const initial = {
    copy: o0.copy ?? null,
    targetText: String(o0.targetText || "").trim(),
    label: o0.label ?? null,
    ownText: o0.ownText || "",
    type: o0.type ?? null,
    copied: !!o0.copied,
    flash: "",
    bubbleText: ""
  };
  /** 지어 다는 이름: 단추에 글자가 없으면 「<복사할 글자> 복사」(40자 넘으면 「복사」). 작성자 이름(aria-label)이 있으면 쓰지 않는다.
      지금 상태에서 짓는다. React 처럼 처음에 문서를 읽지 못하는 연결 층은 그린 뒤 $options 로 대상 글자를 받는다 */
  /** @param {CopyState} s */
  function autoLabelOf(s) {
    if (s.ownText) return null;
    const t = textOf(s);
    return t && t.length <= 40 ? `${t} 복사` : "복사";
  }

  /** @param {CopyState} s */
  function textOf(s) {
    return s.copy !== null ? s.copy : s.targetText;
  }

  /**
   * @param {CopyState} s
   * @param {Effect[]} fx
   * @param {boolean} ok
   * @param {string} text
   * @returns {CopyState}
   */
  function flash(s, fx, ok, text) {
    fx.push({ type: "hide-popover", target: ref("bubble") });
    fx.push({ type: "show-popover", target: ref("bubble") });
    fx.push({ type: "announce", target: ref("live"), text: ok ? OK_TEXT : FAIL_TEXT });
    fx.push(/** @satisfies {import("./contract").Emit<CopyButtonEvents, "done">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:done`, detail: { text, ok } }));
    fx.push({ type: "timer", id: "flash", ms: ok ? SHOW_MS : SHOW_MS * 2, then: { type: "flash-end" } });
    return { ...s, copied: ok, flash: ok ? "ok" : "fail", bubbleText: ok ? "복사했습니다" : "선택했습니다" };
  }

  /**
   * @param {CopyState} s @param {string} text @param {Effect[]} fx
   * @returns {CopyState}
   */
  function copyText(s, text, fx) {
    if (text) fx.push({ type: "clipboard", target: ref("root"), text, then: { type: "copied", text }, otherwise: { type: "failed", text } });
    return s;
  }

  /**
   * @param {CopyState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {CopyState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        // data-copy 가 있으면 그 글자. 없으면 누른 때 대상의 값을 읽는다(입력 칸에 친 글자, 스크립트가 바꾼 값)
        if (s.copy !== null) return copyText(s, s.copy, fx);
        fx.push({ type: "read-text", target: ref("target"), then: { type: "read" } });
        return s;
      }
      case "read": {
        const text = String(e.text || "").trim();
        return copyText(text === s.targetText ? s : { ...s, targetText: text }, text, fx);
      }
      case "copied":
        return flash(s, fx, true, /** @type {string} */ (e.text));
      case "failed":
        fx.push({ type: "select-text", target: ref("target") });
        return flash(s, fx, false, /** @type {string} */ (e.text));
      case "flash-end":
        fx.push({ type: "hide-popover", target: ref("bubble") });
        return { ...s, copied: false, flash: "" };
      case "$options": {
        const o = /** @type {Record<string, string | null | undefined>} */ (e.options);
        return {
          ...s,
          copy: o.copy ?? null,
          targetText: String(o.targetText || "").trim(),
          // 문서에서 다시 읽은 이름이 이 기계가 지어 단 이름이면 작성자 이름이 아니다. 작성자 이름으로 받으면
          // 지은 이름을 거두고(React 는 속성을 지운다) 다시 읽으면 이름이 없어 또 짓는 되돌이가 생긴다
          label: o.label != null && o.label === autoLabelOf(s) ? s.label : o.label ?? null,
          ownText: o.ownText || "",
          type: o.type ?? null,
          copied: !!o.copied
        };
      }
      default:
        return s;
    }
  }

  /**
   * @param {CopyState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({
          type: s.type ? undefined : "button",
          "aria-label": s.label ? undefined : autoLabelOf(s) || undefined,
          "data-copied": flag(s.copied)
        }, { click: () => send({ type: "click" }) }, anchor.anchorStyle);
      case "icon":
        return bundle({ "data-cherrie-part": "icon" });
      case "bubble":
        // 처음부터 popover 다. 옛 스크립트는 처음 복사할 때 popover 를 달아, 그 전에는 빈 말풍선이 글자 줄의 한 칸(2px)으로 남았다
        return bundle({
          "data-cherrie-part": "bubble",
          "aria-hidden": "true",
          popover: "manual",
          "data-open": flag(!!s.flash)
        }, {}, anchor.floatStyle);
      case "live":
        return bundle({ "data-cherrie-part": "live", role: "status" }, {}, VISUALLY_HIDDEN);
      default:
        return bundle();
    }
  }

  /**
   * @param {CopyState} s
   * @param {string} part
   */
  function children(s, part) {
    if (part === "icon") return [iconSlot("copy"), iconSlot("check")];
    if (part === "bubble") return [s.bubbleText];
    return undefined;
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    /** @type {(send: (e: MachineEvent) => void, get: () => CopyState) => CopyButtonApi} */
    api: send => ({
      copy: () => send({ type: "click" })
    })
  });
}
