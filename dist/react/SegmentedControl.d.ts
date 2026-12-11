/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SegmentedControl.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/segmented.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SegmentedSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const SegmentedControl: ((props: ProviderProps<SpecApi<SegmentedSpec>, SpecEvents<SegmentedSpec>> & { value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", { size?: "sm" | undefined; block?: boolean | undefined; onSunken?: boolean | undefined }>;
  Item: StaticPart<"label", { iconOnly?: boolean | undefined }>;
  Input: StaticPart<"input", {  }>;
  useApi(): SpecApi<SegmentedSpec> | null;
  Headless: HeadlessOf<SegmentedSpec>;
};
/** `<SegmentedControl.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SegmentedControlRoot: (typeof SegmentedControl)["Root"];
/** `<SegmentedControl.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SegmentedControlItem: (typeof SegmentedControl)["Item"];
/** `<SegmentedControl.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SegmentedControlInput: (typeof SegmentedControl)["Input"];
