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
export { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";

/** 바닐라 연결 층이 data-cherrie 값으로 찾는 명세 목록 */
export const specs = [dialog, drawer, menu, combobox];
specs.push(tabs, accordion, stepper, pagination, sidebar, mobileNav, mobileMenu, topNav, scrollArea);
specs.push(appShell, tableOfContents, frame);
