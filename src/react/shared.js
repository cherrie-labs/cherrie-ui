/* 생성물 — 고치지 않는다. 원천: src/design/icons.js + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { iconInner, iconWeight } from "../design/icons.js";

/** 클래스 이름 잇기(빈 값은 뺀다) */
export const cx = (...list) => list.filter(Boolean).join(" ") || undefined;

/** 아이콘 하나. 바닐라 아이콘 런타임(<i class="cherrie-icon" data-icon>)이 만드는 svg 와 같은 꼴이다 */
export function icon(name, weight) {
  const w = iconWeight(name, weight);
  return React.createElement("svg", {
    viewBox: "0 0 256 256", fill: "currentColor", className: "cherrie-icon", "data-icon": name, "data-weight": w, "aria-hidden": "true",
    dangerouslySetInnerHTML: { __html: iconInner(name, w) || "" }
  });
}
