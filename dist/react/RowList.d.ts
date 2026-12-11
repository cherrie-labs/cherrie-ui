/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/RowList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/row-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { RowListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const RowList: ((props: ProviderProps<SpecApi<RowListSpec>, SpecEvents<RowListSpec>> & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Head: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Rows: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"li"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["li"]>>;
  Mark: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Cell: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"span">, "align"> & { as?: React.ElementType; align?: "end" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  useApi(): SpecApi<RowListSpec> | null;
  Headless: HeadlessOf<RowListSpec>;
};
