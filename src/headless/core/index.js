/* Cherrie 헤드리스 코어 — 프레임워크와 DOM 을 모르는 부품 명세 모음.
   연결 층(vanilla, react)은 여기서 명세를 받아 부품 이름 없이 일한다. 계약은 ../CONTRACT.md 와 ./contract.d.ts */

import { dialog, drawer } from "./dialog.js";
import { menu } from "./menu.js";
import { combobox } from "./combobox.js";
import { list } from "./list.js";
import { rowList } from "./row-list.js";
import { treeList } from "./tree-list.js";

export { dialog, drawer, menu, combobox };
export { list, rowList, treeList };
export { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";

/** 바닐라 연결 층이 data-cherrie 값으로 찾는 명세 목록 */
export const specs = [dialog, drawer, menu, combobox];
specs.push(list, rowList, treeList);
