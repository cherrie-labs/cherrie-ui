/* 생성물 — 고치지 않는다. 원천: src/react/MetadataList.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { metadataList as spec } from "../headless/core/metadata-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/metadata-list.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "metadata-list": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "copy" | "live">} */
  spec,
  { decorate: describe, displayName: "MetadataList" }
);
const MetadataListLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListLive2({ className, children, ...props }, ref) {
    return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
  }
);
MetadataListLive.displayName = "MetadataList.Live";
const MetadataListRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { orientation?: "horizontal", columns?: "2" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListRoot2({ className, children, orientation, columns, ...props }, ref) {
    return h(React.Fragment, null, h(H.Root, { ...props, ref, className: cx("cherrie-metadata", { "horizontal": "cherrie-metadata--horizontal" }[
      /** @type {NonNullable<typeof orientation>} */
      orientation
    ], { "2": "cherrie-metadata--columns" }[
      /** @type {NonNullable<typeof columns>} */
      columns
    ], className) }, children), h(MetadataListLive));
  }
);
MetadataListRoot.displayName = "MetadataList.Root";
const MetadataListItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListItem2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-metadata__item", className) }, children);
  }
);
MetadataListItem.displayName = "MetadataList.Item";
const MetadataListKey = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListKey2({ as, className, children, ...props }, ref) {
    return h(as || "dt", { ...(as || "dt") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx(className) }, children);
  }
);
MetadataListKey.displayName = "MetadataList.Key";
const MetadataListDetail = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListDetail2({ as, className, children, ...props }, ref) {
    return h(as || "dd", { ...(as || "dd") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx(className) }, children);
  }
);
MetadataListDetail.displayName = "MetadataList.Detail";
const MetadataListValue = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListValue2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-metadata__value", className) }, children);
  }
);
MetadataListValue.displayName = "MetadataList.Value";
const MetadataListEmpty = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListEmpty2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-metadata__empty", className) }, children);
  }
);
MetadataListEmpty.displayName = "MetadataList.Empty";
const MetadataListCopy = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MetadataListCopy2({ className, children, ...props }, ref) {
    return h(H.Copy, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-metadata__copy", className) }, children);
  }
);
MetadataListCopy.displayName = "MetadataList.Copy";
export const MetadataList = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & {  }} props
  * @returns {React.ReactElement}
  */
  function MetadataList2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: MetadataListRoot,
    Item: MetadataListItem,
    Key: MetadataListKey,
    Detail: MetadataListDetail,
    Value: MetadataListValue,
    Empty: MetadataListEmpty,
    Copy: MetadataListCopy,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
