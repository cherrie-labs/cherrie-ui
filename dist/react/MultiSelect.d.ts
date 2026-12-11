/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MultiSelect.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/multi-select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const MultiSelect: ((props: ProviderProps<{ setOptions(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown }> & { disabled?: boolean; readOnly?: boolean; invalid?: boolean; name?: string; placeholder?: string; maxVisible?: number; max?: number; emptyText?: string; value?: readonly string[] | null; defaultValue?: readonly string[] | null; onValueChange?: (value: readonly string[]) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Tags: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  useApi(): { setOptions(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "input" | "source" | "sourceOption" | "tagList" | "clear" | "toggle" | "values" | "listbox" | "live">;
};
