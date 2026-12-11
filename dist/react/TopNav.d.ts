/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TopNav.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/top-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TopNavSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const TopNav: ((props: ProviderProps<SpecApi<TopNavSpec>, SpecEvents<TopNavSpec>> & { target?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"header", {  }>;
  Scroller: StaticPart<"div", {  }>;
  Inner: StaticPart<"div", {  }>;
  Brand: StaticPart<"a", {  }>;
  Links: StaticPart<"nav", {  }>;
  Link: StaticPart<"a", {  }>;
  Actions: StaticPart<"div", {  }>;
  useApi(): SpecApi<TopNavSpec> | null;
  Headless: HeadlessOf<TopNavSpec>;
};
