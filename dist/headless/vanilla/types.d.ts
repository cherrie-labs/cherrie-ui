/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/vanilla/types.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* Cherrie 헤드리스 바닐라 연결 층의 타입. 구현(index.js)의 JSDoc 과 공개 선언(index.d.ts)이 이 파일 하나를 함께 읽는다 */
import type { Machine } from "../core/contract.js";

/** decorate 갈고리가 받는 것: 연결 층이 만들어 넣은 요소 하나 */
export interface DecorateArgs {
  /** 부품의 헤드리스 이름(data-cherrie 값) */
  component: string;
  /** 부위 이름(data-cherrie-part 값) */
  part: string;
  element: Element;
}

/** 연결 층이 만들어 넣은 요소에 디자인(클래스·아이콘 그림)을 적는 갈고리. 헤드리스는 클래스를 모른다 */
export type Decorator = (args: DecorateArgs) => void;

/** start 의 둘째 인자 */
export interface StartOptions {
  decorate?: Decorator;
  /** 붙을 문서(없으면 전역 document) */
  document?: Document;
  /** 이 요소 안만 찾고 지켜본다(없으면 문서 전체) */
  root?: Element;
  /** 바깥이 나눠 주는 공유 저장소(없으면 새로 만든다). 서랍 쌓임처럼 부품끼리 나누는 기록이 여기 있다 */
  shared?: <T>(key: string, make: () => T) => T;
}

/** 붙은 부품의 명령형 API(open, close, setOptions …). 부품마다 다르다. 인자와 돌려주는 값은 코어가 타입을 적지 않아 unknown 이다 */
export type ComponentApi = Record<string, (...args: unknown[]) => unknown>;

/** start 가 돌려주는 것 */
export interface Connection {
  /**
   * 그 id(또는 요소)에 붙은 부품의 명령형 API. 아직 붙지 않은 뿌리면 그 자리에서 붙인다. 붙은 부품이 없으면 null.
   * 한 뿌리에 부품이 여럿이면 그 API 들을 합쳐 준다(같은 이름은 먼저 붙은 부품 것). name(명세 이름)을 주면 그 부품 것만 준다
   */
  get(idOrEl: string | Element, name?: string): ComponentApi | null;
  /**
   * 그 뿌리(또는 그 안의 원본 요소)의 부품이 문서를 다시 읽는다. 속성이 아니라 속성값(option.selected = true)을 바꾸고
   * 사건을 내지 않았을 때 부른다
   */
  sync(idOrEl: string | Element): void;
  /** 시험용: 붙은 기계 */
  machine(idOrEl: string | Element, name?: string): Machine<unknown, object> | null;
  /** 지켜보기를 멈추고 붙은 부품을 모두 뗀다 */
  stop(): void;
}
