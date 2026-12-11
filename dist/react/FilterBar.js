/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FilterBar.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { filterBar as spec } from "../headless/core/filter-bar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/filter-bar.js";
import { classes as bottomSheetClasses } from "../design/classes/bottom-sheet.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "filter-bar": classes, "bottom-sheet": bottomSheetClasses });
const H = createComponent(spec, { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "FilterBar" });
const FilterBarToggle = forwardPart(function FilterBarToggle2({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-filter-bar__sheet-toggle", className) }, children);
});
FilterBarToggle.displayName = "FilterBar.Toggle";
const FilterBarSheet = forwardPart(function FilterBarSheet2({ className, children, ...props }, ref) {
  return h(H.Sheet, { ...props, ref, className: cx("cherrie-bottom-sheet", "cherrie-bottom-sheet--adaptive", "cherrie-filter-bar__sheet", className) }, children);
});
FilterBarSheet.displayName = "FilterBar.Sheet";
const FilterBarRoot = forwardPart(function FilterBarRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { "role": "group", ...props, ref, className: cx("cherrie-filter-bar", className) }, h(H.Slot, { part: "toggle", rank: 1, render: FilterBarToggle }), children == null ? children : h(H.Scope, { ranks: { "toggle": 1 } }, children), h(FilterBarSheet));
});
FilterBarRoot.displayName = "FilterBar.Root";
const FilterBarSearch = forwardPart(function FilterBarSearch2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Search, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-filter-bar__search", className) }, children == null ? children : h(H.Scope, { ranks: { "toggle": 0 } }, children)), h(H.Slot, { part: "toggle", rank: 0, render: FilterBarToggle }));
});
FilterBarSearch.displayName = "FilterBar.Search";
const FilterBarGroup = forwardPart(function FilterBarGroup2({ className, children, ...props }, ref) {
  return h(H.Group, { "role": "group", ...props, ref, className: cx("cherrie-filter-bar__group", className) }, children);
});
FilterBarGroup.displayName = "FilterBar.Group";
const FilterBarLabel = forwardPart(function FilterBarLabel2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-filter-bar__label", className) }, children);
});
FilterBarLabel.displayName = "FilterBar.Label";
const FilterBarSeparator = forwardPart(function FilterBarSeparator2({ as, className, children, ...props }, ref) {
  return h(as || "hr", { ...(as || "hr") === "button" ? { "type": "button" } : {}, "aria-orientation": "vertical", ...props, ref, className: cx("cherrie-filter-bar__sep", className) }, children);
});
FilterBarSeparator.displayName = "FilterBar.Separator";
const FilterBarActions = forwardPart(function FilterBarActions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-filter-bar__actions", className) }, children);
});
FilterBarActions.displayName = "FilterBar.Actions";
const FilterBarActionLabel = forwardPart(function FilterBarActionLabel2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-filter-bar__action-label", className) }, children);
});
FilterBarActionLabel.displayName = "FilterBar.ActionLabel";
const FilterBarReset = forwardPart(function FilterBarReset2({ className, children, ...props }, ref) {
  return h(H.Reset, { ...props, ref, className: cx(className) }, children);
});
FilterBarReset.displayName = "FilterBar.Reset";
export const FilterBar = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "FilterBar", Root: FilterBarRoot, Search: FilterBarSearch, Group: FilterBarGroup, Label: FilterBarLabel, Separator: FilterBarSeparator, Actions: FilterBarActions, ActionLabel: FilterBarActionLabel, Reset: FilterBarReset, useApi: H.useApi, Headless: H });
export { FilterBarRoot, FilterBarSearch, FilterBarGroup, FilterBarLabel, FilterBarSeparator, FilterBarActions, FilterBarActionLabel, FilterBarReset };
