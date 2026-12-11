/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Calendar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/calendar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { CalendarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Calendar: ((props: ProviderProps<SpecApi<CalendarSpec>, SpecEvents<CalendarSpec>> & { mode?: "single" | "range" | undefined; weekStart?: string | undefined; months?: string | undefined; min?: string | undefined; max?: string | undefined; start?: string | undefined; end?: string | undefined; name?: string | undefined; nameStart?: string | undefined; nameEnd?: string | undefined; weekends?: boolean | undefined; marks?: string | undefined; markLabel?: string | undefined; month?: string | undefined; today?: string | undefined; now?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  useApi(): SpecApi<CalendarSpec> | null;
  Headless: HeadlessOf<CalendarSpec>;
};
/** `<Calendar.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CalendarRoot: (typeof Calendar)["Root"];
