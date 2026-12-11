/* 생성물 — 고치지 않는다. 원천: src/react/FilterBar.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { filterBar as spec } from "../headless/core/filter-bar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/filter-bar.js";
import { classes as bottomSheetClasses } from "../design/classes/bottom-sheet.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "filter-bar": classes, "bottom-sheet": bottomSheetClasses });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "search" | "group" | "toggle" | "sheet" | "reset">} */
  spec,
  { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "FilterBar" }
);
const FilterBarToggle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarToggle2({ className, children, ...props }, ref) {
    return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-filter-bar__sheet-toggle", className) }, children);
  }
);
FilterBarToggle.displayName = "FilterBar.Toggle";
const FilterBarSheet = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarSheet2({ className, children, ...props }, ref) {
    return h(H.Sheet, { ...props, ref, className: cx("cherrie-bottom-sheet", "cherrie-bottom-sheet--adaptive", "cherrie-filter-bar__sheet", className) }, children);
  }
);
FilterBarSheet.displayName = "FilterBar.Sheet";
const FilterBarRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { "role": "group", ...props, ref, className: cx("cherrie-filter-bar", className) }, h(H.Slot, { part: "toggle", rank: 1, render: FilterBarToggle }), children == null ? children : h(H.Scope, { ranks: { "toggle": 1 } }, children), h(FilterBarSheet));
  }
);
FilterBarRoot.displayName = "FilterBar.Root";
const FilterBarSearch = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarSearch2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.Search, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-filter-bar__search", className) }, children == null ? children : h(H.Scope, { ranks: { "toggle": 0 } }, children)), h(H.Slot, { part: "toggle", rank: 0, render: FilterBarToggle }));
  }
);
FilterBarSearch.displayName = "FilterBar.Search";
const FilterBarGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarGroup2({ className, children, ...props }, ref) {
    return h(H.Group, { "role": "group", ...props, ref, className: cx("cherrie-filter-bar__group", className) }, children);
  }
);
FilterBarGroup.displayName = "FilterBar.Group";
const FilterBarLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarLabel2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-filter-bar__label", className) }, children);
  }
);
FilterBarLabel.displayName = "FilterBar.Label";
const FilterBarSeparator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarSeparator2({ as, className, children, ...props }, ref) {
    return h(as || "hr", { ...(as || "hr") === "button" ? { "type": "button" } : {}, "aria-orientation": "vertical", ...props, ref, className: cx("cherrie-filter-bar__sep", className) }, children);
  }
);
FilterBarSeparator.displayName = "FilterBar.Separator";
const FilterBarActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarActions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-filter-bar__actions", className) }, children);
  }
);
FilterBarActions.displayName = "FilterBar.Actions";
const FilterBarActionLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarActionLabel2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-filter-bar__action-label", className) }, children);
  }
);
FilterBarActionLabel.displayName = "FilterBar.ActionLabel";
const FilterBarReset = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FilterBarReset2({ className, children, ...props }, ref) {
    return h(H.Reset, { ...props, ref, className: cx(className) }, children);
  }
);
FilterBarReset.displayName = "FilterBar.Reset";
export const FilterBar = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(sheet, sheetFound, sheetMade, sheetBody)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { sheet?: string; sheetFound?: boolean; sheetMade?: boolean; sheetBody?: string }} props
  * @returns {React.ReactElement}
  */
  function FilterBar2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: FilterBarRoot,
    Search: FilterBarSearch,
    Group: FilterBarGroup,
    Label: FilterBarLabel,
    Separator: FilterBarSeparator,
    Actions: FilterBarActions,
    ActionLabel: FilterBarActionLabel,
    Reset: FilterBarReset,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
