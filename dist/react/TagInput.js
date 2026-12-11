/* 생성물 — 고치지 않는다. 원천: src/react/TagInput.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { tagInput as spec } from "../headless/core/tag-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tag-input.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tag-input": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "control" | "input" | "tags" | "source" | "sourceOption" | "values" | "error" | "listbox" | "live">} */
  spec,
  { decorate: describe, displayName: "TagInput" }
);
const TagInputTags = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputTags2({ className, children, ...props }, ref) {
    return h(H.Tags, { ...props, ref, className: cx(className) }, children);
  }
);
TagInputTags.displayName = "TagInput.Tags";
const TagInputHiddenValues = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputHiddenValues2({ className, children, ...props }, ref) {
    return h(H.Values, { ...props, ref, className: cx(className) }, children);
  }
);
TagInputHiddenValues.displayName = "TagInput.HiddenValues";
const TagInputError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
TagInputError.displayName = "TagInput.Error";
const TagInputListbox = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputListbox2({ className, children, ...props }, ref) {
    return h(H.Listbox, { ...props, ref, className: cx("cherrie-listbox", className) }, children);
  }
);
TagInputListbox.displayName = "TagInput.Listbox";
const TagInputLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputLive2({ className, children, ...props }, ref) {
    return h(H.Live, { ...props, ref, className: cx(className) }, children);
  }
);
TagInputLive.displayName = "TagInput.Live";
const TagInputField = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputField2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 0 } }, children), h(H.Slot, { part: "error", rank: 0, render: TagInputError }));
  }
);
TagInputField.displayName = "TagInput.Field";
const TagInputRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-tag-input", className) }, children, h(TagInputHiddenValues), h(TagInputListbox), h(TagInputLive));
  }
);
TagInputRoot.displayName = "TagInput.Root";
const TagInputControl = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputControl2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.Control, { ...props, ref, className: cx("cherrie-tag-input__control", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 1 } }, children)), h(H.Slot, { part: "error", rank: 1, render: TagInputError }));
  }
);
TagInputControl.displayName = "TagInput.Control";
const TagInputInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputInput2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(TagInputTags), h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-tag-input__input", className) }, children));
  }
);
TagInputInput.displayName = "TagInput.Input";
const TagInputSource = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputSource2({ className, children, ...props }, ref) {
    return h(H.Source, { "hidden": true, ...props, ref, className: cx("cherrie-tag-input__source", className) }, children);
  }
);
TagInputSource.displayName = "TagInput.Source";
const TagInputOption = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TagInputOption2({ className, children, ...props }, ref) {
    return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
  }
);
TagInputOption.displayName = "TagInput.Option";
export const TagInput = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(disabled, readOnly, max, validate, pattern, invalidText, initial, name, placeholder, describedBy)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { disabled?: boolean; readOnly?: boolean; max?: number; validate?: string; pattern?: string; invalidText?: string; initial?: string; name?: string; placeholder?: string; describedBy?: string; value?: readonly string[] | null; defaultValue?: readonly string[] | null; onValueChange?: (value: readonly string[]) => void }} props
  * @returns {React.ReactElement}
  */
  function TagInput2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Field: TagInputField,
    Root: TagInputRoot,
    Control: TagInputControl,
    Input: TagInputInput,
    Source: TagInputSource,
    Option: TagInputOption,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
