/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TableOfContents.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/table-of-contents.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TableOfContentsSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const TableOfContents: ((props: ProviderProps<SpecApi<TableOfContentsSpec>, SpecEvents<TableOfContentsSpec>> & { offset?: number; fold?: number; target?: string; title?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"nav">, "variant"> & { as?: React.ElementType; variant?: "sticky" | "fold" } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ol"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ol"]>>;
  Link: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Target: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"section"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  Scroller: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): SpecApi<TableOfContentsSpec> | null;
  Headless: HeadlessOf<TableOfContentsSpec>;
};
