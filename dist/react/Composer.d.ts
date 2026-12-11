/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Composer.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/composer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ComposerSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Composer: ((props: ProviderProps<SpecApi<ComposerSpec>, SpecEvents<ComposerSpec>> & { value?: string | undefined; disabled?: boolean | undefined; streaming?: boolean | undefined }) => React.ReactElement) & {
  Root: StaticPart<"form", {  }>;
  Input: StaticPart<"textarea", {  }>;
  Bar: StaticPart<"div", {  }>;
  Tools: StaticPart<"div", {  }>;
  Hint: StaticPart<"span", { variant?: "keys" | undefined }>;
  Send: StaticPart<"button", {  }>;
  Stop: StaticPart<"button", {  }>;
  useApi(): SpecApi<ComposerSpec> | null;
  Headless: HeadlessOf<ComposerSpec>;
};
/** `<Composer.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComposerRoot: (typeof Composer)["Root"];
/** `<Composer.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComposerInput: (typeof Composer)["Input"];
/** `<Composer.Bar>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComposerBar: (typeof Composer)["Bar"];
/** `<Composer.Tools>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComposerTools: (typeof Composer)["Tools"];
/** `<Composer.Hint>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComposerHint: (typeof Composer)["Hint"];
/** `<Composer.Send>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComposerSend: (typeof Composer)["Send"];
/** `<Composer.Stop>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComposerStop: (typeof Composer)["Stop"];
