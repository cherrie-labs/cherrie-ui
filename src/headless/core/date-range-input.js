/* 자리표시 — 입력 부품 묶음(0.2 7단계 input)에서 옮기는 중. 옛 행동: src/js/date-range-input.js */
import { createMachine, bundle } from "./machine.js";

/** @type {import("./contract").ComponentSpec} */
export const dateRangeInput = {
  name: "date-range-input",
  parts: { root: { find: [{ self: true }], tag: "div" } },
  create: () => createMachine({ initial: {}, transition: s => s, props: () => bundle() })
};
