/* 생성물 — 고치지 않는다. 원천: src/headless/core/float.js. 다시 만들기: node scripts/build_packages.mjs */
import { idFor, ref } from "./machine.js";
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
export const placeEffect = (floating, anchor) => ({ type: "position", target: ref(floating), anchor: ref(anchor) });
