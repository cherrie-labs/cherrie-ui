/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Toast.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/toast.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ToastSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Toast: ((props: ProviderProps<SpecApi<ToastSpec>, SpecEvents<ToastSpec>> & {  }) => React.ReactElement) & {
  Region: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): SpecApi<ToastSpec> | null;
  Headless: HeadlessOf<ToastSpec>;
};
