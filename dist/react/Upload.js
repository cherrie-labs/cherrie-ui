/* 생성물 — 고치지 않는다. 원천: src/react/Upload.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { upload as spec } from "../headless/core/upload.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/upload.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "upload": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "drop" | "input" | "list" | "row">} */
  spec,
  { decorate: describe, displayName: "Upload" }
);
const UploadRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-upload", className) }, children);
  }
);
UploadRoot.displayName = "Upload.Root";
const UploadDropzone = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadDropzone2({ className, children, ...props }, ref) {
    return h(H.Drop, { ...props, ref, className: cx("cherrie-upload__drop", className) }, children);
  }
);
UploadDropzone.displayName = "Upload.Dropzone";
const UploadInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadInput2({ className, children, ...props }, ref) {
    return h(H.Input, { "type": "file", ...props, ref, className: cx("cherrie-upload__input", className) }, children);
  }
);
UploadInput.displayName = "Upload.Input";
const UploadIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadIcon2({ as, className, children, ...props }, ref) {
    return h(as || "svg", { ...(as || "svg") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-upload__icon", className) }, children);
  }
);
UploadIcon.displayName = "Upload.Icon";
const UploadTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadTitle2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-upload__title", className) }, children);
  }
);
UploadTitle.displayName = "Upload.Title";
const UploadHint = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadHint2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-upload__hint", className) }, children);
  }
);
UploadHint.displayName = "Upload.Hint";
const UploadList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadList2({ className, children, ...props }, ref) {
    return h(H.List, { "aria-live": "polite", ...props, ref, className: cx("cherrie-upload__list", className) }, children);
  }
);
UploadList.displayName = "Upload.List";
const UploadRow = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function UploadRow2({ className, children, ...props }, ref) {
    return h(H.Row, { ...props, ref, className: cx("cherrie-upload__item", className) }, children);
  }
);
UploadRow.displayName = "Upload.Row";
export const Upload = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(required, disabled, maxSize, errorMissing)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { required?: boolean; disabled?: boolean; maxSize?: number; errorMissing?: string }} props
  * @returns {React.ReactElement}
  */
  function Upload2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: UploadRoot,
    Dropzone: UploadDropzone,
    Input: UploadInput,
    Icon: UploadIcon,
    Title: UploadTitle,
    Hint: UploadHint,
    List: UploadList,
    Row: UploadRow,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
