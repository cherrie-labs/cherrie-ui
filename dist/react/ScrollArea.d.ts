/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ScrollArea.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/scroll-area.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const ScrollArea: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown }> & { tabindex?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "orientation"> & { as?: React.ElementType; orientation?: "horizontal" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root">;
};
