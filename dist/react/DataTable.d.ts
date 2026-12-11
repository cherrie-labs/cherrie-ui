/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DataTable.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/datatable.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const DataTable: ((props: ProviderProps<{ setRows(...args: unknown[]): unknown; isLatest(...args: unknown[]): unknown; sync(...args: unknown[]): unknown; setHidden(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; getSelection(...args: unknown[]): unknown; clearSelection(...args: unknown[]): unknown; setCurrent(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; relock(...args: unknown[]): unknown; announce(...args: unknown[]): unknown }> & { mode?: string; total?: number; rowOpen?: boolean; sort?: string | null; defaultSort?: string | null; onSortChange?: (sort: string) => void; selected?: readonly string[] | null; defaultSelected?: readonly string[] | null; onSelectedChange?: (selected: readonly string[]) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void; search?: string | null; defaultSearch?: string | null; onSearchChange?: (search: string) => void; pageSize?: number | null; defaultPageSize?: number | null; onPageSizeChange?: (pageSize: number) => void; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant"> & { as?: React.ElementType; variant?: "scroll" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Toolbar: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SearchBox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Search: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Filters: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Filter: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Bulk: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  CountBox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Count: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  BulkActions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Clear: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Wrap: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "scroll" | "stack"> & { as?: React.ElementType; scroll?: boolean; stack?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Table: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"table"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["table"]>>;
  ColumnHeader: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"th"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["th"]>>;
  SortButton: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  SelectAll: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"tbody"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["tbody"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"tr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["tr"]>>;
  RowSelect: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Expand: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  ClearSearch: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Foot: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Range: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  FootEnd: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SizeLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  PageSize: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Page: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Live: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { setRows(...args: unknown[]): unknown; isLatest(...args: unknown[]): unknown; sync(...args: unknown[]): unknown; setHidden(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; getSelection(...args: unknown[]): unknown; clearSelection(...args: unknown[]): unknown; setCurrent(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; relock(...args: unknown[]): unknown; announce(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "toolbar" | "bulk" | "search" | "filter" | "action" | "clear" | "count" | "head" | "sort" | "select-all" | "body" | "row" | "select" | "expand" | "clear-search" | "page" | "size" | "live">;
};
