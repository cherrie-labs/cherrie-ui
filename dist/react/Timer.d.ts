/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timer.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/timer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TimerSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Timer: ((props: ProviderProps<SpecApi<TimerSpec>, SpecEvents<TimerSpec>> & { mode?: "countdown" | "stopwatch"; duration?: number; warnAt?: number; autostart?: boolean; endLabel?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "size" | "variant"> & { as?: React.ElementType; size?: "sm"; variant?: "resend" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Display: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"output"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["output"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  When: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"span">, "variant"> & { as?: React.ElementType; variant?: "count" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): SpecApi<TimerSpec> | null;
  Headless: HeadlessOf<TimerSpec>;
};
