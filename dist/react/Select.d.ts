/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Select.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SelectSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Select: ((props: ProviderProps<SpecApi<SelectSpec>, SpecEvents<SelectSpec>> & { disabled?: boolean | undefined; invalid?: string | undefined; describedby?: string | undefined; required?: boolean | undefined; ariaLabel?: string | undefined; labelledby?: string | undefined; inSheet?: boolean | undefined; snap?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Source: StaticPart<"select", { size?: "sm" | "lg" | undefined }>;
  Option: StaticPart<"option", {  }>;
  Label: StaticPart<"label", {  }>;
  useApi(): SpecApi<SelectSpec> | null;
  Headless: HeadlessOf<SelectSpec>;
};
