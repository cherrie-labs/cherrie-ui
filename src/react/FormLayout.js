/* 생성물 — 고치지 않는다. 원천: src/partmap/form-layout.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { formLayout as spec } from "../headless/core/form-layout.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/form-layout.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "form-layout": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "summary" | "title" | "list" | "control">} */ (spec), { decorate: describe, displayName: "FormLayout" });

/** 헤드리스 부위 root */
const FormLayoutRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { orientation?: "horizontal" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutRoot({ className, children, orientation, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-form-layout", {"horizontal":"cherrie-form-layout--horizontal"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], className) }, children);
});
FormLayoutRoot.displayName = "FormLayout.Root";

/** 헤드리스 부위 summary */
const FormLayoutSummary = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutSummary({ className, children, ...props }, ref) {
  return h(H.Summary, { ...props, ref, className: cx("cherrie-alert", "cherrie-alert--danger", "cherrie-form-layout__summary", className) }, children);
});
FormLayoutSummary.displayName = "FormLayout.Summary";

/** 디자인만의 부위(div) */
const FormLayoutSummaryBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutSummaryBody({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-alert__body", className) }, children);
});
FormLayoutSummaryBody.displayName = "FormLayout.SummaryBody";

/** 헤드리스 부위 title. 요약을 처음 보일 때 헤드리스가 개수를 적는다 */
const FormLayoutSummaryTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutSummaryTitle({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-alert__title", className) }, children);
});
FormLayoutSummaryTitle.displayName = "FormLayout.SummaryTitle";

/** 헤드리스 부위 list. 항목(li > a)은 헤드리스가 그린다 */
const FormLayoutSummaryList = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutSummaryList({ className, children, ...props }, ref) {
  return h(H.List, { ...props, ref, className: cx("cherrie-form-layout__errors", className) }, children);
});
FormLayoutSummaryList.displayName = "FormLayout.SummaryList";

/** 헤드리스 부위 control. 폼 안의 id 가 있는 입력 칸. 요약 순서(문서 순서)와 링크 이동의 대상이다. 모양은 각 부품의 클래스 */
const FormLayoutControl = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutControl({ className, children, ...props }, ref) {
  return h(H.Control, { ...props, ref, className: cx(className) }, children);
});
FormLayoutControl.displayName = "FormLayout.Control";

/** 디자인만의 부위(fieldset) */
const FormLayoutGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutGroup({ as, className, children, ...props }, ref) {
  return h(as || "fieldset", { ...((as || "fieldset") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__group", className) }, children);
});
FormLayoutGroup.displayName = "FormLayout.Group";

/** 디자인만의 부위(legend) */
const FormLayoutLegend = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutLegend({ as, className, children, ...props }, ref) {
  return h(as || "legend", { ...((as || "legend") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__legend", className) }, children);
});
FormLayoutLegend.displayName = "FormLayout.Legend";

/** 디자인만의 부위(p) */
const FormLayoutDescription = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutDescription({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__desc", className) }, children);
});
FormLayoutDescription.displayName = "FormLayout.Description";

/** 디자인만의 부위(div) */
const FormLayoutRow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutRow({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__row", className) }, children);
});
FormLayoutRow.displayName = "FormLayout.Row";

/** 디자인만의 부위(div) */
const FormLayoutActions = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FormLayoutActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-form-layout__actions", className) }, children);
});
FormLayoutActions.displayName = "FormLayout.Actions";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ showSummary(...args: unknown[]): unknown; hideSummary(...args: unknown[]): unknown; focusField(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const FormLayout = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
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
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
