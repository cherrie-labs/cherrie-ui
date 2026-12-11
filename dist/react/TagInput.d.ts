/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TagInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/tag-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const TagInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; add(...args: unknown[]): unknown; clear(...args: unknown[]): unknown; setValidator(...args: unknown[]): unknown; setSuggestions(...args: unknown[]): unknown }> & { disabled?: boolean; readOnly?: boolean; max?: number; validate?: string; pattern?: string; invalidText?: string; initial?: string; name?: string; placeholder?: string; describedBy?: string; value?: readonly string[] | null; defaultValue?: readonly string[] | null; onValueChange?: (value: readonly string[]) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Control: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; add(...args: unknown[]): unknown; clear(...args: unknown[]): unknown; setValidator(...args: unknown[]): unknown; setSuggestions(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "control" | "input" | "tags" | "source" | "sourceOption" | "values" | "error" | "listbox" | "live">;
};
