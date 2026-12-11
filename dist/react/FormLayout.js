/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FormLayout.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { formLayout as spec } from "../headless/core/form-layout.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/form-layout.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "form-layout": classes });
const H = createComponent(spec, { decorate: describe, displayName: "FormLayout" });
const FormLayoutRoot = forwardPart(function FormLayoutRoot2({ className, children, orientation, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-form-layout", { "horizontal": "cherrie-form-layout--horizontal" }[orientation], className) }, children);
});
FormLayoutRoot.displayName = "FormLayout.Root";
const FormLayoutSummary = forwardPart(function FormLayoutSummary2({ className, children, ...props }, ref) {
  return h(H.Summary, { ...props, ref, className: cx("cherrie-alert", "cherrie-alert--danger", "cherrie-form-layout__summary", className) }, children);
});
FormLayoutSummary.displayName = "FormLayout.Summary";
const FormLayoutSummaryBody = forwardPart(function FormLayoutSummaryBody2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__body", className) }, children);
});
FormLayoutSummaryBody.displayName = "FormLayout.SummaryBody";
const FormLayoutSummaryTitle = forwardPart(function FormLayoutSummaryTitle2({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-alert__title", className) }, children);
});
FormLayoutSummaryTitle.displayName = "FormLayout.SummaryTitle";
const FormLayoutSummaryList = forwardPart(function FormLayoutSummaryList2({ className, children, ...props }, ref) {
  return h(H.List, { ...props, ref, className: cx("cherrie-form-layout__errors", className) }, children);
});
FormLayoutSummaryList.displayName = "FormLayout.SummaryList";
const FormLayoutControl = forwardPart(function FormLayoutControl2({ className, children, ...props }, ref) {
  return h(H.Control, { ...props, ref, className: cx(className) }, children);
});
FormLayoutControl.displayName = "FormLayout.Control";
const FormLayoutGroup = forwardPart(function FormLayoutGroup2({ as, className, children, ...props }, ref) {
  return h(as || "fieldset", { ...(as || "fieldset") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__group", className) }, children);
});
FormLayoutGroup.displayName = "FormLayout.Group";
const FormLayoutLegend = forwardPart(function FormLayoutLegend2({ as, className, children, ...props }, ref) {
  return h(as || "legend", { ...(as || "legend") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__legend", className) }, children);
});
FormLayoutLegend.displayName = "FormLayout.Legend";
const FormLayoutDescription = forwardPart(function FormLayoutDescription2({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__desc", className) }, children);
});
FormLayoutDescription.displayName = "FormLayout.Description";
const FormLayoutRow = forwardPart(function FormLayoutRow2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__row", className) }, children);
});
FormLayoutRow.displayName = "FormLayout.Row";
const FormLayoutActions = forwardPart(function FormLayoutActions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__actions", className) }, children);
});
FormLayoutActions.displayName = "FormLayout.Actions";
export const FormLayout = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "FormLayout", Root: FormLayoutRoot, Summary: FormLayoutSummary, SummaryBody: FormLayoutSummaryBody, SummaryTitle: FormLayoutSummaryTitle, SummaryList: FormLayoutSummaryList, Control: FormLayoutControl, Group: FormLayoutGroup, Legend: FormLayoutLegend, Description: FormLayoutDescription, Row: FormLayoutRow, Actions: FormLayoutActions, useApi: H.useApi, Headless: H });
export { FormLayoutRoot, FormLayoutSummary, FormLayoutSummaryBody, FormLayoutSummaryTitle, FormLayoutSummaryList, FormLayoutControl, FormLayoutGroup, FormLayoutLegend, FormLayoutDescription, FormLayoutRow, FormLayoutActions };
