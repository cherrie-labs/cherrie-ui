/* 생성물 — 고치지 않는다. 원천: src/react/Banner.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { banner as spec } from "../headless/core/banner.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/banner.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "banner": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "closer">} */
  spec,
  { decorate: describe, displayName: "Banner" }
);
const BannerStack = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerStack2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner-stack", className) }, children);
  }
);
BannerStack.displayName = "Banner.Stack";
const BannerRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "brand" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerRoot2({ className, children, tone, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-banner", { "success": "cherrie-banner--success", "warning": "cherrie-banner--warning", "danger": "cherrie-banner--danger", "brand": "cherrie-banner--brand" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
BannerRoot.displayName = "Banner.Root";
const BannerIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerIcon2({ as, className, children, ...props }, ref) {
    return h(as || "i", { ...(as || "i") === "button" ? { "type": "button" } : {}, "aria-hidden": "true", ...props, ref, className: cx("cherrie-icon", "cherrie-banner__icon", className) }, children);
  }
);
BannerIcon.displayName = "Banner.Icon";
const BannerText = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerText2({ as, className, children, ...props }, ref) {
    return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__text", className) }, children);
  }
);
BannerText.displayName = "Banner.Text";
const BannerTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerTitle2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__title", className) }, children);
  }
);
BannerTitle.displayName = "Banner.Title";
const BannerLink = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerLink2({ as, className, children, ...props }, ref) {
    return h(as || "a", { ...(as || "a") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__link", className) }, children);
  }
);
BannerLink.displayName = "Banner.Link";
const BannerActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerActions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__actions", className) }, children);
  }
);
BannerActions.displayName = "Banner.Actions";
const BannerClose = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BannerClose2({ className, children, ...props }, ref) {
    return h(H.Closer, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-banner__close", className) }, children === void 0 ? icon("x") : children);
  }
);
BannerClose.displayName = "Banner.Close";
export const Banner = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(hidden)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { hidden?: boolean }} props
  * @returns {React.ReactElement}
  */
  function Banner2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Stack: BannerStack,
    Root: BannerRoot,
    Icon: BannerIcon,
    Text: BannerText,
    Title: BannerTitle,
    Link: BannerLink,
    Actions: BannerActions,
    Close: BannerClose,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
