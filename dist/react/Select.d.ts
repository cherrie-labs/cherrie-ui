/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Select.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SelectSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Select: ((props: ProviderProps<SpecApi<SelectSpec>, SpecEvents<SelectSpec>> & { disabled?: boolean; invalid?: string; describedby?: string; required?: boolean; ariaLabel?: string; labelledby?: string; inSheet?: boolean; snap?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Source: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"select">, "size"> & { as?: React.ElementType; size?: "sm" | "lg" } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  useApi(): SpecApi<SelectSpec> | null;
  Headless: HeadlessOf<SelectSpec>;
};
