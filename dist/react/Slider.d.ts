/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Slider.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/slider.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SliderSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Slider: ((props: ProviderProps<SpecApi<SliderSpec>, SpecEvents<SliderSpec>> & { unit?: string; format?: string; min?: string; max?: string; step?: string; disabled?: boolean; value?: number | null; defaultValue?: number | null; onValueChange?: (value: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"output"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["output"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Scale: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): SpecApi<SliderSpec> | null;
  Headless: HeadlessOf<SliderSpec>;
};
