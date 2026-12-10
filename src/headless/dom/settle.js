/* 입력 칸 글자 맞추기. 바닐라(vanilla/apply.js)와 요소를 그리는 연결 층(dom/instance.js)이 같은 규칙을 쓴다. 부품 이름을 모른다.
   규칙: 브라우저가 칸 글자를 바꾸는 사건(input·compositionend)의 처리기가 끝나면, 칸의 value 를 코어 묶음의 value 로 맞춘다.
   코어가 친 글자를 걸러(숫자 칸의 「a」) 상태가 그대로면 다시 그리지 않으므로, 이 규칙이 없으면 거른 글자가 칸에 남는다.
   한글 조합 중(isComposing, Safari 는 keyCode 229)에는 건드리지 않는다. 조합이 끝나는 compositionend 에서 맞춘다.
   코어는 거른 글자를 상태에 두기만 하면 된다(따로 효과를 내지 않는다). 계약 변경(0.2 7단계 input) */

import { composing } from "../core/machine.js";
import { asOwnWrite } from "./own-write.js";

/** 처리기 뒤에 칸 글자를 맞추는 사건 */
export const SETTLE_EVENTS = new Set(["input", "compositionend"]);

/**
 * 조합 중인가(core/machine.js composing). compositionend 는 조합이 끝난 사건이다. React 합성 이벤트는 nativeEvent 를 본다
 * @param {unknown} e 플랫폼 이벤트나 React 합성 이벤트
 * @returns {boolean}
 */
function stillComposing(e) {
  const ev = /** @type {{ type?: string, nativeEvent?: unknown } | null} */ (e);
  if (!ev || ev.type === "compositionend") return false;
  return composing(/** @type {any} */ (ev.nativeEvent || ev));
}

/**
 * 칸의 글자가 묶음의 value 와 다르면 맞춘다. value 가 없는 묶음(코어가 칸 글자를 쥐지 않는다)은 건드리지 않는다
 * @param {Element | null | undefined} el
 * @param {unknown} value 코어 묶음의 value(undefined 면 맡지 않는다)
 * @param {unknown} e 처리한 사건
 */
export function settleValue(el, value, e) {
  if (!el || value === undefined || stillComposing(e)) return;
  const field = /** @type {{ value?: unknown }} */ (/** @type {unknown} */ (el));
  if (typeof field.value !== "string") return;
  const want = value === null || value === false ? "" : String(value);
  // 연결 층의 쓰기로 표시한다. 바닐라 값 가로채기(dom/own-write.js)가 앱이 쓴 값으로 보고 다시 읽지 않게
  if (field.value !== want) asOwnWrite(() => { field.value = want; });
}
