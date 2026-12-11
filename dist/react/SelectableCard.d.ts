/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SelectableCard.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/selectable-card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const SelectableCard: StaticPart<"label", { check?: boolean | undefined }> & {
  List: StaticPart<"ul", {  }>;
  Input: StaticPart<"input", { children?: never }>;
  Body: StaticPart<"span", {  }>;
  Header: StaticPart<"span", {  }>;
  Price: StaticPart<"span", {  }>;
  Description: StaticPart<"span", {  }>;
  Mark: StaticPart<"span", {  }>;
  Group: StaticPart<"fieldset", {  }>;
};
