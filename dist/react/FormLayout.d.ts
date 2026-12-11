/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FormLayout.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/form-layout.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { FormLayoutSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const FormLayout: ((props: ProviderProps<SpecApi<FormLayoutSpec>, SpecEvents<FormLayoutSpec>> & {  }) => React.ReactElement) & {
  Root: StaticPart<"form", { orientation?: "horizontal" | undefined }>;
  Summary: StaticPart<"div", {  }>;
  SummaryBody: StaticPart<"div", {  }>;
  SummaryTitle: StaticPart<"div", {  }>;
  SummaryList: StaticPart<"ul", {  }>;
  Control: StaticPart<"input", {  }>;
  Group: StaticPart<"fieldset", {  }>;
  Legend: StaticPart<"legend", {  }>;
  Description: StaticPart<"p", {  }>;
  Row: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
  useApi(): SpecApi<FormLayoutSpec> | null;
  Headless: HeadlessOf<FormLayoutSpec>;
};
