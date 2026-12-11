/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Popover.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/popover.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { PopoverSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Popover: ((props: ProviderProps<SpecApi<PopoverSpec>, SpecEvents<PopoverSpec>> & { popover?: string; tabindex?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Anchor: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Content: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "side" | "align"> & { as?: React.ElementType; side?: "top"; align?: "end" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): SpecApi<PopoverSpec> | null;
  Headless: HeadlessOf<PopoverSpec>;
};
