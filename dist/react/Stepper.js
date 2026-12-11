/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stepper.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { stepper as spec } from "../headless/core/stepper.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/stepper.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "stepper": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Stepper" });
const StepperRoot = React.forwardRef(function StepperRoot2({ className, children, orientation, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-stepper", { "vertical": "cherrie-stepper--vertical" }[orientation], className) }, children);
});
StepperRoot.displayName = "Stepper.Root";
const StepperStep = React.forwardRef(function StepperStep2({ className, children, ...props }, ref) {
  return h(H.Step, { ...props, ref, className: cx("cherrie-stepper__step", className) }, children);
});
StepperStep.displayName = "Stepper.Step";
const StepperMarker = React.forwardRef(function StepperMarker2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__marker", className) }, children);
});
StepperMarker.displayName = "Stepper.Marker";
const StepperNumber = React.forwardRef(function StepperNumber2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "aria-hidden": "true", ...props, ref, className: cx("cherrie-stepper__num", className) }, children);
});
StepperNumber.displayName = "Stepper.Number";
const StepperBody = React.forwardRef(function StepperBody2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__body", className) }, children);
});
StepperBody.displayName = "Stepper.Body";
const StepperTitle = React.forwardRef(function StepperTitle2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__title", className) }, children);
});
StepperTitle.displayName = "Stepper.Title";
const StepperStatus = React.forwardRef(function StepperStatus2({ className, children, ...props }, ref) {
  return h(H.Status, { ...props, ref, className: cx("cherrie-sr-only", "cherrie-stepper__status", className) }, children);
});
StepperStatus.displayName = "Stepper.Status";
const StepperDescription = React.forwardRef(function StepperDescription2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stepper__desc", className) }, children);
});
StepperDescription.displayName = "Stepper.Description";
export const Stepper = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Stepper", Root: StepperRoot, Step: StepperStep, Marker: StepperMarker, Number: StepperNumber, Body: StepperBody, Title: StepperTitle, Status: StepperStatus, Description: StepperDescription, useApi: H.useApi, Headless: H });
