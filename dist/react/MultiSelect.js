/* 생성물 — 고치지 않는다. 원천: src/react/MultiSelect.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { multiSelect as spec } from "../headless/core/multi-select.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/multi-select.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "multi-select": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "input" | "source" | "sourceOption" | "tagList" | "clear" | "toggle" | "values" | "listbox" | "live">} */
  spec,
  { decorate: describe, displayName: "MultiSelect" }
);
const MultiSelectTagList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectTagList2({ className, children, ...props }, ref) {
    return h(H.TagList, { ...props, ref, className: cx(className) }, children);
  }
);
MultiSelectTagList.displayName = "MultiSelect.TagList";
const MultiSelectClear = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectClear2({ className, children, ...props }, ref) {
    return h(H.Clear, { ...props, ref, className: cx("cherrie-multi-select__clear", className) }, children);
  }
);
MultiSelectClear.displayName = "MultiSelect.Clear";
const MultiSelectTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectTrigger2({ className, children, ...props }, ref) {
    return h(H.Toggle, { ...props, ref, className: cx("cherrie-multi-select__toggle", className) }, children);
  }
);
MultiSelectTrigger.displayName = "MultiSelect.Trigger";
const MultiSelectHiddenInputs = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectHiddenInputs2({ className, children, ...props }, ref) {
    return h(H.Values, { ...props, ref, className: cx(className) }, children);
  }
);
MultiSelectHiddenInputs.displayName = "MultiSelect.HiddenInputs";
const MultiSelectListbox = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectListbox2({ className, children, ...props }, ref) {
    return h(H.Listbox, { ...props, ref, className: cx("cherrie-listbox", className) }, children);
  }
);
MultiSelectListbox.displayName = "MultiSelect.Listbox";
const MultiSelectLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectLive2({ className, children, ...props }, ref) {
    return h(H.Live, { ...props, ref, className: cx(className) }, children);
  }
);
MultiSelectLive.displayName = "MultiSelect.Live";
const MultiSelectField = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectField2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-multi-select", className) }, children, h(MultiSelectHiddenInputs), h(MultiSelectListbox), h(MultiSelectLive));
  }
);
MultiSelectField.displayName = "MultiSelect.Field";
const MultiSelectInputGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectInputGroup2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-multi-select__control", className) }, children == null ? children : h(H.Scope, { ranks: { "clear": 0, "toggle": 0 } }, children), h(H.Slot, { part: "clear", rank: 0, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 0, render: MultiSelectTrigger }));
  }
);
MultiSelectInputGroup.displayName = "MultiSelect.InputGroup";
const MultiSelectTags = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectTags2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-multi-select__tags", className) }, children);
  }
);
MultiSelectTags.displayName = "MultiSelect.Tags";
const MultiSelectInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectInput2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(MultiSelectTagList), h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-multi-select__input", className) }, children == null ? children : h(H.Scope, { ranks: { "clear": 1, "toggle": 1 } }, children)), h(H.Slot, { part: "clear", rank: 1, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 1, render: MultiSelectTrigger }));
  }
);
MultiSelectInput.displayName = "MultiSelect.Input";
const MultiSelectSource = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectSource2({ className, children, ...props }, ref) {
    return h(H.Source, { "hidden": true, "multiple": true, ...props, ref, className: cx("cherrie-multi-select__source", className) }, children);
  }
);
MultiSelectSource.displayName = "MultiSelect.Source";
const MultiSelectOption = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MultiSelectOption2({ className, children, ...props }, ref) {
    return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
  }
);
MultiSelectOption.displayName = "MultiSelect.Option";
export const MultiSelect = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(disabled, readOnly, invalid, name, placeholder, maxVisible, max, emptyText)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { disabled?: boolean; readOnly?: boolean; invalid?: boolean; name?: string; placeholder?: string; maxVisible?: number; max?: number; emptyText?: string; value?: readonly string[] | null; defaultValue?: readonly string[] | null; onValueChange?: (value: readonly string[]) => void }} props
  * @returns {React.ReactElement}
  */
  function MultiSelect2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Field: MultiSelectField,
    InputGroup: MultiSelectInputGroup,
    Tags: MultiSelectTags,
    Input: MultiSelectInput,
    Source: MultiSelectSource,
    Option: MultiSelectOption,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
