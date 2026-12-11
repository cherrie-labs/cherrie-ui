/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stat.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/stat.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { StatSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Stat: ((props: ProviderProps<SpecApi<StatSpec>, SpecEvents<StatSpec>> & { text?: string | undefined; format?: "exact" | "compact" | undefined; decimals?: string | undefined; locale?: string | undefined }) => React.ReactElement) & {
  Group: StaticPart<"div", { variant?: "joined" | undefined }>;
  Item: StaticPart<"div", { interactive?: boolean | undefined }>;
  Label: StaticPart<"div", {  }>;
  Value: StaticPart<"div", {  }>;
  Number: StaticPart<"span", {  }>;
  Unit: StaticPart<"span", {  }>;
  Delta: StaticPart<"div", { tone?: "success" | "danger" | undefined }>;
  Vs: StaticPart<"span", {  }>;
  Spark: StaticPart<"div", {  }>;
  useApi(): SpecApi<StatSpec> | null;
  Headless: HeadlessOf<StatSpec>;
};
/** `<Stat.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatGroup: (typeof Stat)["Group"];
/** `<Stat.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatItem: (typeof Stat)["Item"];
/** `<Stat.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatLabel: (typeof Stat)["Label"];
/** `<Stat.Value>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatValue: (typeof Stat)["Value"];
/** `<Stat.Number>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatNumber: (typeof Stat)["Number"];
/** `<Stat.Unit>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatUnit: (typeof Stat)["Unit"];
/** `<Stat.Delta>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatDelta: (typeof Stat)["Delta"];
/** `<Stat.Vs>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatVs: (typeof Stat)["Vs"];
/** `<Stat.Spark>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatSpark: (typeof Stat)["Spark"];
