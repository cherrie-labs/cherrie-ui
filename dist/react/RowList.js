/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/RowList.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { rowList as spec } from "../headless/core/row-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/row-list.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "row-list": classes });
const H = createComponent(spec, { decorate: describe, displayName: "RowList" });
const RowListRoot = React.forwardRef(function RowListRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-row-list", className) }, children);
});
RowListRoot.displayName = "RowList.Root";
const RowListHead = React.forwardRef(function RowListHead2({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__head", className) }, children);
});
RowListHead.displayName = "RowList.Head";
const RowListRows = React.forwardRef(function RowListRows2({ as, className, children, ...props }, ref) {
  return h(as || "ul", { ...(as || "ul") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__rows", className) }, children);
});
RowListRows.displayName = "RowList.Rows";
const RowListRow = React.forwardRef(function RowListRow2({ className, children, ...props }, ref) {
  return h(H.Row, { "role": "button", "tabIndex": 0, ...props, ref, className: cx("cherrie-row-list__row", className) }, children);
});
RowListRow.displayName = "RowList.Row";
const RowListMark = React.forwardRef(function RowListMark2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__mark", className) }, children);
});
RowListMark.displayName = "RowList.Mark";
const RowListTitle = React.forwardRef(function RowListTitle2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__title", className) }, children);
});
RowListTitle.displayName = "RowList.Title";
const RowListCell = React.forwardRef(function RowListCell2({ as, className, children, align, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__cell", { "end": "cherrie-row-list__cell--end" }[align], className) }, children);
});
RowListCell.displayName = "RowList.Cell";
const RowListAction = React.forwardRef(function RowListAction2({ className, children, ...props }, ref) {
  return h(H.Action, { ...props, ref, className: cx(className) }, children);
});
RowListAction.displayName = "RowList.Action";
export const RowList = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "RowList", Root: RowListRoot, Head: RowListHead, Rows: RowListRows, Row: RowListRow, Mark: RowListMark, Title: RowListTitle, Cell: RowListCell, Action: RowListAction, useApi: H.useApi, Headless: H });
