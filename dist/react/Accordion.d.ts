/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Accordion.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/accordion.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { AccordionSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Accordion: ((props: ProviderProps<SpecApi<AccordionSpec>, SpecEvents<AccordionSpec>> & { value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Item: StaticPart<"details", {  }>;
  Trigger: StaticPart<"summary", {  }>;
  Title: StaticPart<"span", {  }>;
  Panel: StaticPart<"div", {  }>;
  Content: StaticPart<"div", {  }>;
  useApi(): SpecApi<AccordionSpec> | null;
  Headless: HeadlessOf<AccordionSpec>;
};
