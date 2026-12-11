/* 생성물 — 고치지 않는다. 원천: src/headless/core/mobile-nav.js. 다시 만들기: node scripts/build_packages.mjs */
import { dialog, createDialog } from "./dialog.js";
import { ref } from "./machine.js";
export const mobileMenu = {
  ...dialog,
  name: "mobile-menu",
  parts: {
    ...dialog.parts,
    /** 메뉴 안 링크. 첫 초점이 가고, 누르면 메뉴가 닫힌다 */
    link: { find: [{ native: "a[href]" }], many: true, tag: "a" }
  },
  create: (init) => createDialog(init, { first: ref("link"), closeOn: ["link"], expanded: true })
};
