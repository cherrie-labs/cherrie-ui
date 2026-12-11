/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/OtpInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/otp-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const OtpInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setError(...args: unknown[]): unknown; clearError(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown; startTimer(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown }> & { length?: number; name?: string; cellLabel?: string; invalid?: string; disabled?: boolean; readOnly?: boolean; timer?: number; hasTimer?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  ResendRow: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Timer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Resend: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Hint: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setError(...args: unknown[]): unknown; clearError(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown; startTimer(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "cells" | "hidden" | "error" | "timer" | "resend" | "hint">;
};
