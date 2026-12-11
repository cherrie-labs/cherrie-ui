/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MetadataList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/metadata-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MetadataListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const MetadataList: ((props: ProviderProps<SpecApi<MetadataListSpec>, SpecEvents<MetadataListSpec>> & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"dl">, "orientation" | "columns"> & { as?: React.ElementType; orientation?: "horizontal"; columns?: "2" } & React.RefAttributes<HTMLElementTagNameMap["dl"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Key: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dt"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dt"]>>;
  Detail: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dd"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dd"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Empty: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Copy: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): SpecApi<MetadataListSpec> | null;
  Headless: HeadlessOf<MetadataListSpec>;
};
