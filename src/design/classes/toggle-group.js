/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-group.json. 다시 만들기: node scripts/gen/build.mjs */
/** ToggleGroup 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "root": {
  "class": "cherrie-toggle-group",
  "variants": {
   "variant": {
    "outline": "cherrie-toggle-group--outline"
   }
  }
 },
 "item": {
  "class": "cherrie-toggle-button",
  "variants": {
   "variant": {
    "outline": "cherrie-toggle-button--outline"
   },
   "size": {
    "sm": "cherrie-toggle-button--sm"
   },
   "iconOnly": {
    "true": "cherrie-toggle-button--icon"
   }
  }
 }
};
