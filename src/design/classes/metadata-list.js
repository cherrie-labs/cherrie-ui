/* 생성물 — 고치지 않는다. 원천: src/partmap/metadata-list.json. 다시 만들기: node scripts/gen/build.mjs */
/** MetadataList 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "root": {
  "class": "cherrie-metadata",
  "variants": {
   "orientation": {
    "horizontal": "cherrie-metadata--horizontal"
   },
   "columns": {
    "2": "cherrie-metadata--columns"
   }
  }
 },
 "item": {
  "class": "cherrie-metadata__item"
 },
 "value": {
  "class": "cherrie-metadata__value"
 },
 "empty": {
  "class": "cherrie-metadata__empty"
 },
 "copy": {
  "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-metadata__copy"
 },
 "live": {
  "class": "cherrie-sr-only"
 }
};
