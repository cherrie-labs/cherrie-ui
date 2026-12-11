/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TableOfContents.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/table-of-contents.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TableOfContentsSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const TableOfContents: ((props: ProviderProps<SpecApi<TableOfContentsSpec>, SpecEvents<TableOfContentsSpec>> & { offset?: number | undefined; fold?: number | undefined; target?: string | undefined; title?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"nav", { variant?: "sticky" | "fold" | undefined }>;
  Title: StaticPart<"p", {  }>;
  List: StaticPart<"ol", {  }>;
  Link: StaticPart<"a", {  }>;
  Target: StaticPart<"section", {  }>;
  Scroller: StaticPart<"div", {  }>;
  useApi(): SpecApi<TableOfContentsSpec> | null;
  Headless: HeadlessOf<TableOfContentsSpec>;
};
