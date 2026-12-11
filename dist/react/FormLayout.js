/* 생성물 — 고치지 않는다. 원천: src/react/FormLayout.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { formLayout as spec } from "../headless/core/form-layout.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/form-layout.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "form-layout": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "summary" | "title" | "list" | "control">} */
  spec,
  { decorate: describe, displayName: "FormLayout" }
);
const FormLayoutRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { orientation?: "horizontal" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutRoot2({ className, children, orientation, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-form-layout", { "horizontal": "cherrie-form-layout--horizontal" }[
      /** @type {NonNullable<typeof orientation>} */
      orientation
    ], className) }, children);
  }
);
FormLayoutRoot.displayName = "FormLayout.Root";
const FormLayoutSummary = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutSummary2({ className, children, ...props }, ref) {
    return h(H.Summary, { ...props, ref, className: cx("cherrie-alert", "cherrie-alert--danger", "cherrie-form-layout__summary", className) }, children);
  }
);
FormLayoutSummary.displayName = "FormLayout.Summary";
const FormLayoutSummaryBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutSummaryBody2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__body", className) }, children);
  }
);
FormLayoutSummaryBody.displayName = "FormLayout.SummaryBody";
const FormLayoutSummaryTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutSummaryTitle2({ className, children, ...props }, ref) {
    return h(H.Title, { ...props, ref, className: cx("cherrie-alert__title", className) }, children);
  }
);
FormLayoutSummaryTitle.displayName = "FormLayout.SummaryTitle";
const FormLayoutSummaryList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutSummaryList2({ className, children, ...props }, ref) {
    return h(H.List, { ...props, ref, className: cx("cherrie-form-layout__errors", className) }, children);
  }
);
FormLayoutSummaryList.displayName = "FormLayout.SummaryList";
const FormLayoutControl = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutControl2({ className, children, ...props }, ref) {
    return h(H.Control, { ...props, ref, className: cx(className) }, children);
  }
);
FormLayoutControl.displayName = "FormLayout.Control";
const FormLayoutGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutGroup2({ as, className, children, ...props }, ref) {
    return h(as || "fieldset", { ...(as || "fieldset") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__group", className) }, children);
  }
);
FormLayoutGroup.displayName = "FormLayout.Group";
const FormLayoutLegend = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutLegend2({ as, className, children, ...props }, ref) {
    return h(as || "legend", { ...(as || "legend") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__legend", className) }, children);
  }
);
FormLayoutLegend.displayName = "FormLayout.Legend";
const FormLayoutDescription = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutDescription2({ as, className, children, ...props }, ref) {
    return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__desc", className) }, children);
  }
);
FormLayoutDescription.displayName = "FormLayout.Description";
const FormLayoutRow = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutRow2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__row", className) }, children);
  }
);
FormLayoutRow.displayName = "FormLayout.Row";
const FormLayoutActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FormLayoutActions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-form-layout__actions", className) }, children);
  }
);
FormLayoutActions.displayName = "FormLayout.Actions";
export const FormLayout = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & {  }} props
  * @returns {React.ReactElement}
  */
  function FormLayout2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: FormLayoutRoot,
    Summary: FormLayoutSummary,
    SummaryBody: FormLayoutSummaryBody,
    SummaryTitle: FormLayoutSummaryTitle,
    SummaryList: FormLayoutSummaryList,
    Control: FormLayoutControl,
    Group: FormLayoutGroup,
    Legend: FormLayoutLegend,
    Description: FormLayoutDescription,
    Row: FormLayoutRow,
    Actions: FormLayoutActions,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
