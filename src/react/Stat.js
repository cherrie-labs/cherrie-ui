/* 생성물 — 고치지 않는다. 원천: src/partmap/stat.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { stat as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Stat" });

/** 디자인만의 부위(div). 지표 묶음. 숫자 꼴은 data-format(exact·compact)으로 정한다 */
const StatGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "joined" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatGroup({ as, className, children, variant, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat-group", {"joined":"cherrie-stat-group--joined"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
StatGroup.displayName = "Stat.Group";

/** 디자인만의 부위(div) */
const StatItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { interactive?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatItem({ as, className, children, interactive, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat", interactive && "cherrie-stat--interactive", className) }, children);
});
StatItem.displayName = "Stat.Item";

/** 디자인만의 부위(div) */
const StatLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatLabel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__label", className) }, children);
});
StatLabel.displayName = "Stat.Label";

/** 디자인만의 부위(div) */
const StatValue = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatValue({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__value", className) }, children);
});
StatValue.displayName = "Stat.Value";

/** 헤드리스 부위 root. 큰 숫자. 헤드리스가 글자를 칸으로 나눠 다시 쓴다 */
const StatNumber = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatNumber({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-stat__number", className) }, children);
});
StatNumber.displayName = "Stat.Number";

/** 디자인만의 부위(span) */
const StatUnit = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatUnit({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__unit", className) }, children);
});
StatUnit.displayName = "Stat.Unit";

/** 디자인만의 부위(div) */
const StatDelta = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "danger" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatDelta({ as, className, children, tone, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__delta", {"success":"cherrie-stat__delta--success","danger":"cherrie-stat__delta--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
StatDelta.displayName = "Stat.Delta";

/** 디자인만의 부위(span) */
const StatVs = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatVs({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__vs", className) }, children);
});
StatVs.displayName = "Stat.Vs";

/** 디자인만의 부위(div). 스파크라인 자리. 안에 Chart(sparkline)를 둔다 */
const StatSpark = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function StatSpark({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stat__spark", className) }, children);
});
StatSpark.displayName = "Stat.Spark";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(text, format, decimals, locale)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Stat(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Stat, {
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
