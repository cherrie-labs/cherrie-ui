/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/OverflowList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/overflow-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const OverflowList: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; count(...args: unknown[]): unknown }> & { max?: string; count?: number | null; defaultCount?: number | null; onCountChange?: (count: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Track: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  More: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Panel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  PanelList: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { refresh(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; count(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "track" | "item" | "more" | "panel" | "list" | "measure" | "gauge">;
};
