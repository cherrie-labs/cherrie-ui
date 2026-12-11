/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Section.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/section.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Section: StaticPart<"section", { divided?: boolean | undefined }> & {
  Header: StaticPart<"div", {  }>;
  Heading: StaticPart<"div", {  }>;
  Eyebrow: StaticPart<"p", {  }>;
  Titleline: StaticPart<"div", {  }>;
  Title: StaticPart<"h2", {  }>;
  Count: StaticPart<"span", {  }>;
  Description: StaticPart<"p", {  }>;
  Actions: StaticPart<"div", {  }>;
  None: StaticPart<"p", {  }>;
};
