/* 생성물 — 고치지 않는다. 원천: src/partmap/mermaid.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { mermaid as spec } from "../headless/core/mermaid.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/mermaid.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "mermaid": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").MermaidSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Mermaid" });

/** 헤드리스 부위 root. 그림은 디자인 층(그리기: Armatura 렌더 또는 mermaid 라이브러리)이 그린다. 헤드리스는 보기 탭, 확대·축소, 원문 복사만 한다. 맞추기 배율은 그리기가 셈해 data-zoom 에 적는다 */
const MermaidRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-mermaid", className) }, children);
});
MermaidRoot.displayName = "Mermaid.Root";

/** 디자인만의 부위(div) */
const MermaidHead = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidHead({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mermaid__head", className) }, children);
});
MermaidHead.displayName = "Mermaid.Head";

/** 디자인만의 부위(span) */
const MermaidTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mermaid__title", className) }, children);
});
MermaidTitle.displayName = "Mermaid.Title";

/** 헤드리스 부위 tablist. ←·Home 다이어그램, →·End 원문 */
const MermaidTabList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidTabList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Tablist), { "role": "tablist", ...props, ref, className: cx("cherrie-tabs__list", className) }, children);
});
MermaidTabList.displayName = "Mermaid.TabList";

/** 헤드리스 부위 tab. data-mermaid-view 에 diagram 또는 source 를 단다 */
const MermaidTab = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidTab({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Tab), { "type": "button", "role": "tab", ...props, ref, className: cx("cherrie-tabs__tab", className) }, children);
});
MermaidTab.displayName = "Mermaid.Tab";

/** 디자인만의 부위(div) */
const MermaidTools = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidTools({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mermaid__tools", className) }, children);
});
MermaidTools.displayName = "Mermaid.Tools";

/** 헤드리스 부위 zoom-out. 25% 에 닿으면 disabled */
const MermaidZoomOut = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidZoomOut({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.ZoomOut), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--sm", "cherrie-btn--icon", className) }, children);
});
MermaidZoomOut.displayName = "Mermaid.ZoomOut";

/** 헤드리스 부위 zoom-label. 배율 글자. 헤드리스가 쓴다 */
const MermaidZoomLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidZoomLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.ZoomLabel), { ...props, ref, className: cx("cherrie-mermaid__zoom", className) }, children);
});
MermaidZoomLabel.displayName = "Mermaid.ZoomLabel";

/** 헤드리스 부위 zoom-in. 300% 에 닿으면 disabled */
const MermaidZoomIn = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidZoomIn({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.ZoomIn), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--sm", "cherrie-btn--icon", className) }, children);
});
MermaidZoomIn.displayName = "Mermaid.ZoomIn";

/** 헤드리스 부위 fit */
const MermaidFit = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidFit({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Fit), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--sm", "cherrie-btn--icon", className) }, children);
});
MermaidFit.displayName = "Mermaid.Fit";

/** 헤드리스 부위 copy. 아이콘(copy·check)은 헤드리스가 쓴다 */
const MermaidCopy = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidCopy({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Copy), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--sm", "cherrie-btn--icon", className) }, children);
});
MermaidCopy.displayName = "Mermaid.Copy";

/** 디자인만의 부위(div) */
const MermaidBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidBody({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mermaid__body", className) }, children);
});
MermaidBody.displayName = "Mermaid.Body";

/** 헤드리스 부위 viewport. 그림 칸. + = 확대, - 축소, 0 맞추기 */
const MermaidViewport = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidViewport({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Viewport), { "tabIndex": 0, "role": "region", ...props, ref, className: cx("cherrie-mermaid__viewport", className) }, children);
});
MermaidViewport.displayName = "Mermaid.Viewport";

/** 디자인만의 부위(div) */
const MermaidStage = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidStage({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mermaid__stage", className) }, children);
});
MermaidStage.displayName = "Mermaid.Stage";

/** 헤드리스 부위 source. 원문 pre. 복사는 이 칸의 글자를 쓴다 */
const MermaidSource = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidSource({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Source), { "tabIndex": 0, "role": "region", ...props, ref, className: cx("cherrie-mermaid__source", className) }, children);
});
MermaidSource.displayName = "Mermaid.Source";

/** 디자인만의 부위(figcaption) */
const MermaidCaption = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidCaption({ as, className, children, ...props }, ref) {
  return h(as || "figcaption", { ...((as || "figcaption") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mermaid__caption", className) }, children);
});
MermaidCaption.displayName = "Mermaid.Caption";

/** 헤드리스 부위 status */
const MermaidStatus = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MermaidStatus({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Status), { "role": "status", ...props, ref, className: cx("cherrie-mermaid__status", className) }, children);
});
MermaidStatus.displayName = "Mermaid.Status";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Mermaid = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(view, zoom)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { view?: "diagram" | "source" | undefined; zoom?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Mermaid",
  Root: MermaidRoot,
  Head: MermaidHead,
  Title: MermaidTitle,
  TabList: MermaidTabList,
  Tab: MermaidTab,
  Tools: MermaidTools,
  ZoomOut: MermaidZoomOut,
  ZoomLabel: MermaidZoomLabel,
  ZoomIn: MermaidZoomIn,
  Fit: MermaidFit,
  Copy: MermaidCopy,
  Body: MermaidBody,
  Viewport: MermaidViewport,
  Stage: MermaidStage,
  Source: MermaidSource,
  Caption: MermaidCaption,
  Status: MermaidStatus,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Mermaid.Root>) 대신 이 이름을 가져다 쓴다
export { MermaidRoot, MermaidHead, MermaidTitle, MermaidTabList, MermaidTab, MermaidTools, MermaidZoomOut, MermaidZoomLabel, MermaidZoomIn, MermaidFit, MermaidCopy, MermaidBody, MermaidViewport, MermaidStage, MermaidSource, MermaidCaption, MermaidStatus };
