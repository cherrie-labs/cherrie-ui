/* Cherrie 헤드리스 React 연결 층의 타입. 계약은 ../CONTRACT.md 「요소를 그리는 연결 층」 */
import type * as React from "react";
import type { ComponentSpec } from "../core/contract";

/** 명령형 API(open, close, setOptions …). 부품마다 다르다 */
export type HeadlessApi = Record<string, (...args: any[]) => any>;

/** 디자인 묶음 갈고리: 코어가 그린 VNode 에 클래스와 아이콘 그림을 단다(src/design/decorate.js 의 describe) */
export type Decorate = (args: { component: string; part: string; tag: string; attrs: Record<string, any> }) =>
  | { className?: string; html?: string; attrs?: Record<string, any> }
  | null
  | undefined;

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

export type PartComponent = React.ForwardRefExoticComponent<PartProps & React.RefAttributes<any>>;

/** 공급자 컴포넌트 + 부위 컴포넌트(부위 이름의 낙타 대문자: Root, Panel, SourceOption …) */
export type HeadlessComponent = ((props: ProviderProps) => React.ReactElement) & {
  displayName?: string;
  /** 부위 이름을 직접 주는 부위 컴포넌트. part 에 여럿을 주면 한 요소가 그 부위를 모두 맡는다 */
  Part: React.ForwardRefExoticComponent<PartProps & { part: string | string[] } & React.RefAttributes<any>>;
  /** 가장 가까운 공급자의 명령형 API */
  useApi(): HeadlessApi | null;
  spec: ComponentSpec;
  [part: string]: any;
};

/** 부품 명세 하나로 React 컴포넌트를 만든다. 부품별 코드는 없다 */
/** 중첩 부품(명세의 nested)이 만들어 넣는 요소에 디자인을 적는 바닐라 꼴 갈고리(디자인 묶음의 createDecorator()) */
export type DecorateElement = (args: { component: string; part: string; element: Element }) => void;
export declare function createComponent(spec: ComponentSpec, opts?: { decorate?: Decorate; decorateElement?: DecorateElement; displayName?: string }): HeadlessComponent;

/**
 * 공유 저장소(서랍 쌓임 등)의 경계. 없으면 문서 하나에 저장소 하나다.
 * idPrefix 는 부위 id 앞에 붙는다. React 루트(섬)를 여럿 띄우면 섬마다 다른 값을 준다(서버 그리기의 identifierPrefix 와 같은 값).
 * 끝에 층 그릇(<div data-cherrie-layer style="display: contents">)을 그린다. 문서 body 에 만드는 부위(FilterBar 시트)를 그리로 포털한다.
 * 없으면 그 부위의 기준 요소 부모 끝으로 포털한다
 */
export declare function CherrieRoot(props: { children?: React.ReactNode; idPrefix?: string }): React.ReactElement;

/** 속성 묶음의 attrs → React prop(true → "" 또는 참·거짓 prop 의 true, false·null → undefined) */
export declare function normalizeAttrs(attrs: Record<string, unknown> | undefined): Record<string, unknown>;
/** style 키 케밥 → 낙타(--x 는 그대로) */
export declare function normalizeStyle(style: Record<string, string | null> | undefined): Record<string, string> | undefined;
