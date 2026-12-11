/* MobileNav 의 전체 화면 메뉴 — <dialog data-cherrie="mobile-menu">. DOM 을 모른다.
   대화상자 기계(dialog.js)를 그대로 쓴다: 여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close, Esc·막 누르기·나가는 움직임·초점 복귀.
   다른 것은 셋이다. 첫 초점은 메뉴 안 첫 링크, 메뉴 안 링크를 누르면 닫힌다, 여는 단추에 aria-expanded(+ data-expanded)를 단다.
   아래 탭 막대(data-cherrie="mobile-nav")는 sidebar.js 의 mobileNav 다. */

import { dialog, createDialog } from "./dialog.js";
import { ref } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/** 명령형 API(대화상자와 같다) @typedef {import("./dialog.js").DialogApi} MobileMenuApi */
/** 사건(cherrie-mobile-menu:<사건>)과 detail(대화상자와 같다) @typedef {import("./dialog.js").DialogEvents} MobileMenuEvents */

/** @type {import("./contract").ComponentSpec<MobileMenuApi, MobileMenuEvents>} */
export const mobileMenu = {
  ...dialog,
  name: "mobile-menu",
  parts: {
    ...dialog.parts,
    /** 메뉴 안 링크. 첫 초점이 가고, 누르면 메뉴가 닫힌다 */
    link: { find: [{ native: "a[href]" }], many: true, tag: "a" }
  },
  create: init => createDialog(init, { first: ref("link"), closeOn: ["link"], expanded: true })
};
