/* 생성물 — 고치지 않는다. 원천: src/partmap/prose.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Prose: StaticPart<"div", { size?: "sm" | undefined; nested?: boolean | undefined; raw?: boolean | undefined }> & {
  Anchor: StaticPart<"a", {  }>;
  TitleNote: StaticPart<"span", {  }>;
  Scroll: StaticPart<"div", {  }>;
};
