/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Drawer.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/drawer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { DrawerSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Drawer: ((props: ProviderProps<SpecApi<DrawerSpec>, SpecEvents<DrawerSpec>> & { alert?: boolean; variant?: "dialog" | "drawer"; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"section">, "side"> & { as?: React.ElementType; side?: "left" | "bottom" } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  CloseIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): SpecApi<DrawerSpec> | null;
  Headless: HeadlessOf<DrawerSpec>;
};
