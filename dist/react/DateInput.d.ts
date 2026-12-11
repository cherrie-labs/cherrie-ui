/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DateInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/date-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { DateInputSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const DateInput: ((props: ProviderProps<SpecApi<DateInputSpec>, SpecEvents<DateInputSpec>> & { min?: string | undefined; max?: string | undefined; format?: "iso" | "long" | undefined; weekStart?: string | undefined; weekends?: boolean | undefined; today?: string | undefined; now?: string | undefined; name?: string | undefined; inputValue?: string | undefined; quick?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; described?: string | undefined; label?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Label: StaticPart<"label", {  }>;
  InputGroup: StaticPart<"div", {  }>;
  Input: StaticPart<"input", {  }>;
  Description: StaticPart<"div", {  }>;
  useApi(): SpecApi<DateInputSpec> | null;
  Headless: HeadlessOf<DateInputSpec>;
};
