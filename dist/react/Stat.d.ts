/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stat.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/stat.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Stat: ((props: ProviderProps<{ set(...args: unknown[]): unknown }> & { text?: string; format?: string; decimals?: string; locale?: string }) => React.ReactElement) & {
  Group: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant"> & { as?: React.ElementType; variant?: "joined" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "interactive"> & { as?: React.ElementType; interactive?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Number: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Unit: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Delta: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "tone"> & { as?: React.ElementType; tone?: "success" | "danger" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Vs: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Spark: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { set(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root">;
};
