/* 생성물 — 고치지 않는다. 원천: src/partmap/table.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { overflow as overflowSpec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { cx } from "./shared.js";

const h = React.createElement;
/** 헤드리스 동작 overflow(넘침 표시 등)을 붙이는 공급자 */
const Overflow = createComponent(overflowSpec, { displayName: "Overflow" });

/** Table 자신(table). 가로로 넘치면 Table.Wrap 으로 감싼다 */
const TableRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { density?: "compact" | "comfortable", fixed?: boolean, single?: boolean, stack?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableRoot({ as, className, children, density, fixed, single, stack, ...props }, ref) {
  const tag = as || "table";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table", {"compact":"cherrie-table--compact","comfortable":"cherrie-table--comfortable"}[/** @type {NonNullable<typeof density>} */ (density)], fixed && "cherrie-table--fixed", single && "cherrie-table--single", stack && "cherrie-table--stack", className) }, children);
});
TableRoot.displayName = "Table";

/** 부위(div). 가로로 넘치면 헤드리스 넘침 명세(overflow)가 data-overflow-start·end(세로 스크롤 상자는 bottom)를 단다. 바닐라에서는 00-core 의 넘침 감시가 단다 */
const TableWrap = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { scroll?: boolean, stack?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableWrap({ as, className, children, scroll, stack, ...props }, ref) {
  const tag = as || "div";
  return h(Overflow, null, h(Overflow.Root, { ...(tag === "button" ? { "type": "button" } : {}), ...props, as: tag, ref, className: cx("cherrie-table-wrap", scroll && "cherrie-table-wrap--scroll", stack && "cherrie-table-wrap--stack", className) }, children));
});
TableWrap.displayName = "Table.Wrap";

/** 부위(thead) */
const TableHead = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableHead({ as, className, children, ...props }, ref) {
  const tag = as || "thead";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx(className) }, children);
});
TableHead.displayName = "Table.Head";

/** 부위(tbody) */
const TableBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableBody({ as, className, children, ...props }, ref) {
  const tag = as || "tbody";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx(className) }, children);
});
TableBody.displayName = "Table.Body";

/** 부위(tr) */
const TableRow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { interactive?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableRow({ as, className, children, interactive, ...props }, ref) {
  const tag = as || "tr";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx(interactive && "cherrie-table__row--interactive", className) }, children);
});
TableRow.displayName = "Table.Row";

/** 부위(th) */
const TableHeaderCell = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { column?: "primary" | "num" | "select" | "actions" | "nowrap", sticky?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableHeaderCell({ as, className, children, column, sticky, ...props }, ref) {
  const tag = as || "th";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "th" ? { "scope": "col" } : {}), ...props, ref, className: cx({"primary":"cherrie-table__primary","num":"cherrie-table__num","select":"cherrie-table__select","actions":"cherrie-table__actions","nowrap":"cherrie-table__nowrap"}[/** @type {NonNullable<typeof column>} */ (column)], sticky && "cherrie-table__sticky", className) }, children);
});
TableHeaderCell.displayName = "Table.HeaderCell";

/** 부위(td) */
const TableCell = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { column?: "primary" | "num" | "select" | "actions" | "nowrap" | "muted" | "danger", sticky?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableCell({ as, className, children, column, sticky, ...props }, ref) {
  const tag = as || "td";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx({"primary":"cherrie-table__primary","num":"cherrie-table__num","select":"cherrie-table__select","actions":"cherrie-table__actions","nowrap":"cherrie-table__nowrap","muted":"cherrie-table__muted","danger":"cherrie-table__danger"}[/** @type {NonNullable<typeof column>} */ (column)], sticky && "cherrie-table__sticky", className) }, children);
});
TableCell.displayName = "Table.Cell";

/** 부위(button) */
const TableSort = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableSort({ as, className, children, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__sort", className) }, children);
});
TableSort.displayName = "Table.Sort";

/** 부위(button) */
const TableExpand = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableExpand({ as, className, children, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__expand", className) }, children);
});
TableExpand.displayName = "Table.Expand";

/** 부위(span) */
const TablePrimary = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TablePrimary({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__primary", className) }, children);
});
TablePrimary.displayName = "Table.Primary";

/** 부위(span) */
const TableSub = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableSub({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__sub", className) }, children);
});
TableSub.displayName = "Table.Sub";

/** 부위(span) */
const TableTruncate = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableTruncate({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__truncate", className) }, children);
});
TableTruncate.displayName = "Table.Truncate";

/** 부위(polyline). 정렬 화살표 svg 안의 위쪽 선(aria-sort 에 따라 켜짐) */
const TableSortUp = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableSortUp({ as, className, children, ...props }, ref) {
  const tag = as || "polyline";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "points": "7 9 12 4 17 9" }, ...props, ref, className: cx("cherrie-table__sort-up", className) }, children);
});
TableSortUp.displayName = "Table.SortUp";

/** 부위(polyline). 정렬 화살표 svg 안의 아래쪽 선 */
const TableSortDown = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableSortDown({ as, className, children, ...props }, ref) {
  const tag = as || "polyline";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "points": "7 15 12 20 17 15" }, ...props, ref, className: cx("cherrie-table__sort-down", className) }, children);
});
TableSortDown.displayName = "Table.SortDown";

/** 부위(tr). 펼침 행 */
const TableDetail = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableDetail({ as, className, children, ...props }, ref) {
  const tag = as || "tr";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__detail", className) }, children);
});
TableDetail.displayName = "Table.Detail";

/** 부위(tr). 빈 상태 행 */
const TableEmpty = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableEmpty({ as, className, children, ...props }, ref) {
  const tag = as || "tr";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__empty", className) }, children);
});
TableEmpty.displayName = "Table.Empty";

/** 부위(tr). 불러오는 중 행 */
const TableLoading = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableLoading({ as, className, children, ...props }, ref) {
  const tag = as || "tr";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__loading", className) }, children);
});
TableLoading.displayName = "Table.Loading";

/** 부위(tr). 묶음 제목 행 */
const TableGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableGroup({ as, className, children, ...props }, ref) {
  const tag = as || "tr";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__group", className) }, children);
});
TableGroup.displayName = "Table.Group";

/** 부위(span) */
const TableGroupName = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableGroupName({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table__group-name", className) }, children);
});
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
