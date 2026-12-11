/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TreeList.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { treeList as spec } from "../headless/core/tree-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tree-list.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tree-list": classes });
const H = createComponent(spec, { decorate: describe, displayName: "TreeList" });
const TreeListRoot = forwardPart(function TreeListRoot2({ className, children, wrap, ...props }, ref) {
  return h(H.Root, { "role": "tree", ...props, ref, className: cx("cherrie-tree", wrap && "cherrie-tree--wrap", className) }, children);
});
TreeListRoot.displayName = "TreeList.Root";
const TreeListItem = forwardPart(function TreeListItem2({ className, children, ...props }, ref) {
  return h(H.Item, { "role": "treeitem", ...props, ref, className: cx(className) }, children);
});
TreeListItem.displayName = "TreeList.Item";
const TreeListRow = forwardPart(function TreeListRow2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tree__row", className) }, children);
});
TreeListRow.displayName = "TreeList.Row";
const TreeListCaret = forwardPart(function TreeListCaret2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "data-cherrie-part": "caret", "aria-hidden": "true", ...props, ref, className: cx("cherrie-tree__caret", className) }, children);
});
TreeListCaret.displayName = "TreeList.Caret";
const TreeListLabel = forwardPart(function TreeListLabel2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "data-cherrie-part": "label", ...props, ref, className: cx("cherrie-tree__label", className) }, children);
});
TreeListLabel.displayName = "TreeList.Label";
const TreeListGroup = forwardPart(function TreeListGroup2({ className, children, ...props }, ref) {
  return h(H.Group, { "role": "group", ...props, ref, className: cx(className) }, children);
});
TreeListGroup.displayName = "TreeList.Group";
export const TreeList = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "TreeList", Root: TreeListRoot, Item: TreeListItem, Row: TreeListRow, Caret: TreeListCaret, Label: TreeListLabel, Group: TreeListGroup, useApi: H.useApi, Headless: H });
export { TreeListRoot, TreeListItem, TreeListRow, TreeListCaret, TreeListLabel, TreeListGroup };
