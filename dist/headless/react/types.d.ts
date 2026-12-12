/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/react/types.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* Cherrie 헤드리스 React 연결 층의 타입. 계약은 ../CONTRACT.md 「요소를 그리는 연결 층」.
   구현(index.js)의 JSDoc 과 공개 선언(index.d.ts)이 이 파일 하나를 함께 읽는다 */
import type * as React from "react";
import type { ApiObjectNotPartNames, ApiShape, AttrValue, ComponentSpec } from "../core/contract.js";

/** 타입을 적지 않은 명세의 명령형 API(open, close, setOptions …). 코어가 내는 명세는 부품마다 정확한 꼴(<부품>Api)을 싣는다 */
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

/** 명세의 API 타입 → 쓰는 쪽이 받는 꼴. 타입을 적지 않은 명세(ApiShape)는 인자를 가리지 않는 HeadlessApi 로 받는다 */
export type ApiOf<A> = ApiShape extends A ? HeadlessApi : A;

/** 공급자가 부품과 상관없이 받는 prop */
export interface CommonProviderProps<A = HeadlessApi> {
  children?: React.ReactNode;
  /** 부위 id. 작성자 id 가 필요한 부위(메뉴의 content, 콤보박스의 input)를 정한다 */
  ids?: Record<string, string> | undefined;
  /** 명령형 API 를 받는 ref */
  apiRef?: React.Ref<A | null> | undefined;
  /** 처음 항목({ 부위: 항목[] }). 코어가 목록을 그리는 부위(Upload 의 처음 행)는 마크업에서 읽을 수 없어 여기로 준다. 계약 변경(0.2 7단계 input) */
  defaultItems?: Record<string, Array<Record<string, unknown>>> | undefined;
  "aria-label"?: string | undefined;
}

/**
 * 사건 prop. 코어가 내는 cherrie-<부품>:<사건> 을 on<사건>(detail, event) 으로 받는다(select → onSelect, clear-search → onClearSearch).
 * E 는 명세의 사건 표(사건 이름 → detail)다. 표에 없는 이름(오타)은 타입 오류이고, 줄 안에 쓴 처리 함수의 detail 은 표에서 추론된다
 */
export type EventProps<E> = { [K in keyof E & string as `on${PartName<K>}`]?: ((detail: E[K], event: CustomEvent<E[K]>) => void) | undefined };

/** 제어 값 prop 으로 받는 값. 참·거짓이 아닌 값은 null(값 없음)도 받고, 배열은 읽기 전용 배열도 받는다(알리는 값은 고칠 수 있는 배열이라 setState 에 바로 넣는다) */
export type ControlIn<T> = T extends boolean ? T : T extends ReadonlyArray<infer U> ? readonly U[] | null : T | null;

/** 제어 값 prop. 명세의 controls 이름마다 <이름>·default<이름>·on<이름>Change (open·defaultOpen·onOpenChange). C 는 제어 값 표(이름 → 알리는 값) */
export type ControlProps<C> =
  & { [K in keyof C & string]?: ControlIn<C[K]> | undefined }
  & { [K in keyof C & string as `default${Capitalize<K>}`]?: ControlIn<C[K]> | undefined }
  & { [K in keyof C & string as `on${Capitalize<K>}Change`]?: ((value: C[K]) => void) | undefined };

/** 옵션 prop. 명세의 options 이름(alert, variant, async …). 제어 값과 이름이 같은 옵션(open)은 제어 값으로만 받는다. O 는 옵션 표 */
export type OptionProps<O, C = {}> = { [K in keyof O as K extends keyof C ? never : K]?: O[K] | undefined };

/**
 * 공급자 prop. DOM 을 그리지 않는다. 옵션·제어 값·사건을 prop 으로 받는다.
 * 코어가 내는 명세로 만든 공급자는 명세에 있는 이름만 받는다(없는 prop 은 타입 오류). 타입을 적지 않은 명세는 어떤 이름이든 받는다
 */
export type ProviderProps<A = HeadlessApi, E = Record<string, unknown>, O = Record<string, unknown>, C = Record<string, unknown>> =
  CommonProviderProps<A> & OptionProps<O, C> & ControlProps<C> & EventProps<E>;

/** 부위 태그의 요소 타입(HTML·SVG). 태그를 모르면 Element */
export type PartElement<Tag extends string> = string extends Tag ? Element : Tag extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[Tag] : Tag extends keyof SVGElementTagNameMap ? SVGElementTagNameMap[Tag] : Element;

/**
 * 부위 컴포넌트가 기본 태그로 받는 prop: 그 태그의 속성. 나머지 prop 은 요소에 그대로 간다.
 * 같은 이름의 처리기는 작성자 것이 먼저 불리고, preventDefault() 하면 코어 처리기를 건너뛴다.
 * 태그를 모르는 명세(타입을 적지 않은 것)는 어떤 prop 이든 받는다
 */
export type PartProps<Tag extends string = string> =
  string extends Tag ? React.HTMLAttributes<HTMLElement> & { as?: React.ElementType; [prop: string]: unknown }
    : Tag extends keyof React.JSX.IntrinsicElements ? React.ComponentPropsWithoutRef<Tag>
    : React.HTMLAttributes<HTMLElement>;

/** as 로 고른 것이 그리는 요소. 태그 이름이면 그 요소이고, 컴포넌트면 알 수 없다 */
export type AsElement<As> = As extends string ? PartElement<As> : unknown;

/** as 로 태그나 컴포넌트를 고른 부위의 prop: 고른 것의 prop 과 ref. Own 은 부위가 스스로 읽는 prop(같은 이름이면 Own 이 이긴다) */
export type AsProps<As extends React.ElementType, Own = {}> =
  { as: As } & Omit<React.ComponentPropsWithoutRef<As>, keyof Own | "as"> & Own & { ref?: React.Ref<AsElement<As>> | undefined };

/**
 * 부위 컴포넌트. as 가 없으면 기본 태그(명세의 PartSpec.tag)의 속성과 그 요소의 ref 를 받고,
 * as 로 태그(as="a")나 컴포넌트(as={Link})를 고르면 고른 것의 prop 과 ref 를 받는다. 어느 쪽이든 없는 prop 은 타입 오류다.
 * 값은 React.forwardRef 가 만든 것이다. React.ComponentProps<typeof 부위> 는 기본 태그의 prop 이다
 */
export type PartComponent<Tag extends string = string> = string extends Tag
  ? React.ForwardRefExoticComponent<PartProps & React.RefAttributes<Element>>
  : { <As extends React.ElementType>(props: AsProps<As>): React.ReactElement | null }
    & React.ForwardRefExoticComponent<PartProps<Tag> & { as?: undefined } & React.RefAttributes<PartElement<Tag>>>;

/** 부위 이름을 직접 주는 부위 컴포넌트. part 에 여럿을 주면 한 요소가 그 부위를 모두 맡는다 */
export type NamedPartComponent<Part extends string = string> = React.ForwardRefExoticComponent<PartProps & { part: Part | Part[] } & React.RefAttributes<Element>>;

/** 생성 부품용: 이 부위가 맡는 자리 후보의 순위를 아래로 알린다 */
export type ScopeComponent = (props: { ranks: Record<string, number>; children?: React.ReactNode }) => React.ReactElement;

/** 생성 부품용: 만들어 넣는 부위의 자리 후보 하나. 순위가 가장 앞선 후보 하나만 그린다 */
export type SlotComponent = (props: { part: string; rank: number; render: React.ElementType }) => React.ReactElement | null;

/** 공급자 컴포넌트에 이름으로 붙는 것(부위 컴포넌트 말고) */
export interface HeadlessStatics<A extends ApiObjectNotPartNames = ApiShape, E extends object = Record<string, unknown>, P extends Record<string, string> = Record<string, string>, O extends object = Record<string, unknown>, C extends object = Record<string, unknown>> {
  displayName?: string;
  Part: NamedPartComponent<keyof P & string>;
  Scope: ScopeComponent;
  Slot: SlotComponent;
  /** 가장 가까운 공급자의 명령형 API */
  useApi(): ApiOf<A> | null;
  /** 생성 부품용: 부위 컴포넌트를 감싼 컴포넌트를 그 부위로 알린다(붙기 전에 자식에서 항목을 미리 훑을 때 쓴다) */
  alias(wrapper: object, part: keyof P & string): void;
  spec: ComponentSpec<A, E, P, O, C>;
}

/** 부위 이름 → 부위 컴포넌트 이름(낙타 대문자: root → Root, select-all → SelectAll). 사건 이름 → prop 이름에도 쓴다. 구현은 dom/instance.js 의 pascal */
export type PartName<S extends string> = string extends S ? Capitalize<string> : S extends `${infer A}${"-" | "_" | ":"}${infer B}` ? `${Capitalize<A>}${PartName<B>}` : Capitalize<S>;

/**
 * 공급자 컴포넌트 + 부위 컴포넌트(부위 이름의 낙타 대문자: Root, Panel, SourceOption …).
 * 타입 인자는 명세(ComponentSpec)의 것과 같다. 코어가 내는 명세는 모두 적어 두어 없는 부위(<Dialog.Opner>)·없는 prop·틀린 사건 처리 함수가 타입 오류다.
 * 타입을 적지 않은 명세(직접 만든 것)는 「대문자로 시작하는 이름이면 부위 컴포넌트」로 받는다
 */
export type HeadlessComponent<A extends ApiObjectNotPartNames = ApiShape, E extends object = Record<string, unknown>, P extends Record<string, string> = Record<string, string>, O extends object = Record<string, unknown>, C extends object = Record<string, unknown>> =
  ((props: ProviderProps<ApiOf<A>, E, O, C>) => React.ReactElement) & HeadlessStatics<A, E, P, O, C> & {
    [K in keyof P & string as PartName<K>]: PartComponent<P[K]>;
  };

/** 명세 타입 하나로 적는 헤드리스 부품: HeadlessOf<DialogSpec> */
export type HeadlessOf<S> = S extends ComponentSpec<infer A extends ApiObjectNotPartNames, infer E extends object, infer P extends Record<string, string>, infer O extends object, infer C extends object> ? HeadlessComponent<A, E, P, O, C> : never;
