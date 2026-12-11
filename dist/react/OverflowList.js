/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/OverflowList.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { overflowList as spec } from "../headless/core/overflow-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/overflow-list.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "overflow-list": classes });
const H = createComponent(spec, { decorate: describe, displayName: "OverflowList" });
const OverflowListMeasure = forwardPart(function OverflowListMeasure2({ className, children, ...props }, ref) {
  return h(H.Measure, { ...props, ref, className: cx("cherrie-overflow__measure", className) }, children, h(OverflowListGauge));
});
OverflowListMeasure.displayName = "OverflowList.Measure";
const OverflowListGauge = forwardPart(function OverflowListGauge2({ className, children, ...props }, ref) {
  return h(H.Gauge, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-overflow__more", className) }, children);
});
OverflowListGauge.displayName = "OverflowList.Gauge";
const OverflowListRoot = forwardPart(function OverflowListRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-overflow", className) }, children, h(OverflowListMeasure));
});
OverflowListRoot.displayName = "OverflowList.Root";
const OverflowListTrack = forwardPart(function OverflowListTrack2({ className, children, ...props }, ref) {
  return h(H.Track, { ...props, ref, className: cx("cherrie-overflow__track", className) }, children);
});
OverflowListTrack.displayName = "OverflowList.Track";
const OverflowListItem = forwardPart(function OverflowListItem2({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-overflow__item", className) }, children);
});
OverflowListItem.displayName = "OverflowList.Item";
const OverflowListMore = forwardPart(function OverflowListMore2({ className, children, ...props }, ref) {
  return h(H.More, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-overflow__more", className) }, children);
});
OverflowListMore.displayName = "OverflowList.More";
const OverflowListPanel = forwardPart(function OverflowListPanel2({ className, children, ...props }, ref) {
  return h(H.Panel, { "popover": "auto", ...props, ref, className: cx("cherrie-popover", "cherrie-overflow__panel", className) }, children);
});
OverflowListPanel.displayName = "OverflowList.Panel";
const OverflowListPanelList = forwardPart(function OverflowListPanelList2({ className, children, ...props }, ref) {
  return h(H.List, { ...props, ref, className: cx("cherrie-overflow__panel-list", className) }, children);
});
OverflowListPanelList.displayName = "OverflowList.PanelList";
export const OverflowList = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "OverflowList", Root: OverflowListRoot, Track: OverflowListTrack, Item: OverflowListItem, More: OverflowListMore, Panel: OverflowListPanel, PanelList: OverflowListPanelList, useApi: H.useApi, Headless: H });
export { OverflowListRoot, OverflowListTrack, OverflowListItem, OverflowListMore, OverflowListPanel, OverflowListPanelList };
