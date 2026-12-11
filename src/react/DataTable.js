/* 생성물 — 고치지 않는다. 원천: src/partmap/datatable.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { datatable as spec } from "../headless/core/datatable.js";
import { overflow as overflowSpec } from "../headless/core/overflow.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/datatable.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "datatable": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").DatatableSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "DataTable" });
/** 헤드리스 동작 overflow(넘침 표시 등)을 붙이는 공급자 */
const Overflow = createComponent(overflowSpec, { displayName: "Overflow" });

/** 헤드리스 부위 root. 헤드리스는 정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키 이동만 한다. 행은 cherrie-datatable:view 의 keys 차례대로 그리기(바닐라 src/js/datatable-draw.js, React 는 앱)가 놓는다. 좁은 폭 쌓기(cherrie-table--stack)·열 폭 잠금·쪽 넘김 단추·빈 행·불러오는 중 행도 그리기 몫이다 */
const DataTableRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "scroll" }} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function DataTableRoot({ className, children, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-datatable", {"scroll":"cherrie-datatable--scroll"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
DataTableRoot.displayName = "DataTable.Root";

/** 디자인만의 부위(div) */
const DataTableHeader = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableHeader({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-datatable__head", className) }, children);
});
DataTableHeader.displayName = "DataTable.Header";

/** 헤드리스 부위 toolbar. 고른 행이 있으면 inert(일괄 막대와 자리를 바꾼다) */
const DataTableToolbar = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function DataTableToolbar({ className, children, ...props }, ref) {
  return h(H.Toolbar, { ...props, ref, className: cx("cherrie-datatable__toolbar", className) }, children);
});
DataTableToolbar.displayName = "DataTable.Toolbar";

/** 디자인만의 부위(div) */
const DataTableSearchBox = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableSearchBox({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-input-wrap", "cherrie-datatable__search", className) }, children);
});
DataTableSearchBox.displayName = "DataTable.SearchBox";

/** 헤드리스 부위 search. 친 뒤 150ms 뒤에 거른다. Enter 는 바로 */
const DataTableSearch = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableSearch({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Search), { "type": "search", "data-dt": "search", ...props, ref, className: cx("cherrie-input", "cherrie-input--sm", className) }, children);
});
DataTableSearch.displayName = "DataTable.Search";

/** 디자인만의 부위(div) */
const DataTableFilters = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableFilters({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), "role": "group", ...props, ref, className: cx("cherrie-datatable__filters", className) }, children);
});
DataTableFilters.displayName = "DataTable.Filters";

/** 헤드리스 부위 filter. data-dt-filter 와 data-col·data-value. 같은 열의 값끼리는 하나라도 맞으면 남긴다 */
const DataTableFilter = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableFilter({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Filter), { "type": "button", ...props, ref, className: cx("cherrie-tag", "cherrie-tag--filter", className) }, children);
});
DataTableFilter.displayName = "DataTable.Filter";

/** 디자인만의 부위(div). 열 보이기 메뉴(data-dt-columns)·행 높이 탭(data-rows)·단추 자리 */
const DataTableTools = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableTools({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-datatable__tools", className) }, children);
});
DataTableTools.displayName = "DataTable.Tools";

/** 헤드리스 부위 bulk. 고른 행이 없으면 inert */
const DataTableBulk = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableBulk({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Bulk), { "role": "group", ...props, ref, className: cx("cherrie-datatable__bulk", className) }, children);
});
DataTableBulk.displayName = "DataTable.Bulk";

/** 디자인만의 부위(span) */
const DataTableCountBox = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableCountBox({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-datatable__count", className) }, children);
});
DataTableCountBox.displayName = "DataTable.CountBox";

/** 헤드리스 부위 count. 고른 행 수(천 단위 쉼표)를 헤드리스가 채운다 */
const DataTableCount = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableCount({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Count), { "data-dt": "count", ...props, ref, className: cx(className) }, children);
});
DataTableCount.displayName = "DataTable.Count";

/** 디자인만의 부위(div) */
const DataTableBulkActions = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableBulkActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-datatable__bulk-actions", className) }, children);
});
DataTableBulkActions.displayName = "DataTable.BulkActions";

/** 헤드리스 부위 action. data-action. 누르면 cherrie-datatable:bulk { action, keys } */
const DataTableAction = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableAction({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Action), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
});
DataTableAction.displayName = "DataTable.Action";

/** 헤드리스 부위 clear. 선택을 풀고 검색 칸으로 초점을 옮긴다 */
const DataTableClear = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableClear({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Clear), { "type": "button", "data-dt": "clear", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", "cherrie-datatable__bulk-end", className) }, children);
});
DataTableClear.displayName = "DataTable.Clear";

/** 디자인만의 부위(div). Table.Wrap 과 같다: 가로로 넘치면 헤드리스 넘침 명세(overflow)가 data-overflow-start·end(세로 스크롤 상자는 bottom)를 단다 */
const DataTableWrap = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { scroll?: boolean, stack?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableWrap({ as, className, children, scroll, stack, ...props }, ref) {
  return h(Overflow, null, h(Overflow.Root, { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, as: as || "div", ref, className: cx("cherrie-table-wrap", scroll && "cherrie-table-wrap--scroll", stack && "cherrie-table-wrap--stack", className) }, children));
});
DataTableWrap.displayName = "DataTable.Wrap";

/** 디자인만의 부위(table) */
const DataTableTable = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableTable({ as, className, children, ...props }, ref) {
  return h(as || "table", { ...((as || "table") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-table", className) }, children);
});
DataTableTable.displayName = "DataTable.Table";

/** 헤드리스 부위 head. aria-sort 를 단 머리가 정렬할 수 있는 열이다. data-col·data-type(text·number·date)·data-label. 처음 정렬은 마크업의 aria-sort(ascending·descending)에서 읽는다. 바닐라는 aria-sort 없이 data-col 만 단 머리도 이 부위로 읽어 짧은 열의 폭만 잠근다(min-width) */
const DataTableColumnHeader = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["th"]>} ref
 */ function DataTableColumnHeader({ className, children, ...props }, ref) {
  return h(H.Head, { ...props, ref, className: cx(className) }, children);
});
DataTableColumnHeader.displayName = "DataTable.ColumnHeader";

/** 헤드리스 부위 sort. 없으면 그리기가 머리 글자를 감싸 만든다 */
const DataTableSortButton = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableSortButton({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Sort), { "type": "button", ...props, ref, className: cx("cherrie-table__sort", className) }, children);
});
DataTableSortButton.displayName = "DataTable.SortButton";

/** 헤드리스 부위 select-all. 이 쪽의 행을 모두 고르거나 푼다. 일부만 골랐으면 indeterminate */
const DataTableSelectAll = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableSelectAll({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.SelectAll), { "type": "checkbox", ...props, ref, className: cx(className) }, children);
});
DataTableSelectAll.displayName = "DataTable.SelectAll";

/** 헤드리스 부위 body */
const DataTableBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["tbody"]>} ref
 */ function DataTableBody({ className, children, ...props }, ref) {
  return h(H.Body, { ...props, ref, className: cx(className) }, children);
});
DataTableBody.displayName = "DataTable.Body";

/** 헤드리스 부위 row. data-key 가 행 key. 열 수 있는 행(data-href·data-open, 또는 뿌리에 data-row-open)은 하나만 tabindex 0 이고 ↑↓·Home·End 로 옮기고 Enter·누르기로 연다(cherrie-datatable:open, 막지 않으면 data-href 로 간다) */
const DataTableRow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["tr"]>} ref
 */ function DataTableRow({ className, children, ...props }, ref) {
  return h(H.Row, { ...props, ref, className: cx(className) }, children);
});
DataTableRow.displayName = "DataTable.Row";

/** 헤드리스 부위 select */
const DataTableRowSelect = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableRowSelect({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Select), { "type": "checkbox", ...props, ref, className: cx(className) }, children);
});
DataTableRowSelect.displayName = "DataTable.RowSelect";

/** 헤드리스 부위 expand. aria-controls 로 상세 행(tr.cherrie-table__detail[data-detail-for])을 가리킨다 */
const DataTableExpand = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableExpand({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Expand), { "type": "button", ...props, ref, className: cx("cherrie-table__expand", className) }, children);
});
DataTableExpand.displayName = "DataTable.Expand";

/** 헤드리스 부위 clear-search. 검색 결과가 없을 때 빈 행에 그리기가 넣는다 */
const DataTableClearSearch = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableClearSearch({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.ClearSearch), { "type": "button", "data-dt": "clear-search", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", className) }, children);
});
DataTableClearSearch.displayName = "DataTable.ClearSearch";

/** 디자인만의 부위(div) */
const DataTableFoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableFoot({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-datatable__foot", className) }, children);
});
DataTableFoot.displayName = "DataTable.Foot";

/** 디자인만의 부위(span). 「1–10 / 37건」. 그리기가 채운다 */
const DataTableRange = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableRange({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "data-dt": "range", ...props, ref, className: cx("cherrie-datatable__range", className) }, children);
});
DataTableRange.displayName = "DataTable.Range";

/** 디자인만의 부위(div) */
const DataTableFootEnd = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableFootEnd({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-datatable__foot-end", className) }, children);
});
DataTableFootEnd.displayName = "DataTable.FootEnd";

/** 디자인만의 부위(label) */
const DataTableSizeLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableSizeLabel({ as, className, children, ...props }, ref) {
  return h(as || "label", { ...((as || "label") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-datatable__size", className) }, children);
});
DataTableSizeLabel.displayName = "DataTable.SizeLabel";

/** 헤드리스 부위 size */
const DataTablePageSize = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTablePageSize({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Size), { "data-dt": "size", ...props, ref, className: cx("cherrie-select", "cherrie-select--sm", className) }, children);
});
DataTablePageSize.displayName = "DataTable.PageSize";

/** 헤드리스 부위 page. data-pg 에 쪽 번호·prev·next. 쪽 넘김(nav[data-dt=pagination])은 그리기가 짓는다 */
const DataTablePage = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTablePage({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Page), { "type": "button", ...props, ref, className: cx(className) }, children);
});
DataTablePage.displayName = "DataTable.Page";

/** 헤드리스 부위 live. 알림 칸. 비웠다가 30ms 뒤에 적는다 */
const DataTableLive = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DataTableLive({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Live), { "role": "status", "data-dt": "live", ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
DataTableLive.displayName = "DataTable.Live";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const DataTable = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, pageSize, total, rowOpen, search)·제어 값(sort, selected, expanded, search, pageSize, page)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { mode?: "" | "server"; total?: number; rowOpen?: boolean; sort?: string | null; defaultSort?: string | null; onSortChange?: (sort: string) => void; selected?: readonly string[] | null; defaultSelected?: readonly string[] | null; onSelectedChange?: (selected: readonly string[]) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void; search?: string | null; defaultSearch?: string | null; onSearchChange?: (search: string) => void; pageSize?: number | null; defaultPageSize?: number | null; onPageSizeChange?: (pageSize: number) => void; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "DataTable",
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
  useApi: H.useApi,
  Headless: H
});
