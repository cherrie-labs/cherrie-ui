/* Cherrie 헤드리스 코어 — 프레임워크와 DOM 을 모르는 부품 명세 모음.
   연결 층(vanilla, react)은 여기서 명세를 받아 부품 이름 없이 일한다. 계약은 ../CONTRACT.md 와 ./contract.d.ts */

import { dialog, drawer } from "./dialog.js";
import { menu } from "./menu.js";
import { combobox } from "./combobox.js";

export { dialog, drawer, menu, combobox };
export { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";

/** 바닐라 연결 층이 data-cherrie 값으로 찾는 명세 목록 */
export const specs = [dialog, drawer, menu, combobox];

/* 7단계 묶음 B(float): 떠 있는 층·알림 */
import { popover } from "./popover.js";
import { tooltip } from "./tooltip.js";
import { hoverCard } from "./hover-card.js";
import { banner } from "./banner.js";
import { toast } from "./toast.js";
import { inlineConfirm } from "./inline-confirm.js";
import { copyButton } from "./copy-button.js";
export { popover, tooltip, hoverCard, banner, toast, inlineConfirm, copyButton, copyButton as copy };
specs.push(popover, tooltip, hoverCard, banner, toast, inlineConfirm, copyButton);

/* 7단계 묶음 B(float): 하단 시트(Dialog 기계 위에 높이 단계와 끌기) */
import { bottomSheet } from "./bottom-sheet.js";
export { bottomSheet };
specs.push(bottomSheet);

/* 7단계 묶음 B(float): 넘침 목록(measure·observe 로 한 줄에 들어갈 개수를 정한다) */
import { overflowList } from "./overflow-list.js";
export { overflowList };
specs.push(overflowList);
