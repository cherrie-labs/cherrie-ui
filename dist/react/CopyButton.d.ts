/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CopyButton.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/copy.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { CopySpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const CopyButton: ((props: ProviderProps<SpecApi<CopySpec>, SpecEvents<CopySpec>> & { copy?: string; targetText?: string; label?: string; ownText?: string; type?: string; copied?: boolean }) => React.ReactElement) & {
  Text: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Target: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"code"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["code"]>>;
  Button: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): SpecApi<CopySpec> | null;
  Headless: HeadlessOf<CopySpec>;
};
