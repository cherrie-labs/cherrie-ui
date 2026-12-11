/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Calendar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/calendar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Calendar: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; getRange(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setRange(...args: unknown[]): unknown; setMarks(...args: unknown[]): unknown; mark(...args: unknown[]): unknown; setView(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown }> & { mode?: string; weekStart?: string; months?: string; min?: string; max?: string; start?: string; end?: string; name?: string; nameStart?: string; nameEnd?: string; weekends?: boolean; marks?: string; markLabel?: string; month?: string; today?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; getRange(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setRange(...args: unknown[]): unknown; setMarks(...args: unknown[]): unknown; mark(...args: unknown[]): unknown; setView(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root">;
};
