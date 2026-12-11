/* 생성물 — 고치지 않는다. 원천: src/partmap/segmented.json. 다시 만들기: node scripts/gen/build.mjs */
/** SegmentedControl 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "root": {
  "class": "cherrie-segmented",
  "variants": {
   "size": {
    "sm": "cherrie-segmented--sm"
   },
   "block": {
    "true": "cherrie-segmented--block"
   },
   "onSunken": {
    "true": "cherrie-segmented--on-sunken"
   }
  }
 },
 "thumb": {
  "class": "cherrie-segmented__thumb"
 },
 "item": {
  "class": "cherrie-segmented__item",
  "variants": {
   "iconOnly": {
    "true": "cherrie-segmented__item--icon"
   }
  }
 },
 "input": {
  "class": "cherrie-segmented__input"
 }
};
