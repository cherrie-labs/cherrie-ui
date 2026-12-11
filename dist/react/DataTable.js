/* 생성물 — 고치지 않는다. 원천: src/react/DataTable.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { datatable as spec } from "../headless/core/datatable.js";
import { overflow as overflowSpec } from "../headless/core/overflow.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/datatable.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "datatable": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "toolbar" | "bulk" | "search" | "filter" | "action" | "clear" | "count" | "head" | "sort" | "select-all" | "body" | "row" | "select" | "expand" | "clear-search" | "page" | "size" | "live">} */
  spec,
  { decorate: describe, displayName: "DataTable" }
);
const Overflow = createComponent(overflowSpec, { displayName: "Overflow" });
const DataTableRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "scroll" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableRoot2({ className, children, variant, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-datatable", { "scroll": "cherrie-datatable--scroll" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
DataTableRoot.displayName = "DataTable.Root";
const DataTableHeader = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableHeader2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__head", className) }, children);
  }
);
DataTableHeader.displayName = "DataTable.Header";
const DataTableToolbar = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableToolbar2({ className, children, ...props }, ref) {
    return h(H.Toolbar, { ...props, ref, className: cx("cherrie-datatable__toolbar", className) }, children);
  }
);
DataTableToolbar.displayName = "DataTable.Toolbar";
const DataTableSearchBox = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableSearchBox2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input-wrap", "cherrie-datatable__search", className) }, children);
  }
);
DataTableSearchBox.displayName = "DataTable.SearchBox";
const DataTableSearch = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableSearch2({ className, children, ...props }, ref) {
    return h(H.Search, { "type": "search", "data-dt": "search", ...props, ref, className: cx("cherrie-input", "cherrie-input--sm", className) }, children);
  }
);
DataTableSearch.displayName = "DataTable.Search";
const DataTableFilters = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableFilters2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, "role": "group", ...props, ref, className: cx("cherrie-datatable__filters", className) }, children);
  }
);
DataTableFilters.displayName = "DataTable.Filters";
const DataTableFilter = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableFilter2({ className, children, ...props }, ref) {
    return h(H.Filter, { "type": "button", ...props, ref, className: cx("cherrie-tag", "cherrie-tag--filter", className) }, children);
  }
);
DataTableFilter.displayName = "DataTable.Filter";
const DataTableTools = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableTools2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__tools", className) }, children);
  }
);
DataTableTools.displayName = "DataTable.Tools";
const DataTableBulk = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableBulk2({ className, children, ...props }, ref) {
    return h(H.Bulk, { "role": "group", ...props, ref, className: cx("cherrie-datatable__bulk", className) }, children);
  }
);
DataTableBulk.displayName = "DataTable.Bulk";
const DataTableCountBox = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableCountBox2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__count", className) }, children);
  }
);
DataTableCountBox.displayName = "DataTable.CountBox";
const DataTableCount = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableCount2({ className, children, ...props }, ref) {
    return h(H.Count, { "data-dt": "count", ...props, ref, className: cx(className) }, children);
  }
);
DataTableCount.displayName = "DataTable.Count";
const DataTableBulkActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableBulkActions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__bulk-actions", className) }, children);
  }
);
DataTableBulkActions.displayName = "DataTable.BulkActions";
const DataTableAction = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableAction2({ className, children, ...props }, ref) {
    return h(H.Action, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
  }
);
DataTableAction.displayName = "DataTable.Action";
const DataTableClear = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableClear2({ className, children, ...props }, ref) {
    return h(H.Clear, { "type": "button", "data-dt": "clear", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", "cherrie-datatable__bulk-end", className) }, children);
  }
);
DataTableClear.displayName = "DataTable.Clear";
const DataTableWrap = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { scroll?: boolean, stack?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableWrap2({ as, className, children, scroll, stack, ...props }, ref) {
    return h(Overflow, null, h(Overflow.Root, { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, as: as || "div", ref, className: cx("cherrie-table-wrap", scroll && "cherrie-table-wrap--scroll", stack && "cherrie-table-wrap--stack", className) }, children));
  }
);
DataTableWrap.displayName = "DataTable.Wrap";
const DataTableTable = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableTable2({ as, className, children, ...props }, ref) {
    return h(as || "table", { ...(as || "table") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-table", className) }, children);
  }
);
DataTableTable.displayName = "DataTable.Table";
const DataTableColumnHeader = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableColumnHeader2({ className, children, ...props }, ref) {
    return h(H.Head, { ...props, ref, className: cx(className) }, children);
  }
);
DataTableColumnHeader.displayName = "DataTable.ColumnHeader";
const DataTableSortButton = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableSortButton2({ className, children, ...props }, ref) {
    return h(H.Sort, { "type": "button", ...props, ref, className: cx("cherrie-table__sort", className) }, children);
  }
);
DataTableSortButton.displayName = "DataTable.SortButton";
const DataTableSelectAll = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableSelectAll2({ className, children, ...props }, ref) {
    return h(H.SelectAll, { "type": "checkbox", ...props, ref, className: cx(className) }, children);
  }
);
DataTableSelectAll.displayName = "DataTable.SelectAll";
const DataTableBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableBody2({ className, children, ...props }, ref) {
    return h(H.Body, { ...props, ref, className: cx(className) }, children);
  }
);
DataTableBody.displayName = "DataTable.Body";
const DataTableRow = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableRow2({ className, children, ...props }, ref) {
    return h(H.Row, { ...props, ref, className: cx(className) }, children);
  }
);
DataTableRow.displayName = "DataTable.Row";
const DataTableRowSelect = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableRowSelect2({ className, children, ...props }, ref) {
    return h(H.Select, { "type": "checkbox", ...props, ref, className: cx(className) }, children);
  }
);
DataTableRowSelect.displayName = "DataTable.RowSelect";
const DataTableExpand = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableExpand2({ className, children, ...props }, ref) {
    return h(H.Expand, { "type": "button", ...props, ref, className: cx("cherrie-table__expand", className) }, children);
  }
);
DataTableExpand.displayName = "DataTable.Expand";
const DataTableClearSearch = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableClearSearch2({ className, children, ...props }, ref) {
    return h(H.ClearSearch, { "type": "button", "data-dt": "clear-search", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", className) }, children);
  }
);
DataTableClearSearch.displayName = "DataTable.ClearSearch";
const DataTableFoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableFoot2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__foot", className) }, children);
  }
);
DataTableFoot.displayName = "DataTable.Foot";
const DataTableRange = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableRange2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "data-dt": "range", ...props, ref, className: cx("cherrie-datatable__range", className) }, children);
  }
);
DataTableRange.displayName = "DataTable.Range";
const DataTableFootEnd = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableFootEnd2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__foot-end", className) }, children);
  }
);
DataTableFootEnd.displayName = "DataTable.FootEnd";
const DataTableSizeLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableSizeLabel2({ as, className, children, ...props }, ref) {
    return h(as || "label", { ...(as || "label") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-datatable__size", className) }, children);
  }
);
DataTableSizeLabel.displayName = "DataTable.SizeLabel";
const DataTablePageSize = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTablePageSize2({ className, children, ...props }, ref) {
    return h(H.Size, { "data-dt": "size", ...props, ref, className: cx("cherrie-select", "cherrie-select--sm", className) }, children);
  }
);
DataTablePageSize.displayName = "DataTable.PageSize";
const DataTablePage = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTablePage2({ className, children, ...props }, ref) {
    return h(H.Page, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
DataTablePage.displayName = "DataTable.Page";
const DataTableLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DataTableLive2({ className, children, ...props }, ref) {
    return h(H.Live, { "role": "status", "data-dt": "live", ...props, ref, className: cx("cherrie-sr-only", className) }, children);
  }
);
DataTableLive.displayName = "DataTable.Live";
export const DataTable = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(mode, pageSize, total, rowOpen, search)·제어 값(sort, selected, expanded, search, pageSize, page)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { mode?: string; total?: number; rowOpen?: boolean; sort?: string | null; defaultSort?: string | null; onSortChange?: (sort: string) => void; selected?: readonly string[] | null; defaultSelected?: readonly string[] | null; onSelectedChange?: (selected: readonly string[]) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void; search?: string | null; defaultSearch?: string | null; onSearchChange?: (search: string) => void; pageSize?: number | null; defaultPageSize?: number | null; onPageSizeChange?: (pageSize: number) => void; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }} props
  * @returns {React.ReactElement}
  */
  function DataTable2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: DataTableRoot,
    Header: DataTableHeader,
    Toolbar: DataTableToolbar,
    SearchBox: DataTableSearchBox,
    Search: DataTableSearch,
    Filters: DataTableFilters,
    Filter: DataTableFilter,
    Tools: DataTableTools,
    Bulk: DataTableBulk,
    CountBox: DataTableCountBox,
    Count: DataTableCount,
    BulkActions: DataTableBulkActions,
    Action: DataTableAction,
    Clear: DataTableClear,
    Wrap: DataTableWrap,
    Table: DataTableTable,
    ColumnHeader: DataTableColumnHeader,
    SortButton: DataTableSortButton,
    SelectAll: DataTableSelectAll,
    Body: DataTableBody,
    Row: DataTableRow,
    RowSelect: DataTableRowSelect,
    Expand: DataTableExpand,
    ClearSearch: DataTableClearSearch,
    Foot: DataTableFoot,
    Range: DataTableRange,
    FootEnd: DataTableFootEnd,
    SizeLabel: DataTableSizeLabel,
    PageSize: DataTablePageSize,
    Page: DataTablePage,
    Live: DataTableLive,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
