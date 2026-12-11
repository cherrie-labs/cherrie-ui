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
/** `<DateInput.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateInputRoot: (typeof DateInput)["Root"];
/** `<DateInput.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateInputLabel: (typeof DateInput)["Label"];
/** `<DateInput.InputGroup>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateInputInputGroup: (typeof DateInput)["InputGroup"];
/** `<DateInput.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateInputInput: (typeof DateInput)["Input"];
/** `<DateInput.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateInputDescription: (typeof DateInput)["Description"];
