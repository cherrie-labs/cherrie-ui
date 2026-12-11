/* 생성물 — 고치지 않는다. 원천: src/headless/dom/settle.js. 다시 만들기: node scripts/build_packages.mjs */
import { composing } from "../core/machine.js";
import { asOwnWrite } from "./own-write.js";
export const SETTLE_EVENTS = /* @__PURE__ */ new Set(["input", "compositionend"]);
function stillComposing(e) {
  const ev = (
    /** @type {{ type?: string, nativeEvent?: unknown } | null} */
    e
  );
  if (!ev || ev.type === "compositionend") return false;
  return composing(
    /** @type {any} */
    ev.nativeEvent || ev
  );
}
export function settleValue(el, value, e) {
  if (!el || value === void 0 || stillComposing(e)) return;
  const field = (
    /** @type {{ value?: unknown }} */
    /** @type {unknown} */
    el
  );
  if (typeof field.value !== "string") return;
  const want = value === null || value === false ? "" : String(value);
  if (field.value !== want) asOwnWrite(() => {
    field.value = want;
  });
}
