/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/InlineConfirm.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/inline-confirm.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { InlineConfirmSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const InlineConfirm: ((props: ProviderProps<SpecApi<InlineConfirmSpec>, SpecEvents<InlineConfirmSpec>> & { async?: boolean | undefined; busyLabel?: string | undefined; idleLabel?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Content: StaticPart<"div", {  }>;
  Text: StaticPart<"p", {  }>;
  Actions: StaticPart<"div", {  }>;
  Confirm: StaticPart<"button", {  }>;
  Cancel: StaticPart<"button", {  }>;
  useApi(): SpecApi<InlineConfirmSpec> | null;
  Headless: HeadlessOf<InlineConfirmSpec>;
};
