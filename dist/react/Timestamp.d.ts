/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timestamp.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/timestamp.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TimestampSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Timestamp: ((props: ProviderProps<SpecApi<TimestampSpec>, SpecEvents<TimestampSpec>> & { datetime?: string; format?: string; now?: Date | string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"time">, "size"> & { as?: React.ElementType; size?: "body" } & React.RefAttributes<HTMLElementTagNameMap["time"]>>;
  useApi(): SpecApi<TimestampSpec> | null;
  Headless: HeadlessOf<TimestampSpec>;
};
