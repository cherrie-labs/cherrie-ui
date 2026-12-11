/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CopyButton.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/copy.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { CopySpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const CopyButton: ((props: ProviderProps<SpecApi<CopySpec>, SpecEvents<CopySpec>> & { copy?: string | undefined; targetText?: string | undefined; label?: string | undefined; ownText?: string | undefined; type?: string | undefined; copied?: boolean | undefined }) => React.ReactElement) & {
  Text: StaticPart<"span", {  }>;
  Target: StaticPart<"code", {  }>;
  Button: StaticPart<"button", {  }>;
  useApi(): SpecApi<CopySpec> | null;
  Headless: HeadlessOf<CopySpec>;
};
/** `<CopyButton.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CopyButtonText: (typeof CopyButton)["Text"];
/** `<CopyButton.Target>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CopyButtonTarget: (typeof CopyButton)["Target"];
/** `<CopyButton.Button>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CopyButtonButton: (typeof CopyButton)["Button"];
