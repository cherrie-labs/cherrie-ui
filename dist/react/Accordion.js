/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Accordion.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { accordion as spec } from "../headless/core/accordion.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/accordion.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "accordion": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Accordion" });
const AccordionRoot = forwardPart(function AccordionRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-accordion", className) }, children);
});
AccordionRoot.displayName = "Accordion.Root";
const AccordionItem = forwardPart(function AccordionItem2({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-accordion__item", className) }, children);
});
AccordionItem.displayName = "Accordion.Item";
const AccordionTrigger = forwardPart(function AccordionTrigger2({ className, children, ...props }, ref) {
  return h(H.Trigger, { ...props, ref, className: cx("cherrie-accordion__trigger", className) }, children);
});
AccordionTrigger.displayName = "Accordion.Trigger";
const AccordionTitle = forwardPart(function AccordionTitle2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-accordion__title", className) }, children);
});
AccordionTitle.displayName = "Accordion.Title";
const AccordionPanel = forwardPart(function AccordionPanel2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-accordion__inner", className) }, children);
});
AccordionPanel.displayName = "Accordion.Panel";
const AccordionContent = forwardPart(function AccordionContent2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-accordion__content", className) }, children);
});
AccordionContent.displayName = "Accordion.Content";
export const Accordion = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Accordion", Root: AccordionRoot, Item: AccordionItem, Trigger: AccordionTrigger, Title: AccordionTitle, Panel: AccordionPanel, Content: AccordionContent, useApi: H.useApi, Headless: H });
export { AccordionRoot, AccordionItem, AccordionTrigger, AccordionTitle, AccordionPanel, AccordionContent };
