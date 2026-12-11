/* Cherrie 디자인 묶음의 꾸미기 — 헤드리스 연결 층이 만들어 넣은 요소에 부위 대응표(src/partmap)의 클래스를 달고, 아이콘 자리(빈 svg[data-icon])를 그림으로 채운다.
   헤드리스는 클래스를 모른다. 만든 요소에는 data-cherrie-part 만 있고, 여기서 대응표를 보고 디자인을 더한다. 의존은 디자인 → 헤드리스 한쪽이다.
   describe 는 프레임워크와 무관하다(태그·속성 → 더할 클래스·그림). 바닐라는 createDecorator 로 요소에 적고, Vue 연결 층은 describe 를 그대로 받는다.
   이 파일은 대응표 전체(./partmap.js)를 읽는다. 생성 React 부품은 제 부품의 표만 읽도록 ./describe.js 를 직접 쓴다(같은 함수다) */

import { partmap } from "./partmap.js";
import { describeWith, createElementDecorator } from "./describe.js";

/**
 * @typedef {{ parts: Record<string, import("./describe.js").PartClass & { name?: string, vnode?: boolean }> }} PartEntry
 *   대응표(partmap.js) 한 부품의 꼴 중 여기서 읽는 것
 */

/** 대응표 전체에서 부위를 찾는다. 부를 때마다 partmap 을 읽으므로 밖에서 대응표를 고친 것(시험의 클래스 비우기)이 그대로 보인다 @type {import("./describe.js").Lookup} */
const lookup = (component, part) => {
  const map = /** @type {Record<string, PartEntry | undefined>} */ (partmap)[component];
  return map && map.parts[part];
};

/**
 * 부품(헤드리스 이름)·부위 → 디자인 클래스. 없으면 null
 * @param {string} component @param {string} part
 */
export function classOf(component, part) {
  const p = lookup(component, part);
  return (p && p.class) || null;
}

/**
 * 헤드리스가 만든 요소 하나에 디자인이 더할 것
 * @param {import("./describe.js").DescribeArgs} args
 * @param {import("./describe.js").IconSource} [iconSource] 등록부에 없는 아이콘을 받아 올 곳
 * @returns {import("./describe.js").Described}
 */
export function describe(args, iconSource) {
  return describeWith(lookup, args, iconSource);
}

/**
 * 바닐라 연결 층의 decorate 갈고리. start(specs, { decorate: createDecorator() })
 * @param {{ iconSource?: import("./describe.js").IconSource }} [opts]
 */
export function createDecorator(opts = {}) {
  return createElementDecorator(describe, opts);
}
