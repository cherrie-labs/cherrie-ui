/* 생성물 — 고치지 않는다. 원천: src/partmap/upload.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { upload as spec } from "../headless/core/upload.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/upload.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "upload": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "drop" | "input" | "list" | "row">} */ (spec), { decorate: describe, displayName: "Upload" });

/** 헤드리스 부위 root */
const UploadRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-upload", className) }, children);
});
UploadRoot.displayName = "Upload.Root";

/** 헤드리스 부위 drop */
const UploadDropzone = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadDropzone({ className, children, ...props }, ref) {
  return h(H.Drop, { ...props, ref, className: cx("cherrie-upload__drop", className) }, children);
});
UploadDropzone.displayName = "Upload.Dropzone";

/** 헤드리스 부위 input. 숨긴 파일 칸. 키보드 초점을 받는다(display: none 으로 숨기지 않는다) */
const UploadInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadInput({ className, children, ...props }, ref) {
  return h(H.Input, { "type": "file", ...props, ref, className: cx("cherrie-upload__input", className) }, children);
});
UploadInput.displayName = "Upload.Input";

/** 디자인만의 부위(svg). 놓는 자리의 아이콘. 아이콘 그림(svg)을 as 로 준다. 클래스는 그림의 cherrie-icon 뒤에 붙는다 */
const UploadIcon = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadIcon({ as, className, children, ...props }, ref) {
  return h(as || "svg", { ...((as || "svg") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-upload__icon", className) }, children);
});
UploadIcon.displayName = "Upload.Icon";

/** 디자인만의 부위(span) */
const UploadTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-upload__title", className) }, children);
});
UploadTitle.displayName = "Upload.Title";

/** 디자인만의 부위(span) */
const UploadHint = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadHint({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-upload__hint", className) }, children);
});
UploadHint.displayName = "Upload.Hint";

/** 헤드리스 부위 list. 행은 헤드리스가 그린다 */
const UploadList = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadList({ className, children, ...props }, ref) {
  return h(H.List, { "aria-live": "polite", ...props, ref, className: cx("cherrie-upload__list", className) }, children);
});
UploadList.displayName = "Upload.List";

/** 헤드리스 부위 row. 마크업에 처음부터 둔 행. 헤드리스가 처음 상태(이름·크기·진행·오류)로 읽은 뒤 다시 그린다 */
const UploadRow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function UploadRow({ className, children, ...props }, ref) {
  return h(H.Row, { ...props, ref, className: cx("cherrie-upload__item", className) }, children);
});
UploadRow.displayName = "Upload.Row";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ progress(...args: unknown[]): unknown; fail(...args: unknown[]): unknown; remove(...args: unknown[]): unknown; rows(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Upload = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(required, disabled, maxSize, errorMissing)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { required?: boolean; disabled?: boolean; maxSize?: number; errorMissing?: string }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Upload",
  Root: UploadRoot,
  Dropzone: UploadDropzone,
  Input: UploadInput,
  Icon: UploadIcon,
  Title: UploadTitle,
  Hint: UploadHint,
  List: UploadList,
  Row: UploadRow,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
