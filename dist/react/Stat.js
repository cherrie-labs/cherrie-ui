/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stat.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { stat as spec } from "../headless/core/stat.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/stat.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "stat": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Stat" });
const StatGroup = forwardPart(function StatGroup2({ as, className, children, variant, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat-group", { "joined": "cherrie-stat-group--joined" }[variant], className) }, children);
});
StatGroup.displayName = "Stat.Group";
const StatItem = forwardPart(function StatItem2({ as, className, children, interactive, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat", interactive && "cherrie-stat--interactive", className) }, children);
});
StatItem.displayName = "Stat.Item";
const StatLabel = forwardPart(function StatLabel2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__label", className) }, children);
});
StatLabel.displayName = "Stat.Label";
const StatValue = forwardPart(function StatValue2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__value", className) }, children);
});
StatValue.displayName = "Stat.Value";
const StatNumber = forwardPart(function StatNumber2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-stat__number", className) }, children);
});
StatNumber.displayName = "Stat.Number";
const StatUnit = forwardPart(function StatUnit2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__unit", className) }, children);
});
StatUnit.displayName = "Stat.Unit";
const StatDelta = forwardPart(function StatDelta2({ as, className, children, tone, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__delta", { "success": "cherrie-stat__delta--success", "danger": "cherrie-stat__delta--danger" }[tone], className) }, children);
});
StatDelta.displayName = "Stat.Delta";
const StatVs = forwardPart(function StatVs2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__vs", className) }, children);
});
StatVs.displayName = "Stat.Vs";
const StatSpark = forwardPart(function StatSpark2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__spark", className) }, children);
});
StatSpark.displayName = "Stat.Spark";
export const Stat = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Stat", Group: StatGroup, Item: StatItem, Label: StatLabel, Value: StatValue, Number: StatNumber, Unit: StatUnit, Delta: StatDelta, Vs: StatVs, Spark: StatSpark, useApi: H.useApi, Headless: H });
export { StatGroup, StatItem, StatLabel, StatValue, StatNumber, StatUnit, StatDelta, StatVs, StatSpark };
