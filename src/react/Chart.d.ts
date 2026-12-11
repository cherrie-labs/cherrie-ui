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
/** `<Chart.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartRoot: (typeof Chart)["Root"];
/** `<Chart.Head>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartHead: (typeof Chart)["Head"];
/** `<Chart.Titles>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartTitles: (typeof Chart)["Titles"];
/** `<Chart.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartTitle: (typeof Chart)["Title"];
/** `<Chart.Subtitle>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartSubtitle: (typeof Chart)["Subtitle"];
/** `<Chart.Legend>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartLegend: (typeof Chart)["Legend"];
/** `<Chart.LegendItem>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartLegendItem: (typeof Chart)["LegendItem"];
/** `<Chart.Key>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartKey: (typeof Chart)["Key"];
/** `<Chart.LegendLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartLegendLabel: (typeof Chart)["LegendLabel"];
/** `<Chart.Plot>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartPlot: (typeof Chart)["Plot"];
/** `<Chart.Tip>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartTip: (typeof Chart)["Tip"];
/** `<Chart.Table>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChartTable: (typeof Chart)["Table"];
