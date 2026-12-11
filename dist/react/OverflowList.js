/* 생성물 — 고치지 않는다. 원천: src/react/OverflowList.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { overflowList as spec } from "../headless/core/overflow-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/overflow-list.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "overflow-list": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "track" | "item" | "more" | "panel" | "list" | "measure" | "gauge">} */
  spec,
  { decorate: describe, displayName: "OverflowList" }
);
const OverflowListMeasure = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListMeasure2({ className, children, ...props }, ref) {
    return h(H.Measure, { ...props, ref, className: cx("cherrie-overflow__measure", className) }, children, h(OverflowListGauge));
  }
);
OverflowListMeasure.displayName = "OverflowList.Measure";
const OverflowListGauge = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListGauge2({ className, children, ...props }, ref) {
    return h(H.Gauge, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-overflow__more", className) }, children);
  }
);
OverflowListGauge.displayName = "OverflowList.Gauge";
const OverflowListRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-overflow", className) }, children, h(OverflowListMeasure));
  }
);
OverflowListRoot.displayName = "OverflowList.Root";
const OverflowListTrack = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListTrack2({ className, children, ...props }, ref) {
    return h(H.Track, { ...props, ref, className: cx("cherrie-overflow__track", className) }, children);
  }
);
OverflowListTrack.displayName = "OverflowList.Track";
const OverflowListItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListItem2({ className, children, ...props }, ref) {
    return h(H.Item, { ...props, ref, className: cx("cherrie-overflow__item", className) }, children);
  }
);
OverflowListItem.displayName = "OverflowList.Item";
const OverflowListMore = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListMore2({ className, children, ...props }, ref) {
    return h(H.More, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-overflow__more", className) }, children);
  }
);
OverflowListMore.displayName = "OverflowList.More";
const OverflowListPanel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListPanel2({ className, children, ...props }, ref) {
    return h(H.Panel, { "popover": "auto", ...props, ref, className: cx("cherrie-popover", "cherrie-overflow__panel", className) }, children);
  }
);
OverflowListPanel.displayName = "OverflowList.Panel";
const OverflowListPanelList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OverflowListPanelList2({ className, children, ...props }, ref) {
    return h(H.List, { ...props, ref, className: cx("cherrie-overflow__panel-list", className) }, children);
  }
);
OverflowListPanelList.displayName = "OverflowList.PanelList";
export const OverflowList = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(max)·제어 값(count)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { max?: string; count?: number | null; defaultCount?: number | null; onCountChange?: (count: number) => void }} props
  * @returns {React.ReactElement}
  */
  function OverflowList2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: OverflowListRoot,
    Track: OverflowListTrack,
    Item: OverflowListItem,
    More: OverflowListMore,
    Panel: OverflowListPanel,
    PanelList: OverflowListPanelList,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
