/* Cherrie 헤드리스 코어 — 프레임워크와 DOM 을 모르는 부품 명세 모음.
   연결 층(vanilla, react)은 여기서 명세를 받아 부품 이름 없이 일한다. 계약은 ../CONTRACT.md 와 ./contract.d.ts */

import { dialog, drawer } from "./dialog.js";
import { menu } from "./menu.js";
import { combobox } from "./combobox.js";
// 7단계 묶음 D(탐색·쪽 틀)
import { tabs } from "./tabs.js";
import { accordion } from "./accordion.js";
import { stepper } from "./stepper.js";
import { pagination } from "./pagination.js";
import { sidebar, mobileNav } from "./sidebar.js";
import { mobileMenu } from "./mobile-nav.js";
import { topNav } from "./top-nav.js";
import { scrollArea } from "./scroll-area.js";
import { appShell } from "./app-shell.js";
import { tableOfContents } from "./table-of-contents.js";
import { frame } from "./frame.js";

export { dialog, drawer, menu, combobox };
export { tabs, accordion, stepper, pagination, sidebar, mobileNav, mobileMenu, topNav, scrollArea };
export { appShell, tableOfContents, frame };
// 목차 명세 이름은 toc(data-cherrie="toc", cherrie-toc:*)다. 생성기는 명세 이름의 낙타 꼴(specExport)로 가져오므로 그 이름으로도 내보낸다
export { tableOfContents as toc };
import { multiSelect } from "./multi-select.js";
import { select } from "./select.js";
import { timestamp } from "./timestamp.js";
import { stat } from "./stat.js";
import { metadataList } from "./metadata-list.js";
import { timer } from "./timer.js";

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
specs.push(tabs, accordion, stepper, pagination, sidebar, mobileNav, mobileMenu, topNav, scrollArea);
specs.push(appShell, tableOfContents, frame);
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
// 데이터 표(7단계): 정렬·검색·거르기·선택·펼침·쪽 상태. 행을 그리는 일은 그리기(바닐라 src/js/datatable-draw.js, React 는 앱)가 한다
import { datatable } from "./datatable.js";
export { datatable };
specs.push(datatable);

/* 입력 부품 묶음(0.2 7단계 input): 날짜·시간·입력. 공용 계산은 date.js(날짜·시각), field-error.js(오류 칸) */
import { calendar } from "./calendar.js";
import { dateInput } from "./date-input.js";
import { dateRangeInput } from "./date-range-input.js";
import { datetimeInput } from "./datetime-input.js";
import { timeInput } from "./time-input.js";
import { numberInput } from "./number-input.js";
import { otpInput } from "./otp-input.js";
import { tagInput } from "./tag-input.js";
import { slider } from "./slider.js";
import { fieldValidate } from "./field-validate.js";
import { formLayout } from "./form-layout.js";
import { upload } from "./upload.js";
export { calendar, dateInput, dateRangeInput, datetimeInput, timeInput, numberInput, otpInput, tagInput, slider, fieldValidate, formLayout, upload };
specs.push(calendar, dateInput, dateRangeInput, datetimeInput, timeInput, numberInput, otpInput, tagInput, slider, fieldValidate, formLayout, upload);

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

/* 7단계 FilterBar: 좁은 폭에서 거르기 묶음을 바닥 시트로 접는 도구 줄 */
import { filterBar } from "./filter-bar.js";
export { filterBar };
specs.push(filterBar);
