/* 생성물 — 고치지 않는다. 원천: src/partmap/mermaid.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MermaidSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Mermaid: ((props: ProviderProps<SpecApi<MermaidSpec>, SpecEvents<MermaidSpec>> & { view?: "diagram" | "source" | undefined; zoom?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"figure", {  }>;
  Head: StaticPart<"div", {  }>;
  Title: StaticPart<"span", {  }>;
  TabList: StaticPart<"div", {  }>;
  Tab: StaticPart<"button", {  }>;
  Tools: StaticPart<"div", {  }>;
  ZoomOut: StaticPart<"button", {  }>;
  ZoomLabel: StaticPart<"span", {  }>;
  ZoomIn: StaticPart<"button", {  }>;
  Fit: StaticPart<"button", {  }>;
  Copy: StaticPart<"button", {  }>;
  Body: StaticPart<"div", {  }>;
  Viewport: StaticPart<"div", {  }>;
  Stage: StaticPart<"div", {  }>;
  Source: StaticPart<"pre", {  }>;
  Caption: StaticPart<"figcaption", {  }>;
  Status: StaticPart<"span", {  }>;
  useApi(): SpecApi<MermaidSpec> | null;
  Headless: HeadlessOf<MermaidSpec>;
};
