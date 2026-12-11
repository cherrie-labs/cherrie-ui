/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Combobox.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { combobox as spec } from "../headless/core/combobox.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/combobox.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "combobox": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Combobox" });
const ComboboxHiddenInput = forwardPart(function ComboboxHiddenInput2({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
ComboboxHiddenInput.displayName = "Combobox.HiddenInput";
const ComboboxClear = forwardPart(function ComboboxClear2({ className, children, ...props }, ref) {
  return h(H.Clear, { ...props, ref, className: cx("cherrie-combobox__clear", className) }, children);
});
ComboboxClear.displayName = "Combobox.Clear";
const ComboboxTrigger = forwardPart(function ComboboxTrigger2({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-combobox__toggle", className) }, children);
});
ComboboxTrigger.displayName = "Combobox.Trigger";
const ComboboxListbox = forwardPart(function ComboboxListbox2({ className, children, ...props }, ref) {
  return h(H.Listbox, { ...props, ref, className: cx("cherrie-listbox", className) }, children);
});
ComboboxListbox.displayName = "Combobox.Listbox";
const ComboboxLive = forwardPart(function ComboboxLive2({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx(className) }, children);
});
ComboboxLive.displayName = "Combobox.Live";
const ComboboxField = forwardPart(function ComboboxField2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-combobox", className) }, children, h(ComboboxListbox), h(ComboboxLive));
});
ComboboxField.displayName = "Combobox.Field";
const ComboboxInputGroup = forwardPart(function ComboboxInputGroup2({ as, className, children, ...props }, ref) {
  return h(React.Fragment, null, h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-combobox__control", className) }, children == null ? children : h(H.Scope, { ranks: { "hidden": 0, "clear": 0, "toggle": 0 } }, children), h(H.Slot, { part: "clear", rank: 0, render: ComboboxClear }), h(H.Slot, { part: "toggle", rank: 0, render: ComboboxTrigger })), h(H.Slot, { part: "hidden", rank: 0, render: ComboboxHiddenInput }));
});
ComboboxInputGroup.displayName = "Combobox.InputGroup";
const ComboboxInput = forwardPart(function ComboboxInput2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-combobox__input", className) }, children == null ? children : h(H.Scope, { ranks: { "hidden": 1, "clear": 1, "toggle": 1 } }, children)), h(H.Slot, { part: "hidden", rank: 1, render: ComboboxHiddenInput }), h(H.Slot, { part: "clear", rank: 1, render: ComboboxClear }), h(H.Slot, { part: "toggle", rank: 1, render: ComboboxTrigger }));
});
ComboboxInput.displayName = "Combobox.Input";
const ComboboxSource = forwardPart(function ComboboxSource2({ className, children, ...props }, ref) {
  return h(H.Source, { "hidden": true, ...props, ref, className: cx("cherrie-combobox__source", className) }, children);
});
ComboboxSource.displayName = "Combobox.Source";
const ComboboxOption = forwardPart(function ComboboxOption2({ className, children, ...props }, ref) {
  return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
});
ComboboxOption.displayName = "Combobox.Option";
H.alias(ComboboxOption, "sourceOption");
export const Combobox = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Combobox", Field: ComboboxField, InputGroup: ComboboxInputGroup, Input: ComboboxInput, Source: ComboboxSource, Option: ComboboxOption, useApi: H.useApi, Headless: H });
export { ComboboxField, ComboboxInputGroup, ComboboxInput, ComboboxSource, ComboboxOption };
