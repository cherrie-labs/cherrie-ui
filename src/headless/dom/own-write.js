/* 연결 층이 스스로 요소의 값(property)을 쓰는 중인지. 바닐라 연결 층의 값 가로채기(value·selectedIndex)는
   앱이 코드로 바꾼 값만 다시 읽고, 코어가 효과(set-prop)나 속성 적용으로 쓴 값은 다시 읽지 않는다
   (다시 읽으면 코어에만 있는 항목, 예: Combobox 가 만든 항목이 지워진다) */

export const ownWrite = { depth: 0 };

/** 연결 층의 쓰기로 표시하고 fn 을 부른다 @param {() => void} fn */
export function asOwnWrite(fn) {
  ownWrite.depth++;
  try { fn(); } finally { ownWrite.depth--; }
}
