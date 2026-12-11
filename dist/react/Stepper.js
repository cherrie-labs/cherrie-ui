/* 생성물 — 고치지 않는다. 원천: src/react/Stepper.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { stepper as spec } from "../headless/core/stepper.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/stepper.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "stepper": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "step" | "status">} */
  spec,
  { decorate: describe, displayName: "Stepper" }
);
const StepperRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { orientation?: "vertical" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperRoot2({ className, children, orientation, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-stepper", { "vertical": "cherrie-stepper--vertical" }[
      /** @type {NonNullable<typeof orientation>} */
      orientation
    ], className) }, children);
  }
);
StepperRoot.displayName = "Stepper.Root";
const StepperStep = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperStep2({ className, children, ...props }, ref) {
    return h(H.Step, { ...props, ref, className: cx("cherrie-stepper__step", className) }, children);
  }
);
StepperStep.displayName = "Stepper.Step";
const StepperMarker = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperMarker2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__marker", className) }, children);
  }
);
StepperMarker.displayName = "Stepper.Marker";
const StepperNumber = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperNumber2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "aria-hidden": "true", ...props, ref, className: cx("cherrie-stepper__num", className) }, children);
  }
);
StepperNumber.displayName = "Stepper.Number";
const StepperBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperBody2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__body", className) }, children);
  }
);
StepperBody.displayName = "Stepper.Body";
const StepperTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperTitle2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__title", className) }, children);
  }
);
StepperTitle.displayName = "Stepper.Title";
const StepperStatus = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperStatus2({ className, children, ...props }, ref) {
    return h(H.Status, { ...props, ref, className: cx("cherrie-sr-only", "cherrie-stepper__status", className) }, children);
  }
);
StepperStatus.displayName = "Stepper.Status";
const StepperDescription = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StepperDescription2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__desc", className) }, children);
  }
);
StepperDescription.displayName = "Stepper.Description";
export const Stepper = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(step, labelDone, labelCurrent, labelUpcoming)·제어 값(step)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { labelDone?: string; labelCurrent?: string; labelUpcoming?: string; step?: number | null; defaultStep?: number | null; onStepChange?: (step: number) => void }} props
  * @returns {React.ReactElement}
  */
  function Stepper2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: StepperRoot,
    Step: StepperStep,
    Marker: StepperMarker,
    Number: StepperNumber,
    Body: StepperBody,
    Title: StepperTitle,
    Status: StepperStatus,
    Description: StepperDescription,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
