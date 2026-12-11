/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Radio.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/radio.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Radio: StaticPart<"label", {  }> & {
  Input: StaticPart<"input", { children?: never }>;
  Dot: StaticPart<"span", {  }>;
};
/** `<Radio.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RadioInput: (typeof Radio)["Input"];
/** `<Radio.Dot>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RadioDot: (typeof Radio)["Dot"];
