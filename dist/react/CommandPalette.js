/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CommandPalette.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { commandPalette as spec } from "../headless/core/command-palette.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/command-palette.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "command-palette": classes });
const H = createComponent(spec, { decorate: describe, displayName: "CommandPalette" });
const CommandPaletteEmptyTitle = forwardPart(function CommandPaletteEmptyTitle2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.EmptyTitle, { ...props, ref, className: cx("cherrie-empty__title", className) }, children), h(CommandPaletteEmptyText));
});
CommandPaletteEmptyTitle.displayName = "CommandPalette.EmptyTitle";
const CommandPaletteEmptyText = forwardPart(function CommandPaletteEmptyText2({ className, children, ...props }, ref) {
  return h(H.EmptyText, { ...props, ref, className: cx("cherrie-empty__text", className) }, children);
});
CommandPaletteEmptyText.displayName = "CommandPalette.EmptyText";
const CommandPaletteStatus = forwardPart(function CommandPaletteStatus2({ className, children, ...props }, ref) {
  return h(H.Status, { ...props, ref, className: cx("cherrie-command-palette__status", className) }, children);
});
CommandPaletteStatus.displayName = "CommandPalette.Status";
const CommandPaletteTrigger = forwardPart(function CommandPaletteTrigger2({ className, children, ...props }, ref) {
  return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
});
CommandPaletteTrigger.displayName = "CommandPalette.Trigger";
const CommandPaletteOverlay = forwardPart(function CommandPaletteOverlay2({ className, children, ...props }, ref) {
  return h(H.Root, { "aria-label": "명령 팔레트", ...props, ref, className: cx("cherrie-command-palette", className) }, children);
});
CommandPaletteOverlay.displayName = "CommandPalette.Overlay";
const CommandPaletteContent = forwardPart(function CommandPaletteContent2({ className, children, ...props }, ref) {
  return h(H.Panel, { ...props, ref, className: cx("cherrie-command-palette__panel", className) }, children, h(CommandPaletteStatus));
});
CommandPaletteContent.displayName = "CommandPalette.Content";
const CommandPaletteSearch = forwardPart(function CommandPaletteSearch2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-command-palette__search", className) }, children);
});
CommandPaletteSearch.displayName = "CommandPalette.Search";
const CommandPaletteCrumb = forwardPart(function CommandPaletteCrumb2({ className, children, ...props }, ref) {
  return h(H.Crumb, { "hidden": true, ...props, ref, className: cx("cherrie-command-palette__crumb", className) }, children);
});
CommandPaletteCrumb.displayName = "CommandPalette.Crumb";
const CommandPaletteInput = forwardPart(function CommandPaletteInput2({ className, children, ...props }, ref) {
  return h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-command-palette__input", className) }, children);
});
CommandPaletteInput.displayName = "CommandPalette.Input";
const CommandPaletteList = forwardPart(function CommandPaletteList2({ className, children, ...props }, ref) {
  return h(H.List, { ...props, ref, className: cx("cherrie-command-palette__list", className) }, children);
});
CommandPaletteList.displayName = "CommandPalette.List";
const CommandPaletteEmpty = forwardPart(function CommandPaletteEmpty2({ className, children, ...props }, ref) {
  return h(H.Empty, { "hidden": true, ...props, ref, className: cx("cherrie-command-palette__empty", "cherrie-empty", className) }, h(CommandPaletteEmptyTitle), children);
});
CommandPaletteEmpty.displayName = "CommandPalette.Empty";
const CommandPaletteEmptyActions = forwardPart(function CommandPaletteEmptyActions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-empty__actions", className) }, children);
});
CommandPaletteEmptyActions.displayName = "CommandPalette.EmptyActions";
const CommandPaletteFooter = forwardPart(function CommandPaletteFooter2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-command-palette__foot", className) }, children);
});
CommandPaletteFooter.displayName = "CommandPalette.Footer";
const CommandPaletteClose = forwardPart(function CommandPaletteClose2({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
CommandPaletteClose.displayName = "CommandPalette.Close";
export const CommandPalette = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "CommandPalette", Trigger: CommandPaletteTrigger, Overlay: CommandPaletteOverlay, Content: CommandPaletteContent, Search: CommandPaletteSearch, Crumb: CommandPaletteCrumb, Input: CommandPaletteInput, List: CommandPaletteList, Empty: CommandPaletteEmpty, EmptyActions: CommandPaletteEmptyActions, Footer: CommandPaletteFooter, Close: CommandPaletteClose, useApi: H.useApi, Headless: H });
export { CommandPaletteTrigger, CommandPaletteOverlay, CommandPaletteContent, CommandPaletteSearch, CommandPaletteCrumb, CommandPaletteInput, CommandPaletteList, CommandPaletteEmpty, CommandPaletteEmptyActions, CommandPaletteFooter, CommandPaletteClose };
