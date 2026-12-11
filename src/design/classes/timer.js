/* 생성물 — 고치지 않는다. 원천: src/partmap/timer.json. 다시 만들기: node scripts/gen/build.mjs */
/** Timer 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "root": {
  "class": "cherrie-timer",
  "variants": {
   "size": {
    "sm": "cherrie-timer--sm"
   },
   "variant": {
    "resend": "cherrie-timer-resend"
   }
  }
 },
 "display": {
  "class": "cherrie-timer__display"
 },
 "actions": {
  "class": "cherrie-timer__actions"
 },
 "when": {
  "variants": {
   "variant": {
    "count": "cherrie-timer-resend__count"
   }
  }
 },
 "live": {
  "class": "cherrie-sr-only"
 }
};
