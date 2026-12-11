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
/** `<OtpInput.Field>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OtpInputField: (typeof OtpInput)["Field"];
/** `<OtpInput.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OtpInputRoot: (typeof OtpInput)["Root"];
/** `<OtpInput.ResendRow>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OtpInputResendRow: (typeof OtpInput)["ResendRow"];
/** `<OtpInput.Timer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OtpInputTimer: (typeof OtpInput)["Timer"];
/** `<OtpInput.Resend>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OtpInputResend: (typeof OtpInput)["Resend"];
/** `<OtpInput.Hint>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OtpInputHint: (typeof OtpInput)["Hint"];
