/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DataTable.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/datatable.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { DatatableSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const DataTable: ((props: ProviderProps<SpecApi<DatatableSpec>, SpecEvents<DatatableSpec>> & { mode?: "" | "server" | undefined; total?: number | undefined; rowOpen?: boolean | undefined; sort?: string | null | undefined; defaultSort?: string | null | undefined; onSortChange?: ((sort: string) => void) | undefined; selected?: readonly string[] | null | undefined; defaultSelected?: readonly string[] | null | undefined; onSelectedChange?: ((selected: string[]) => void) | undefined; expanded?: readonly string[] | null | undefined; defaultExpanded?: readonly string[] | null | undefined; onExpandedChange?: ((expanded: string[]) => void) | undefined; search?: string | null | undefined; defaultSearch?: string | null | undefined; onSearchChange?: ((search: string) => void) | undefined; pageSize?: number | null | undefined; defaultPageSize?: number | null | undefined; onPageSizeChange?: ((pageSize: number) => void) | undefined; page?: number | null | undefined; defaultPage?: number | null | undefined; onPageChange?: ((page: number) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", { variant?: "scroll" | undefined }>;
  Header: StaticPart<"div", {  }>;
  Toolbar: StaticPart<"div", {  }>;
  SearchBox: StaticPart<"div", {  }>;
  Search: StaticPart<"input", {  }>;
  Filters: StaticPart<"div", {  }>;
  Filter: StaticPart<"button", {  }>;
  Tools: StaticPart<"div", {  }>;
  Bulk: StaticPart<"div", {  }>;
  CountBox: StaticPart<"span", {  }>;
  Count: StaticPart<"span", {  }>;
  BulkActions: StaticPart<"div", {  }>;
  Action: StaticPart<"button", {  }>;
  Clear: StaticPart<"button", {  }>;
  Wrap: StaticPart<"div", { scroll?: boolean | undefined; stack?: boolean | undefined }>;
  Table: StaticPart<"table", {  }>;
  ColumnHeader: StaticPart<"th", {  }>;
  SortButton: StaticPart<"button", {  }>;
  SelectAll: StaticPart<"input", {  }>;
  Body: StaticPart<"tbody", {  }>;
  Row: StaticPart<"tr", {  }>;
  RowSelect: StaticPart<"input", {  }>;
  Expand: StaticPart<"button", {  }>;
  ClearSearch: StaticPart<"button", {  }>;
  Foot: StaticPart<"div", {  }>;
  Range: StaticPart<"span", {  }>;
  FootEnd: StaticPart<"div", {  }>;
  SizeLabel: StaticPart<"label", {  }>;
  PageSize: StaticPart<"select", {  }>;
  Page: StaticPart<"button", {  }>;
  Live: StaticPart<"div", {  }>;
  useApi(): SpecApi<DatatableSpec> | null;
  Headless: HeadlessOf<DatatableSpec>;
};
/** `<DataTable.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableRoot: (typeof DataTable)["Root"];
/** `<DataTable.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableHeader: (typeof DataTable)["Header"];
/** `<DataTable.Toolbar>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableToolbar: (typeof DataTable)["Toolbar"];
/** `<DataTable.SearchBox>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableSearchBox: (typeof DataTable)["SearchBox"];
/** `<DataTable.Search>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableSearch: (typeof DataTable)["Search"];
/** `<DataTable.Filters>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableFilters: (typeof DataTable)["Filters"];
/** `<DataTable.Filter>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableFilter: (typeof DataTable)["Filter"];
/** `<DataTable.Tools>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableTools: (typeof DataTable)["Tools"];
/** `<DataTable.Bulk>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableBulk: (typeof DataTable)["Bulk"];
/** `<DataTable.CountBox>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableCountBox: (typeof DataTable)["CountBox"];
/** `<DataTable.Count>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableCount: (typeof DataTable)["Count"];
/** `<DataTable.BulkActions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableBulkActions: (typeof DataTable)["BulkActions"];
/** `<DataTable.Action>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableAction: (typeof DataTable)["Action"];
/** `<DataTable.Clear>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableClear: (typeof DataTable)["Clear"];
/** `<DataTable.Wrap>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableWrap: (typeof DataTable)["Wrap"];
/** `<DataTable.Table>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableTable: (typeof DataTable)["Table"];
/** `<DataTable.ColumnHeader>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableColumnHeader: (typeof DataTable)["ColumnHeader"];
/** `<DataTable.SortButton>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableSortButton: (typeof DataTable)["SortButton"];
/** `<DataTable.SelectAll>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableSelectAll: (typeof DataTable)["SelectAll"];
/** `<DataTable.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableBody: (typeof DataTable)["Body"];
/** `<DataTable.Row>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableRow: (typeof DataTable)["Row"];
/** `<DataTable.RowSelect>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableRowSelect: (typeof DataTable)["RowSelect"];
/** `<DataTable.Expand>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableExpand: (typeof DataTable)["Expand"];
/** `<DataTable.ClearSearch>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableClearSearch: (typeof DataTable)["ClearSearch"];
/** `<DataTable.Foot>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableFoot: (typeof DataTable)["Foot"];
/** `<DataTable.Range>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableRange: (typeof DataTable)["Range"];
/** `<DataTable.FootEnd>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableFootEnd: (typeof DataTable)["FootEnd"];
/** `<DataTable.SizeLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableSizeLabel: (typeof DataTable)["SizeLabel"];
/** `<DataTable.PageSize>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTablePageSize: (typeof DataTable)["PageSize"];
/** `<DataTable.Page>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTablePage: (typeof DataTable)["Page"];
/** `<DataTable.Live>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DataTableLive: (typeof DataTable)["Live"];
