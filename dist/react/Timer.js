/* 생성물 — 고치지 않는다. 원천: src/react/Timer.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { timer as spec } from "../headless/core/timer.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/timer.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "timer": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "display" | "action" | "when" | "live">} */
  spec,
  { decorate: describe, displayName: "Timer" }
);
const TimerLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimerLive2({ className, children, ...props }, ref) {
    return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
  }
);
TimerLive.displayName = "Timer.Live";
const TimerRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm", variant?: "resend" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimerRoot2({ className, children, size, variant, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-timer", { "sm": "cherrie-timer--sm" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], { "resend": "cherrie-timer-resend" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children, h(TimerLive));
  }
);
TimerRoot.displayName = "Timer.Root";
const TimerDisplay = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimerDisplay2({ className, children, ...props }, ref) {
    return h(H.Display, { "role": "timer", ...props, ref, className: cx("cherrie-timer__display", className) }, children);
  }
);
TimerDisplay.displayName = "Timer.Display";
const TimerActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimerActions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timer__actions", className) }, children);
  }
);
TimerActions.displayName = "Timer.Actions";
const TimerAction = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimerAction2({ className, children, ...props }, ref) {
    return h(H.Action, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
TimerAction.displayName = "Timer.Action";
const TimerWhen = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "count" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimerWhen2({ className, children, variant, ...props }, ref) {
    return h(H.When, { ...props, ref, className: cx({ "count": "cherrie-timer-resend__count" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
TimerWhen.displayName = "Timer.When";
export const Timer = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(mode, duration, warnAt, autostart, endLabel)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { mode?: string; duration?: number; warnAt?: number; autostart?: boolean; endLabel?: string }} props
  * @returns {React.ReactElement}
  */
  function Timer2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: TimerRoot,
    Display: TimerDisplay,
    Actions: TimerActions,
    Action: TimerAction,
    When: TimerWhen,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
