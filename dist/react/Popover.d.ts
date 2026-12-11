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
