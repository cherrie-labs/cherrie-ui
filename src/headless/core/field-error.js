/* 오류 문장 칸 — 입력 부품(DateInput·TimeInput·NumberInput·OtpInput·TagInput·Upload·Field …)이 함께 쓰는 「틀림」 표시. DOM 을 모른다.
   옛 스크립트의 errorBox·showError(04-date-util.js)와 Cherrie.fieldError.place 를 옮겼다.
   - 오류 칸은 만들어 넣는 부위 "error" 다. 마크업에 [data-cherrie-part="error"] 가 있으면 그것을 쓴다.
     디자인 묶음이 대응표(cherrie-field__error)로 클래스를 단다. 안은 경고 아이콘 자리 + 문장(span).
   - 틀린 칸은 aria-invalid="true" 와 data-invalid 를 한 묶음에서 함께 낸다(상태 사전). 맞으면 aria-invalid="false"(거짓 표기 규칙)이고 data-invalid 를 지운다.
     옛 스크립트는 aria-invalid 를 지웠다. 디자인 CSS 는 [aria-invalid="true"] 만 읽으므로 화면은 같다.
   - 오류 칸 id 를 입력 칸의 aria-describedby 끝에 더하고 지운다. 작성자가 적은 id(도움말)는 그대로 둔다.
   - 같은 문장을 입력 칸의 setCustomValidity 에도 건다(효과 validity). Field 가 제출 때 이 오류를 알아본다.
   - 오류 칸을 스스로 그리는 부품은 뿌리에 표지 data-cherrie-error-owner 를 단다(ERROR_OWNER). 폼 검사(Field)는 이 표지 안의 칸이
     setCustomValidity 로 틀렸으면 자기 오류 칸을 만들지 않는다(같은 문장이 두 번 보이지 않게). 부품 이름이 아니라 표지로 가린다. */

import { bundle, flag, ariaBool, iconSlot } from "./machine.js";

/** 오류 칸을 스스로 그리는 부품의 뿌리 표지(값 없는 속성). 폼 검사가 읽는다 */
export const ERROR_OWNER = Object.freeze({ "data-cherrie-error-owner": true });

/** 오류 칸 부위의 기본 명세. 자리는 부품마다 다르면 generate 를 바꿔 쓴다(기본: 뿌리 끝) */
export const ERROR_PART = Object.freeze({ generate: Object.freeze({ tag: "div", near: "root", where: "append" }) });

/**
 * 오류 칸의 묶음. shown 이 거짓이고 한 번도 보인 적이 없으면 null(아직 만들지 않는다. 옛 스크립트도 처음 틀릴 때 만든다)
 * @param {string} id
 * @param {string} message 빈 글자면 숨긴다
 * @param {boolean} [made] 한 번이라도 보였나
 */
export function errorProps(id, message, made) {
  if (!message && !made) return null;
  return bundle({ id, hidden: flag(!message), "data-cherrie-part": "error" });
}

/**
 * 오류 칸의 안: 경고 아이콘 자리 + 문장
 * @param {string | null | undefined} message
 */
export function errorChildren(message) {
  return [iconSlot("warning-circle", null, "error-icon"), { tag: "span", key: "text", attrs: { "data-cherrie-part": "error-text" }, children: [message || ""] }];
}

/**
 * aria-describedby 목록에 id 를 더하거나 뺀다. 작성자가 적은 다른 id 는 그대로다. 비면 null(속성을 지운다)
 * @param {string | null | undefined} raw 지금 값(작성자 값 + 코어가 더한 값)
 * @param {string} id
 * @param {boolean} on
 */
export function describedBy(raw, id, on) {
  const ids = String(raw || "").split(/\s+/).filter(x => x && x !== id);
  if (on) ids.push(id);
  return ids.length ? ids.join(" ") : null;
}

/**
 * 틀린 칸의 상태 속성: aria-invalid 와 data-invalid 를 함께 바꾼다
 * @param {unknown} on
 */
export const invalidAttrs = on => ({ "aria-invalid": ariaBool(on), "data-invalid": flag(on) });
