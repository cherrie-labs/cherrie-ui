/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DoDont.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/do-dont.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const DoDont: StaticPart<"div", {  }> & {
  Item: StaticPart<"figure", { verdict?: "do" | "dont" | undefined }>;
  Example: StaticPart<"div", {  }>;
  Body: StaticPart<"figcaption", {  }>;
  Verdict: StaticPart<"p", {  }>;
  Text: StaticPart<"p", {  }>;
  List: StaticPart<"ul", {  }>;
  Context: StaticPart<"p", {  }>;
};
/** `<DoDont.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DoDontItem: (typeof DoDont)["Item"];
/** `<DoDont.Example>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DoDontExample: (typeof DoDont)["Example"];
/** `<DoDont.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DoDontBody: (typeof DoDont)["Body"];
/** `<DoDont.Verdict>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DoDontVerdict: (typeof DoDont)["Verdict"];
/** `<DoDont.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DoDontText: (typeof DoDont)["Text"];
/** `<DoDont.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DoDontList: (typeof DoDont)["List"];
/** `<DoDont.Context>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DoDontContext: (typeof DoDont)["Context"];
