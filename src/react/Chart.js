/* 생성물 — 고치지 않는다. 원천: src/partmap/chart.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { chart as spec } from "../headless/core/chart.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/chart.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "chart": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ChartSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Chart" });

/** 헤드리스 부위 root. 축·막대·선·툴팁·표는 디자인 층(그리기)이 그린다. 헤드리스는 범례 켜고 끄기와 키보드로 값 훑기만 한다. 무늬 채움(cherrie-chart--texture)도 그리기가 붙인다 */
const ChartRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "spark" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartRoot({ className, children, variant, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-chart", {"spark":"cherrie-chart--spark"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
ChartRoot.displayName = "Chart.Root";

/** 디자인만의 부위(div) */
const ChartHead = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartHead({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__head", className) }, children);
});
ChartHead.displayName = "Chart.Head";

/** 디자인만의 부위(div) */
const ChartTitles = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartTitles({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__titles", className) }, children);
});
ChartTitles.displayName = "Chart.Titles";

/** 디자인만의 부위(div) */
const ChartTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartTitle({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__title", className) }, children);
});
ChartTitle.displayName = "Chart.Title";

/** 디자인만의 부위(div) */
const ChartSubtitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartSubtitle({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__subtitle", className) }, children);
});
ChartSubtitle.displayName = "Chart.Subtitle";

/** 디자인만의 부위(div) */
const ChartLegend = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartLegend({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), "role": "group", ...props, ref, className: cx("cherrie-chart__legend", className) }, children);
});
ChartLegend.displayName = "Chart.Legend";

/** 헤드리스 부위 legend-item. data-key 에 계열 이름을 단다. 누르면 켜고 끄고, Shift 와 함께면 그 계열만 남긴다. 마지막 하나는 끄지 않는다(aria-disabled) */
const ChartLegendItem = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartLegendItem({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.LegendItem), { "type": "button", ...props, ref, className: cx("cherrie-chart__legend-item", className) }, children);
});
ChartLegendItem.displayName = "Chart.LegendItem";

/** 디자인만의 부위(span). 계열 색 견본. aria-hidden */
const ChartKey = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "line" | "rect" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartKey({ as, className, children, variant, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__key", {"line":"cherrie-chart__key--line","rect":"cherrie-chart__key--rect"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
ChartKey.displayName = "Chart.Key";

/** 디자인만의 부위(span) */
const ChartLegendLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartLegendLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__legend-label", className) }, children);
});
ChartLegendLabel.displayName = "Chart.LegendLabel";

/** 헤드리스 부위 plot. 그림 칸. data-count 에 훑을 수 있는 점 수를 단다(훑기를 끈 차트는 0). 이 칸에서 ←→↑↓·Home·End 로 값을 훑고 Esc 로 푼다 */
const ChartPlot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartPlot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Plot), { "tabIndex": 0, "role": "group", ...props, ref, className: cx("cherrie-chart__plot", className) }, children);
});
ChartPlot.displayName = "Chart.Plot";

/** 디자인만의 부위(div). 툴팁. aria-hidden. 낭독은 알림 칸이 맡는다 */
const ChartTip = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartTip({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__tip", className) }, children);
});
ChartTip.displayName = "Chart.Tip";

/** 디자인만의 부위(div). 표 보기 */
const ChartTable = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChartTable({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chart__table", className) }, children);
});
ChartTable.displayName = "Chart.Table";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Chart = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Chart",
  Root: ChartRoot,
  Head: ChartHead,
  Titles: ChartTitles,
  Title: ChartTitle,
  Subtitle: ChartSubtitle,
  Legend: ChartLegend,
  LegendItem: ChartLegendItem,
  Key: ChartKey,
  LegendLabel: ChartLegendLabel,
  Plot: ChartPlot,
  Tip: ChartTip,
  Table: ChartTable,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Chart.Root>) 대신 이 이름을 가져다 쓴다
export { ChartRoot, ChartHead, ChartTitles, ChartTitle, ChartSubtitle, ChartLegend, ChartLegendItem, ChartKey, ChartLegendLabel, ChartPlot, ChartTip, ChartTable };
