/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Upload.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { upload as spec } from "../headless/core/upload.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/upload.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "upload": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Upload" });
const UploadRoot = forwardPart(function UploadRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-upload", className) }, children);
});
UploadRoot.displayName = "Upload.Root";
const UploadDropzone = forwardPart(function UploadDropzone2({ className, children, ...props }, ref) {
  return h(H.Drop, { ...props, ref, className: cx("cherrie-upload__drop", className) }, children);
});
UploadDropzone.displayName = "Upload.Dropzone";
const UploadInput = forwardPart(function UploadInput2({ className, children, ...props }, ref) {
  return h(H.Input, { "type": "file", ...props, ref, className: cx("cherrie-upload__input", className) }, children);
});
UploadInput.displayName = "Upload.Input";
const UploadIcon = forwardPart(function UploadIcon2({ as, className, children, ...props }, ref) {
  return h(as || "svg", { ...(as || "svg") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-upload__icon", className) }, children);
});
UploadIcon.displayName = "Upload.Icon";
const UploadTitle = forwardPart(function UploadTitle2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-upload__title", className) }, children);
});
UploadTitle.displayName = "Upload.Title";
const UploadHint = forwardPart(function UploadHint2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-upload__hint", className) }, children);
});
UploadHint.displayName = "Upload.Hint";
const UploadList = forwardPart(function UploadList2({ className, children, ...props }, ref) {
  return h(H.List, { "aria-live": "polite", ...props, ref, className: cx("cherrie-upload__list", className) }, children);
});
UploadList.displayName = "Upload.List";
const UploadRow = forwardPart(function UploadRow2({ className, children, ...props }, ref) {
  return h(H.Row, { ...props, ref, className: cx("cherrie-upload__item", className) }, children);
});
UploadRow.displayName = "Upload.Row";
export const Upload = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Upload", Root: UploadRoot, Dropzone: UploadDropzone, Input: UploadInput, Icon: UploadIcon, Title: UploadTitle, Hint: UploadHint, List: UploadList, Row: UploadRow, useApi: H.useApi, Headless: H });
export { UploadRoot, UploadDropzone, UploadInput, UploadIcon, UploadTitle, UploadHint, UploadList, UploadRow };
