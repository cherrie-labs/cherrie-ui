/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TagInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/tag-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TagInputSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const TagInput: ((props: ProviderProps<SpecApi<TagInputSpec>, SpecEvents<TagInputSpec>> & { disabled?: boolean | undefined; readOnly?: boolean | undefined; max?: number | undefined; validate?: "email" | undefined; pattern?: string | undefined; invalidText?: string | undefined; initial?: string | undefined; name?: string | undefined; placeholder?: string | undefined; describedBy?: string | undefined; value?: readonly string[] | null | undefined; defaultValue?: readonly string[] | null | undefined; onValueChange?: ((value: string[]) => void) | undefined }) => React.ReactElement) & {
  Field: StaticPart<"div", {  }>;
  Root: StaticPart<"div", {  }>;
  Control: StaticPart<"div", {  }>;
  Input: StaticPart<"input", {  }>;
  Source: StaticPart<"select", {  }>;
  Option: StaticPart<"option", {  }>;
  useApi(): SpecApi<TagInputSpec> | null;
  Headless: HeadlessOf<TagInputSpec>;
};
