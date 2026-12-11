/* 생성물 — 고치지 않는다. 원천: src/partmap/toast.json. 다시 만들기: node scripts/gen/build.mjs */
/** Toast 의 부위 → 디자인 클래스·변형 클래스 @type {import("../describe.js").PartClasses} */
export const classes = {
 "root": {
  "class": "cherrie-toast-region"
 },
 "status": {
  "class": "cherrie-toast-region__list"
 },
 "alert": {
  "class": "cherrie-toast-region__list"
 },
 "toast": {
  "class": "cherrie-toast",
  "variants": {
   "tone": {
    "success": "cherrie-toast--success",
    "danger": "cherrie-toast--danger",
    "warning": "cherrie-toast--warning",
    "info": "cherrie-toast--info"
   }
  }
 },
 "body": {
  "class": "cherrie-toast__body"
 },
 "title": {
  "class": "cherrie-toast__title"
 },
 "text": {
  "class": "cherrie-toast__text"
 },
 "action": {
  "class": "cherrie-toast__action"
 },
 "close": {
  "class": "cherrie-toast__close"
 }
};
