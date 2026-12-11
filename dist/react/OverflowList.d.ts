/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/OverflowList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/overflow-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { OverflowListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const OverflowList: ((props: ProviderProps<SpecApi<OverflowListSpec>, SpecEvents<OverflowListSpec>> & { max?: string | undefined; count?: number | null | undefined; defaultCount?: number | null | undefined; onCountChange?: ((count: number) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Track: StaticPart<"div", {  }>;
  Item: StaticPart<"span", {  }>;
  More: StaticPart<"button", {  }>;
  Panel: StaticPart<"div", {  }>;
  PanelList: StaticPart<"div", {  }>;
  useApi(): SpecApi<OverflowListSpec> | null;
  Headless: HeadlessOf<OverflowListSpec>;
};
