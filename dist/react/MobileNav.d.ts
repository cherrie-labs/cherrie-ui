/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MobileNav.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/mobile-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MobileNavSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const MobileNav: ((props: ProviderProps<SpecApi<MobileNavSpec>, SpecEvents<MobileNavSpec>> & { select?: boolean | undefined; sync?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"nav", {  }>;
  Item: StaticPart<"a", {  }>;
  Icon: StaticPart<"span", {  }>;
  Label: StaticPart<"span", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Sub: StaticPart<"ul", {  }>;
  useApi(): SpecApi<MobileNavSpec> | null;
  Headless: HeadlessOf<MobileNavSpec>;
};
