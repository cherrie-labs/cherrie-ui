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
