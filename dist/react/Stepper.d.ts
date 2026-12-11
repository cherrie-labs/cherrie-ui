/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stepper.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/stepper.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { StepperSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Stepper: ((props: ProviderProps<SpecApi<StepperSpec>, SpecEvents<StepperSpec>> & { labelDone?: string; labelCurrent?: string; labelUpcoming?: string; step?: number | null; defaultStep?: number | null; onStepChange?: (step: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"ol">, "orientation"> & { as?: React.ElementType; orientation?: "vertical" } & React.RefAttributes<HTMLElementTagNameMap["ol"]>>;
  Step: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"li"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["li"]>>;
  Marker: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Number: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Status: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): SpecApi<StepperSpec> | null;
  Headless: HeadlessOf<StepperSpec>;
};
