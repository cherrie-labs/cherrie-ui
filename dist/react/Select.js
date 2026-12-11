/* 생성물 — 고치지 않는다. 원천: src/react/Select.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { select as spec } from "../headless/core/select.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/select.js";
import { classes as bottomSheetClasses } from "../design/classes/bottom-sheet.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "select": classes, "bottom-sheet": bottomSheetClasses });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "source" | "sourceOption" | "label" | "trigger" | "listbox" | "sheet">} */
  spec,
  { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "Select" }
);
const SelectTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SelectTrigger2({ className, children, ...props }, ref) {
    return h(H.Trigger, { ...props, ref, className: cx("cherrie-select", "cherrie-select__trigger", className) }, children);
  }
);
SelectTrigger.displayName = "Select.Trigger";
const SelectListbox = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SelectListbox2({ className, children, ...props }, ref) {
    return h(H.Listbox, { ...props, ref, className: cx("cherrie-menu", "cherrie-select__list", className) }, children);
  }
);
SelectListbox.displayName = "Select.Listbox";
const SelectSheet = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SelectSheet2({ className, children, ...props }, ref) {
    return h(H.Sheet, { ...props, ref, className: cx("cherrie-bottom-sheet", "cherrie-select__sheet", className) }, children);
  }
);
SelectSheet.displayName = "Select.Sheet";
const SelectRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SelectRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-select-wrap", className) }, children, h(SelectListbox), h(SelectSheet));
  }
);
SelectRoot.displayName = "Select.Root";
const SelectSource = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SelectSource2({ className, children, size, ...props }, ref) {
    return h(React.Fragment, null, h(H.Source, { ...props, ref, className: cx("cherrie-select", { "sm": "cherrie-select--sm", "lg": "cherrie-select--lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) }, children), h(SelectTrigger));
  }
);
SelectSource.displayName = "Select.Source";
const SelectOption = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SelectOption2({ className, children, ...props }, ref) {
    return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
  }
);
SelectOption.displayName = "Select.Option";
const SelectLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SelectLabel2({ className, children, ...props }, ref) {
    return h(H.Label, { ...props, ref, className: cx(className) }, children);
  }
);
SelectLabel.displayName = "Select.Label";
export const Select = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(disabled, invalid, describedby, required, ariaLabel, labelledby, inSheet, snap)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { disabled?: boolean; invalid?: string; describedby?: string; required?: boolean; ariaLabel?: string; labelledby?: string; inSheet?: boolean; snap?: string }} props
  * @returns {React.ReactElement}
  */
  function Select2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: SelectRoot,
    Source: SelectSource,
    Option: SelectOption,
    Label: SelectLabel,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
