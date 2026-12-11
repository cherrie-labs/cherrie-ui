/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Prose.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/prose.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Prose: StaticPart<"div", { size?: "sm" | undefined; nested?: boolean | undefined; raw?: boolean | undefined }> & {
  Anchor: StaticPart<"a", {  }>;
  TitleNote: StaticPart<"span", {  }>;
  Scroll: StaticPart<"div", {  }>;
};
/** `<Prose.Anchor>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProseAnchor: (typeof Prose)["Anchor"];
/** `<Prose.TitleNote>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProseTitleNote: (typeof Prose)["TitleNote"];
/** `<Prose.Scroll>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProseScroll: (typeof Prose)["Scroll"];
