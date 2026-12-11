/* 생성물 — 고치지 않는다. 원천: src/partmap/stat.json. 다시 만들기: node scripts/gen/build.mjs */
/** Stat 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "group": {
  "class": "cherrie-stat-group",
  "variants": {
   "variant": {
    "joined": "cherrie-stat-group--joined"
   }
  }
 },
 "item": {
  "class": "cherrie-stat",
  "variants": {
   "interactive": {
    "true": "cherrie-stat--interactive"
   }
  }
 },
 "label": {
  "class": "cherrie-stat__label"
 },
 "value": {
  "class": "cherrie-stat__value"
 },
 "root": {
  "class": "cherrie-stat__number"
 },
 "unit": {
  "class": "cherrie-stat__unit"
 },
 "delta": {
  "class": "cherrie-stat__delta",
  "variants": {
   "tone": {
    "success": "cherrie-stat__delta--success",
    "danger": "cherrie-stat__delta--danger"
   }
  }
 },
 "vs": {
  "class": "cherrie-stat__vs"
 },
 "spark": {
  "class": "cherrie-stat__spark"
 },
 "sr": {
  "class": "cherrie-sr-only"
 },
 "digit": {
  "class": "cherrie-stat__digit"
 }
};
