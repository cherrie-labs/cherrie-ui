/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TimeInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/time-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TimeInputSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const TimeInput: ((props: ProviderProps<SpecApi<TimeInputSpec>, SpecEvents<TimeInputSpec>> & { name?: string | undefined; inputName?: string | undefined; inputValue?: string | undefined; step?: string | undefined; min?: string | undefined; max?: string | undefined; hour12?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; described?: string | undefined; label?: string | undefined; now?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Label: StaticPart<"label", {  }>;
  InputGroup: StaticPart<"div", {  }>;
  Input: StaticPart<"input", {  }>;
  useApi(): SpecApi<TimeInputSpec> | null;
  Headless: HeadlessOf<TimeInputSpec>;
};
/** `<TimeInput.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimeInputRoot: (typeof TimeInput)["Root"];
/** `<TimeInput.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimeInputLabel: (typeof TimeInput)["Label"];
/** `<TimeInput.InputGroup>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimeInputInputGroup: (typeof TimeInput)["InputGroup"];
/** `<TimeInput.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimeInputInput: (typeof TimeInput)["Input"];
