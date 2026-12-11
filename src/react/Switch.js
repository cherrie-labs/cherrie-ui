/* 생성물 — 고치지 않는다. 원천: src/partmap/switch.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Switch 자신(label). 안에 <input type="checkbox" role="switch">를 둔다. 켜짐은 input 의 checked */
const SwitchRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SwitchRoot({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-switch", className) }, children);
});
SwitchRoot.displayName = "Switch";

/** 부위(input). 네이티브 체크박스. role="switch"가 기본이다 */
const SwitchInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SwitchInput({ as, className, children, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "input" ? { "type": "checkbox" } : {}), ...{ "role": "switch" }, ...props, ref, className: cx(className) });
});
SwitchInput.displayName = "Switch.Input";

/** 부위(span) */
const SwitchTrack = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SwitchTrack({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-switch__track", className) }, children);
});
SwitchTrack.displayName = "Switch.Track";

export const Switch = Object.assign(SwitchRoot, {
  Input: SwitchInput,
  Track: SwitchTrack
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Switch.Input>) 대신 이 이름을 가져다 쓴다
export { SwitchInput, SwitchTrack };
