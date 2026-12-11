/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Combobox.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/combobox.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Combobox: ((props: ProviderProps<{ setOptions(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown }> & { disabled?: boolean; readOnly?: boolean; invalid?: boolean; async?: boolean; creatable?: boolean; debounce?: number; name?: string; emptyText?: string; loadingText?: string; inputValue?: string; hiddenValue?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  useApi(): { setOptions(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "input" | "source" | "sourceOption" | "hidden" | "clear" | "toggle" | "listbox" | "live">;
};
