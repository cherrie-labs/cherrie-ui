/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Slider.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { slider as spec } from "../headless/core/slider.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/slider.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "slider": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Slider" });
const SliderRoot = forwardPart(function SliderRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-slider", className) }, children);
});
SliderRoot.displayName = "Slider.Root";
const SliderHeader = forwardPart(function SliderHeader2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-slider__head", className) }, children);
});
SliderHeader.displayName = "Slider.Header";
const SliderLabel = forwardPart(function SliderLabel2({ as, className, children, ...props }, ref) {
  return h(as || "label", { ...(as || "label") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-slider__label", className) }, children);
});
SliderLabel.displayName = "Slider.Label";
const SliderValue = forwardPart(function SliderValue2({ className, children, ...props }, ref) {
  return h(H.Output, { ...props, ref, className: cx("cherrie-slider__value", className) }, children);
});
SliderValue.displayName = "Slider.Value";
const SliderInput = forwardPart(function SliderInput2({ className, children, ...props }, ref) {
  return h(H.Input, { "type": "range", ...props, ref, className: cx("cherrie-slider__input", className) }, children);
});
SliderInput.displayName = "Slider.Input";
const SliderScale = forwardPart(function SliderScale2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-slider__scale", className) }, children);
});
SliderScale.displayName = "Slider.Scale";
export const Slider = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Slider", Root: SliderRoot, Header: SliderHeader, Label: SliderLabel, Value: SliderValue, Input: SliderInput, Scale: SliderScale, useApi: H.useApi, Headless: H });
export { SliderRoot, SliderHeader, SliderLabel, SliderValue, SliderInput, SliderScale };
