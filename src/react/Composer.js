/* 생성물 — 고치지 않는다. 원천: src/partmap/composer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { composer as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Composer" });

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

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(value, disabled, streaming)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Composer(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Composer, {
  Root: ComposerRoot,
  Input: ComposerInput,
  Bar: ComposerBar,
  Tools: ComposerTools,
  Hint: ComposerHint,
  Send: ComposerSend,
  Stop: ComposerStop,
  useApi: H.useApi,
  Headless: H
});
