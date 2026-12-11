/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Sidebar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/sidebar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SidebarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Sidebar: ((props: ProviderProps<SpecApi<SidebarSpec>, SpecEvents<SidebarSpec>> & { select?: boolean; sync?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"nav"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  Brand: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  GroupLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Sub: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  SubItem: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Count: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Chevron: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): SpecApi<SidebarSpec> | null;
  Headless: HeadlessOf<SidebarSpec>;
};
