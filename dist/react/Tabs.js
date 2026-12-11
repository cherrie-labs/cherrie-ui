/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Tabs.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { tabs as spec } from "../headless/core/tabs.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tabs.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tabs": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Tabs" });
const TabsIndicator = forwardPart(function TabsIndicator2({ className, children, ...props }, ref) {
  return h(H.Indicator, { ...props, ref, className: cx("cherrie-tabs__indicator", className) }, children);
});
TabsIndicator.displayName = "Tabs.Indicator";
const TabsRoot = forwardPart(function TabsRoot2({ className, children, variant, ...props }, ref) {
  return h(H.Root, { "as": "section", "data-variant": variant, ...props, ref, className: cx({ "segmented": "cherrie-tabs--segmented" }[variant], className) }, children);
});
TabsRoot.displayName = "Tabs.Root";
const TabsList = forwardPart(function TabsList2({ className, children, ...props }, ref) {
  return h(H.List, { "role": "tablist", ...props, ref, className: cx("cherrie-tabs__list", className) }, h(TabsIndicator), children);
});
TabsList.displayName = "Tabs.List";
const TabsTab = forwardPart(function TabsTab2({ className, children, ...props }, ref) {
  return h(H.Tab, { "type": "button", "role": "tab", ...props, ref, className: cx("cherrie-tabs__tab", className) }, children);
});
TabsTab.displayName = "Tabs.Tab";
const TabsPanel = forwardPart(function TabsPanel2({ className, children, value, ...props }, ref) {
  return h(H.Panel, { "role": "tabpanel", "data-value": value, ...props, ref, className: cx("cherrie-tabs__panel", className) }, children);
});
TabsPanel.displayName = "Tabs.Panel";
export const Tabs = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Tabs", Root: TabsRoot, List: TabsList, Tab: TabsTab, Panel: TabsPanel, useApi: H.useApi, Headless: H });
export { TabsRoot, TabsList, TabsTab, TabsPanel };
