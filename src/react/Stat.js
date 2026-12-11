/* 생성물 — 고치지 않는다. 원천: src/partmap/stat.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { stat as spec } from "../headless/core/stat.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/stat.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "stat": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").StatSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Stat" });

/** 디자인만의 부위(div). 지표 묶음. 숫자 꼴은 data-format(exact·compact)으로 정한다 */
const StatGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "joined" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatGroup({ as, className, children, variant, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat-group", {"joined":"cherrie-stat-group--joined"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
StatGroup.displayName = "Stat.Group";

/** 디자인만의 부위(div) */
const StatItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { interactive?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatItem({ as, className, children, interactive, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat", interactive && "cherrie-stat--interactive", className) }, children);
});
StatItem.displayName = "Stat.Item";

/** 디자인만의 부위(div) */
const StatLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatLabel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__label", className) }, children);
});
StatLabel.displayName = "Stat.Label";

/** 디자인만의 부위(div) */
const StatValue = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatValue({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__value", className) }, children);
});
StatValue.displayName = "Stat.Value";

/** 헤드리스 부위 root. 큰 숫자. 헤드리스가 글자를 칸으로 나눠 다시 쓴다 */
const StatNumber = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatNumber({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-stat__number", className) }, children);
});
StatNumber.displayName = "Stat.Number";

/** 디자인만의 부위(span) */
const StatUnit = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatUnit({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__unit", className) }, children);
});
StatUnit.displayName = "Stat.Unit";

/** 디자인만의 부위(div) */
const StatDelta = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "danger" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatDelta({ as, className, children, tone, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__delta", {"success":"cherrie-stat__delta--success","danger":"cherrie-stat__delta--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
StatDelta.displayName = "Stat.Delta";

/** 디자인만의 부위(span) */
const StatVs = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatVs({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__vs", className) }, children);
});
StatVs.displayName = "Stat.Vs";

/** 디자인만의 부위(div). 스파크라인 자리. 안에 Chart(sparkline)를 둔다 */
const StatSpark = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatSpark({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__spark", className) }, children);
});
StatSpark.displayName = "Stat.Spark";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Stat = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(text, format, decimals, locale)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { text?: string | undefined; format?: "exact" | "compact" | undefined; decimals?: string | undefined; locale?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Stat",
  Group: StatGroup,
  Item: StatItem,
  Label: StatLabel,
  Value: StatValue,
  Number: StatNumber,
  Unit: StatUnit,
  Delta: StatDelta,
  Vs: StatVs,
  Spark: StatSpark,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Stat.Group>) 대신 이 이름을 가져다 쓴다
export { StatGroup, StatItem, StatLabel, StatValue, StatNumber, StatUnit, StatDelta, StatVs, StatSpark };
