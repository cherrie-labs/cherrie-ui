/* 생성물 — 고치지 않는다. 원천: src/react/CommandPalette.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { commandPalette as spec } from "../headless/core/command-palette.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/command-palette.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "command-palette": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "opener" | "closer" | "panel" | "input" | "list" | "crumb" | "empty" | "emptyTitle" | "emptyText" | "status">} */
  spec,
  { decorate: describe, displayName: "CommandPalette" }
);
const CommandPaletteEmptyTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteEmptyTitle2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.EmptyTitle, { ...props, ref, className: cx("cherrie-empty__title", className) }, children), h(CommandPaletteEmptyText));
  }
);
CommandPaletteEmptyTitle.displayName = "CommandPalette.EmptyTitle";
const CommandPaletteEmptyText = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteEmptyText2({ className, children, ...props }, ref) {
    return h(H.EmptyText, { ...props, ref, className: cx("cherrie-empty__text", className) }, children);
  }
);
CommandPaletteEmptyText.displayName = "CommandPalette.EmptyText";
const CommandPaletteStatus = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteStatus2({ className, children, ...props }, ref) {
    return h(H.Status, { ...props, ref, className: cx("cherrie-command-palette__status", className) }, children);
  }
);
CommandPaletteStatus.displayName = "CommandPalette.Status";
const CommandPaletteTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteTrigger2({ className, children, ...props }, ref) {
    return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
CommandPaletteTrigger.displayName = "CommandPalette.Trigger";
const CommandPaletteOverlay = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteOverlay2({ className, children, ...props }, ref) {
    return h(H.Root, { "aria-label": "명령 팔레트", ...props, ref, className: cx("cherrie-command-palette", className) }, children);
  }
);
CommandPaletteOverlay.displayName = "CommandPalette.Overlay";
const CommandPaletteContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteContent2({ className, children, ...props }, ref) {
    return h(H.Panel, { ...props, ref, className: cx("cherrie-command-palette__panel", className) }, children, h(CommandPaletteStatus));
  }
);
CommandPaletteContent.displayName = "CommandPalette.Content";
const CommandPaletteSearch = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteSearch2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-command-palette__search", className) }, children);
  }
);
CommandPaletteSearch.displayName = "CommandPalette.Search";
const CommandPaletteCrumb = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteCrumb2({ className, children, ...props }, ref) {
    return h(H.Crumb, { "hidden": true, ...props, ref, className: cx("cherrie-command-palette__crumb", className) }, children);
  }
);
CommandPaletteCrumb.displayName = "CommandPalette.Crumb";
const CommandPaletteInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteInput2({ className, children, ...props }, ref) {
    return h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-command-palette__input", className) }, children);
  }
);
CommandPaletteInput.displayName = "CommandPalette.Input";
const CommandPaletteList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteList2({ className, children, ...props }, ref) {
    return h(H.List, { ...props, ref, className: cx("cherrie-command-palette__list", className) }, children);
  }
);
CommandPaletteList.displayName = "CommandPalette.List";
const CommandPaletteEmpty = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteEmpty2({ className, children, ...props }, ref) {
    return h(H.Empty, { "hidden": true, ...props, ref, className: cx("cherrie-command-palette__empty", "cherrie-empty", className) }, h(CommandPaletteEmptyTitle), children);
  }
);
CommandPaletteEmpty.displayName = "CommandPalette.Empty";
const CommandPaletteEmptyActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteEmptyActions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-empty__actions", className) }, children);
  }
);
CommandPaletteEmptyActions.displayName = "CommandPalette.EmptyActions";
const CommandPaletteFooter = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteFooter2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-command-palette__foot", className) }, children);
  }
);
CommandPaletteFooter.displayName = "CommandPalette.Footer";
const CommandPaletteClose = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CommandPaletteClose2({ className, children, ...props }, ref) {
    return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
CommandPaletteClose.displayName = "CommandPalette.Close";
export const CommandPalette = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(variant, open, listId, placeholder, emptyTitle, emptyText, shortcut)·제어 값(open)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { variant?: string; listId?: string; placeholder?: string; emptyTitle?: string; emptyText?: string; shortcut?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
  * @returns {React.ReactElement}
  */
  function CommandPalette2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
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
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
