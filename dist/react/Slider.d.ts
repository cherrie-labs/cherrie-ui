/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Slider.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/slider.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SliderSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Slider: ((props: ProviderProps<SpecApi<SliderSpec>, SpecEvents<SliderSpec>> & { unit?: string | undefined; format?: string | undefined; min?: string | undefined; max?: string | undefined; step?: string | undefined; disabled?: boolean | undefined; value?: number | null | undefined; defaultValue?: number | null | undefined; onValueChange?: ((value: number) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Header: StaticPart<"div", {  }>;
  Label: StaticPart<"label", {  }>;
  Value: StaticPart<"output", {  }>;
  Input: StaticPart<"input", {  }>;
  Scale: StaticPart<"div", {  }>;
  useApi(): SpecApi<SliderSpec> | null;
  Headless: HeadlessOf<SliderSpec>;
};
/** `<Slider.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SliderRoot: (typeof Slider)["Root"];
/** `<Slider.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SliderHeader: (typeof Slider)["Header"];
/** `<Slider.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SliderLabel: (typeof Slider)["Label"];
/** `<Slider.Value>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SliderValue: (typeof Slider)["Value"];
/** `<Slider.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SliderInput: (typeof Slider)["Input"];
/** `<Slider.Scale>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SliderScale: (typeof Slider)["Scale"];
