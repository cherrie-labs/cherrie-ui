/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Pagination.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/pagination.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Pagination: ((props: ProviderProps<{ set(...args: unknown[]): unknown; get(...args: unknown[]): unknown }> & { total?: number; count?: number; size?: number; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"nav"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  useApi(): { set(...args: unknown[]): unknown; get(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root">;
};
