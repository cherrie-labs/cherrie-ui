/* 생성물 — 고치지 않는다. 원천: src/react/CodeBlock.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { codeBlock as spec } from "../headless/core/code-block.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/code-block.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "code-block": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "code" | "copy" | "copy-label" | "status" | "expand" | "expand-label">} */
  spec,
  { decorate: describe, displayName: "CodeBlock" }
);
const CodeBlockRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { numbered?: boolean, wrapLines?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockRoot2({ className, children, numbered, wrapLines, ...props }, ref) {
    return h(H.Root, { "as": "figure", ...props, ref, className: cx("cherrie-code-block", numbered && "cherrie-code-block--numbered", wrapLines && "cherrie-code-block--wrap", className) }, children);
  }
);
CodeBlockRoot.displayName = "CodeBlock.Root";
const CodeBlockHead = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockHead2({ as, className, children, ...props }, ref) {
    return h(as || "figcaption", { ...(as || "figcaption") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__head", className) }, children);
  }
);
CodeBlockHead.displayName = "CodeBlock.Head";
const CodeBlockFile = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockFile2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__file", className) }, children);
  }
);
CodeBlockFile.displayName = "CodeBlock.File";
const CodeBlockLang = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockLang2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__lang", className) }, children);
  }
);
CodeBlockLang.displayName = "CodeBlock.Lang";
const CodeBlockCopy = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockCopy2({ className, children, ...props }, ref) {
    return h(H.Copy, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", "cherrie-code-block__copy", className) }, children);
  }
);
CodeBlockCopy.displayName = "CodeBlock.Copy";
const CodeBlockCopyIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockCopyIcon2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__copy-icon", className) }, children);
  }
);
CodeBlockCopyIcon.displayName = "CodeBlock.CopyIcon";
const CodeBlockCopyLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockCopyLabel2({ className, children, ...props }, ref) {
    return h(H.CopyLabel, { ...props, ref, className: cx("cherrie-code-block__copy-label", className) }, children);
  }
);
CodeBlockCopyLabel.displayName = "CodeBlock.CopyLabel";
const CodeBlockBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockBody2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__body", className) }, children);
  }
);
CodeBlockBody.displayName = "CodeBlock.Body";
const CodeBlockCode = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockCode2({ className, children, ...props }, ref) {
    return h(H.Code, { ...props, ref, className: cx(className) }, children);
  }
);
CodeBlockCode.displayName = "CodeBlock.Code";
const CodeBlockLine = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockLine2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__line", className) }, children);
  }
);
CodeBlockLine.displayName = "CodeBlock.Line";
const CodeBlockSign = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockSign2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__sign", className) }, children);
  }
);
CodeBlockSign.displayName = "CodeBlock.Sign";
const CodeBlockStatus = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockStatus2({ className, children, ...props }, ref) {
    return h(H.Status, { "role": "status", ...props, ref, className: cx("cherrie-code-block__status", className) }, children);
  }
);
CodeBlockStatus.displayName = "CodeBlock.Status";
const CodeBlockMore = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockMore2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__more", className) }, children);
  }
);
CodeBlockMore.displayName = "CodeBlock.More";
const CodeBlockExpand = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockExpand2({ className, children, ...props }, ref) {
    return h(H.Expand, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
  }
);
CodeBlockExpand.displayName = "CodeBlock.Expand";
const CodeBlockExpandLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CodeBlockExpandLabel2({ className, children, ...props }, ref) {
    return h(H.ExpandLabel, { ...props, ref, className: cx(className) }, children);
  }
);
CodeBlockExpandLabel.displayName = "CodeBlock.ExpandLabel";
export const CodeBlock = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(collapsible)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { collapsible?: boolean }} props
  * @returns {React.ReactElement}
  */
  function CodeBlock2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: CodeBlockRoot,
    Head: CodeBlockHead,
    File: CodeBlockFile,
    Lang: CodeBlockLang,
    Copy: CodeBlockCopy,
    CopyIcon: CodeBlockCopyIcon,
    CopyLabel: CodeBlockCopyLabel,
    Body: CodeBlockBody,
    Code: CodeBlockCode,
    Line: CodeBlockLine,
    Sign: CodeBlockSign,
    Status: CodeBlockStatus,
    More: CodeBlockMore,
    Expand: CodeBlockExpand,
    ExpandLabel: CodeBlockExpandLabel,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
