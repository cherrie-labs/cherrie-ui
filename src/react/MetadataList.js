/* 생성물 — 고치지 않는다. 원천: src/partmap/metadata-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { metadataList as spec } from "../headless/core/metadata-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/metadata-list.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "metadata-list": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").MetadataListSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "MetadataList" });

/** 헤드리스 부위 live. 목록 바로 뒤에 헤드리스가 만드는 알림 칸 */
const MetadataListLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
MetadataListLive.displayName = "MetadataList.Live";

/** 헤드리스 부위 root */
const MetadataListRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { orientation?: "horizontal" | undefined, columns?: "2" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListRoot({ className, children, orientation, columns, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-metadata", {"horizontal":"cherrie-metadata--horizontal"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], {"2":"cherrie-metadata--columns"}[/** @type {NonNullable<typeof columns>} */ (columns)], className) }, children), h(MetadataListLive));
});
MetadataListRoot.displayName = "MetadataList.Root";

/** 디자인만의 부위(div) */
const MetadataListItem = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListItem({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-metadata__item", className) }, children);
});
MetadataListItem.displayName = "MetadataList.Item";

/** 디자인만의 부위(dt) */
const MetadataListKey = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListKey({ as, className, children, ...props }, ref) {
  return h(as || "dt", { ...((as || "dt") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx(className) }, children);
});
MetadataListKey.displayName = "MetadataList.Key";

/** 디자인만의 부위(dd) */
const MetadataListDetail = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListDetail({ as, className, children, ...props }, ref) {
  return h(as || "dd", { ...((as || "dd") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx(className) }, children);
});
MetadataListDetail.displayName = "MetadataList.Detail";

/** 디자인만의 부위(span) */
const MetadataListValue = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListValue({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-metadata__value", className) }, children);
});
MetadataListValue.displayName = "MetadataList.Value";

/** 디자인만의 부위(span). 값이 없을 때 쓰는 자리 글자(—). aria-label 에 「없음」을 단다 */
const MetadataListEmpty = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListEmpty({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-metadata__empty", className) }, children);
});
MetadataListEmpty.displayName = "MetadataList.Empty";

/** 헤드리스 부위 copy. data-copy 에 복사할 값, aria-label 에 이름(「주문 번호 복사」). 안의 아이콘은 헤드리스가 copy·check 로 갈아 끼운다 */
const MetadataListCopy = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MetadataListCopy({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Copy), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-metadata__copy", className) }, children);
});
MetadataListCopy.displayName = "MetadataList.Copy";

// 만들어 넣는 부위(Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const MetadataList = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "MetadataList",
  Root: MetadataListRoot,
  Item: MetadataListItem,
  Key: MetadataListKey,
  Detail: MetadataListDetail,
  Value: MetadataListValue,
  Empty: MetadataListEmpty,
  Copy: MetadataListCopy,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<MetadataList.Root>) 대신 이 이름을 가져다 쓴다
export { MetadataListRoot, MetadataListItem, MetadataListKey, MetadataListDetail, MetadataListValue, MetadataListEmpty, MetadataListCopy };
