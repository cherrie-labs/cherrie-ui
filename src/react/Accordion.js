/* 생성물 — 고치지 않는다. 원천: src/partmap/accordion.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { accordion as spec } from "../headless/core/accordion.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/accordion.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "accordion": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").AccordionSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Accordion" });

/** 헤드리스 부위 root */
const AccordionRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AccordionRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-accordion", className) }, children);
});
AccordionRoot.displayName = "Accordion.Root";

/** 헤드리스 부위 item */
const AccordionItem = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AccordionItem({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { ...props, ref, className: cx("cherrie-accordion__item", className) }, children);
});
AccordionItem.displayName = "Accordion.Item";

/** 헤드리스 부위 trigger */
const AccordionTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AccordionTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Trigger), { ...props, ref, className: cx("cherrie-accordion__trigger", className) }, children);
});
AccordionTrigger.displayName = "Accordion.Trigger";

/** 디자인만의 부위(span) */
const AccordionTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AccordionTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-accordion__title", className) }, children);
});
AccordionTitle.displayName = "Accordion.Title";

/** 디자인만의 부위(div). 열리고 닫히는 높이를 움직이는 감싸개 */
const AccordionPanel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AccordionPanel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-accordion__inner", className) }, children);
});
AccordionPanel.displayName = "Accordion.Panel";

/** 디자인만의 부위(div) */
const AccordionContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AccordionContent({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-accordion__content", className) }, children);
});
AccordionContent.displayName = "Accordion.Content";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Accordion = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Accordion",
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Title: AccordionTitle,
  Panel: AccordionPanel,
  Content: AccordionContent,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Accordion.Root>) 대신 이 이름을 가져다 쓴다
export { AccordionRoot, AccordionItem, AccordionTrigger, AccordionTitle, AccordionPanel, AccordionContent };
