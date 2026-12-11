/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TextField.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/text-field.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const TextField: StaticPart<"input", { size?: "sm" | "lg" | undefined; children?: never }> & {
  Field: StaticPart<"div", { measure?: "short" | "medium" | undefined }>;
  Label: StaticPart<"label", {  }>;
  Optional: StaticPart<"span", {  }>;
  Help: StaticPart<"div", {  }>;
  Error: StaticPart<"div", {  }>;
  Count: StaticPart<"div", {  }>;
  Wrap: StaticPart<"div", {  }>;
  WrapEnd: StaticPart<"span", {  }>;
};
/** `<TextField.Field>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldField: (typeof TextField)["Field"];
/** `<TextField.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldLabel: (typeof TextField)["Label"];
/** `<TextField.Optional>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldOptional: (typeof TextField)["Optional"];
/** `<TextField.Help>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldHelp: (typeof TextField)["Help"];
/** `<TextField.Error>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldError: (typeof TextField)["Error"];
/** `<TextField.Count>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldCount: (typeof TextField)["Count"];
/** `<TextField.Wrap>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldWrap: (typeof TextField)["Wrap"];
/** `<TextField.WrapEnd>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TextFieldWrapEnd: (typeof TextField)["WrapEnd"];
