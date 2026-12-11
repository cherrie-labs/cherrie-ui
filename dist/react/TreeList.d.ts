/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TreeList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/tree-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const TreeList: ((props: ProviderProps<{ expand(...args: unknown[]): unknown; select(...args: unknown[]): unknown }> & { checkable?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"ul">, "wrap"> & { as?: React.ElementType; wrap?: boolean } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"li"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["li"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Caret: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  useApi(): { expand(...args: unknown[]): unknown; select(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "item" | "group">;
};
