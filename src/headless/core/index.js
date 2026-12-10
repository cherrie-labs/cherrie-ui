/* Cherrie 헤드리스 코어 — 프레임워크와 DOM 을 모르는 부품 명세 모음.
   연결 층(vanilla, react)은 여기서 명세를 받아 부품 이름 없이 일한다. 계약은 ../CONTRACT.md 와 ./contract.d.ts */

import { dialog, drawer } from "./dialog.js";
import { menu } from "./menu.js";
import { combobox } from "./combobox.js";
import { multiSelect } from "./multi-select.js";
import { select } from "./select.js";
import { timestamp } from "./timestamp.js";
import { stat } from "./stat.js";
import { metadataList } from "./metadata-list.js";
import { timer } from "./timer.js";

export { dialog, drawer, menu, combobox };
export { multiSelect };
export { select };
import { contextMenu } from "./context-menu.js";

export { contextMenu };
import { list } from "./list.js";
import { rowList } from "./row-list.js";
import { treeList } from "./tree-list.js";
export { list, rowList, treeList };
export { timestamp, stat, metadataList, timer };
export { createFormat, format, clock, bytes, duration } from "./format.js";
// 전역 설정(기준 시각). 옛 Cherrie.config 와 같은 꼴
export { config } from "./config.js";
export { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";

/** 바닐라 연결 층이 data-cherrie 값으로 찾는 명세 목록 */
export const specs = [dialog, drawer, menu, combobox];
specs.push(multiSelect);
specs.push(select);

// 7단계 묶음 A(목록·선택) 중 켜기·묶음·막대
import { toggleButton } from "./toggle-button.js";
import { toggleGroup } from "./toggle-group.js";
import { segmented } from "./segmented.js";
import { toolbar } from "./toolbar.js";
export { toggleButton, toggleGroup, segmented, toolbar };
specs.push(toggleButton, toggleGroup, segmented, toolbar);

// 7단계 묶음 A 중 맞춤 메뉴·명령 팔레트
specs.push(contextMenu);
import { commandPalette } from "./command-palette.js";
export { commandPalette };
specs.push(commandPalette);

// 7단계 묶음 A 중 목록·행 목록·나무 목록
specs.push(list, rowList, treeList);
// data 묶음(7단계)
specs.push(timestamp, stat, metadataList, timer);
// data 묶음(7단계): 그리기는 디자인 층에 두고 동작만 옮긴 부품
import { codeBlock } from "./code-block.js";
export { codeBlock };
specs.push(codeBlock);
// 대화 묶음(7단계): 대화 목록 따라가기·쓰고 보내는 칸·떠 있는 대화창
import { chat } from "./chat.js";
import { composer } from "./composer.js";
import { chatPanel } from "./chat-panel.js";
export { chat, composer, chatPanel };
specs.push(chat, composer, chatPanel);
import { chart } from "./chart.js";
export { chart };
specs.push(chart);
import { mermaid } from "./mermaid.js";
export { mermaid };
specs.push(mermaid);
// 넘침 표시(7단계 넘침 감시): 표 감싸개 등 스크롤 칸이 앞·뒤·아래로 더 있는지 알린다
import { overflow } from "./overflow.js";
export { overflow };
specs.push(overflow);
