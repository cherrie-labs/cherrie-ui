/* 생성물 — 고치지 않는다. 원천: src/partmap/composer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { composer as spec } from "../headless/core/composer.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/composer.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "composer": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "input" | "send" | "stop">} */ (spec), { decorate: describe, displayName: "Composer" });

/** 헤드리스 부위 root */
const ComposerRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ComposerRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-composer", className) }, children);
});
ComposerRoot.displayName = "Composer.Root";

/** 헤드리스 부위 input. 높이는 헤드리스가 글에 맞춘다 */
const ComposerInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ComposerInput({ className, children, ...props }, ref) {
  return h(H.Input, { "rows": "1", ...props, ref, className: cx("cherrie-composer__input", className) }, children);
});
ComposerInput.displayName = "Composer.Input";

/** 디자인만의 부위(div) */
const ComposerBar = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ComposerBar({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-composer__bar", className) }, children);
});
ComposerBar.displayName = "Composer.Bar";

/** 디자인만의 부위(div) */
const ComposerTools = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ComposerTools({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-composer__tools", className) }, children);
});
ComposerTools.displayName = "Composer.Tools";

/** 디자인만의 부위(span) */
const ComposerHint = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "keys" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ComposerHint({ as, className, children, variant, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-composer__hint", {"keys":"cherrie-composer__hint--keys"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
ComposerHint.displayName = "Composer.Hint";

/** 헤드리스 부위 send. aria-label 에 이름(「보내기」). 쓴 글이 없거나 막혔거나 흘러나오는 중이면 disabled */
const ComposerSend = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ComposerSend({ className, children, ...props }, ref) {
  return h(H.Send, { "type": "submit", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--primary", "cherrie-btn--sm", "cherrie-btn--icon", "cherrie-composer__send", className) }, children);
});
ComposerSend.displayName = "Composer.Send";

/** 헤드리스 부위 stop. 흘러나오는 중(data-status=streaming)에만 보인다. 누르면 cherrie-composer:stop */
const ComposerStop = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ComposerStop({ className, children, ...props }, ref) {
  return h(H.Stop, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-composer__stop", className) }, children);
});
ComposerStop.displayName = "Composer.Stop";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ setStreaming(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Composer = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(value, disabled, streaming)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { value?: string; disabled?: boolean; streaming?: boolean }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Composer",
  Root: ComposerRoot,
  Input: ComposerInput,
  Bar: ComposerBar,
  Tools: ComposerTools,
  Hint: ComposerHint,
  Send: ComposerSend,
  Stop: ComposerStop,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
