/* 생성물 — 고치지 않는다. 원천: src/react/Accordion.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { accordion as spec } from "../headless/core/accordion.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/accordion.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "accordion": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "item" | "trigger">} */
  spec,
  { decorate: describe, displayName: "Accordion" }
);
const AccordionRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function AccordionRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-accordion", className) }, children);
  }
);
AccordionRoot.displayName = "Accordion.Root";
const AccordionItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function AccordionItem2({ className, children, ...props }, ref) {
    return h(H.Item, { ...props, ref, className: cx("cherrie-accordion__item", className) }, children);
  }
);
AccordionItem.displayName = "Accordion.Item";
const AccordionTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function AccordionTrigger2({ className, children, ...props }, ref) {
    return h(H.Trigger, { ...props, ref, className: cx("cherrie-accordion__trigger", className) }, children);
  }
);
AccordionTrigger.displayName = "Accordion.Trigger";
const AccordionTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function AccordionTitle2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-accordion__title", className) }, children);
  }
);
AccordionTitle.displayName = "Accordion.Title";
const AccordionPanel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function AccordionPanel2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-accordion__inner", className) }, children);
  }
);
AccordionPanel.displayName = "Accordion.Panel";
const AccordionContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function AccordionContent2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-accordion__content", className) }, children);
  }
);
AccordionContent.displayName = "Accordion.Content";
export const Accordion = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function Accordion2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: AccordionRoot,
    Item: AccordionItem,
    Trigger: AccordionTrigger,
    Title: AccordionTitle,
    Panel: AccordionPanel,
    Content: AccordionContent,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
