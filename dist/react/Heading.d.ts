/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Heading.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/heading.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Heading: StaticPart<"h2", { size?: "1" | 1 | "2" | 2 | "3" | 3 | "4" | 4 | "display" | "display-lg" | undefined }> & {
  Eyebrow: StaticPart<"p", {  }>;
  Description: StaticPart<"p", {  }>;
  Group: StaticPart<"div", {  }>;
  Row: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
};
/** `<Heading.Eyebrow>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const HeadingEyebrow: (typeof Heading)["Eyebrow"];
/** `<Heading.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const HeadingDescription: (typeof Heading)["Description"];
/** `<Heading.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const HeadingGroup: (typeof Heading)["Group"];
/** `<Heading.Row>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const HeadingRow: (typeof Heading)["Row"];
/** `<Heading.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const HeadingActions: (typeof Heading)["Actions"];
