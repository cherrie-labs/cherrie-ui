/* 생성물 — 고치지 않는다. 원천: src/react/shared.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { iconInner, iconWeight } from "../design/icons.js";
export const forwardPart = (
  /** @type {never} */
  React.forwardRef
);
export const cx = (...list) => [...new Set(list.filter(Boolean).join(" ").split(/\s+/).filter(Boolean))].join(" ") || void 0;
const HTML = /* @__PURE__ */ new Map();
const html = (s) => {
  if (!HTML.has(s)) HTML.set(s, { __html: s });
  return (
    /** @type {{ __html: string }} */
    HTML.get(s)
  );
};
export function icon(name, weight, extra) {
  const w = iconWeight(name, weight);
  const { className, ...rest } = extra || {};
  return React.createElement("svg", {
    viewBox: "0 0 256 256",
    fill: "currentColor",
    "data-icon": name,
    "data-weight": w,
    "aria-hidden": "true",
    ...rest,
    className: cx("cherrie-icon", className),
    dangerouslySetInnerHTML: html(iconInner(name, w) || "")
  });
}
export function wrapText(children, Wrap) {
  const list = React.Children.toArray(children);
  const texts = list.filter((n) => (typeof n === "string" || typeof n === "number") && String(n).trim());
  if (texts.length !== 1) return children;
  return list.map((n) => n === texts[0] ? React.createElement(Wrap, { key: "text" }, n) : n);
}
