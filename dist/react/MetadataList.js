/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MetadataList.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { metadataList as spec } from "../headless/core/metadata-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/metadata-list.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "metadata-list": classes });
const H = createComponent(spec, { decorate: describe, displayName: "MetadataList" });
const MetadataListLive = forwardPart(function MetadataListLive2({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
MetadataListLive.displayName = "MetadataList.Live";
const MetadataListRoot = forwardPart(function MetadataListRoot2({ className, children, orientation, columns, ...props }, ref) {
  return h(React.Fragment, null, h(H.Root, { ...props, ref, className: cx("cherrie-metadata", { "horizontal": "cherrie-metadata--horizontal" }[orientation], { "2": "cherrie-metadata--columns" }[columns], className) }, children), h(MetadataListLive));
});
MetadataListRoot.displayName = "MetadataList.Root";
const MetadataListItem = forwardPart(function MetadataListItem2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-metadata__item", className) }, children);
});
MetadataListItem.displayName = "MetadataList.Item";
const MetadataListKey = forwardPart(function MetadataListKey2({ as, className, children, ...props }, ref) {
  return h(as || "dt", { ...(as || "dt") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx(className) }, children);
});
MetadataListKey.displayName = "MetadataList.Key";
const MetadataListDetail = forwardPart(function MetadataListDetail2({ as, className, children, ...props }, ref) {
  return h(as || "dd", { ...(as || "dd") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx(className) }, children);
});
MetadataListDetail.displayName = "MetadataList.Detail";
const MetadataListValue = forwardPart(function MetadataListValue2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-metadata__value", className) }, children);
});
MetadataListValue.displayName = "MetadataList.Value";
const MetadataListEmpty = forwardPart(function MetadataListEmpty2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-metadata__empty", className) }, children);
});
MetadataListEmpty.displayName = "MetadataList.Empty";
const MetadataListCopy = forwardPart(function MetadataListCopy2({ className, children, ...props }, ref) {
  return h(H.Copy, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-metadata__copy", className) }, children);
});
MetadataListCopy.displayName = "MetadataList.Copy";
export const MetadataList = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "MetadataList", Root: MetadataListRoot, Item: MetadataListItem, Key: MetadataListKey, Detail: MetadataListDetail, Value: MetadataListValue, Empty: MetadataListEmpty, Copy: MetadataListCopy, useApi: H.useApi, Headless: H });
export { MetadataListRoot, MetadataListItem, MetadataListKey, MetadataListDetail, MetadataListValue, MetadataListEmpty, MetadataListCopy };
