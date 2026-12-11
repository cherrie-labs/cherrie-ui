/* 생성물 — 고치지 않는다. 원천: src/partmap/popover.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { popover as spec } from "../headless/core/popover.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/popover.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "popover": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").PopoverSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Popover" });

/** 디자인만의 부위(div). 단추와 상자를 감싸는 기준 상자. anchor positioning 이 없는 브라우저에서 자리를 잡는다 */
const PopoverAnchor = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PopoverAnchor({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover-anchor", className) }, children);
});
PopoverAnchor.displayName = "Popover.Anchor";

/** 헤드리스 부위 root. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const PopoverTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PopoverTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "type": "button", ...props, ref, className: cx(className) }, children);
});
PopoverTrigger.displayName = "Popover.Trigger";

/** 헤드리스 부위 content */
const PopoverContent = forwardPart(/**
 * @param {import("./shared.js").PartProps & { side?: "top" | undefined, align?: "end" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PopoverContent({ className, children, side, align, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Content), { ...props, ref, className: cx("cherrie-popover", {"top":"cherrie-popover--top"}[/** @type {NonNullable<typeof side>} */ (side)], {"end":"cherrie-popover--end"}[/** @type {NonNullable<typeof align>} */ (align)], className) }, children);
});
PopoverContent.displayName = "Popover.Content";

/** 디자인만의 부위(h2) */
const PopoverTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PopoverTitle({ as, className, children, ...props }, ref) {
  return h(as || "h2", { ...((as || "h2") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover__title", className) }, children);
});
PopoverTitle.displayName = "Popover.Title";

/** 디자인만의 부위(div) */
const PopoverBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PopoverBody({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover__body", className) }, children);
});
PopoverBody.displayName = "Popover.Body";

/** 디자인만의 부위(div) */
const PopoverFooter = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PopoverFooter({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-popover__foot", className) }, children);
});
PopoverFooter.displayName = "Popover.Footer";

/** 헤드리스 부위 closer. 상자를 닫는 단추(초기화·적용 등). 모양은 Button 을 작성자가 고른다 */
const PopoverClose = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PopoverClose({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Closer), { "type": "button", ...props, ref, className: cx(className) }, children);
});
PopoverClose.displayName = "Popover.Close";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Popover = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(popover, tabindex)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { popover?: string | undefined; tabindex?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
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
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Popover.Anchor>) 대신 이 이름을 가져다 쓴다
export { PopoverAnchor, PopoverTrigger, PopoverContent, PopoverTitle, PopoverBody, PopoverFooter, PopoverClose };
