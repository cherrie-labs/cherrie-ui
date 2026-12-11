/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Banner.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/banner.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { BannerSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Banner: ((props: ProviderProps<SpecApi<BannerSpec>, SpecEvents<BannerSpec>> & { hidden?: boolean }) => React.ReactElement) & {
  Stack: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "tone"> & { as?: React.ElementType; tone?: "success" | "warning" | "danger" | "brand" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Icon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"i"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["i"]>>;
  Text: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Link: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): SpecApi<BannerSpec> | null;
  Headless: HeadlessOf<BannerSpec>;
};
