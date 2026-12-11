/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Select.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { select as spec } from "../headless/core/select.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/select.js";
import { classes as bottomSheetClasses } from "../design/classes/bottom-sheet.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "select": classes, "bottom-sheet": bottomSheetClasses });
const H = createComponent(spec, { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "Select" });
const SelectTrigger = forwardPart(function SelectTrigger2({ className, children, ...props }, ref) {
  return h(H.Trigger, { ...props, ref, className: cx("cherrie-select", "cherrie-select__trigger", className) }, children);
});
SelectTrigger.displayName = "Select.Trigger";
const SelectListbox = forwardPart(function SelectListbox2({ className, children, ...props }, ref) {
  return h(H.Listbox, { ...props, ref, className: cx("cherrie-menu", "cherrie-select__list", className) }, children);
});
SelectListbox.displayName = "Select.Listbox";
const SelectSheet = forwardPart(function SelectSheet2({ className, children, ...props }, ref) {
  return h(H.Sheet, { ...props, ref, className: cx("cherrie-bottom-sheet", "cherrie-select__sheet", className) }, children);
});
SelectSheet.displayName = "Select.Sheet";
const SelectRoot = forwardPart(function SelectRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-select-wrap", className) }, children, h(SelectListbox), h(SelectSheet));
});
SelectRoot.displayName = "Select.Root";
const SelectSource = forwardPart(function SelectSource2({ className, children, size, ...props }, ref) {
  return h(React.Fragment, null, h(H.Source, { ...props, ref, className: cx("cherrie-select", { "sm": "cherrie-select--sm", "lg": "cherrie-select--lg" }[size], className) }, children), h(SelectTrigger));
});
SelectSource.displayName = "Select.Source";
const SelectOption = forwardPart(function SelectOption2({ className, children, ...props }, ref) {
  return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
});
SelectOption.displayName = "Select.Option";
const SelectLabel = forwardPart(function SelectLabel2({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx(className) }, children);
});
SelectLabel.displayName = "Select.Label";
export const Select = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Select", Root: SelectRoot, Source: SelectSource, Option: SelectOption, Label: SelectLabel, useApi: H.useApi, Headless: H });
export { SelectRoot, SelectSource, SelectOption, SelectLabel };
