/* 떠 있는 층 공용 — 기준 요소에 붙어 최상위 층(popover)에 뜨는 부위(메뉴, 목록 상자, 팝오버, 호버 카드, 복사 말풍선, 넘친 항목 상자)가 함께 쓴다. DOM 을 모른다.
   옛 Cherrie.float.to 가 하던 일을 코어의 몫과 실행기의 몫으로 나눴다.
   - 코어(여기): anchor positioning 이름을 짓고, 기준 부위에 anchor-name, 뜨는 부위에 position-anchor 를 style 로 낸다. popover 값과 hidden 해제도 묶음에 담는다.
   - 실행기(dom/effects.js): anchor positioning 이 없는 브라우저에서만 position 효과로 기준 아래(자리가 없으면 위)에 둔다. show-popover·hide-popover 로 열고 닫는다. */

import { idFor, ref } from "./machine.js";

/**
 * 기준 부위와 뜨는 부위 한 쌍의 이름과 style
 * @param {import("./contract").MachineInit} init
 */
export function createAnchor(init) {
  const name = `--${idFor(init, "anchor")}`;
  return {
    name,
    /** 기준 부위(여는 단추, 입력 칸 뿌리)의 style */
    anchorStyle: { "anchor-name": name },
    /** 뜨는 부위의 style */
    floatStyle: { "position-anchor": name }
  };
}

/**
 * 뜨는 부위가 열렸을 때의 자리 효과. anchor positioning 이 없는 브라우저에서만 실행기가 자리를 잡는다
 * @param {string} floating 뜨는 부위 이름
 * @param {string} anchor 기준 부위 이름
 * @returns {import("./contract").Effect}
 */
export const placeEffect = (floating, anchor) => ({ type: "position", target: ref(floating), anchor: ref(anchor) });
