/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timeline.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/timeline.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Timeline: StaticPart<"ol", {  }> & {
  Item: StaticPart<"li", { tone?: "info" | "success" | "warning" | "danger" | undefined }>;
  Dot: StaticPart<"span", {  }>;
  Body: StaticPart<"div", {  }>;
  Time: StaticPart<"time", {  }>;
  Title: StaticPart<"p", {  }>;
  Description: StaticPart<"p", {  }>;
  Who: StaticPart<"span", {  }>;
};
/** `<Timeline.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimelineItem: (typeof Timeline)["Item"];
/** `<Timeline.Dot>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimelineDot: (typeof Timeline)["Dot"];
/** `<Timeline.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimelineBody: (typeof Timeline)["Body"];
/** `<Timeline.Time>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimelineTime: (typeof Timeline)["Time"];
/** `<Timeline.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimelineTitle: (typeof Timeline)["Title"];
/** `<Timeline.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimelineDescription: (typeof Timeline)["Description"];
/** `<Timeline.Who>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TimelineWho: (typeof Timeline)["Who"];
