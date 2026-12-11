/* 전역 설정 — 기준 시각(now). 옛 src/js/00-core.js 의 Cherrie.config 를 코어로 옮긴 것. DOM 을 모른다.
   config({ now }) 의 now 는 Date·밀리초·ISO 글자·함수(부를 때마다 값을 돌려준다)다. null 이면 지운다.
   기준 시각을 읽는 부품(Timestamp)의 차례는 옛 것과 같다: 요소·조상의 data-now → config 의 now → <html data-cherrie-now> → 기기 시계. */

import { toDate } from "./format.js";

/** @type {{ now: unknown }} */
const cfg = { now: null };

/**
 * 설정을 바꾸고 지금 설정을 돌려준다
 * @param {{ now?: unknown }} [opts]
 * @returns {{ now: unknown }}
 */
export function config(opts) {
  if (opts && "now" in opts) cfg.now = opts.now == null ? null : opts.now;
  return { now: cfg.now };
}

/** 설정한 기준 시각(함수면 불러서). 없거나 읽지 못하면 null @returns {Date | null} */
export function configuredNow() {
  let v = cfg.now;
  if (typeof v === "function") v = v();
  return toDate(v);
}
