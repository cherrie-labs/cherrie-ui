/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DataTable.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { datatable as spec } from "../headless/core/datatable.js";
import { overflow as overflowSpec } from "../headless/core/overflow.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/datatable.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "datatable": classes });
const H = createComponent(spec, { decorate: describe, displayName: "DataTable" });
const Overflow = createComponent(overflowSpec, { displayName: "Overflow" });
const DataTableRoot = forwardPart(function DataTableRoot2({ className, children, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-datatable", { "scroll": "cherrie-datatable--scroll" }[variant], className) }, children);
});
DataTableRoot.displayName = "DataTable.Root";
const DataTableHeader = forwardPart(function DataTableHeader2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__head", className) }, children);
});
DataTableHeader.displayName = "DataTable.Header";
const DataTableToolbar = forwardPart(function DataTableToolbar2({ className, children, ...props }, ref) {
  return h(H.Toolbar, { ...props, ref, className: cx("cherrie-datatable__toolbar", className) }, children);
});
DataTableToolbar.displayName = "DataTable.Toolbar";
const DataTableSearchBox = forwardPart(function DataTableSearchBox2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input-wrap", "cherrie-datatable__search", className) }, children);
});
DataTableSearchBox.displayName = "DataTable.SearchBox";
const DataTableSearch = forwardPart(function DataTableSearch2({ className, children, ...props }, ref) {
  return h(H.Search, { "type": "search", "data-dt": "search", ...props, ref, className: cx("cherrie-input", "cherrie-input--sm", className) }, children);
});
DataTableSearch.displayName = "DataTable.Search";
const DataTableFilters = forwardPart(function DataTableFilters2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, "role": "group", ...props, ref, className: cx("cherrie-datatable__filters", className) }, children);
});
DataTableFilters.displayName = "DataTable.Filters";
const DataTableFilter = forwardPart(function DataTableFilter2({ className, children, ...props }, ref) {
  return h(H.Filter, { "type": "button", ...props, ref, className: cx("cherrie-tag", "cherrie-tag--filter", className) }, children);
});
DataTableFilter.displayName = "DataTable.Filter";
const DataTableTools = forwardPart(function DataTableTools2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__tools", className) }, children);
});
DataTableTools.displayName = "DataTable.Tools";
const DataTableBulk = forwardPart(function DataTableBulk2({ className, children, ...props }, ref) {
  return h(H.Bulk, { "role": "group", ...props, ref, className: cx("cherrie-datatable__bulk", className) }, children);
});
DataTableBulk.displayName = "DataTable.Bulk";
const DataTableCountBox = forwardPart(function DataTableCountBox2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__count", className) }, children);
});
DataTableCountBox.displayName = "DataTable.CountBox";
const DataTableCount = forwardPart(function DataTableCount2({ className, children, ...props }, ref) {
  return h(H.Count, { "data-dt": "count", ...props, ref, className: cx(className) }, children);
});
DataTableCount.displayName = "DataTable.Count";
const DataTableBulkActions = forwardPart(function DataTableBulkActions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__bulk-actions", className) }, children);
});
DataTableBulkActions.displayName = "DataTable.BulkActions";
const DataTableAction = forwardPart(function DataTableAction2({ className, children, ...props }, ref) {
  return h(H.Action, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
});
DataTableAction.displayName = "DataTable.Action";
const DataTableClear = forwardPart(function DataTableClear2({ className, children, ...props }, ref) {
  return h(H.Clear, { "type": "button", "data-dt": "clear", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", "cherrie-datatable__bulk-end", className) }, children);
});
DataTableClear.displayName = "DataTable.Clear";
const DataTableWrap = forwardPart(function DataTableWrap2({ as, className, children, scroll, stack, ...props }, ref) {
  return h(Overflow, null, h(Overflow.Root, { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, as: as || "div", ref, className: cx("cherrie-table-wrap", scroll && "cherrie-table-wrap--scroll", stack && "cherrie-table-wrap--stack", className) }, children));
});
DataTableWrap.displayName = "DataTable.Wrap";
const DataTableTable = forwardPart(function DataTableTable2({ as, className, children, ...props }, ref) {
  return h(as || "table", { ...(as || "table") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table", className) }, children);
});
DataTableTable.displayName = "DataTable.Table";
const DataTableColumnHeader = forwardPart(function DataTableColumnHeader2({ className, children, ...props }, ref) {
  return h(H.Head, { ...props, ref, className: cx(className) }, children);
});
DataTableColumnHeader.displayName = "DataTable.ColumnHeader";
const DataTableSortButton = forwardPart(function DataTableSortButton2({ className, children, ...props }, ref) {
  return h(H.Sort, { "type": "button", ...props, ref, className: cx("cherrie-table__sort", className) }, children);
});
DataTableSortButton.displayName = "DataTable.SortButton";
const DataTableSelectAll = forwardPart(function DataTableSelectAll2({ className, children, ...props }, ref) {
  return h(H.SelectAll, { "type": "checkbox", ...props, ref, className: cx(className) }, children);
});
DataTableSelectAll.displayName = "DataTable.SelectAll";
const DataTableBody = forwardPart(function DataTableBody2({ className, children, ...props }, ref) {
  return h(H.Body, { ...props, ref, className: cx(className) }, children);
});
DataTableBody.displayName = "DataTable.Body";
const DataTableRow = forwardPart(function DataTableRow2({ className, children, ...props }, ref) {
  return h(H.Row, { ...props, ref, className: cx(className) }, children);
});
DataTableRow.displayName = "DataTable.Row";
const DataTableRowSelect = forwardPart(function DataTableRowSelect2({ className, children, ...props }, ref) {
  return h(H.Select, { "type": "checkbox", ...props, ref, className: cx(className) }, children);
});
DataTableRowSelect.displayName = "DataTable.RowSelect";
const DataTableExpand = forwardPart(function DataTableExpand2({ className, children, ...props }, ref) {
  return h(H.Expand, { "type": "button", ...props, ref, className: cx("cherrie-table__expand", className) }, children);
});
DataTableExpand.displayName = "DataTable.Expand";
const DataTableClearSearch = forwardPart(function DataTableClearSearch2({ className, children, ...props }, ref) {
  return h(H.ClearSearch, { "type": "button", "data-dt": "clear-search", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", className) }, children);
});
DataTableClearSearch.displayName = "DataTable.ClearSearch";
const DataTableFoot = forwardPart(function DataTableFoot2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__foot", className) }, children);
});
DataTableFoot.displayName = "DataTable.Foot";
const DataTableRange = forwardPart(function DataTableRange2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "data-dt": "range", ...props, ref, className: cx("cherrie-datatable__range", className) }, children);
});
DataTableRange.displayName = "DataTable.Range";
const DataTableFootEnd = forwardPart(function DataTableFootEnd2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__foot-end", className) }, children);
});
DataTableFootEnd.displayName = "DataTable.FootEnd";
const DataTableSizeLabel = forwardPart(function DataTableSizeLabel2({ as, className, children, ...props }, ref) {
  return h(as || "label", { ...(as || "label") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__size", className) }, children);
});
DataTableSizeLabel.displayName = "DataTable.SizeLabel";
const DataTablePageSize = forwardPart(function DataTablePageSize2({ className, children, ...props }, ref) {
  return h(H.Size, { "data-dt": "size", ...props, ref, className: cx("cherrie-select", "cherrie-select--sm", className) }, children);
});
DataTablePageSize.displayName = "DataTable.PageSize";
const DataTablePage = forwardPart(function DataTablePage2({ className, children, ...props }, ref) {
  return h(H.Page, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DataTablePage.displayName = "DataTable.Page";
const DataTableLive = forwardPart(function DataTableLive2({ className, children, ...props }, ref) {
  return h(H.Live, { "role": "status", "data-dt": "live", ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
DataTableLive.displayName = "DataTable.Live";
export const DataTable = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "DataTable", Root: DataTableRoot, Header: DataTableHeader, Toolbar: DataTableToolbar, SearchBox: DataTableSearchBox, Search: DataTableSearch, Filters: DataTableFilters, Filter: DataTableFilter, Tools: DataTableTools, Bulk: DataTableBulk, CountBox: DataTableCountBox, Count: DataTableCount, BulkActions: DataTableBulkActions, Action: DataTableAction, Clear: DataTableClear, Wrap: DataTableWrap, Table: DataTableTable, ColumnHeader: DataTableColumnHeader, SortButton: DataTableSortButton, SelectAll: DataTableSelectAll, Body: DataTableBody, Row: DataTableRow, RowSelect: DataTableRowSelect, Expand: DataTableExpand, ClearSearch: DataTableClearSearch, Foot: DataTableFoot, Range: DataTableRange, FootEnd: DataTableFootEnd, SizeLabel: DataTableSizeLabel, PageSize: DataTablePageSize, Page: DataTablePage, Live: DataTableLive, useApi: H.useApi, Headless: H });
export { DataTableRoot, DataTableHeader, DataTableToolbar, DataTableSearchBox, DataTableSearch, DataTableFilters, DataTableFilter, DataTableTools, DataTableBulk, DataTableCountBox, DataTableCount, DataTableBulkActions, DataTableAction, DataTableClear, DataTableWrap, DataTableTable, DataTableColumnHeader, DataTableSortButton, DataTableSelectAll, DataTableBody, DataTableRow, DataTableRowSelect, DataTableExpand, DataTableClearSearch, DataTableFoot, DataTableRange, DataTableFootEnd, DataTableSizeLabel, DataTablePageSize, DataTablePage, DataTableLive };
