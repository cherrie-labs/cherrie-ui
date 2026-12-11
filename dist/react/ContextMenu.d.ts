/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ContextMenu.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/context-menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const ContextMenu: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { contentId?: string }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Target: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"button">, "tone"> & { as?: React.ElementType; tone?: "danger" } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  ItemText: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Sub: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SubContent: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Separator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["hr"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "target" | "content" | "submenu" | "item">;
};
