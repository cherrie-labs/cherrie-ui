/* 생성물 — 고치지 않는다. 원천: src/partmap/composer.json. 다시 만들기: node scripts/gen/build.mjs */
/** Composer 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "root": {
  "class": "cherrie-composer"
 },
 "input": {
  "class": "cherrie-composer__input"
 },
 "bar": {
  "class": "cherrie-composer__bar"
 },
 "tools": {
  "class": "cherrie-composer__tools"
 },
 "hint": {
  "class": "cherrie-composer__hint",
  "variants": {
   "variant": {
    "keys": "cherrie-composer__hint--keys"
   }
  }
 },
 "send": {
  "class": "cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send"
 },
 "stop": {
  "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop"
 }
};
