/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Sidebar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/sidebar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SidebarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Sidebar: ((props: ProviderProps<SpecApi<SidebarSpec>, SpecEvents<SidebarSpec>> & { select?: boolean | undefined; sync?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"nav", {  }>;
  Brand: StaticPart<"p", {  }>;
  Group: StaticPart<"div", {  }>;
  GroupLabel: StaticPart<"p", {  }>;
  List: StaticPart<"ul", {  }>;
  Item: StaticPart<"a", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Sub: StaticPart<"ul", {  }>;
  SubItem: StaticPart<"a", {  }>;
  Label: StaticPart<"span", {  }>;
  Count: StaticPart<"span", {  }>;
  Chevron: StaticPart<"span", {  }>;
  useApi(): SpecApi<SidebarSpec> | null;
  Headless: HeadlessOf<SidebarSpec>;
};
