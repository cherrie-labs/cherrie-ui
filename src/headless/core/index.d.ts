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
