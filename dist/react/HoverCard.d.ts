/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/HoverCard.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/hover-card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { HoverCardSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const HoverCard: ((props: ProviderProps<SpecApi<HoverCardSpec>, SpecEvents<HoverCardSpec>> & { openDelay?: number | undefined; closeDelay?: number | undefined; popover?: string | undefined; role?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }) => React.ReactElement) & {
  Anchor: StaticPart<"span", {  }>;
  Trigger: StaticPart<"a", {  }>;
  Content: StaticPart<"span", {  }>;
  Header: StaticPart<"span", {  }>;
  Who: StaticPart<"span", {  }>;
  Name: StaticPart<"span", {  }>;
  Meta: StaticPart<"span", {  }>;
  Body: StaticPart<"span", {  }>;
  Footer: StaticPart<"span", {  }>;
  useApi(): SpecApi<HoverCardSpec> | null;
  Headless: HeadlessOf<HoverCardSpec>;
};
