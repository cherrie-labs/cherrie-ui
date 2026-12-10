/* 생성물 — 고치지 않는다. 원천: src/partmap/accordion.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { accordion as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Accordion" });

/** 헤드리스 부위 root */
const AccordionRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function AccordionRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-accordion", className) }, children);
});
AccordionRoot.displayName = "Accordion.Root";

/** 헤드리스 부위 item */
const AccordionItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function AccordionItem({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-accordion__item", className) }, children);
});
AccordionItem.displayName = "Accordion.Item";

/** 헤드리스 부위 trigger */
const AccordionTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function AccordionTrigger({ className, children, ...props }, ref) {
  return h(H.Trigger, { ...props, ref, className: cx("cherrie-accordion__trigger", className) }, children);
});
AccordionTrigger.displayName = "Accordion.Trigger";

/** 디자인만의 부위(span) */
const AccordionTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function AccordionTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-accordion__title", className) }, children);
});
AccordionTitle.displayName = "Accordion.Title";

/** 디자인만의 부위(div). 열리고 닫히는 높이를 움직이는 감싸개 */
const AccordionPanel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function AccordionPanel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-accordion__inner", className) }, children);
});
AccordionPanel.displayName = "Accordion.Panel";

/** 디자인만의 부위(div) */
const AccordionContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function AccordionContent({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-accordion__content", className) }, children);
});
AccordionContent.displayName = "Accordion.Content";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Accordion(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Accordion, {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Title: AccordionTitle,
  Panel: AccordionPanel,
  Content: AccordionContent,
  useApi: H.useApi,
  Headless: H
});
