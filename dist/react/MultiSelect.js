/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MultiSelect.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { multiSelect as spec } from "../headless/core/multi-select.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/multi-select.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "multi-select": classes });
const H = createComponent(spec, { decorate: describe, displayName: "MultiSelect" });
const MultiSelectTagList = forwardPart(function MultiSelectTagList2({ className, children, ...props }, ref) {
  return h(H.TagList, { ...props, ref, className: cx(className) }, children);
});
MultiSelectTagList.displayName = "MultiSelect.TagList";
const MultiSelectClear = forwardPart(function MultiSelectClear2({ className, children, ...props }, ref) {
  return h(H.Clear, { ...props, ref, className: cx("cherrie-multi-select__clear", className) }, children);
});
MultiSelectClear.displayName = "MultiSelect.Clear";
const MultiSelectTrigger = forwardPart(function MultiSelectTrigger2({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-multi-select__toggle", className) }, children);
});
MultiSelectTrigger.displayName = "MultiSelect.Trigger";
const MultiSelectHiddenInputs = forwardPart(function MultiSelectHiddenInputs2({ className, children, ...props }, ref) {
  return h(H.Values, { ...props, ref, className: cx(className) }, children);
});
MultiSelectHiddenInputs.displayName = "MultiSelect.HiddenInputs";
const MultiSelectListbox = forwardPart(function MultiSelectListbox2({ className, children, ...props }, ref) {
  return h(H.Listbox, { ...props, ref, className: cx("cherrie-listbox", className) }, children);
});
MultiSelectListbox.displayName = "MultiSelect.Listbox";
const MultiSelectLive = forwardPart(function MultiSelectLive2({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx(className) }, children);
});
MultiSelectLive.displayName = "MultiSelect.Live";
const MultiSelectField = forwardPart(function MultiSelectField2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-multi-select", className) }, children, h(MultiSelectHiddenInputs), h(MultiSelectListbox), h(MultiSelectLive));
});
MultiSelectField.displayName = "MultiSelect.Field";
const MultiSelectInputGroup = forwardPart(function MultiSelectInputGroup2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-multi-select__control", className) }, children == null ? children : h(H.Scope, { ranks: { "clear": 0, "toggle": 0 } }, children), h(H.Slot, { part: "clear", rank: 0, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 0, render: MultiSelectTrigger }));
});
MultiSelectInputGroup.displayName = "MultiSelect.InputGroup";
const MultiSelectTags = forwardPart(function MultiSelectTags2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-multi-select__tags", className) }, children);
});
MultiSelectTags.displayName = "MultiSelect.Tags";
const MultiSelectInput = forwardPart(function MultiSelectInput2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(MultiSelectTagList), h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-multi-select__input", className) }, children == null ? children : h(H.Scope, { ranks: { "clear": 1, "toggle": 1 } }, children)), h(H.Slot, { part: "clear", rank: 1, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 1, render: MultiSelectTrigger }));
});
MultiSelectInput.displayName = "MultiSelect.Input";
const MultiSelectSource = forwardPart(function MultiSelectSource2({ className, children, ...props }, ref) {
  return h(H.Source, { "hidden": true, "multiple": true, ...props, ref, className: cx("cherrie-multi-select__source", className) }, children);
});
MultiSelectSource.displayName = "MultiSelect.Source";
const MultiSelectOption = forwardPart(function MultiSelectOption2({ className, children, ...props }, ref) {
  return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
});
MultiSelectOption.displayName = "MultiSelect.Option";
H.alias(MultiSelectOption, "sourceOption");
export const MultiSelect = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "MultiSelect", Field: MultiSelectField, InputGroup: MultiSelectInputGroup, Tags: MultiSelectTags, Input: MultiSelectInput, Source: MultiSelectSource, Option: MultiSelectOption, useApi: H.useApi, Headless: H });
export { MultiSelectField, MultiSelectInputGroup, MultiSelectTags, MultiSelectInput, MultiSelectSource, MultiSelectOption };
