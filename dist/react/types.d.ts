/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/types.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: scripts/gen/react.mjs + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { AsProps, EventProps } from "../headless/react/types.js";

/**
 * 공급자 공통 prop. Api 는 그 부품의 명령형 API, Events 는 사건 표(사건 이름 → detail)다. 둘 다 코어 명세에서 온다.
 * on<사건> 은 코어가 내는 cherrie-<부품>:<사건> 을 (detail, event) 로 받는다(select → onSelect):
 * 표에 없는 이름(오타)은 타입 오류이고, 줄 안에 쓴 처리 함수의 detail 은 추론된다
 */
export type ProviderProps<Api = Record<string, (...args: unknown[]) => unknown>, Events = {}> = {
  children?: React.ReactNode;
  /** 부위 id 를 정해 줄 때(작성자 id 가 필요한 부위: Menu 의 content 등) */
  ids?: Record<string, string> | undefined;
  /** 명령형 API(open, close, setOptions …)를 받는 ref */
  apiRef?: React.Ref<Api | null> | undefined;
  /** 처음 항목({ 부위: 항목[] }). 코어가 목록을 그리는 부위(Upload 의 처음 행)에 마크업 대신 준다 */
  defaultItems?: Record<string, Array<Record<string, unknown>>> | undefined;
} & EventProps<Events>;

/** 부품의 명령형 API 타입: React.useRef<ApiOf<typeof Dialog> | null>(null) 로 apiRef 에 준다 */
export type ApiOf<C> = C extends { useApi(): infer A } ? NonNullable<A> : never;

/** 부위 태그의 요소 타입(HTML·SVG) */
export type PartElement<Tag extends string> = Tag extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[Tag] : Tag extends keyof SVGElementTagNameMap ? SVGElementTagNameMap[Tag] : Element;

/**
 * 스타일 입힌 부위(코어 없는 부품의 부위와 헤드리스 부품의 부위). 기본 태그의 속성과 변형 prop(V)을 받고(같은 이름의 네이티브 속성은 V 가 이긴다),
 * as 로 다른 태그나 컴포넌트를 고르면 고른 것의 prop 과 ref 를 받는다. 값은 React.forwardRef 가 만든 것이다.
 * React.ComponentProps<typeof Button> 은 기본 태그의 prop 이다(as 를 요구하지 않는다)
 */
export type StaticPart<Tag extends keyof React.JSX.IntrinsicElements, V = {}> =
  { <As extends React.ElementType>(props: AsProps<As, V>): React.ReactElement | null }
  & React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<Tag>, keyof V> & V & { as?: undefined } & React.RefAttributes<PartElement<Tag>>>;
