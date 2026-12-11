/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Menu.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MenuSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Menu: ((props: ProviderProps<SpecApi<MenuSpec>, SpecEvents<MenuSpec>> & { popover?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }) => React.ReactElement) & {
  Anchor: StaticPart<"div", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Content: StaticPart<"div", { align?: "end" | undefined }>;
  Label: StaticPart<"div", {  }>;
  Item: StaticPart<"button", { tone?: "danger" | undefined }>;
  ItemIndicator: StaticPart<"span", {  }>;
  ItemText: StaticPart<"span", {  }>;
  Separator: StaticPart<"hr", {  }>;
  useApi(): SpecApi<MenuSpec> | null;
  Headless: HeadlessOf<MenuSpec>;
};
