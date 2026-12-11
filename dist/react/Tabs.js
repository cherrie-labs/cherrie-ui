/* 생성물 — 고치지 않는다. 원천: src/react/Tabs.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { tabs as spec } from "../headless/core/tabs.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tabs.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tabs": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "list" | "tab" | "panel" | "indicator">} */
  spec,
  { decorate: describe, displayName: "Tabs" }
);
const TabsIndicator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TabsIndicator2({ className, children, ...props }, ref) {
    return h(H.Indicator, { ...props, ref, className: cx("cherrie-tabs__indicator", className) }, children);
  }
);
TabsIndicator.displayName = "Tabs.Indicator";
const TabsRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "segmented" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TabsRoot2({ className, children, variant, ...props }, ref) {
    return h(H.Root, { "as": "section", "data-variant": variant, ...props, ref, className: cx({ "segmented": "cherrie-tabs--segmented" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
TabsRoot.displayName = "Tabs.Root";
const TabsList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TabsList2({ className, children, ...props }, ref) {
    return h(H.List, { "role": "tablist", ...props, ref, className: cx("cherrie-tabs__list", className) }, h(TabsIndicator), children);
  }
);
TabsList.displayName = "Tabs.List";
const TabsTab = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TabsTab2({ className, children, ...props }, ref) {
    return h(H.Tab, { "type": "button", "role": "tab", ...props, ref, className: cx("cherrie-tabs__tab", className) }, children);
  }
);
TabsTab.displayName = "Tabs.Tab";
const TabsPanel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TabsPanel2({ className, children, ...props }, ref) {
    return h(H.Panel, { "role": "tabpanel", ...props, ref, className: cx("cherrie-tabs__panel", className) }, children);
  }
);
TabsPanel.displayName = "Tabs.Panel";
export const Tabs = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(variant)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { variant?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function Tabs2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: TabsRoot,
    List: TabsList,
    Tab: TabsTab,
    Panel: TabsPanel,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
