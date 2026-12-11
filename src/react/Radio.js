/* 생성물 — 고치지 않는다. 원천: src/partmap/radio.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Radio 자신(label). 안에 <input type="radio">를 둔다 */
const RadioRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RadioRoot({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-radio", className) }, children);
});
RadioRoot.displayName = "Radio";

/** 부위(input). 네이티브 라디오 */
const RadioInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RadioInput({ as, className, children, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "input" ? { "type": "radio" } : {}), ...props, ref, className: cx(className) });
});
RadioInput.displayName = "Radio.Input";

/** 부위(span) */
const RadioDot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RadioDot({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-radio__dot", className) }, children);
});
RadioDot.displayName = "Radio.Dot";

export const Radio = Object.assign(RadioRoot, {
  Input: RadioInput,
  Dot: RadioDot
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Radio.Input>) 대신 이 이름을 가져다 쓴다
export { RadioInput, RadioDot };
