/*
 * cherrie/headless 의 공개 타입. 구현은 같은 폴더의 index.js 다.
 * 계약 타입은 contract.d.ts 하나에 있고 여기서는 다시 내보내기만 한다.
 * 내보낸 이름·인자 수·반환이 index.js 와 맞는지는 tools/types/check-dts.mjs 가 구현에서 뽑은 선언과 기계로 대조한다.
 * index.js 에 내보내기를 더하면 여기에도 한 줄을 더한다.
 */
import type {
  AttrValue, ComponentSpec, ControlSpec, Effect, EventName, Handler, Machine, MachineEvent, PropBundle, Ref, VNode
} from "./contract.js";

export type * from "./contract.js";

/** createMachine 에 넘기는 기계 정의. 설명은 machine.js 의 JSDoc */
export interface MachineDef<S> {
  initial: S;
  transition: (state: S, event: MachineEvent, fx: Effect[]) => S;
  props: (state: S, part: string, key: string | undefined, send: (e: MachineEvent) => void) => PropBundle | null;
  children?: (state: S, part: string, send: (e: MachineEvent) => void) => Array<VNode | string> | undefined;
  api?: (send: (e: MachineEvent) => void, get: () => S) => Record<string, (...args: never[]) => unknown>;
  onDestroy?: (state: S) => void;
  onConnect?: (send: (e: MachineEvent) => void, get: () => S) => () => void;
  controls?: Record<string, ControlSpec<S>>;
  facts?: string[];
  after?: (prev: S, next: S, send: (e: MachineEvent) => void) => void;
}

export declare const dialog: ComponentSpec;
export declare const drawer: ComponentSpec;
export declare const menu: ComponentSpec;
export declare const combobox: ComponentSpec;
export declare const multiSelect: ComponentSpec;
export declare const select: ComponentSpec;
export declare const contextMenu: ComponentSpec;
export declare const list: ComponentSpec;
export declare const rowList: ComponentSpec;
export declare const treeList: ComponentSpec;
export declare const toggleButton: ComponentSpec;
export declare const toggleGroup: ComponentSpec;
export declare const segmented: ComponentSpec;
export declare const toolbar: ComponentSpec;
export declare const commandPalette: ComponentSpec;
export declare const tabs: ComponentSpec;
export declare const accordion: ComponentSpec;
export declare const stepper: ComponentSpec;
export declare const pagination: ComponentSpec;
export declare const sidebar: ComponentSpec;
export declare const mobileNav: ComponentSpec;
export declare const mobileMenu: ComponentSpec;
export declare const topNav: ComponentSpec;
export declare const scrollArea: ComponentSpec;
export declare const appShell: ComponentSpec;
export declare const tableOfContents: ComponentSpec;
export declare const frame: ComponentSpec;
export declare const toc: ComponentSpec;
export declare const timestamp: ComponentSpec;
export declare const stat: ComponentSpec;
export declare const metadataList: ComponentSpec;
export declare const timer: ComponentSpec;
export declare const codeBlock: ComponentSpec;
export declare const chat: ComponentSpec;
export declare const composer: ComponentSpec;
export declare const chatPanel: ComponentSpec;
export declare const chart: ComponentSpec;
export declare const mermaid: ComponentSpec;
export declare const overflow: ComponentSpec;
export declare const datatable: ComponentSpec;
export declare const calendar: ComponentSpec;
export declare const dateInput: ComponentSpec;
export declare const dateRangeInput: ComponentSpec;
export declare const datetimeInput: ComponentSpec;
export declare const timeInput: ComponentSpec;
export declare const numberInput: ComponentSpec;
export declare const otpInput: ComponentSpec;
export declare const tagInput: ComponentSpec;
export declare const slider: ComponentSpec;
export declare const fieldValidate: ComponentSpec;
export declare const formLayout: ComponentSpec;
export declare const upload: ComponentSpec;
export declare const popover: ComponentSpec;
export declare const tooltip: ComponentSpec;
export declare const hoverCard: ComponentSpec;
export declare const banner: ComponentSpec;
export declare const toast: ComponentSpec;
export declare const inlineConfirm: ComponentSpec;
export declare const copyButton: ComponentSpec;
export declare const copy: ComponentSpec;
export declare const bottomSheet: ComponentSpec;
export declare const overflowList: ComponentSpec;
export declare const filterBar: ComponentSpec;

/** 바닐라 연결 층이 data-cherrie 값으로 찾는 명세 목록 */
export declare const specs: ComponentSpec[];

export declare function createMachine<S>(def: MachineDef<S>): Machine<S> & { getState(): S };

/** 값 없는 상태 속성(data-open 등): 참이면 true, 거짓이면 false */
export declare function flag(on: unknown): boolean;
/** ARIA 참·거짓 값. 거짓도 "false" 로 적는다 */
export declare function ariaBool(on: unknown): "true" | "false";
/** 부위 참조 */
export declare function ref(part: string, key?: string): Ref;
/** 속성 묶음 하나 */
export declare function bundle(
  attrs?: Record<string, AttrValue>,
  on?: Partial<Record<EventName, Handler>>,
  style?: Record<string, string | null>
): PropBundle;

/** 서식 함수의 선택값 */
export interface FormatOptions {
  decimals?: number;
  locale?: string;
  style?: string;
  trim?: boolean;
}

/** 날짜·수·크기·시간 서식. 값을 읽지 못하면 줄표(—)를 돌려준다 */
export interface Formatter {
  locale: string;
  date(v: unknown, style?: string): string;
  relative(v: unknown, now?: unknown): string;
  day(v: unknown, now?: unknown): string;
  number(n: unknown, o?: FormatOptions): string;
  percent(n: unknown, o?: FormatOptions): string;
  currency(n: unknown, code?: string): string;
  bytes(n: unknown): string;
  duration(ms: unknown): string;
  compact(n: unknown, o?: FormatOptions): string;
  particle(word: unknown, pair: string): string;
  josa(word: unknown, pair: string): string;
}

/** 언어·시간대를 정한 서식 묶음을 만든다 */
export declare function createFormat(opts?: { locale?: string; timeZone?: string }): Formatter;
/** 기본 서식 묶음(문서 언어) */
export declare const format: Formatter;
/** 초 → 「분:초」(withHours 면 「시:분:초」) */
export declare function clock(sec: number, withHours?: boolean): string;
/** 바이트 수 → 「1.2 MB」 꼴 */
export declare function bytes(n: unknown): string;
/** 밀리초 → 「1분 20초」 꼴 */
export declare function duration(ms: unknown): string;
/** 전역 설정(기준 시각)을 바꾸고 지금 설정을 돌려준다 */
export declare function config(opts?: { now?: unknown }): { now: unknown };
