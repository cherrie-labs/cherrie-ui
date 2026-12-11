/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CodeBlock.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { codeBlock as spec } from "../headless/core/code-block.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/code-block.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "code-block": classes });
const H = createComponent(spec, { decorate: describe, displayName: "CodeBlock" });
const CodeBlockRoot = forwardPart(function CodeBlockRoot2({ className, children, numbered, wrapLines, ...props }, ref) {
  return h(H.Root, { "as": "figure", ...props, ref, className: cx("cherrie-code-block", numbered && "cherrie-code-block--numbered", wrapLines && "cherrie-code-block--wrap", className) }, children);
});
CodeBlockRoot.displayName = "CodeBlock.Root";
const CodeBlockHead = forwardPart(function CodeBlockHead2({ as, className, children, ...props }, ref) {
  return h(as || "figcaption", { ...(as || "figcaption") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__head", className) }, children);
});
CodeBlockHead.displayName = "CodeBlock.Head";
const CodeBlockFile = forwardPart(function CodeBlockFile2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__file", className) }, children);
});
CodeBlockFile.displayName = "CodeBlock.File";
const CodeBlockLang = forwardPart(function CodeBlockLang2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__lang", className) }, children);
});
CodeBlockLang.displayName = "CodeBlock.Lang";
const CodeBlockCopy = forwardPart(function CodeBlockCopy2({ className, children, ...props }, ref) {
  return h(H.Copy, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", "cherrie-code-block__copy", className) }, children);
});
CodeBlockCopy.displayName = "CodeBlock.Copy";
const CodeBlockCopyIcon = forwardPart(function CodeBlockCopyIcon2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__copy-icon", className) }, children);
});
CodeBlockCopyIcon.displayName = "CodeBlock.CopyIcon";
const CodeBlockCopyLabel = forwardPart(function CodeBlockCopyLabel2({ className, children, ...props }, ref) {
  return h(H.CopyLabel, { ...props, ref, className: cx("cherrie-code-block__copy-label", className) }, children);
});
CodeBlockCopyLabel.displayName = "CodeBlock.CopyLabel";
const CodeBlockBody = forwardPart(function CodeBlockBody2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__body", className) }, children);
});
CodeBlockBody.displayName = "CodeBlock.Body";
const CodeBlockCode = forwardPart(function CodeBlockCode2({ className, children, ...props }, ref) {
  return h(H.Code, { ...props, ref, className: cx(className) }, children);
});
CodeBlockCode.displayName = "CodeBlock.Code";
const CodeBlockLine = forwardPart(function CodeBlockLine2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__line", className) }, children);
});
CodeBlockLine.displayName = "CodeBlock.Line";
const CodeBlockSign = forwardPart(function CodeBlockSign2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__sign", className) }, children);
});
CodeBlockSign.displayName = "CodeBlock.Sign";
const CodeBlockStatus = forwardPart(function CodeBlockStatus2({ className, children, ...props }, ref) {
  return h(H.Status, { "role": "status", ...props, ref, className: cx("cherrie-code-block__status", className) }, children);
});
CodeBlockStatus.displayName = "CodeBlock.Status";
const CodeBlockMore = forwardPart(function CodeBlockMore2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-code-block__more", className) }, children);
});
CodeBlockMore.displayName = "CodeBlock.More";
const CodeBlockExpand = forwardPart(function CodeBlockExpand2({ className, children, ...props }, ref) {
  return h(H.Expand, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
});
CodeBlockExpand.displayName = "CodeBlock.Expand";
const CodeBlockExpandLabel = forwardPart(function CodeBlockExpandLabel2({ className, children, ...props }, ref) {
  return h(H.ExpandLabel, { ...props, ref, className: cx(className) }, children);
});
CodeBlockExpandLabel.displayName = "CodeBlock.ExpandLabel";
export const CodeBlock = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "CodeBlock", Root: CodeBlockRoot, Head: CodeBlockHead, File: CodeBlockFile, Lang: CodeBlockLang, Copy: CodeBlockCopy, CopyIcon: CodeBlockCopyIcon, CopyLabel: CodeBlockCopyLabel, Body: CodeBlockBody, Code: CodeBlockCode, Line: CodeBlockLine, Sign: CodeBlockSign, Status: CodeBlockStatus, More: CodeBlockMore, Expand: CodeBlockExpand, ExpandLabel: CodeBlockExpandLabel, useApi: H.useApi, Headless: H });
export { CodeBlockRoot, CodeBlockHead, CodeBlockFile, CodeBlockLang, CodeBlockCopy, CodeBlockCopyIcon, CodeBlockCopyLabel, CodeBlockBody, CodeBlockCode, CodeBlockLine, CodeBlockSign, CodeBlockStatus, CodeBlockMore, CodeBlockExpand, CodeBlockExpandLabel };
