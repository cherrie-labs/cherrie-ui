/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/NumberInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/number-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { NumberInputSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const NumberInput: ((props: ProviderProps<SpecApi<NumberInputSpec>, SpecEvents<NumberInputSpec>> & { min?: string | undefined; max?: string | undefined; step?: string | undefined; pageStep?: string | undefined; unit?: string | undefined; format?: string | undefined; decimals?: string | undefined; name?: string | undefined; inputName?: string | undefined; minusLabel?: string | undefined; plusLabel?: string | undefined; rangeError?: string | undefined; inputValue?: string | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; described?: string | undefined; value?: number | null | undefined; defaultValue?: number | null | undefined; onValueChange?: ((value: number | null) => void) | undefined }) => React.ReactElement) & {
  Field: StaticPart<"div", {  }>;
  Root: StaticPart<"div", { size?: "sm" | "lg" | undefined; block?: boolean | undefined }>;
  Input: StaticPart<"input", {  }>;
  useApi(): SpecApi<NumberInputSpec> | null;
  Headless: HeadlessOf<NumberInputSpec>;
};
/** `<NumberInput.Field>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const NumberInputField: (typeof NumberInput)["Field"];
/** `<NumberInput.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const NumberInputRoot: (typeof NumberInput)["Root"];
/** `<NumberInput.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const NumberInputInput: (typeof NumberInput)["Input"];
