/* 생성물 — 고치지 않는다. 원천: src/partmap/copy.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { copy as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "CopyButton" });

/** 헤드리스 부위 icon. 헤드리스가 만드는 아이콘 자리(복사·체크) */
const CopyButtonIcon = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CopyButtonIcon({ className, children, ...props }, ref) {
  return h(H.Icon, { ...props, ref, className: cx("cherrie-copy__icon", className) }, children);
});
CopyButtonIcon.displayName = "CopyButton.Icon";

/** 헤드리스 부위 bubble. 헤드리스가 만드는 말풍선 */
const CopyButtonBubble = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CopyButtonBubble({ className, children, ...props }, ref) {
  return h(H.Bubble, { ...props, ref, className: cx("cherrie-copy__bubble", className) }, children);
});
CopyButtonBubble.displayName = "CopyButton.Bubble";

/** 헤드리스 부위 live. 헤드리스가 만드는 알림 칸 */
const CopyButtonLive = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CopyButtonLive({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
CopyButtonLive.displayName = "CopyButton.Live";

/** 디자인만의 부위(span). 이름과 단추를 한 덩어리로 묶는 상자 */
const CopyButtonText = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CopyButtonText({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-copy-text", className) }, children);
});
CopyButtonText.displayName = "CopyButton.Text";

/** 헤드리스 부위 target. 복사할 글자. 모양은 Code 를 작성자가 고른다 */
const CopyButtonTarget = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CopyButtonTarget({ className, children, ...props }, ref) {
  return h(H.Target, { ...props, ref, className: cx(className) }, children);
});
CopyButtonTarget.displayName = "CopyButton.Target";

/** 헤드리스 부위 root. 모양은 Button(ghost·icon·xs)을 작성자가 고른다 */
const CopyButtonButton = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CopyButtonButton({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Root, { "type": "button", ...props, ref, className: cx("cherrie-copy", className) }, h(CopyButtonIcon), children), h(CopyButtonBubble), h(CopyButtonLive));
});
CopyButtonButton.displayName = "CopyButton.Button";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(copy, targetText, label, ownText, type, copied)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function CopyButton(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Icon, Bubble, Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(CopyButton, {
  Text: CopyButtonText,
  Target: CopyButtonTarget,
  Button: CopyButtonButton,
  useApi: H.useApi,
  Headless: H
});
