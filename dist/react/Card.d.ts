/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Card.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Card: StaticPart<"article", { interactive?: boolean | undefined; density?: "compact" | undefined; variant?: "sunken" | undefined; product?: boolean | undefined }> & {
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"h3", {  }>;
  Meta: StaticPart<"div", {  }>;
  End: StaticPart<"div", {  }>;
  Body: StaticPart<"div", {  }>;
  Price: StaticPart<"span", {  }>;
  Footer: StaticPart<"div", {  }>;
};
