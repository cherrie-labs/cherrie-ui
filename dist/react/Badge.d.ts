/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Badge.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/badge.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Badge: StaticPart<"span", { tone?: "success" | "warning" | "danger" | "info" | "accent" | "later" | undefined; variant?: "subtle" | undefined; count?: boolean | undefined; ring?: boolean | undefined }> & {
  Dot: StaticPart<"span", {  }>;
  Text: StaticPart<"span", {  }>;
};
/** `<Badge.Dot>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BadgeDot: (typeof Badge)["Dot"];
/** `<Badge.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BadgeText: (typeof Badge)["Text"];
