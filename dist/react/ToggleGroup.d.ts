/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ToggleGroup.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-group.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const ToggleGroup: ((props: ProviderProps<{ value(...args: unknown[]): unknown; set(...args: unknown[]): unknown }> & { mode?: string; orientation?: string; inToolbar?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant"> & { as?: React.ElementType; variant?: "outline" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"button">, "variant" | "size" | "iconOnly"> & { as?: React.ElementType; variant?: "outline"; size?: "sm"; iconOnly?: boolean } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { value(...args: unknown[]): unknown; set(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "item">;
};
