/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/config.js. 다시 만들기: node scripts/build_packages.mjs */
import { toDate } from "./format.js";
const cfg = { now: null };
export function config(opts) {
  if (opts && "now" in opts) cfg.now = opts.now == null ? null : opts.now;
  return { now: cfg.now };
}
export function configuredNow() {
  let v = cfg.now;
  if (typeof v === "function") v = v();
  return toDate(v);
}
