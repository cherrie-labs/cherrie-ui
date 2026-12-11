/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Tag.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/tag.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Tag: StaticPart<"span", { filter?: boolean | undefined }> & {
  Count: StaticPart<"span", {  }>;
  Text: StaticPart<"span", {  }>;
  Remove: StaticPart<"button", {  }>;
  Group: StaticPart<"div", {  }>;
};
/** `<Tag.Count>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TagCount: (typeof Tag)["Count"];
/** `<Tag.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TagText: (typeof Tag)["Text"];
/** `<Tag.Remove>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TagRemove: (typeof Tag)["Remove"];
/** `<Tag.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TagGroup: (typeof Tag)["Group"];
