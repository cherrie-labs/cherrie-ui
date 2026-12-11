/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DateRangeInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/date-range-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { DateRangeInputSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const DateRangeInput: ((props: ProviderProps<SpecApi<DateRangeInputSpec>, SpecEvents<DateRangeInputSpec>> & { min?: string | undefined; max?: string | undefined; format?: "iso" | "long" | undefined; weekStart?: string | undefined; weekends?: boolean | undefined; today?: string | undefined; now?: string | undefined; start?: string | undefined; end?: string | undefined; nameStart?: string | undefined; nameEnd?: string | undefined; presets?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; label?: string | undefined; labelId?: string | undefined; helpId?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Label: StaticPart<"span", {  }>;
  Description: StaticPart<"div", {  }>;
  useApi(): SpecApi<DateRangeInputSpec> | null;
  Headless: HeadlessOf<DateRangeInputSpec>;
};
/** `<DateRangeInput.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateRangeInputRoot: (typeof DateRangeInput)["Root"];
/** `<DateRangeInput.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateRangeInputLabel: (typeof DateRangeInput)["Label"];
/** `<DateRangeInput.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateRangeInputDescription: (typeof DateRangeInput)["Description"];
