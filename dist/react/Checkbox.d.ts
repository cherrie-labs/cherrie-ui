/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Checkbox.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/checkbox.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Checkbox: StaticPart<"label", {  }> & {
  Input: StaticPart<"input", { children?: never }>;
  Box: StaticPart<"span", {  }>;
  Tick: StaticPart<"svg", {  }>;
  Dash: StaticPart<"svg", {  }>;
  Text: StaticPart<"span", {  }>;
  Description: StaticPart<"span", {  }>;
};
/** `<Checkbox.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CheckboxInput: (typeof Checkbox)["Input"];
/** `<Checkbox.Box>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CheckboxBox: (typeof Checkbox)["Box"];
/** `<Checkbox.Tick>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CheckboxTick: (typeof Checkbox)["Tick"];
/** `<Checkbox.Dash>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CheckboxDash: (typeof Checkbox)["Dash"];
/** `<Checkbox.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CheckboxText: (typeof Checkbox)["Text"];
/** `<Checkbox.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CheckboxDescription: (typeof Checkbox)["Description"];
