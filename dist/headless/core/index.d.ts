/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/index.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/*
 * @cherrie-labs/ui/headless 의 공개 타입. 구현은 같은 폴더의 index.js 다.
 * 계약 타입은 contract.d.ts 하나에 있고 여기서는 다시 내보내기만 한다.
 * 내보낸 이름·인자 수·반환이 index.js 와 맞는지는 tools/types/check-dts.mjs 가 구현에서 뽑은 선언과 기계로 대조한다.
 * index.js 에 내보내기를 더하면 여기에도 한 줄을 더한다.
 * 명세마다 부위 이름을 ComponentSpec<"root" | …> 로 적는다. 구현의 부위 이름과 맞는지도 check-dts.mjs 가 본다
 * (어긋나면 고칠 줄을 알려 준다). React 연결 층이 이 이름으로 부위 컴포넌트의 타입을 만든다.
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

export declare const dialog: ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back">;
export declare const drawer: ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back">;
export declare const menu: ComponentSpec<"root" | "content" | "item">;
export declare const combobox: ComponentSpec<"root" | "input" | "source" | "sourceOption" | "hidden" | "clear" | "toggle" | "listbox" | "live">;
export declare const multiSelect: ComponentSpec<"root" | "input" | "source" | "sourceOption" | "tagList" | "clear" | "toggle" | "values" | "listbox" | "live">;
export declare const select: ComponentSpec<"root" | "source" | "sourceOption" | "label" | "trigger" | "listbox" | "sheet">;
export declare const contextMenu: ComponentSpec<"root" | "target" | "content" | "submenu" | "item">;
export declare const list: ComponentSpec<"root" | "option">;
export declare const rowList: ComponentSpec<"root" | "row" | "action">;
export declare const treeList: ComponentSpec<"root" | "item" | "group">;
export declare const toggleButton: ComponentSpec<"root">;
export declare const toggleGroup: ComponentSpec<"root" | "item">;
export declare const segmented: ComponentSpec<"root" | "thumb" | "item" | "input">;
export declare const toolbar: ComponentSpec<"root" | "strip" | "group" | "sep" | "item" | "more">;
export declare const commandPalette: ComponentSpec<"root" | "opener" | "closer" | "panel" | "input" | "list" | "crumb" | "empty" | "emptyTitle" | "emptyText" | "status">;
export declare const tabs: ComponentSpec<"root" | "list" | "tab" | "panel" | "indicator">;
export declare const accordion: ComponentSpec<"root" | "item" | "trigger">;
export declare const stepper: ComponentSpec<"root" | "step" | "status">;
export declare const pagination: ComponentSpec<"root">;
export declare const sidebar: ComponentSpec<"root" | "item" | "toggle" | "sub">;
export declare const mobileNav: ComponentSpec<"root" | "item" | "toggle" | "sub">;
export declare const mobileMenu: ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back" | "link">;
export declare const topNav: ComponentSpec<"root" | "scroller">;
export declare const scrollArea: ComponentSpec<"root">;
export declare const appShell: ComponentSpec<"root" | "toggle" | "detail" | "detailTitle" | "detailClose" | "drawerLink">;
export declare const tableOfContents: ComponentSpec<"root" | "title" | "list" | "toggle" | "link" | "target" | "scroller">;
export declare const frame: ComponentSpec<"root" | "region" | "heading" | "current" | "opener" | "view" | "skip">;
export declare const toc: ComponentSpec<"root" | "title" | "list" | "toggle" | "link" | "target" | "scroller">;
export declare const timestamp: ComponentSpec<"root">;
export declare const stat: ComponentSpec<"root">;
export declare const metadataList: ComponentSpec<"root" | "copy" | "live">;
export declare const timer: ComponentSpec<"root" | "display" | "action" | "when" | "live">;
export declare const codeBlock: ComponentSpec<"root" | "code" | "copy" | "copy-label" | "status" | "expand" | "expand-label">;
export declare const chat: ComponentSpec<"root" | "jump" | "retry" | "cite" | "copy" | "live">;
export declare const composer: ComponentSpec<"root" | "input" | "send" | "stop">;
export declare const chatPanel: ComponentSpec<"root" | "launcher" | "input" | "composer" | "list" | "close" | "suggest">;
export declare const chart: ComponentSpec<"root" | "plot" | "legend-item">;
export declare const mermaid: ComponentSpec<"root" | "tablist" | "tab" | "zoom-out" | "zoom-in" | "fit" | "zoom-label" | "viewport" | "source" | "copy" | "status">;
export declare const overflow: ComponentSpec<"root">;
export declare const datatable: ComponentSpec<"root" | "toolbar" | "bulk" | "search" | "filter" | "action" | "clear" | "count" | "head" | "sort" | "select-all" | "body" | "row" | "select" | "expand" | "clear-search" | "page" | "size" | "live">;
export declare const calendar: ComponentSpec<"root">;
export declare const dateInput: ComponentSpec<"root" | "label" | "box" | "input" | "clear" | "toggle" | "pop" | "hidden" | "error">;
export declare const dateRangeInput: ComponentSpec<"root" | "label" | "help" | "box" | "start" | "sep" | "end" | "clear" | "toggle" | "pop" | "hiddenStart" | "hiddenEnd" | "live" | "error">;
export declare const datetimeInput: ComponentSpec<"root" | "label" | "row" | "dateHost" | "timeHost" | "dateField" | "timeField" | "timeClear" | "help" | "tz" | "hidden" | "error">;
export declare const timeInput: ComponentSpec<"root" | "label" | "box" | "input" | "toggle" | "pop" | "hidden" | "error">;
export declare const numberInput: ComponentSpec<"root" | "input" | "minus" | "unit" | "plus" | "hidden" | "error">;
export declare const otpInput: ComponentSpec<"root" | "cells" | "hidden" | "error" | "timer" | "resend" | "hint">;
export declare const tagInput: ComponentSpec<"root" | "control" | "input" | "tags" | "source" | "sourceOption" | "values" | "error" | "listbox" | "live">;
export declare const slider: ComponentSpec<"root" | "input" | "output">;
export declare const fieldValidate: ComponentSpec<"root" | "control" | "error">;
export declare const formLayout: ComponentSpec<"root" | "summary" | "title" | "list" | "control">;
export declare const upload: ComponentSpec<"root" | "drop" | "input" | "list" | "row">;
export declare const popover: ComponentSpec<"root" | "content" | "closer">;
export declare const tooltip: ComponentSpec<"root" | "tip" | "trigger">;
export declare const hoverCard: ComponentSpec<"root" | "card" | "trigger">;
export declare const banner: ComponentSpec<"root" | "closer">;
export declare const toast: ComponentSpec<"root" | "trigger" | "status" | "alert">;
export declare const inlineConfirm: ComponentSpec<"root" | "start" | "box" | "confirm" | "cancel" | "error">;
export declare const copyButton: ComponentSpec<"root" | "target" | "icon" | "bubble" | "live">;
export declare const copy: ComponentSpec<"root" | "target" | "icon" | "bubble" | "live">;
export declare const bottomSheet: ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back" | "grabber">;
export declare const overflowList: ComponentSpec<"root" | "track" | "item" | "more" | "panel" | "list" | "measure" | "gauge">;
export declare const filterBar: ComponentSpec<"root" | "search" | "group" | "toggle" | "sheet" | "reset">;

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
