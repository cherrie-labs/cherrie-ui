/* 생성물 — 고치지 않는다. 원천: src/partmap/number-input.json. 다시 만들기: node scripts/gen/build.mjs */
/** NumberInput 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "field": {
  "class": "cherrie-field"
 },
 "root": {
  "class": "cherrie-number-input",
  "variants": {
   "size": {
    "sm": "cherrie-number-input--sm",
    "lg": "cherrie-number-input--lg"
   },
   "block": {
    "true": "cherrie-number-input--block"
   }
  }
 },
 "minus": {
  "class": "cherrie-number-input__btn cherrie-number-input__minus"
 },
 "input": {
  "class": "cherrie-number-input__input"
 },
 "unit": {
  "class": "cherrie-number-input__unit"
 },
 "plus": {
  "class": "cherrie-number-input__btn cherrie-number-input__plus"
 },
 "error": {
  "class": "cherrie-field__error"
 }
};
