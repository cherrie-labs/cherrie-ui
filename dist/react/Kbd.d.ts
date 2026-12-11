/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Kbd.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/kbd.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Kbd: StaticPart<"kbd", { size?: "sm" | "lg" | undefined }> & {
  Combo: StaticPart<"span", {  }>;
  Separator: StaticPart<"span", {  }>;
};
