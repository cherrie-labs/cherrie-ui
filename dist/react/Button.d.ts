/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Button.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/button.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Button: StaticPart<"button", { variant?: "primary" | "key" | "secondary" | "text" | "danger" | "ghost" | undefined; size?: "xs" | "sm" | "lg" | undefined; block?: boolean | undefined; iconOnly?: boolean | undefined; pill?: boolean | undefined }> & {
  Label: StaticPart<"span", {  }>;
};
/** `<Button.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ButtonLabel: (typeof Button)["Label"];
