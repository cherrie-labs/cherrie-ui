/* 생성물 — 고치지 않는다. 원천: src/partmap/metadata-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { metadataList as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "MetadataList" });

/** 헤드리스 부위 live. 목록 바로 뒤에 헤드리스가 만드는 알림 칸 */
const MetadataListLive = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListLive({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
MetadataListLive.displayName = "MetadataList.Live";

/** 헤드리스 부위 root */
const MetadataListRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { orientation?: "horizontal", columns?: "2" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListRoot({ className, children, orientation, columns, ...props }, ref) {
  return h(React.Fragment, null, h(H.Root, { ...props, ref, className: cx("cherrie-metadata", {"horizontal":"cherrie-metadata--horizontal"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], {"2":"cherrie-metadata--columns"}[/** @type {NonNullable<typeof columns>} */ (columns)], className) }, children), h(MetadataListLive));
});
MetadataListRoot.displayName = "MetadataList.Root";

/** 디자인만의 부위(div) */
const MetadataListItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListItem({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-metadata__item", className) }, children);
});
MetadataListItem.displayName = "MetadataList.Item";

/** 디자인만의 부위(dt) */
const MetadataListKey = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListKey({ as, className, children, ...props }, ref) {
  return h(as || "dt", { ...((as || "dt") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx(className) }, children);
});
MetadataListKey.displayName = "MetadataList.Key";

/** 디자인만의 부위(dd) */
const MetadataListDetail = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListDetail({ as, className, children, ...props }, ref) {
  return h(as || "dd", { ...((as || "dd") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx(className) }, children);
});
MetadataListDetail.displayName = "MetadataList.Detail";

/** 디자인만의 부위(span) */
const MetadataListValue = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListValue({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-metadata__value", className) }, children);
});
MetadataListValue.displayName = "MetadataList.Value";

/** 디자인만의 부위(span). 값이 없을 때 쓰는 자리 글자(—). aria-label 에 「없음」을 단다 */
const MetadataListEmpty = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListEmpty({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-metadata__empty", className) }, children);
});
MetadataListEmpty.displayName = "MetadataList.Empty";

/** 헤드리스 부위 copy. data-copy 에 복사할 값, aria-label 에 이름(「주문 번호 복사」). 안의 아이콘은 헤드리스가 copy·check 로 갈아 끼운다 */
const MetadataListCopy = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MetadataListCopy({ className, children, ...props }, ref) {
  return h(H.Copy, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-metadata__copy", className) }, children);
});
MetadataListCopy.displayName = "MetadataList.Copy";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function MetadataList(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(MetadataList, {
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
