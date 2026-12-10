/* CopyButton — 단추를 누르면 글자를 클립보드에 넣는다. DOM 을 모른다.
   뿌리는 단추(data-cherrie="copy")다. 복사할 글자: 뿌리의 data-copy, 없으면 대상(data-copy-target 이 가리키는 요소, 없으면 단추 바로 앞 형제)의 값·글자.
   연결 층이 단추 안 맨 앞에 아이콘 자리(복사·체크), 단추 뒤에 말풍선과 화면 낭독기 알림 칸을 만들어 넣는다.
   성공하면 1.5초 동안 단추에 data-copied 와 「복사했습니다」 말풍선, 실패하면(권한 거절·1초 안에 답 없음) 대상 글자를 골라 두고 3초 동안 「선택했습니다」.
   어느 쪽이든 cherrie-copy:done(detail.text, detail.ok)을 낸다. */

import { createMachine, flag, ref, bundle, iconSlot, VISUALLY_HIDDEN } from "./machine.js";
import { createAnchor } from "./float.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/**
 * @typedef {{
 *   copy: string | null, targetText: string, label: string | null, ownText: string, type: string | null,
 *   copied: boolean, flash: "" | "ok" | "fail", touched: boolean, bubbleText: string,
 * }} CopyState
 */

const SHOW_MS = 1500;
const OK_TEXT = "복사했습니다.";
const FAIL_TEXT = "복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.";

/** @type {ComponentSpec} */
export const copyButton = {
  name: "copy",
  parts: {
    root: { find: [{ self: true }], tag: "button" },
    /** 복사할 글자를 가진 요소 */
    target: { find: [{ idref: "data-copy-target" }, { sibling: "previous" }], tag: "code" },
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
  const o0 = /** @type {any} */ (init.options);

  /** @type {CopyState} */
  const initial = {
    copy: o0.copy ?? null,
    targetText: String(o0.targetText || "").trim(),
    label: o0.label ?? null,
    ownText: o0.ownText || "",
    type: o0.type ?? null,
    copied: !!o0.copied,
    flash: "",
    touched: false,
    bubbleText: ""
  };
  /** 처음 이름: 작성자가 이름도 글자도 주지 않았으면 「<글자> 복사」(40자 넘으면 「복사」) */
  const autoLabel = (() => {
    if (initial.label || initial.ownText) return null;
    const t = textOf(initial);
    return t && t.length <= 40 ? `${t} 복사` : "복사";
  })();

  function textOf(s) {
    return s.copy !== null ? s.copy : s.targetText;
  }

  function flash(s, fx, ok, text) {
    fx.push({ type: "hide-popover", target: ref("bubble") });
    fx.push({ type: "show-popover", target: ref("bubble") });
    fx.push({ type: "announce", target: ref("live"), text: ok ? OK_TEXT : FAIL_TEXT });
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:done`, detail: { text, ok } });
    fx.push({ type: "timer", id: "flash", ms: ok ? SHOW_MS : SHOW_MS * 2, then: { type: "flash-end" } });
    return { ...s, copied: ok, flash: ok ? "ok" : "fail", touched: true, bubbleText: ok ? "복사했습니다" : "선택했습니다" };
  }

  /** @param {CopyState} s */
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        const text = textOf(s);
        if (!text) return s;
        fx.push({ type: "clipboard", target: ref("root"), text, then: { type: "copied", text }, otherwise: { type: "failed", text } });
        return s;
      }
      case "copied":
        return flash(s, fx, true, e.text);
      case "failed":
        fx.push({ type: "select-text", target: ref("target") });
        return flash(s, fx, false, e.text);
      case "flash-end":
        fx.push({ type: "hide-popover", target: ref("bubble") });
        return { ...s, copied: false, flash: "" };
      case "$options": {
        const o = /** @type {any} */ (e.options);
        return {
          ...s,
          copy: o.copy ?? null,
          targetText: String(o.targetText || "").trim(),
          label: o.label ?? null,
          ownText: o.ownText || "",
          type: o.type ?? null,
          copied: !!o.copied
        };
      }
      default:
        return s;
    }
  }

  /** @param {CopyState} s */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({
          type: s.type ? undefined : "button",
          "aria-label": s.label ? undefined : autoLabel || undefined,
          "data-copied": flag(s.copied)
        }, { click: () => send({ type: "click" }) }, anchor.anchorStyle);
      case "icon":
        return bundle({ "data-cherrie-part": "icon" });
      case "bubble":
        // 처음 복사하기 전에는 popover 를 달지 않는다(옛 스크립트와 같다: 빈 말풍선이 글자 줄의 한 칸으로 남는다)
        return bundle({
          "data-cherrie-part": "bubble",
          "aria-hidden": "true",
          popover: s.touched ? "manual" : null,
          "data-open": flag(!!s.flash)
        }, {}, anchor.floatStyle);
      case "live":
        return bundle({ "data-cherrie-part": "live", role: "status" }, {}, VISUALLY_HIDDEN);
      default:
        return bundle();
    }
  }

  /** @param {CopyState} s */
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
    api: send => ({
      copy: () => send({ type: "click" })
    })
  });
}
