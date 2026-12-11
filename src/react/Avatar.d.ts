/* 생성물 — 고치지 않는다. 원천: src/partmap/avatar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Avatar: StaticPart<"span", { size?: "sm" | "lg" | "xl" | undefined; more?: boolean | undefined }> & {
  Status: StaticPart<"span", { status?: "online" | "away" | "busy" | undefined }>;
  Group: StaticPart<"div", {  }>;
};
