/* 생성물 — 고치지 않는다. 원천: src/partmap/code-block.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { codeBlock as spec } from "../headless/core/code-block.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/code-block.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "code-block": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").CodeBlockSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "CodeBlock" });

/** 헤드리스 부위 root. 줄 나누기·칠하기·머리줄·펼칠 만큼 긴지 재기는 디자인 층(그리기)이 맡는다. 헤드리스는 복사와 펼치기만 한다 */
const CodeBlockRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { numbered?: boolean | undefined, wrapLines?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockRoot({ className, children, numbered, wrapLines, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "as": "figure", ...props, ref, className: cx("cherrie-code-block", numbered && "cherrie-code-block--numbered", wrapLines && "cherrie-code-block--wrap", className) }, children);
});
CodeBlockRoot.displayName = "CodeBlock.Root";

/** 디자인만의 부위(figcaption) */
const CodeBlockHead = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockHead({ as, className, children, ...props }, ref) {
  return h(as || "figcaption", { ...((as || "figcaption") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__head", className) }, children);
});
CodeBlockHead.displayName = "CodeBlock.Head";

/** 디자인만의 부위(span) */
const CodeBlockFile = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockFile({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__file", className) }, children);
});
CodeBlockFile.displayName = "CodeBlock.File";

/** 디자인만의 부위(span) */
const CodeBlockLang = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockLang({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__lang", className) }, children);
});
CodeBlockLang.displayName = "CodeBlock.Lang";

/** 헤드리스 부위 copy */
const CodeBlockCopy = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockCopy({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Copy), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", "cherrie-code-block__copy", className) }, children);
});
CodeBlockCopy.displayName = "CodeBlock.Copy";

/** 디자인만의 부위(span) */
const CodeBlockCopyIcon = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockCopyIcon({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__copy-icon", className) }, children);
});
CodeBlockCopyIcon.displayName = "CodeBlock.CopyIcon";

/** 헤드리스 부위 copy-label. 「복사」·「복사했습니다」·「선택했습니다」. 글자는 헤드리스가 쓴다 */
const CodeBlockCopyLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockCopyLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.CopyLabel), { ...props, ref, className: cx("cherrie-code-block__copy-label", className) }, children);
});
CodeBlockCopyLabel.displayName = "CodeBlock.CopyLabel";

/** 디자인만의 부위(div) */
const CodeBlockBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockBody({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__body", className) }, children);
});
CodeBlockBody.displayName = "CodeBlock.Body";

/** 헤드리스 부위 code. pre. 복사는 이 칸의 줄마다 글자를 줄바꿈으로 이어 쓴다(빈 줄도 남는다) */
const CodeBlockCode = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockCode({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Code), { ...props, ref, className: cx(className) }, children);
});
CodeBlockCode.displayName = "CodeBlock.Code";

/** 디자인만의 부위(span). 줄 하나. data-diff(add·del·ctx·hunk)·data-hl(강조). 줄 나누기는 src/design/code-lines.js */
const CodeBlockLine = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockLine({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__line", className) }, children);
});
CodeBlockLine.displayName = "CodeBlock.Line";

/** 디자인만의 부위(span). diff 줄 앞 기호(+·-). aria-hidden */
const CodeBlockSign = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockSign({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__sign", className) }, children);
});
CodeBlockSign.displayName = "CodeBlock.Sign";

/** 헤드리스 부위 status */
const CodeBlockStatus = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockStatus({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Status), { "role": "status", ...props, ref, className: cx("cherrie-code-block__status", className) }, children);
});
CodeBlockStatus.displayName = "CodeBlock.Status";

/** 디자인만의 부위(div) */
const CodeBlockMore = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockMore({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-code-block__more", className) }, children);
});
CodeBlockMore.displayName = "CodeBlock.More";

/** 헤드리스 부위 expand */
const CodeBlockExpand = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockExpand({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Expand), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
});
CodeBlockExpand.displayName = "CodeBlock.Expand";

/** 헤드리스 부위 expand-label. 「펼치기」·「접기」. 글자는 헤드리스가 쓴다 */
const CodeBlockExpandLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CodeBlockExpandLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.ExpandLabel), { ...props, ref, className: cx(className) }, children);
});
CodeBlockExpandLabel.displayName = "CodeBlock.ExpandLabel";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const CodeBlock = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(collapsible)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { collapsible?: boolean | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "CodeBlock",
  Root: CodeBlockRoot,
  Head: CodeBlockHead,
  File: CodeBlockFile,
  Lang: CodeBlockLang,
  Copy: CodeBlockCopy,
  CopyIcon: CodeBlockCopyIcon,
  CopyLabel: CodeBlockCopyLabel,
  Body: CodeBlockBody,
  Code: CodeBlockCode,
  Line: CodeBlockLine,
  Sign: CodeBlockSign,
  Status: CodeBlockStatus,
  More: CodeBlockMore,
  Expand: CodeBlockExpand,
  ExpandLabel: CodeBlockExpandLabel,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<CodeBlock.Root>) 대신 이 이름을 가져다 쓴다
export { CodeBlockRoot, CodeBlockHead, CodeBlockFile, CodeBlockLang, CodeBlockCopy, CodeBlockCopyIcon, CodeBlockCopyLabel, CodeBlockBody, CodeBlockCode, CodeBlockLine, CodeBlockSign, CodeBlockStatus, CodeBlockMore, CodeBlockExpand, CodeBlockExpandLabel };
