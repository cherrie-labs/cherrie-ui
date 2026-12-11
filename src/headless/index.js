/* @cherrie-labs/ui/headless 진입점 — 헤드리스 코어(부품 명세·상태 기계·서식)와 바닐라 연결 층의 start 를 한 곳에서 낸다.
   React 연결 층(createComponent, CherrieRoot)은 @cherrie-labs/ui/react 가 낸다 */
export * from "./core/index.js";
export { start } from "./vanilla/index.js";
