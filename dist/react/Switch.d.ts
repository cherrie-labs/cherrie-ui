/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Switch.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/switch.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Switch: StaticPart<"label", {  }> & {
  Input: StaticPart<"input", { children?: never }>;
  Track: StaticPart<"span", {  }>;
};
/** `<Switch.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SwitchInput: (typeof Switch)["Input"];
/** `<Switch.Track>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SwitchTrack: (typeof Switch)["Track"];
