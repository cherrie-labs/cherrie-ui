/* 생성물 — 고치지 않는다. 원천: src/partmap/scroll-area.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { scrollArea as spec } from "../headless/core/scroll-area.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/scroll-area.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "scroll-area": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root">} */ (spec), { decorate: describe, displayName: "ScrollArea" });

/** 헤드리스 부위 root */
const ScrollAreaRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { orientation?: "horizontal" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ScrollAreaRoot({ className, children, orientation, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-scroll-area", {"horizontal":"cherrie-scroll-area--horizontal"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], className) }, children);
});
ScrollAreaRoot.displayName = "ScrollArea.Root";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ refresh(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const ScrollArea = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(tabindex)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { tabindex?: string }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "ScrollArea",
  Root: ScrollAreaRoot,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
