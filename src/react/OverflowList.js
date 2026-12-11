/* 생성물 — 고치지 않는다. 원천: src/partmap/overflow-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { overflowList as spec } from "../headless/core/overflow-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/overflow-list.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "overflow-list": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").OverflowListSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "OverflowList" });

/** 헤드리스 부위 measure. 헤드리스가 만드는 숨은 측정 상자(aria-hidden, 화면 밖) */
const OverflowListMeasure = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function OverflowListMeasure({ className, children, ...props }, ref) {
  return h(H.Measure, { ...props, ref, className: cx("cherrie-overflow__measure", className) }, children, h(OverflowListGauge));
});
OverflowListMeasure.displayName = "OverflowList.Measure";

/** 헤드리스 부위 gauge. 헤드리스가 만드는 측정 단추. 「+N」 단추와 같은 클래스에 글자 「+전체 개수」를 고정해 그 자리 폭을 잰다 */
const OverflowListGauge = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["button"]>} ref
 */ function OverflowListGauge({ className, children, ...props }, ref) {
  return h(H.Gauge, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-overflow__more", className) }, children);
});
OverflowListGauge.displayName = "OverflowList.Gauge";

/** 헤드리스 부위 root. data-max 로 줄에 두는 최대 개수를 준다(React 는 공급자의 max prop) */
const OverflowListRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function OverflowListRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-overflow", className) }, children, h(OverflowListMeasure));
});
OverflowListRoot.displayName = "OverflowList.Root";

/** 헤드리스 부위 track */
const OverflowListTrack = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function OverflowListTrack({ className, children, ...props }, ref) {
  return h(H.Track, { ...props, ref, className: cx("cherrie-overflow__track", className) }, children);
});
OverflowListTrack.displayName = "OverflowList.Track";

/** 헤드리스 부위 item. 바닐라는 원본 항목을 줄과 상자로 옮긴다. React 는 onCountChange 로 받은 개수만큼 Track 에, 나머지는 PanelList 에 그린다 */
const OverflowListItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["span"]>} ref
 */ function OverflowListItem({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-overflow__item", className) }, children);
});
OverflowListItem.displayName = "OverflowList.Item";

/** 헤드리스 부위 more. 「+N」 단추. 글자와 이름은 코어가 채운다 */
const OverflowListMore = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OverflowListMore({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.More), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-overflow__more", className) }, children);
});
OverflowListMore.displayName = "OverflowList.More";

/** 헤드리스 부위 panel */
const OverflowListPanel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OverflowListPanel({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Panel), { "popover": "auto", ...props, ref, className: cx("cherrie-popover", "cherrie-overflow__panel", className) }, children);
});
OverflowListPanel.displayName = "OverflowList.Panel";

/** 헤드리스 부위 list */
const OverflowListPanelList = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function OverflowListPanelList({ className, children, ...props }, ref) {
  return h(H.List, { ...props, ref, className: cx("cherrie-overflow__panel-list", className) }, children);
});
OverflowListPanelList.displayName = "OverflowList.PanelList";

// 만들어 넣는 부위(Measure, Gauge)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const OverflowList = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(max)·제어 값(count)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { max?: string; count?: number | null; defaultCount?: number | null; onCountChange?: (count: number) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "OverflowList",
  Root: OverflowListRoot,
  Track: OverflowListTrack,
  Item: OverflowListItem,
  More: OverflowListMore,
  Panel: OverflowListPanel,
  PanelList: OverflowListPanelList,
  useApi: H.useApi,
  Headless: H
});
