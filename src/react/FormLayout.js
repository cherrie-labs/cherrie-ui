/* 생성물 — 고치지 않는다. 원천: src/partmap/form-layout.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { formLayout as spec } from "../headless/core/form-layout.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/form-layout.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "form-layout": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").FormLayoutSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "FormLayout" });

/** 헤드리스 부위 root */
const FormLayoutRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { orientation?: "horizontal" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutRoot({ className, children, orientation, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-form-layout", {"horizontal":"cherrie-form-layout--horizontal"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], className) }, children);
});
FormLayoutRoot.displayName = "FormLayout.Root";

/** 헤드리스 부위 summary */
const FormLayoutSummary = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutSummary({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Summary), { ...props, ref, className: cx("cherrie-alert", "cherrie-alert--danger", "cherrie-form-layout__summary", className) }, children);
});
FormLayoutSummary.displayName = "FormLayout.Summary";

/** 디자인만의 부위(div) */
const FormLayoutSummaryBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutSummaryBody({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-alert__body", className) }, children);
});
FormLayoutSummaryBody.displayName = "FormLayout.SummaryBody";

/** 헤드리스 부위 title. 요약을 처음 보일 때 헤드리스가 개수를 적는다 */
const FormLayoutSummaryTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutSummaryTitle({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Title), { ...props, ref, className: cx("cherrie-alert__title", className) }, children);
});
FormLayoutSummaryTitle.displayName = "FormLayout.SummaryTitle";

/** 헤드리스 부위 list. 항목(li > a)은 헤드리스가 그린다 */
const FormLayoutSummaryList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutSummaryList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.List), { ...props, ref, className: cx("cherrie-form-layout__errors", className) }, children);
});
FormLayoutSummaryList.displayName = "FormLayout.SummaryList";

/** 헤드리스 부위 control. 폼 안의 id 가 있는 입력 칸. 요약 순서(문서 순서)와 링크 이동의 대상이다. 모양은 각 부품의 클래스 */
const FormLayoutControl = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutControl({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Control), { ...props, ref, className: cx(className) }, children);
});
FormLayoutControl.displayName = "FormLayout.Control";

/** 디자인만의 부위(fieldset) */
const FormLayoutGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutGroup({ as, className, children, ...props }, ref) {
  return h(as || "fieldset", { ...((as || "fieldset") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__group", className) }, children);
});
FormLayoutGroup.displayName = "FormLayout.Group";

/** 디자인만의 부위(legend) */
const FormLayoutLegend = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutLegend({ as, className, children, ...props }, ref) {
  return h(as || "legend", { ...((as || "legend") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__legend", className) }, children);
});
FormLayoutLegend.displayName = "FormLayout.Legend";

/** 디자인만의 부위(p) */
const FormLayoutDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutDescription({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__desc", className) }, children);
});
FormLayoutDescription.displayName = "FormLayout.Description";

/** 디자인만의 부위(div) */
const FormLayoutRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutRow({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__row", className) }, children);
});
FormLayoutRow.displayName = "FormLayout.Row";

/** 디자인만의 부위(div) */
const FormLayoutActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FormLayoutActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__actions", className) }, children);
});
FormLayoutActions.displayName = "FormLayout.Actions";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const FormLayout = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "FormLayout",
  Root: FormLayoutRoot,
  Summary: FormLayoutSummary,
  SummaryBody: FormLayoutSummaryBody,
  SummaryTitle: FormLayoutSummaryTitle,
  SummaryList: FormLayoutSummaryList,
  Control: FormLayoutControl,
  Group: FormLayoutGroup,
  Legend: FormLayoutLegend,
  Description: FormLayoutDescription,
  Row: FormLayoutRow,
  Actions: FormLayoutActions,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<FormLayout.Root>) 대신 이 이름을 가져다 쓴다
export { FormLayoutRoot, FormLayoutSummary, FormLayoutSummaryBody, FormLayoutSummaryTitle, FormLayoutSummaryList, FormLayoutControl, FormLayoutGroup, FormLayoutLegend, FormLayoutDescription, FormLayoutRow, FormLayoutActions };
