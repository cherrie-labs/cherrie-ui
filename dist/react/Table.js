/* 생성물 — 고치지 않는다. 원천: src/react/Table.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { overflow as overflowSpec } from "../headless/core/overflow.js";
import { createComponent } from "../headless/react/index.js";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const Overflow = createComponent(overflowSpec, { displayName: "Overflow" });
const TableRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { density?: "compact" | "comfortable", fixed?: boolean, single?: boolean, stack?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableRoot2({ as, className, children, density, fixed, single, stack, ...props }, ref) {
    const tag = as || "table";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table", { "compact": "cherrie-table--compact", "comfortable": "cherrie-table--comfortable" }[
      /** @type {NonNullable<typeof density>} */
      density
    ], fixed && "cherrie-table--fixed", single && "cherrie-table--single", stack && "cherrie-table--stack", className) }, children);
  }
);
TableRoot.displayName = "Table";
const TableWrap = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { scroll?: boolean, stack?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableWrap2({ as, className, children, scroll, stack, ...props }, ref) {
    const tag = as || "div";
    return h(Overflow, null, h(Overflow.Root, { ...tag === "button" ? { "type": "button" } : {}, ...props, as: tag, ref: (
      /** @type {React.Ref<Element>} */
      ref
    ), className: cx("cherrie-table-wrap", scroll && "cherrie-table-wrap--scroll", stack && "cherrie-table-wrap--stack", className) }, children));
  }
);
TableWrap.displayName = "Table.Wrap";
const TableHead = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableHead2({ as, className, children, ...props }, ref) {
    const tag = as || "thead";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx(className) }, children);
  }
);
TableHead.displayName = "Table.Head";
const TableBody = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableBody2({ as, className, children, ...props }, ref) {
    const tag = as || "tbody";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx(className) }, children);
  }
);
TableBody.displayName = "Table.Body";
const TableRow = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { interactive?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableRow2({ as, className, children, interactive, ...props }, ref) {
    const tag = as || "tr";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx(interactive && "cherrie-table__row--interactive", className) }, children);
  }
);
TableRow.displayName = "Table.Row";
const TableHeaderCell = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { column?: "primary" | "num" | "select" | "actions" | "nowrap", sticky?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableHeaderCell2({ as, className, children, column, sticky, ...props }, ref) {
    const tag = as || "th";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "th" ? { "scope": "col" } : {}, ...props, ref, className: cx({ "primary": "cherrie-table__primary", "num": "cherrie-table__num", "select": "cherrie-table__select", "actions": "cherrie-table__actions", "nowrap": "cherrie-table__nowrap" }[
      /** @type {NonNullable<typeof column>} */
      column
    ], sticky && "cherrie-table__sticky", className) }, children);
  }
);
TableHeaderCell.displayName = "Table.HeaderCell";
const TableCell = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { column?: "primary" | "num" | "select" | "actions" | "nowrap" | "muted" | "danger", sticky?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableCell2({ as, className, children, column, sticky, ...props }, ref) {
    const tag = as || "td";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx({ "primary": "cherrie-table__primary", "num": "cherrie-table__num", "select": "cherrie-table__select", "actions": "cherrie-table__actions", "nowrap": "cherrie-table__nowrap", "muted": "cherrie-table__muted", "danger": "cherrie-table__danger" }[
      /** @type {NonNullable<typeof column>} */
      column
    ], sticky && "cherrie-table__sticky", className) }, children);
  }
);
TableCell.displayName = "Table.Cell";
const TableSort = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableSort2({ as, className, children, ...props }, ref) {
    const tag = as || "button";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__sort", className) }, children);
  }
);
TableSort.displayName = "Table.Sort";
const TableExpand = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableExpand2({ as, className, children, ...props }, ref) {
    const tag = as || "button";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__expand", className) }, children);
  }
);
TableExpand.displayName = "Table.Expand";
const TablePrimary = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TablePrimary2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__primary", className) }, children);
  }
);
TablePrimary.displayName = "Table.Primary";
const TableSub = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableSub2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__sub", className) }, children);
  }
);
TableSub.displayName = "Table.Sub";
const TableTruncate = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableTruncate2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__truncate", className) }, children);
  }
);
TableTruncate.displayName = "Table.Truncate";
const TableSortUp = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableSortUp2({ as, className, children, ...props }, ref) {
    const tag = as || "polyline";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "points": "7 9 12 4 17 9" }, ...props, ref, className: cx("cherrie-table__sort-up", className) }, children);
  }
);
TableSortUp.displayName = "Table.SortUp";
const TableSortDown = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableSortDown2({ as, className, children, ...props }, ref) {
    const tag = as || "polyline";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "points": "7 15 12 20 17 15" }, ...props, ref, className: cx("cherrie-table__sort-down", className) }, children);
  }
);
TableSortDown.displayName = "Table.SortDown";
const TableDetail = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableDetail2({ as, className, children, ...props }, ref) {
    const tag = as || "tr";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__detail", className) }, children);
  }
);
TableDetail.displayName = "Table.Detail";
const TableEmpty = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableEmpty2({ as, className, children, ...props }, ref) {
    const tag = as || "tr";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__empty", className) }, children);
  }
);
TableEmpty.displayName = "Table.Empty";
const TableLoading = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableLoading2({ as, className, children, ...props }, ref) {
    const tag = as || "tr";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__loading", className) }, children);
  }
);
TableLoading.displayName = "Table.Loading";
const TableGroup = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableGroup2({ as, className, children, ...props }, ref) {
    const tag = as || "tr";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__group", className) }, children);
  }
);
TableGroup.displayName = "Table.Group";
const TableGroupName = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TableGroupName2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table__group-name", className) }, children);
  }
);
TableGroupName.displayName = "Table.GroupName";
export const Table = Object.assign(TableRoot, {
  Wrap: TableWrap,
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  HeaderCell: TableHeaderCell,
  Cell: TableCell,
  Sort: TableSort,
  Expand: TableExpand,
  Primary: TablePrimary,
  Sub: TableSub,
  Truncate: TableTruncate,
  SortUp: TableSortUp,
  SortDown: TableSortDown,
  Detail: TableDetail,
  Empty: TableEmpty,
  Loading: TableLoading,
  Group: TableGroup,
  GroupName: TableGroupName
});
