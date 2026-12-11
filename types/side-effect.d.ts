/*
 * 부작용만 있는 진입점(cherrie/css, cherrie/tailwind.css, cherrie/js)의 타입 자리.
 * 내보내는 값이 없다. TypeScript 가 import "cherrie/css" 를 찾게만 한다.
 * noUncheckedSideEffectImports 가 켜진 프로젝트(TypeScript 6 이상의 기본값)는 찾지 못하면 오류를 낸다.
 */
export {};
