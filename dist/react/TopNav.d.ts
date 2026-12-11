/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TopNav.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/top-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const TopNav: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown }> & { target?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"header"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["header"]>>;
  Scroller: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Inner: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Brand: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Links: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"nav"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  Link: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "scroller">;
};
