/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Tooltip.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/tooltip.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TooltipSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Tooltip: ((props: ProviderProps<SpecApi<TooltipSpec>, SpecEvents<TooltipSpec>> & { side?: "top" | "bottom" | undefined; align?: "center" | "start" | "end" | undefined; describedby?: string | undefined }) => React.ReactElement) & {
  Anchor: StaticPart<"span", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Content: StaticPart<"span", {  }>;
  useApi(): SpecApi<TooltipSpec> | null;
  Headless: HeadlessOf<TooltipSpec>;
};
/** `<Tooltip.Anchor>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TooltipAnchor: (typeof Tooltip)["Anchor"];
/** `<Tooltip.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TooltipTrigger: (typeof Tooltip)["Trigger"];
/** `<Tooltip.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TooltipContent: (typeof Tooltip)["Content"];
