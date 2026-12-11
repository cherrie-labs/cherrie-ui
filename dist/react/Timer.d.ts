/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timer.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/timer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TimerSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Timer: ((props: ProviderProps<SpecApi<TimerSpec>, SpecEvents<TimerSpec>> & { mode?: "countdown" | "stopwatch" | undefined; duration?: number | undefined; warnAt?: number | undefined; autostart?: boolean | undefined; endLabel?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", { size?: "sm" | undefined; variant?: "resend" | undefined }>;
  Display: StaticPart<"output", {  }>;
  Actions: StaticPart<"div", {  }>;
  Action: StaticPart<"button", {  }>;
  When: StaticPart<"span", { variant?: "count" | undefined }>;
  useApi(): SpecApi<TimerSpec> | null;
  Headless: HeadlessOf<TimerSpec>;
};
/** `<Timer.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimerRoot: (typeof Timer)["Root"];
/** `<Timer.Display>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimerDisplay: (typeof Timer)["Display"];
/** `<Timer.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimerActions: (typeof Timer)["Actions"];
/** `<Timer.Action>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimerAction: (typeof Timer)["Action"];
/** `<Timer.When>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimerWhen: (typeof Timer)["When"];
