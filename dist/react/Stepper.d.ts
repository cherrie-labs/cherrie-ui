/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stepper.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/stepper.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { StepperSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Stepper: ((props: ProviderProps<SpecApi<StepperSpec>, SpecEvents<StepperSpec>> & { labelDone?: string | undefined; labelCurrent?: string | undefined; labelUpcoming?: string | undefined; step?: number | null | undefined; defaultStep?: number | null | undefined; onStepChange?: ((step: number) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"ol", { orientation?: "vertical" | undefined }>;
  Step: StaticPart<"li", {  }>;
  Marker: StaticPart<"span", {  }>;
  Number: StaticPart<"span", {  }>;
  Body: StaticPart<"span", {  }>;
  Title: StaticPart<"span", {  }>;
  Status: StaticPart<"span", {  }>;
  Description: StaticPart<"span", {  }>;
  useApi(): SpecApi<StepperSpec> | null;
  Headless: HeadlessOf<StepperSpec>;
};
