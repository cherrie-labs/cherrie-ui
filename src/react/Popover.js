/* 생성물 — 고치지 않는다. 원천: src/partmap/popover.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { popover as spec } from "../headless/core/popover.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/popover.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "popover": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "content" | "closer">} */ (spec), { decorate: describe, displayName: "Popover" });

/** 디자인만의 부위(div). 단추와 상자를 감싸는 기준 상자. anchor positioning 이 없는 브라우저에서 자리를 잡는다 */
const PopoverAnchor = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PopoverAnchor({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover-anchor", className) }, children);
});
PopoverAnchor.displayName = "Popover.Anchor";

/** 헤드리스 부위 root. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const PopoverTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PopoverTrigger({ className, children, ...props }, ref) {
  return h(H.Root, { "type": "button", ...props, ref, className: cx(className) }, children);
});
PopoverTrigger.displayName = "Popover.Trigger";

/** 헤드리스 부위 content */
const PopoverContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { side?: "top", align?: "end" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PopoverContent({ className, children, side, align, ...props }, ref) {
  return h(H.Content, { ...props, ref, className: cx("cherrie-popover", {"top":"cherrie-popover--top"}[/** @type {NonNullable<typeof side>} */ (side)], {"end":"cherrie-popover--end"}[/** @type {NonNullable<typeof align>} */ (align)], className) }, children);
});
PopoverContent.displayName = "Popover.Content";

/** 디자인만의 부위(h2) */
const PopoverTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PopoverTitle({ as, className, children, ...props }, ref) {
  return h(as || "h2", { ...((as || "h2") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover__title", className) }, children);
});
PopoverTitle.displayName = "Popover.Title";

/** 디자인만의 부위(div) */
const PopoverBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PopoverBody({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover__body", className) }, children);
});
PopoverBody.displayName = "Popover.Body";

/** 디자인만의 부위(div) */
const PopoverFooter = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PopoverFooter({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover__foot", className) }, children);
});
PopoverFooter.displayName = "Popover.Footer";

/** 헤드리스 부위 closer. 상자를 닫는 단추(초기화·적용 등). 모양은 Button 을 작성자가 고른다 */
const PopoverClose = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PopoverClose({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
PopoverClose.displayName = "Popover.Close";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Popover = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(popover, tabindex)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { popover?: string; tabindex?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Popover",
  Anchor: PopoverAnchor,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Title: PopoverTitle,
  Body: PopoverBody,
  Footer: PopoverFooter,
  Close: PopoverClose,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
