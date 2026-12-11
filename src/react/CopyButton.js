/* 생성물 — 고치지 않는다. 원천: src/partmap/copy.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { copyButton as spec } from "../headless/core/copy-button.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/copy.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "copy": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").CopySpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "CopyButton" });

/** 헤드리스 부위 icon. 헤드리스가 만드는 아이콘 자리(복사·체크) */
const CopyButtonIcon = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CopyButtonIcon({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Icon), { ...props, ref, className: cx("cherrie-copy__icon", className) }, children);
});
CopyButtonIcon.displayName = "CopyButton.Icon";

/** 헤드리스 부위 bubble. 헤드리스가 만드는 말풍선 */
const CopyButtonBubble = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CopyButtonBubble({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Bubble), { ...props, ref, className: cx("cherrie-copy__bubble", className) }, children);
});
CopyButtonBubble.displayName = "CopyButton.Bubble";

/** 헤드리스 부위 live. 헤드리스가 만드는 알림 칸 */
const CopyButtonLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CopyButtonLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
CopyButtonLive.displayName = "CopyButton.Live";

/** 디자인만의 부위(span). 이름과 단추를 한 덩어리로 묶는 상자 */
const CopyButtonText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CopyButtonText({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-copy-text", className) }, children);
});
CopyButtonText.displayName = "CopyButton.Text";

/** 헤드리스 부위 target. 복사할 글자. 모양은 Code 를 작성자가 고른다 */
const CopyButtonTarget = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CopyButtonTarget({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Target), { ...props, ref, className: cx(className) }, children);
});
CopyButtonTarget.displayName = "CopyButton.Target";

/** 헤드리스 부위 root. 모양은 Button(ghost·icon·xs)을 작성자가 고른다 */
const CopyButtonButton = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CopyButtonButton({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Root), { "type": "button", ...props, ref, className: cx("cherrie-copy", className) }, h(CopyButtonIcon), children), h(CopyButtonBubble), h(CopyButtonLive));
});
CopyButtonButton.displayName = "CopyButton.Button";

// 만들어 넣는 부위(Icon, Bubble, Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const CopyButton = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(copy, targetText, label, ownText, type, copied)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { copy?: string | undefined; targetText?: string | undefined; label?: string | undefined; ownText?: string | undefined; type?: string | undefined; copied?: boolean | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "CopyButton",
  Text: CopyButtonText,
  Target: CopyButtonTarget,
  Button: CopyButtonButton,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<CopyButton.Text>) 대신 이 이름을 가져다 쓴다
export { CopyButtonText, CopyButtonTarget, CopyButtonButton };
