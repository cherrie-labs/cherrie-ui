/* Cherrie 헤드리스 코어 — 프레임워크와 DOM 을 모르는 부품 명세 모음.
   연결 층(vanilla, react)은 여기서 명세를 받아 부품 이름 없이 일한다. 계약은 ../CONTRACT.md 와 ./contract.d.ts */

import { dialog, drawer } from "./dialog.js";
import { menu } from "./menu.js";
import { combobox } from "./combobox.js";
import { timestamp } from "./timestamp.js";
import { stat } from "./stat.js";
import { metadataList } from "./metadata-list.js";
import { timer } from "./timer.js";

export { dialog, drawer, menu, combobox };
export { timestamp, stat, metadataList, timer };
export { createFormat, format, clock, bytes, duration } from "./format.js";
// 전역 설정(기준 시각). 옛 Cherrie.config 와 같은 꼴
export { config } from "./config.js";
export { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";

/** 바닐라 연결 층이 data-cherrie 값으로 찾는 명세 목록 */
export const specs = [dialog, drawer, menu, combobox];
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
// 데이터 표(7단계): 정렬·검색·거르기·선택·펼침·쪽 상태. 행을 그리는 일은 그리기(바닐라 src/js/datatable-draw.js, React 는 앱)가 한다
import { datatable } from "./datatable.js";
export { datatable };
specs.push(datatable);
