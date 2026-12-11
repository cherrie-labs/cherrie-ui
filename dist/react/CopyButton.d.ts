/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CopyButton.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/copy.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { CopySpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const CopyButton: ((props: ProviderProps<SpecApi<CopySpec>, SpecEvents<CopySpec>> & { copy?: string | undefined; targetText?: string | undefined; label?: string | undefined; ownText?: string | undefined; type?: string | undefined; copied?: boolean | undefined }) => React.ReactElement) & {
  Text: StaticPart<"span", {  }>;
  Target: StaticPart<"code", {  }>;
  Button: StaticPart<"button", {  }>;
  useApi(): SpecApi<CopySpec> | null;
  Headless: HeadlessOf<CopySpec>;
};
