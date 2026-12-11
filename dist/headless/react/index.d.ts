/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/react/index.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* Cherrie 헤드리스 React 연결 층의 공개 선언. 타입은 types.d.ts 에 있고 여기서는 값만 선언한다.
   내보낸 이름·인자 수·반환이 index.js 와 맞는지는 tools/types/check-dts.mjs 가 구현에서 뽑은 선언과 기계로 대조한다 */
import type * as React from "react";
import type { ApiShape, ComponentSpec } from "../core/contract.js";
import type { CreateOptions, HeadlessComponent } from "./types.js";

export type * from "./types.js";

/** 부품 명세 하나로 React 컴포넌트를 만든다. 부품별 코드는 없다 */
export declare function createComponent<A extends ApiShape = ApiShape, E extends Record<string, unknown> = Record<string, unknown>, P extends Record<string, string> = Record<string, string>, O extends Record<string, unknown> = Record<string, unknown>, C extends Record<string, unknown> = Record<string, unknown>>(
  spec: ComponentSpec<A, E, P, O, C>, opts?: CreateOptions
): HeadlessComponent<A, E, P, O, C>;

/**
 * 공유 저장소(서랍 쌓임 등)의 경계. 없으면 문서 하나에 저장소 하나다.
 * idPrefix 는 부위 id 앞에 붙는다. React 루트(섬)를 여럿 띄우면 섬마다 다른 값을 준다(서버 그리기의 identifierPrefix 와 같은 값).
 * DOM 을 그리지 않는다. 문서 body 에 만드는 부위(FilterBar 시트)는 CherrieRoot 와 상관없이 document.body 로 포털한다
 */
export declare function CherrieRoot(props: { children?: React.ReactNode; idPrefix?: string }): React.ReactElement;

/** 속성 묶음의 attrs → React prop(true → "" 또는 참·거짓 prop 의 true, false·null → undefined) */
export declare function normalizeAttrs(attrs: Record<string, unknown> | undefined): Record<string, unknown>;
/** style 키 케밥 → 낙타(--x 는 그대로) */
export declare function normalizeStyle(style: Record<string, string | null | undefined> | undefined): Record<string, string> | undefined;
