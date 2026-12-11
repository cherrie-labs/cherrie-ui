/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ToggleButton.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-button.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ToggleButtonSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const ToggleButton: ((props: ProviderProps<SpecApi<ToggleButtonSpec>, SpecEvents<ToggleButtonSpec>> & { radio?: boolean | undefined; disabled?: boolean | undefined; managed?: boolean | undefined; pressed?: boolean | undefined; defaultPressed?: boolean | undefined; onPressedChange?: ((pressed: boolean) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"button", { variant?: "outline" | undefined; size?: "sm" | undefined; iconOnly?: boolean | undefined }>;
  useApi(): SpecApi<ToggleButtonSpec> | null;
  Headless: HeadlessOf<ToggleButtonSpec>;
};
/** `<ToggleButton.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToggleButtonRoot: (typeof ToggleButton)["Root"];
