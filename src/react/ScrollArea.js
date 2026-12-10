/* 생성물 — 고치지 않는다. 원천: src/partmap/scroll-area.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { scrollArea as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "ScrollArea" });

/** 헤드리스 부위 root */
const ScrollAreaRoot = React.forwardRef(function ScrollAreaRoot({ className, children, orientation, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-scroll-area", {"horizontal":"cherrie-scroll-area--horizontal"}[orientation], className) }, children);
});
ScrollAreaRoot.displayName = "ScrollArea.Root";

/** 공급자. DOM 을 그리지 않는다. 옵션(tabindex)·제어 값(없음)·on<사건> 을 prop 으로 받는다 */
export function ScrollArea(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(ScrollArea, {
  Root: ScrollAreaRoot,
  useApi: H.useApi,
  Headless: H
});
