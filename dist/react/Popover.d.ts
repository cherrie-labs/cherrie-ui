/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Popover.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/popover.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { PopoverSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Popover: ((props: ProviderProps<SpecApi<PopoverSpec>, SpecEvents<PopoverSpec>> & { popover?: string | undefined; tabindex?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }) => React.ReactElement) & {
  Anchor: StaticPart<"div", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Content: StaticPart<"div", { side?: "top" | undefined; align?: "end" | undefined }>;
  Title: StaticPart<"h2", {  }>;
  Body: StaticPart<"div", {  }>;
  Footer: StaticPart<"div", {  }>;
  Close: StaticPart<"button", {  }>;
  useApi(): SpecApi<PopoverSpec> | null;
  Headless: HeadlessOf<PopoverSpec>;
};
/** `<Popover.Anchor>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PopoverAnchor: (typeof Popover)["Anchor"];
/** `<Popover.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PopoverTrigger: (typeof Popover)["Trigger"];
/** `<Popover.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PopoverContent: (typeof Popover)["Content"];
/** `<Popover.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PopoverTitle: (typeof Popover)["Title"];
/** `<Popover.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PopoverBody: (typeof Popover)["Body"];
/** `<Popover.Footer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PopoverFooter: (typeof Popover)["Footer"];
/** `<Popover.Close>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PopoverClose: (typeof Popover)["Close"];
