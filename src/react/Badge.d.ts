/* 생성물 — 고치지 않는다. 원천: src/partmap/badge.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Badge: StaticPart<"span", { tone?: "success" | "warning" | "danger" | "info" | "accent" | "later" | undefined; variant?: "subtle" | undefined; count?: boolean | undefined; ring?: boolean | undefined }> & {
  Dot: StaticPart<"span", {  }>;
  Text: StaticPart<"span", {  }>;
};
