/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Progress.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/progress.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Progress: StaticPart<"div", { tone?: "success" | "warning" | "danger" | undefined; size?: "sm" | undefined; indeterminate?: boolean | undefined }> & {
  Bar: StaticPart<"div", {  }>;
  Field: StaticPart<"div", {  }>;
  FieldHead: StaticPart<"div", {  }>;
  FieldLabel: StaticPart<"span", {  }>;
  FieldValue: StaticPart<"span", {  }>;
  Track: StaticPart<"div", {  }>;
  Mark: StaticPart<"span", {  }>;
  MarkLabel: StaticPart<"span", {  }>;
  Steps: StaticPart<"ol", {  }>;
  Step: StaticPart<"li", {  }>;
};
/** `<Progress.Bar>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressBar: (typeof Progress)["Bar"];
/** `<Progress.Field>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressField: (typeof Progress)["Field"];
/** `<Progress.FieldHead>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressFieldHead: (typeof Progress)["FieldHead"];
/** `<Progress.FieldLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressFieldLabel: (typeof Progress)["FieldLabel"];
/** `<Progress.FieldValue>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressFieldValue: (typeof Progress)["FieldValue"];
/** `<Progress.Track>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressTrack: (typeof Progress)["Track"];
/** `<Progress.Mark>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressMark: (typeof Progress)["Mark"];
/** `<Progress.MarkLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressMarkLabel: (typeof Progress)["MarkLabel"];
/** `<Progress.Steps>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressSteps: (typeof Progress)["Steps"];
/** `<Progress.Step>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ProgressStep: (typeof Progress)["Step"];
