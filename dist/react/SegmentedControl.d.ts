/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SegmentedControl.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/segmented.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const SegmentedControl: ((props: ProviderProps<{ value(...args: unknown[]): unknown; set(...args: unknown[]): unknown }> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "size" | "block" | "onSunken"> & { as?: React.ElementType; size?: "sm"; block?: boolean; onSunken?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"label">, "iconOnly"> & { as?: React.ElementType; iconOnly?: boolean } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): { value(...args: unknown[]): unknown; set(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "thumb" | "item" | "input">;
};
