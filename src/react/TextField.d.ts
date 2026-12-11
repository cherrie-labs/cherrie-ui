/* 생성물 — 고치지 않는다. 원천: src/partmap/text-field.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const TextField: StaticPart<"input", { size?: "sm" | "lg" | undefined; children?: never }> & {
  Field: StaticPart<"div", { measure?: "short" | "medium" | undefined }>;
  Label: StaticPart<"label", {  }>;
  Optional: StaticPart<"span", {  }>;
  Help: StaticPart<"div", {  }>;
  Error: StaticPart<"div", {  }>;
  Count: StaticPart<"div", {  }>;
  Wrap: StaticPart<"div", {  }>;
  WrapEnd: StaticPart<"span", {  }>;
};
