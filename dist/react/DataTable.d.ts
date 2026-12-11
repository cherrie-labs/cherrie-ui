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
