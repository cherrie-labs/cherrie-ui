/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ToggleGroup.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-group.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ToggleGroupSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const ToggleGroup: ((props: ProviderProps<SpecApi<ToggleGroupSpec>, SpecEvents<ToggleGroupSpec>> & { mode?: "single" | "multiple" | undefined; orientation?: "horizontal" | "vertical" | undefined; inToolbar?: boolean | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", { variant?: "outline" | undefined }>;
  Item: StaticPart<"button", { variant?: "outline" | undefined; size?: "sm" | undefined; iconOnly?: boolean | undefined }>;
  useApi(): SpecApi<ToggleGroupSpec> | null;
  Headless: HeadlessOf<ToggleGroupSpec>;
};
/** `<ToggleGroup.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToggleGroupRoot: (typeof ToggleGroup)["Root"];
/** `<ToggleGroup.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToggleGroupItem: (typeof ToggleGroup)["Item"];
