/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CommandPalette.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/command-palette.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { CommandPaletteSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const CommandPalette: ((props: ProviderProps<SpecApi<CommandPaletteSpec>, SpecEvents<CommandPaletteSpec>> & { variant?: string | undefined; listId?: string | undefined; placeholder?: string | undefined; emptyTitle?: string | undefined; emptyText?: string | undefined; shortcut?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }) => React.ReactElement) & {
  Trigger: StaticPart<"button", {  }>;
  Overlay: StaticPart<"dialog", {  }>;
  Content: StaticPart<"div", {  }>;
  Search: StaticPart<"div", {  }>;
  Crumb: StaticPart<"span", {  }>;
  Input: StaticPart<"input", {  }>;
  List: StaticPart<"div", {  }>;
  Empty: StaticPart<"div", {  }>;
  EmptyActions: StaticPart<"div", {  }>;
  Footer: StaticPart<"div", {  }>;
  Close: StaticPart<"button", {  }>;
  useApi(): SpecApi<CommandPaletteSpec> | null;
  Headless: HeadlessOf<CommandPaletteSpec>;
};
