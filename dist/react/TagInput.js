/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TagInput.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { tagInput as spec } from "../headless/core/tag-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tag-input.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tag-input": classes });
const H = createComponent(spec, { decorate: describe, displayName: "TagInput" });
const TagInputTags = forwardPart(function TagInputTags2({ className, children, ...props }, ref) {
  return h(H.Tags, { ...props, ref, className: cx(className) }, children);
});
TagInputTags.displayName = "TagInput.Tags";
const TagInputHiddenValues = forwardPart(function TagInputHiddenValues2({ className, children, ...props }, ref) {
  return h(H.Values, { ...props, ref, className: cx(className) }, children);
});
TagInputHiddenValues.displayName = "TagInput.HiddenValues";
const TagInputError = forwardPart(function TagInputError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TagInputError.displayName = "TagInput.Error";
const TagInputListbox = forwardPart(function TagInputListbox2({ className, children, ...props }, ref) {
  return h(H.Listbox, { ...props, ref, className: cx("cherrie-listbox", className) }, children);
});
TagInputListbox.displayName = "TagInput.Listbox";
const TagInputLive = forwardPart(function TagInputLive2({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx(className) }, children);
});
TagInputLive.displayName = "TagInput.Live";
const TagInputField = forwardPart(function TagInputField2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 0 } }, children), h(H.Slot, { part: "error", rank: 0, render: TagInputError }));
});
TagInputField.displayName = "TagInput.Field";
const TagInputRoot = forwardPart(function TagInputRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-tag-input", className) }, children, h(TagInputHiddenValues), h(TagInputListbox), h(TagInputLive));
});
TagInputRoot.displayName = "TagInput.Root";
const TagInputControl = forwardPart(function TagInputControl2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Control, { ...props, ref, className: cx("cherrie-tag-input__control", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 1 } }, children)), h(H.Slot, { part: "error", rank: 1, render: TagInputError }));
});
TagInputControl.displayName = "TagInput.Control";
const TagInputInput = forwardPart(function TagInputInput2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(TagInputTags), h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-tag-input__input", className) }, children));
});
TagInputInput.displayName = "TagInput.Input";
const TagInputSource = forwardPart(function TagInputSource2({ className, children, ...props }, ref) {
  return h(H.Source, { "hidden": true, ...props, ref, className: cx("cherrie-tag-input__source", className) }, children);
});
TagInputSource.displayName = "TagInput.Source";
const TagInputOption = forwardPart(function TagInputOption2({ className, children, ...props }, ref) {
  return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
});
TagInputOption.displayName = "TagInput.Option";
export const TagInput = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "TagInput", Field: TagInputField, Root: TagInputRoot, Control: TagInputControl, Input: TagInputInput, Source: TagInputSource, Option: TagInputOption, useApi: H.useApi, Headless: H });
export { TagInputField, TagInputRoot, TagInputControl, TagInputInput, TagInputSource, TagInputOption };
