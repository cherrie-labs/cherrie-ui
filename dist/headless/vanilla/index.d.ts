/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/vanilla/index.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* Cherrie 헤드리스 바닐라 연결 층의 공개 선언. 타입은 types.d.ts 에 있고 여기서는 값만 선언한다.
   내보낸 이름·인자 수·반환이 index.js 와 맞는지는 tools/types/check-dts.mjs 가 구현에서 뽑은 선언과 기계로 대조한다 */
import type { ComponentSpec } from "../core/contract.js";
import type { Connection, StartOptions } from "./types.js";

export type * from "./types.js";

/**
 * 문서의 [data-cherrie] 요소를 찾아 명세 목록의 부품을 붙이고, 이후 들어오고 빠지는 요소를 지켜본다.
 * 뿌리가 문서에서 빠지면 그 부품이 적었던 속성을 처음 값으로 되돌린다
 */
export declare function start(specs: ComponentSpec[], opts?: StartOptions): Connection;
