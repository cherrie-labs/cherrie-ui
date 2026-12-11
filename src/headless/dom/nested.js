/* 중첩 부품 — 코어가 낸 VNode 안의 요소에 data-cherrie="<이름>" 이 있으면 그 부품을 붙인다. 프레임워크를 모르고 부품도 모른다.
   요소를 직접 그리는 연결 층(React, Vue)이 VNode 내용을 그린 부위 요소마다 부른다. 찾는 이름은 명세의 nested 목록뿐이다(부품 이름 분기 없음).
   붙이는 일은 바닐라 연결 층을 그 요소 안으로 좁혀 돌린다. 그래서 바닐라가 문서 전체를 지켜보며 붙이는 것과 뜻이 같다:
   요소가 생기면 붙고, 다시 그려도 유지되고(지켜보며 다시 읽는다), 사라지면 뗀다. 계약은 ../CONTRACT.md 「중첩 부품」 */

import { start } from "../vanilla/index.js";

/** 타입 인자를 가리지 않는 명세 @typedef {import("../core/contract").AnySpec} ComponentSpec */

/**
 * @param {Element} el  VNode 내용을 담은 부위 요소
 * @param {ComponentSpec[]} specs  붙일 수 있는 부품(명세의 nested)
 * @param {{ shared?: <T>(key: string, make: () => T) => T, decorate?: (args: { component: string, part: string, element: Element }) => void }} [o]
 *   decorate 는 바닐라 꼴(요소에 디자인을 적는 갈고리). 디자인 묶음의 createDecorator() 를 생성 부품이 연결 층에 넘긴다
 * @returns {() => void} 떼기
 */
export function attachNested(el, specs, o = {}) {
  if (!el || !specs || !specs.length) return () => {};
  const app = start(specs, { root: el, document: el.ownerDocument, shared: o.shared, decorate: o.decorate });
  return () => app.stop();
}
