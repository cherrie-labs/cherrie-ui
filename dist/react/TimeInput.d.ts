/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TimeInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/time-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const TimeInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; validate(...args: unknown[]): unknown }> & { name?: string; inputName?: string; inputValue?: string; step?: string; min?: string; max?: string; hour12?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; described?: string; label?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; validate(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "label" | "box" | "input" | "toggle" | "pop" | "hidden" | "error">;
};
