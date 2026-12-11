/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/field-error.js. 다시 만들기: node scripts/build_packages.mjs */
import { bundle, flag, ariaBool, iconSlot } from "./machine.js";
export const ERROR_OWNER = Object.freeze({ "data-cherrie-error-owner": true });
export const ERROR_PART = Object.freeze({ generate: Object.freeze({ tag: "div", near: "root", where: "append" }) });
export function errorProps(id, message, made) {
  if (!message && !made) return null;
  return bundle({ id, hidden: flag(!message), "data-cherrie-part": "error" });
}
export function errorChildren(message) {
  return [iconSlot("warning-circle", null, "error-icon"), { tag: "span", key: "text", attrs: { "data-cherrie-part": "error-text" }, children: [message || ""] }];
}
export function describedBy(raw, id, on) {
  const ids = String(raw || "").split(/\s+/).filter((x) => x && x !== id);
  if (on) ids.push(id);
  return ids.length ? ids.join(" ") : null;
}
export const invalidAttrs = (on) => ({ "aria-invalid": ariaBool(on), "data-invalid": flag(on) });
