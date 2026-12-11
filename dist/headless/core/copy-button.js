/* 생성물 — 고치지 않는다. 원천: src/headless/core/copy-button.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, VISUALLY_HIDDEN } from "./machine.js";
import { createAnchor } from "./float.js";
const SHOW_MS = 1500;
const OK_TEXT = "복사했습니다.";
const FAIL_TEXT = "복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.";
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
  create: (init) => createCopyButton(init)
};
export function createCopyButton(init) {
  const anchor = createAnchor(init);
  const o0 = (
    /** @type {Record<string, string | null | undefined>} */
    init.options
  );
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
  function autoLabelOf(s) {
    if (s.ownText) return null;
    const t = textOf(s);
    return t && t.length <= 40 ? `${t} 복사` : "복사";
  }
  function textOf(s) {
    return s.copy !== null ? s.copy : s.targetText;
  }
  function flash(s, fx, ok, text) {
    fx.push({ type: "hide-popover", target: ref("bubble") });
    fx.push({ type: "show-popover", target: ref("bubble") });
    fx.push({ type: "announce", target: ref("live"), text: ok ? OK_TEXT : FAIL_TEXT });
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:done`, detail: { text, ok } });
    fx.push({ type: "timer", id: "flash", ms: ok ? SHOW_MS : SHOW_MS * 2, then: { type: "flash-end" } });
    return { ...s, copied: ok, flash: ok ? "ok" : "fail", bubbleText: ok ? "복사했습니다" : "선택했습니다" };
  }
  function copyText(s, text, fx) {
    if (text) fx.push({ type: "clipboard", target: ref("root"), text, then: { type: "copied", text }, otherwise: { type: "failed", text } });
    return s;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        if (s.copy !== null) return copyText(s, s.copy, fx);
        fx.push({ type: "read-text", target: ref("target"), then: { type: "read" } });
        return s;
      }
      case "read": {
        const text = String(e.text || "").trim();
        return copyText(text === s.targetText ? s : { ...s, targetText: text }, text, fx);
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
        const o = (
          /** @type {Record<string, string | null | undefined>} */
          e.options
        );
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
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({
          type: s.type ? void 0 : "button",
          "aria-label": s.label ? void 0 : autoLabelOf(s) || void 0,
          "data-copied": flag(s.copied)
        }, { click: () => send({ type: "click" }) }, anchor.anchorStyle);
      case "icon":
        return bundle({ "data-cherrie-part": "icon" });
      case "bubble":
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
  function children(s, part) {
    if (part === "icon") return [iconSlot("copy"), iconSlot("check")];
    if (part === "bubble") return [s.bubbleText];
    return void 0;
  }
  return createMachine({
    initial,
    transition,
    props,
    children,
    api: (send) => ({
      copy: () => send({ type: "click" })
    })
  });
}
