/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timer.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { timer as spec } from "../headless/core/timer.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/timer.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "timer": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Timer" });
const TimerLive = forwardPart(function TimerLive2({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
TimerLive.displayName = "Timer.Live";
const TimerRoot = forwardPart(function TimerRoot2({ className, children, size, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-timer", { "sm": "cherrie-timer--sm" }[size], { "resend": "cherrie-timer-resend" }[variant], className) }, children, h(TimerLive));
});
TimerRoot.displayName = "Timer.Root";
const TimerDisplay = forwardPart(function TimerDisplay2({ className, children, ...props }, ref) {
  return h(H.Display, { "role": "timer", ...props, ref, className: cx("cherrie-timer__display", className) }, children);
});
TimerDisplay.displayName = "Timer.Display";
const TimerActions = forwardPart(function TimerActions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timer__actions", className) }, children);
});
TimerActions.displayName = "Timer.Actions";
const TimerAction = forwardPart(function TimerAction2({ className, children, ...props }, ref) {
  return h(H.Action, { "type": "button", ...props, ref, className: cx(className) }, children);
});
TimerAction.displayName = "Timer.Action";
const TimerWhen = forwardPart(function TimerWhen2({ className, children, variant, ...props }, ref) {
  return h(H.When, { ...props, ref, className: cx({ "count": "cherrie-timer-resend__count" }[variant], className) }, children);
});
TimerWhen.displayName = "Timer.When";
export const Timer = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Timer", Root: TimerRoot, Display: TimerDisplay, Actions: TimerActions, Action: TimerAction, When: TimerWhen, useApi: H.useApi, Headless: H });
export { TimerRoot, TimerDisplay, TimerActions, TimerAction, TimerWhen };
