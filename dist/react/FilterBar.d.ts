/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FilterBar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/filter-bar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { FilterBarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const FilterBar: ((props: ProviderProps<SpecApi<FilterBarSpec>, SpecEvents<FilterBarSpec>> & { sheet?: string | undefined; sheetFound?: boolean | undefined; sheetMade?: boolean | undefined; sheetBody?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Search: StaticPart<"div", {  }>;
  Group: StaticPart<"div", {  }>;
  Label: StaticPart<"span", {  }>;
  Separator: StaticPart<"hr", {  }>;
  Actions: StaticPart<"div", {  }>;
  ActionLabel: StaticPart<"span", {  }>;
  Reset: StaticPart<"button", {  }>;
  useApi(): SpecApi<FilterBarSpec> | null;
  Headless: HeadlessOf<FilterBarSpec>;
};
