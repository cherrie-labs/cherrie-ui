/* 이벤트에서 요소를 봐야 아는 사실(EventInfo 의 checked·text·files·noValidate·selection). 부품 이름을 모른다.
   바닐라(vanilla/index.js)와 요소를 그리는 연결 층(dom/instance.js)이 같은 방법으로 채운다. 계약 변경(0.2 7단계 input) */

/**
 * @param {any} e 플랫폼 이벤트(React 합성 이벤트면 nativeEvent 를 넘긴다)
 * @param {any} target 이벤트 대상
 * @returns {{ checked?: boolean, text?: string, files?: any[], noValidate?: boolean, selection?: [number, number] }}
 */
export function eventFacts(e, target) {
  /** @type {{ checked?: boolean, text?: string, files?: any[], noValidate?: boolean, selection?: [number, number] }} */
  const out = {};
  if (target && (target.type === "checkbox" || target.type === "radio")) out.checked = !!target.checked;
  if (e && e.type === "paste" && e.clipboardData) out.text = e.clipboardData.getData("text") || "";
  // 붙여 넣을 자리: 글자 칸의 고른 구간. 구간이 없는 칸(type=number 등)은 읽을 때 던지므로 건너뛴다
  if (e && e.type === "paste" && target) {
    try {
      if (typeof target.selectionStart === "number") out.selection = [target.selectionStart, target.selectionEnd];
    } catch { /* 구간이 없는 칸 */ }
  }
  const list = e && e.type === "drop" && e.dataTransfer ? e.dataTransfer.files : target && target.type === "file" ? target.files : null;
  if (list) out.files = Array.from(list);
  if (e && e.type === "submit") out.noValidate = !!(e.submitter && e.submitter.formNoValidate);
  return out;
}
