/* 생성물 — 고치지 않는다. 원천: src/partmap/upload.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { upload as spec } from "../headless/core/upload.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/upload.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "upload": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").UploadSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Upload" });

/** 헤드리스 부위 root */
const UploadRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-upload", className) }, children);
});
UploadRoot.displayName = "Upload.Root";

/** 헤드리스 부위 drop */
const UploadDropzone = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadDropzone({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Drop), { ...props, ref, className: cx("cherrie-upload__drop", className) }, children);
});
UploadDropzone.displayName = "Upload.Dropzone";

/** 헤드리스 부위 input. 숨긴 파일 칸. 키보드 초점을 받는다(display: none 으로 숨기지 않는다) */
const UploadInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Input), { "type": "file", ...props, ref, className: cx("cherrie-upload__input", className) }, children);
});
UploadInput.displayName = "Upload.Input";

/** 디자인만의 부위(svg). 놓는 자리의 아이콘. 아이콘 그림(svg)을 as 로 준다. 클래스는 그림의 cherrie-icon 뒤에 붙는다 */
const UploadIcon = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadIcon({ as, className, children, ...props }, ref) {
  return h(as || "svg", { ...((as || "svg") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-upload__icon", className) }, children);
});
UploadIcon.displayName = "Upload.Icon";

/** 디자인만의 부위(span) */
const UploadTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-upload__title", className) }, children);
});
UploadTitle.displayName = "Upload.Title";

/** 디자인만의 부위(span) */
const UploadHint = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadHint({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-upload__hint", className) }, children);
});
UploadHint.displayName = "Upload.Hint";

/** 헤드리스 부위 list. 행은 헤드리스가 그린다 */
const UploadList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.List), { "aria-live": "polite", ...props, ref, className: cx("cherrie-upload__list", className) }, children);
});
UploadList.displayName = "Upload.List";

/** 헤드리스 부위 row. 마크업에 처음부터 둔 행. 헤드리스가 처음 상태(이름·크기·진행·오류)로 읽은 뒤 다시 그린다 */
const UploadRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function UploadRow({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Row), { ...props, ref, className: cx("cherrie-upload__item", className) }, children);
});
UploadRow.displayName = "Upload.Row";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Upload = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(required, disabled, maxSize, errorMissing)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { required?: boolean | undefined; disabled?: boolean | undefined; maxSize?: number | undefined; errorMissing?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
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
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Upload.Root>) 대신 이 이름을 가져다 쓴다
export { UploadRoot, UploadDropzone, UploadInput, UploadIcon, UploadTitle, UploadHint, UploadList, UploadRow };
