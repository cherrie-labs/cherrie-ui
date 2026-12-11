/* 생성물 — 고치지 않는다. 원천: src/partmap/chart.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ChartSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Chart: ((props: ProviderProps<SpecApi<ChartSpec>, SpecEvents<ChartSpec>> & {  }) => React.ReactElement) & {
  Root: StaticPart<"div", { variant?: "spark" | undefined }>;
  Head: StaticPart<"div", {  }>;
  Titles: StaticPart<"div", {  }>;
  Title: StaticPart<"div", {  }>;
  Subtitle: StaticPart<"div", {  }>;
  Legend: StaticPart<"div", {  }>;
  LegendItem: StaticPart<"button", {  }>;
  Key: StaticPart<"span", { variant?: "line" | "rect" | undefined }>;
  LegendLabel: StaticPart<"span", {  }>;
  Plot: StaticPart<"div", {  }>;
  Tip: StaticPart<"div", {  }>;
  Table: StaticPart<"div", {  }>;
  useApi(): SpecApi<ChartSpec> | null;
  Headless: HeadlessOf<ChartSpec>;
};
