/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MultiSelect.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/multi-select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MultiSelectSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const MultiSelect: ((props: ProviderProps<SpecApi<MultiSelectSpec>, SpecEvents<MultiSelectSpec>> & { disabled?: boolean | undefined; readOnly?: boolean | undefined; invalid?: boolean | undefined; name?: string | undefined; placeholder?: string | undefined; maxVisible?: number | undefined; max?: number | undefined; emptyText?: string | undefined; value?: readonly string[] | null | undefined; defaultValue?: readonly string[] | null | undefined; onValueChange?: ((value: string[]) => void) | undefined }) => React.ReactElement) & {
  Field: StaticPart<"div", {  }>;
  InputGroup: StaticPart<"div", {  }>;
  Tags: StaticPart<"div", {  }>;
  Input: StaticPart<"input", {  }>;
  Source: StaticPart<"select", {  }>;
  Option: StaticPart<"option", {  }>;
  useApi(): SpecApi<MultiSelectSpec> | null;
  Headless: HeadlessOf<MultiSelectSpec>;
};
