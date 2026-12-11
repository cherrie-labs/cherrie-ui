/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Toolbar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/toolbar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ToolbarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Toolbar: ((props: ProviderProps<SpecApi<ToolbarSpec>, SpecEvents<ToolbarSpec>> & { orientation?: "horizontal" | "vertical" }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Items: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Separator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["hr"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): SpecApi<ToolbarSpec> | null;
  Headless: HeadlessOf<ToolbarSpec>;
};
