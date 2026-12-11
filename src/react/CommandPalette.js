/* 생성물 — 고치지 않는다. 원천: src/partmap/command-palette.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { commandPalette as spec } from "../headless/core/command-palette.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/command-palette.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "command-palette": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").CommandPaletteSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "CommandPalette" });

/** 헤드리스 부위 emptyTitle. 헤드리스가 만드는 빈 상태 제목. 루트의 data-empty-title 이 틀이다({q} 는 검색어) */
const CommandPaletteEmptyTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteEmptyTitle({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.EmptyTitle), { ...props, ref, className: cx("cherrie-empty__title", className) }, children), h(CommandPaletteEmptyText));
});
CommandPaletteEmptyTitle.displayName = "CommandPalette.EmptyTitle";

/** 헤드리스 부위 emptyText. 헤드리스가 만드는 빈 상태 설명. 루트의 data-empty-text 가 틀이다 */
const CommandPaletteEmptyText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteEmptyText({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.EmptyText), { ...props, ref, className: cx("cherrie-empty__text", className) }, children);
});
CommandPaletteEmptyText.displayName = "CommandPalette.EmptyText";

/** 헤드리스 부위 status. 결과 수를 읽어 주는 알림 칸. 없으면 헤드리스가 만든다 */
const CommandPaletteStatus = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteStatus({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Status), { ...props, ref, className: cx("cherrie-command-palette__status", className) }, children);
});
CommandPaletteStatus.displayName = "CommandPalette.Status";

/** 헤드리스 부위 opener. 여는 단추. 모양은 Button 을 작성자가 고른다. ⌘K / Ctrl+K 로도 열린다 */
const CommandPaletteTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Opener), { "type": "button", ...props, ref, className: cx(className) }, children);
});
CommandPaletteTrigger.displayName = "CommandPalette.Trigger";

/** 헤드리스 부위 root */
const CommandPaletteOverlay = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteOverlay({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "aria-label": "명령 팔레트", ...props, ref, className: cx("cherrie-command-palette", className) }, children);
});
CommandPaletteOverlay.displayName = "CommandPalette.Overlay";

/** 헤드리스 부위 panel */
const CommandPaletteContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Panel), { ...props, ref, className: cx("cherrie-command-palette__panel", className) }, children, h(CommandPaletteStatus));
});
CommandPaletteContent.displayName = "CommandPalette.Content";

/** 디자인만의 부위(div). 검색 칸 줄. 앞에 돋보기 아이콘을 작성자가 둔다 */
const CommandPaletteSearch = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteSearch({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-command-palette__search", className) }, children);
});
CommandPaletteSearch.displayName = "CommandPalette.Search";

/** 헤드리스 부위 crumb */
const CommandPaletteCrumb = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteCrumb({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Crumb), { "hidden": true, ...props, ref, className: cx("cherrie-command-palette__crumb", className) }, children);
});
CommandPaletteCrumb.displayName = "CommandPalette.Crumb";

/** 헤드리스 부위 input. 맨 위 단계의 자리 글은 네이티브 placeholder 로 준다(단계 안에서는 코어가 「… 안에서 검색」으로 바꾸고, 맨 위로 오면 되돌린다) */
const CommandPaletteInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Input), { "type": "text", ...props, ref, className: cx("cherrie-command-palette__input", className) }, children);
});
CommandPaletteInput.displayName = "CommandPalette.Input";

/** 헤드리스 부위 list */
const CommandPaletteList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.List), { ...props, ref, className: cx("cherrie-command-palette__list", className) }, children);
});
CommandPaletteList.displayName = "CommandPalette.List";

/** 헤드리스 부위 empty */
const CommandPaletteEmpty = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteEmpty({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Empty), { "hidden": true, ...props, ref, className: cx("cherrie-command-palette__empty", "cherrie-empty", className) }, h(CommandPaletteEmptyTitle), children);
});
CommandPaletteEmpty.displayName = "CommandPalette.Empty";

/** 디자인만의 부위(div). 빈 상태 아래의 단추 자리(작성자가 둔다) */
const CommandPaletteEmptyActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteEmptyActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-empty__actions", className) }, children);
});
CommandPaletteEmptyActions.displayName = "CommandPalette.EmptyActions";

/** 디자인만의 부위(div) */
const CommandPaletteFooter = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteFooter({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-command-palette__foot", className) }, children);
});
CommandPaletteFooter.displayName = "CommandPalette.Footer";

/** 헤드리스 부위 closer */
const CommandPaletteClose = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CommandPaletteClose({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Closer), { "type": "button", ...props, ref, className: cx(className) }, children);
});
CommandPaletteClose.displayName = "CommandPalette.Close";

// 만들어 넣는 부위(EmptyTitle, EmptyText, Status)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const CommandPalette = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(variant, open, listId, placeholder, emptyTitle, emptyText, shortcut)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { variant?: string | undefined; listId?: string | undefined; placeholder?: string | undefined; emptyTitle?: string | undefined; emptyText?: string | undefined; shortcut?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "CommandPalette",
  Trigger: CommandPaletteTrigger,
  Overlay: CommandPaletteOverlay,
  Content: CommandPaletteContent,
  Search: CommandPaletteSearch,
  Crumb: CommandPaletteCrumb,
  Input: CommandPaletteInput,
  List: CommandPaletteList,
  Empty: CommandPaletteEmpty,
  EmptyActions: CommandPaletteEmptyActions,
  Footer: CommandPaletteFooter,
  Close: CommandPaletteClose,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<CommandPalette.Trigger>) 대신 이 이름을 가져다 쓴다
export { CommandPaletteTrigger, CommandPaletteOverlay, CommandPaletteContent, CommandPaletteSearch, CommandPaletteCrumb, CommandPaletteInput, CommandPaletteList, CommandPaletteEmpty, CommandPaletteEmptyActions, CommandPaletteFooter, CommandPaletteClose };
