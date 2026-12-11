/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timestamp.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/timestamp.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Timestamp: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown }> & { datetime?: string; format?: string; now?: Date | string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"time">, "size"> & { as?: React.ElementType; size?: "body" } & React.RefAttributes<HTMLElementTagNameMap["time"]>>;
  useApi(): { refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root">;
};
