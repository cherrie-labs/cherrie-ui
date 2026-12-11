/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/RowList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/row-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { RowListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const RowList: ((props: ProviderProps<SpecApi<RowListSpec>, SpecEvents<RowListSpec>> & {  }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Head: StaticPart<"p", {  }>;
  Rows: StaticPart<"ul", {  }>;
  Row: StaticPart<"li", {  }>;
  Mark: StaticPart<"span", {  }>;
  Title: StaticPart<"span", {  }>;
  Cell: StaticPart<"span", { align?: "end" | undefined }>;
  Action: StaticPart<"a", {  }>;
  useApi(): SpecApi<RowListSpec> | null;
  Headless: HeadlessOf<RowListSpec>;
};
