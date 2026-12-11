/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CommandPalette.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/command-palette.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const CommandPalette: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; setItems(...args: unknown[]): unknown }> & { variant?: string; listId?: string; placeholder?: string; emptyTitle?: string; emptyText?: string; shortcut?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Search: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Crumb: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Empty: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  EmptyActions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; setItems(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "opener" | "closer" | "panel" | "input" | "list" | "crumb" | "empty" | "emptyTitle" | "emptyText" | "status">;
};
