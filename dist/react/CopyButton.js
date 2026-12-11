/* 생성물 — 고치지 않는다. 원천: src/react/CopyButton.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { copyButton as spec } from "../headless/core/copy-button.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/copy.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "copy": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "target" | "icon" | "bubble" | "live">} */
  spec,
  { decorate: describe, displayName: "CopyButton" }
);
const CopyButtonIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CopyButtonIcon2({ className, children, ...props }, ref) {
    return h(H.Icon, { ...props, ref, className: cx("cherrie-copy__icon", className) }, children);
  }
);
CopyButtonIcon.displayName = "CopyButton.Icon";
const CopyButtonBubble = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CopyButtonBubble2({ className, children, ...props }, ref) {
    return h(H.Bubble, { ...props, ref, className: cx("cherrie-copy__bubble", className) }, children);
  }
);
CopyButtonBubble.displayName = "CopyButton.Bubble";
const CopyButtonLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CopyButtonLive2({ className, children, ...props }, ref) {
    return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
  }
);
CopyButtonLive.displayName = "CopyButton.Live";
const CopyButtonText = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CopyButtonText2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-copy-text", className) }, children);
  }
);
CopyButtonText.displayName = "CopyButton.Text";
const CopyButtonTarget = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CopyButtonTarget2({ className, children, ...props }, ref) {
    return h(H.Target, { ...props, ref, className: cx(className) }, children);
  }
);
CopyButtonTarget.displayName = "CopyButton.Target";
const CopyButtonButton = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CopyButtonButton2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.Root, { "type": "button", ...props, ref, className: cx("cherrie-copy", className) }, h(CopyButtonIcon), children), h(CopyButtonBubble), h(CopyButtonLive));
  }
);
CopyButtonButton.displayName = "CopyButton.Button";
export const CopyButton = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(copy, targetText, label, ownText, type, copied)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { copy?: string; targetText?: string; label?: string; ownText?: string; type?: string; copied?: boolean }} props
  * @returns {React.ReactElement}
  */
  function CopyButton2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Text: CopyButtonText,
    Target: CopyButtonTarget,
    Button: CopyButtonButton,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
