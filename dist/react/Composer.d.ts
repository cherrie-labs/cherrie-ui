/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Composer.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/composer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Composer: ((props: ProviderProps<{ setStreaming(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown }> & { value?: string; disabled?: boolean; streaming?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"form"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"textarea"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["textarea"]>>;
  Bar: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Hint: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"span">, "variant"> & { as?: React.ElementType; variant?: "keys" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Send: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Stop: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { setStreaming(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "input" | "send" | "stop">;
};
