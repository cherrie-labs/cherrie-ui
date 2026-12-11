/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stepper.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/stepper.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Stepper: ((props: ProviderProps<{ set(...args: unknown[]): unknown; get(...args: unknown[]): unknown }> & { labelDone?: string; labelCurrent?: string; labelUpcoming?: string; step?: number | null; defaultStep?: number | null; onStepChange?: (step: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"ol">, "orientation"> & { as?: React.ElementType; orientation?: "vertical" } & React.RefAttributes<HTMLElementTagNameMap["ol"]>>;
  Step: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"li"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["li"]>>;
  Marker: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Number: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Status: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { set(...args: unknown[]): unknown; get(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "step" | "status">;
};
