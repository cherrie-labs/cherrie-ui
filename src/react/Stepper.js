/* 생성물 — 고치지 않는다. 원천: src/partmap/stepper.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { stepper as spec } from "../headless/core/stepper.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/stepper.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "stepper": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "step" | "status">} */ (spec), { decorate: describe, displayName: "Stepper" });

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

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ set(...args: unknown[]): unknown; get(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Stepper = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(step, labelDone, labelCurrent, labelUpcoming)·제어 값(step)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { labelDone?: string; labelCurrent?: string; labelUpcoming?: string; step?: number | null; defaultStep?: number | null; onStepChange?: (step: number) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Stepper",
  Root: StepperRoot,
  Step: StepperStep,
  Marker: StepperMarker,
  Number: StepperNumber,
  Body: StepperBody,
  Title: StepperTitle,
  Status: StepperStatus,
  Description: StepperDescription,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
