/* 생성물 — 고치지 않는다. 원천: src/partmap/timer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { timer as spec } from "../headless/core/timer.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/timer.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "timer": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").TimerSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Timer" });

/** 헤드리스 부위 live. 끝나면 알리는 칸. 헤드리스가 뿌리 끝에 만든다 */
const TimerLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimerLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
TimerLive.displayName = "Timer.Live";

/** 헤드리스 부위 root. variant="resend" 는 「N초 뒤 다시」 꼴(다시 보내기 단추 옆 작은 초 글자) */
const TimerRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | undefined, variant?: "resend" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimerRoot({ className, children, size, variant, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-timer", {"sm":"cherrie-timer--sm"}[/** @type {NonNullable<typeof size>} */ (size)], {"resend":"cherrie-timer-resend"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children, h(TimerLive));
});
TimerRoot.displayName = "Timer.Root";

/** 헤드리스 부위 display. 시간 글자. data-format="seconds" 면 남은 초 수만 */
const TimerDisplay = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimerDisplay({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Display), { "role": "timer", ...props, ref, className: cx("cherrie-timer__display", className) }, children);
});
TimerDisplay.displayName = "Timer.Display";

/** 디자인만의 부위(div) */
const TimerActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimerActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timer__actions", className) }, children);
});
TimerActions.displayName = "Timer.Actions";

/** 헤드리스 부위 action. data-timer-action 에 toggle·reset·restart. 모양은 Button 을 작성자가 고른다 */
const TimerAction = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimerAction({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Action), { "type": "button", ...props, ref, className: cx(className) }, children);
});
TimerAction.displayName = "Timer.Action";

/** 헤드리스 부위 when. data-timer-when 의 상태(idle running paused ended)일 때만 보인다. variant="count" 는 「N초 뒤 다시」의 초 글자 줄 */
const TimerWhen = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "count" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimerWhen({ className, children, variant, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.When), { ...props, ref, className: cx({"count":"cherrie-timer-resend__count"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
TimerWhen.displayName = "Timer.When";

// 만들어 넣는 부위(Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Timer = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, duration, warnAt, autostart, endLabel)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { mode?: "countdown" | "stopwatch" | undefined; duration?: number | undefined; warnAt?: number | undefined; autostart?: boolean | undefined; endLabel?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Timer",
  Root: TimerRoot,
  Display: TimerDisplay,
  Actions: TimerActions,
  Action: TimerAction,
  When: TimerWhen,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Timer.Root>) 대신 이 이름을 가져다 쓴다
export { TimerRoot, TimerDisplay, TimerActions, TimerAction, TimerWhen };
