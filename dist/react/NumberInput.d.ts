/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/NumberInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/number-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const NumberInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown }> & { min?: string; max?: string; step?: string; pageStep?: string; unit?: string; format?: string; decimals?: string; name?: string; inputName?: string; minusLabel?: string; plusLabel?: string; rangeError?: string; inputValue?: string; disabled?: boolean; readOnly?: boolean; described?: string; value?: number | null; defaultValue?: number | null; onValueChange?: (value: number | null) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "size" | "block"> & { as?: React.ElementType; size?: "sm" | "lg"; block?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "input" | "minus" | "unit" | "plus" | "hidden" | "error">;
};
