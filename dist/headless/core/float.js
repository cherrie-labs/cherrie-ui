/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/float.js. 다시 만들기: node scripts/build_packages.mjs */
import { idFor, ref } from "./machine.js";
export function createAnchor(init) {
  const name = `--${idFor(init, "anchor")}`;
  return { name, anchorStyle: { "anchor-name": name }, floatStyle: { "position-anchor": name } };
}
export const placeEffect = (floating, anchor) => ({ type: "position", target: ref(floating), anchor: ref(anchor) });
