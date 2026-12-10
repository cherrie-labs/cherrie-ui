/* 생성물 — 고치지 않는다. 원천: src/partmap/stepper.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { stepper as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Stepper" });

/** 헤드리스 부위 root */
const StepperRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { orientation?: "vertical" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperRoot({ className, children, orientation, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-stepper", {"vertical":"cherrie-stepper--vertical"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], className) }, children);
});
StepperRoot.displayName = "Stepper.Root";

/** 헤드리스 부위 step */
const StepperStep = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperStep({ className, children, ...props }, ref) {
  return h(H.Step, { ...props, ref, className: cx("cherrie-stepper__step", className) }, children);
});
StepperStep.displayName = "Stepper.Step";

/** 디자인만의 부위(span) */
const StepperMarker = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperMarker({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stepper__marker", className) }, children);
});
StepperMarker.displayName = "Stepper.Marker";

/** 디자인만의 부위(span) */
const StepperNumber = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperNumber({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "aria-hidden": "true", ...props, ref, className: cx("cherrie-stepper__num", className) }, children);
});
StepperNumber.displayName = "Stepper.Number";

/** 디자인만의 부위(span) */
const StepperBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperBody({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stepper__body", className) }, children);
});
StepperBody.displayName = "Stepper.Body";

/** 디자인만의 부위(span) */
const StepperTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stepper__title", className) }, children);
});
StepperTitle.displayName = "Stepper.Title";

/** 헤드리스 부위 status. 화면 낭독기용 상태 글자. 헤드리스가 채운다 */
const StepperStatus = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperStatus({ className, children, ...props }, ref) {
  return h(H.Status, { ...props, ref, className: cx("cherrie-sr-only", "cherrie-stepper__status", className) }, children);
});
StepperStatus.displayName = "Stepper.Status";

/** 디자인만의 부위(span) */
const StepperDescription = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StepperDescription({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stepper__desc", className) }, children);
});
StepperDescription.displayName = "Stepper.Description";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(step, labelDone, labelCurrent, labelUpcoming)·제어 값(step)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Stepper(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Stepper, {
  Root: StepperRoot,
  Step: StepperStep,
  Marker: StepperMarker,
  Number: StepperNumber,
  Body: StepperBody,
  Title: StepperTitle,
  Status: StepperStatus,
  Description: StepperDescription,
  useApi: H.useApi,
  Headless: H
});
