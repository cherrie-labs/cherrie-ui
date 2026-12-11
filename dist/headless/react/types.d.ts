/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/react/types.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* Cherrie 헤드리스 React 연결 층의 타입. 계약은 ../CONTRACT.md 「요소를 그리는 연결 층」.
   구현(index.js)의 JSDoc 과 공개 선언(index.d.ts)이 이 파일 하나를 함께 읽는다 */
import type * as React from "react";
import type { AttrValue, ComponentSpec } from "../core/contract.js";

/** 명령형 API(open, close, setOptions …). 부품마다 다르다. 인자와 돌려주는 값은 코어가 타입을 적지 않아 unknown 이다 */
export type HeadlessApi = Record<string, (...args: unknown[]) => unknown>;

/** 디자인 묶음 갈고리: 코어가 그린 VNode 에 클래스와 아이콘 그림을 단다(src/design/decorate.js 의 describe) */
export type Decorate = (args: { component: string; part: string; tag: string; attrs: Record<string, AttrValue> }) =>
  | { className?: string; html?: string; attrs?: Record<string, AttrValue> }
  | null
  | undefined;

/** 중첩 부품(명세의 nested)이 만들어 넣는 요소에 디자인을 적는 바닐라 꼴 갈고리(디자인 묶음의 createDecorator()) */
export type DecorateElement = (args: { component: string; part: string; element: Element }) => void;

/** createComponent 의 둘째 인자 */
export interface CreateOptions {
  decorate?: Decorate;
  decorateElement?: DecorateElement;
  displayName?: string;
}

/**
 * 공급자 prop. DOM 을 그리지 않는다.
 * - 옵션: 명세의 options 이름(alert, variant, async, creatable …). 없으면 그린 문서에서 읽는다
 * - 제어 값: 명세의 controls 이름마다 <이름>·default<이름>·on<이름>Change (open·defaultOpen·onOpenChange, value·defaultValue·onValueChange)
 * - 사건: cherrie-<부품>:<사건> 을 on<사건>(detail, event) 으로 받는다(onSelect, onQuery, onCreate, onOpen, onClose …)
 */
export interface ProviderProps {
  children?: React.ReactNode;
  /** 부위 id. 작성자 id 가 필요한 부위(메뉴의 content, 콤보박스의 input)를 정한다 */
  ids?: Record<string, string>;
  /** 명령형 API 를 받는 ref */
  apiRef?: React.Ref<HeadlessApi | null>;
  /** 처음 항목({ 부위: 항목[] }). 코어가 목록을 그리는 부위(Upload 의 처음 행)는 마크업에서 읽을 수 없어 여기로 준다. 계약 변경(0.2 7단계 input) */
  defaultItems?: Record<string, Array<Record<string, unknown>>>;
  "aria-label"?: string;
  [prop: string]: unknown;
}

/** 부위 컴포넌트 prop. 나머지 prop 은 요소에 그대로 간다. 같은 이름의 처리기는 작성자 것이 먼저 불리고, preventDefault() 하면 코어 처리기를 건너뛴다 */
export type PartProps = React.HTMLAttributes<HTMLElement> & {
  /** 태그 바꾸기(기본은 명세의 PartSpec.tag) */
  as?: React.ElementType;
  [prop: string]: unknown;
};

/** 부위 컴포넌트. ref 는 그 부위가 그린 요소다(태그는 명세와 as 가 정하므로 타입은 Element 다) */
export type PartComponent = React.ForwardRefExoticComponent<PartProps & React.RefAttributes<Element>>;

/** 부위 이름을 직접 주는 부위 컴포넌트. part 에 여럿을 주면 한 요소가 그 부위를 모두 맡는다 */
export type NamedPartComponent = React.ForwardRefExoticComponent<PartProps & { part: string | string[] } & React.RefAttributes<Element>>;

/** 생성 부품용: 이 부위가 맡는 자리 후보의 순위를 아래로 알린다 */
export type ScopeComponent = (props: { ranks: Record<string, number>; children?: React.ReactNode }) => React.ReactElement;

/** 생성 부품용: 만들어 넣는 부위의 자리 후보 하나. 순위가 가장 앞선 후보 하나만 그린다 */
export type SlotComponent = (props: { part: string; rank: number; render: React.ElementType }) => React.ReactElement | null;

/** 공급자 컴포넌트에 이름으로 붙는 것(부위 컴포넌트 말고) */
export interface HeadlessStatics<Part extends string = string> {
  displayName?: string;
  Part: NamedPartComponent;
  Scope: ScopeComponent;
  Slot: SlotComponent;
  /** 가장 가까운 공급자의 명령형 API */
  useApi(): HeadlessApi | null;
  spec: ComponentSpec<Part>;
}

/** 부위 이름 → 부위 컴포넌트 이름(낙타 대문자: root → Root, select-all → SelectAll). 구현은 dom/instance.js 의 pascal */
export type PartName<S extends string> = string extends S ? Capitalize<string> : S extends `${infer A}${"-" | "_" | ":"}${infer B}` ? `${Capitalize<A>}${PartName<B>}` : Capitalize<S>;

/**
 * 공급자 컴포넌트 + 부위 컴포넌트(부위 이름의 낙타 대문자: Root, Panel, SourceOption …).
 * Part 는 명세의 부위 이름이다. 코어가 내는 명세는 이름을 적어 두어 없는 부위(<Dialog.Opner>)가 타입 오류다.
 * 부위 이름을 적지 않은 명세(직접 만든 것)는 「대문자로 시작하는 이름이면 부위 컴포넌트」로 받는다
 */
export type HeadlessComponent<Part extends string = string> = ((props: ProviderProps) => React.ReactElement) & HeadlessStatics<Part> & {
  [K in Part as PartName<K>]: PartComponent;
};
