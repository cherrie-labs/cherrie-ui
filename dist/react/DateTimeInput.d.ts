/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DateTimeInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/datetime-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { DatetimeInputSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const DateTimeInput: ((props: ProviderProps<SpecApi<DatetimeInputSpec>, SpecEvents<DatetimeInputSpec>> & { name?: string | undefined; min?: string | undefined; max?: string | undefined; format?: string | undefined; hour12?: boolean | undefined; timezone?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; labelId?: string | undefined; tzId?: string | undefined; dateValue?: string | undefined; timeValue?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Label: StaticPart<"span", {  }>;
  Row: StaticPart<"div", {  }>;
  DateInput: StaticPart<"div", {  }>;
  DateField: StaticPart<"input", {  }>;
  TimeInput: StaticPart<"div", {  }>;
  TimeField: StaticPart<"input", {  }>;
  Description: StaticPart<"div", {  }>;
  useApi(): SpecApi<DatetimeInputSpec> | null;
  Headless: HeadlessOf<DatetimeInputSpec>;
};
/** `<DateTimeInput.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputRoot: (typeof DateTimeInput)["Root"];
/** `<DateTimeInput.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputLabel: (typeof DateTimeInput)["Label"];
/** `<DateTimeInput.Row>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputRow: (typeof DateTimeInput)["Row"];
/** `<DateTimeInput.DateInput>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputDateInput: (typeof DateTimeInput)["DateInput"];
/** `<DateTimeInput.DateField>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputDateField: (typeof DateTimeInput)["DateField"];
/** `<DateTimeInput.TimeInput>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputTimeInput: (typeof DateTimeInput)["TimeInput"];
/** `<DateTimeInput.TimeField>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputTimeField: (typeof DateTimeInput)["TimeField"];
/** `<DateTimeInput.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DateTimeInputDescription: (typeof DateTimeInput)["Description"];
