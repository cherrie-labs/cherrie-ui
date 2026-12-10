/* 생성물 — 고치지 않는다. 원천: src/design/icons.js + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { iconInner, iconWeight } from "../design/icons.js";

/** 클래스 이름 잇기(빈 값은 뺀다) */
export const cx = (...list) => list.filter(Boolean).join(" ") || undefined;

/** 같은 그림이면 같은 { __html } 객체. React 는 이 prop 의 객체가 바뀌면 innerHTML 을 다시 써서(글자가 같아도) 아이콘을 다시 그린다 */
const HTML = new Map();
const html = s => { if (!HTML.has(s)) HTML.set(s, { __html: s }); return HTML.get(s); };

/** 아이콘 하나. 바닐라 아이콘 런타임(<i class="cherrie-icon" data-icon>)이 만드는 svg 와 같은 꼴이다 */
export function icon(name, weight) {
  const w = iconWeight(name, weight);
  return React.createElement("svg", {
    viewBox: "0 0 256 256", fill: "currentColor", className: "cherrie-icon", "data-icon": name, "data-weight": w, "aria-hidden": "true",
    dangerouslySetInnerHTML: html(iconInner(name, w) || "")
  });
}
