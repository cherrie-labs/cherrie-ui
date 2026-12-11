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
/** `<Section.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionHeader: (typeof Section)["Header"];
/** `<Section.Heading>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionHeading: (typeof Section)["Heading"];
/** `<Section.Eyebrow>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionEyebrow: (typeof Section)["Eyebrow"];
/** `<Section.Titleline>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionTitleline: (typeof Section)["Titleline"];
/** `<Section.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionTitle: (typeof Section)["Title"];
/** `<Section.Count>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionCount: (typeof Section)["Count"];
/** `<Section.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionDescription: (typeof Section)["Description"];
/** `<Section.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionActions: (typeof Section)["Actions"];
/** `<Section.None>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionNone: (typeof Section)["None"];
