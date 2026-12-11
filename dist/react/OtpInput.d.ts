/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/OtpInput.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/otp-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { OtpInputSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const OtpInput: ((props: ProviderProps<SpecApi<OtpInputSpec>, SpecEvents<OtpInputSpec>> & { length?: number | undefined; name?: string | undefined; cellLabel?: string | undefined; invalid?: string | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; timer?: number | undefined; hasTimer?: boolean | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Field: StaticPart<"div", {  }>;
  Root: StaticPart<"div", {  }>;
  ResendRow: StaticPart<"div", {  }>;
  Timer: StaticPart<"span", {  }>;
  Resend: StaticPart<"button", {  }>;
  Hint: StaticPart<"span", {  }>;
  useApi(): SpecApi<OtpInputSpec> | null;
  Headless: HeadlessOf<OtpInputSpec>;
};
