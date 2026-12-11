/* 생성물 — 고치지 않는다. 원천: src/partmap/kbd.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Kbd: StaticPart<"kbd", { size?: "sm" | "lg" | undefined }> & {
  Combo: StaticPart<"span", {  }>;
  Separator: StaticPart<"span", {  }>;
};
/** `<Kbd.Combo>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const KbdCombo: (typeof Kbd)["Combo"];
/** `<Kbd.Separator>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const KbdSeparator: (typeof Kbd)["Separator"];
