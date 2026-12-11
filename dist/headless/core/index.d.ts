/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/index.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/*
 * @cherrie-labs/ui/headless 의 공개 타입. 구현은 같은 폴더의 index.js 다.
 * 계약 타입은 contract.d.ts 하나에 있고 여기서는 다시 내보내기만 한다.
 * 내보낸 이름·인자 수·반환이 index.js 와 맞는지는 tools/types/check-dts.mjs 가 구현에서 뽑은 선언과 기계로 대조한다.
 * index.js 에 내보내기를 더하면 여기에도 한 줄을 더한다.
 * 명세의 타입(<이름>Spec: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표)은 spec-types.d.ts 에 생성된다.
 * 부위 표가 구현의 부위와 맞는지도 check-dts.mjs 가 본다. React 연결 층이 이 타입으로 부위 컴포넌트·사건 prop·API 의 타입을 만든다.
 */
import type {
  ApiShape, AttrValue, ComponentSpec, ControlSpec, Effect, EventName, Handler, Machine, MachineEvent, PropBundle, Ref, VNode
} from "./contract.js";

export type * from "./contract.js";

/** createMachine 에 넘기는 기계 정의. 설명은 machine.js 의 JSDoc */
export interface MachineDef<S, A extends ApiShape = ApiShape> {
  initial: S;
  transition: (state: S, event: MachineEvent, fx: Effect[]) => S;
  props: (state: S, part: string, key: string | undefined, send: (e: MachineEvent) => void) => PropBundle | null;
  children?: (state: S, part: string, send: (e: MachineEvent) => void) => Array<VNode | string> | undefined;
  api?: (send: (e: MachineEvent) => void, get: () => S) => A;
  onDestroy?: (state: S) => void;
  onConnect?: (send: (e: MachineEvent) => void, get: () => S) => () => void;
  controls?: Record<string, ControlSpec<S>>;
  facts?: string[];
  after?: (prev: S, next: S, send: (e: MachineEvent) => void) => void;
}

/* 생성 시작: 명세 선언 — 고치지 않는다. 원천: 코어 모듈의 JSDoc 과 실행 값 + scripts/gen/spec-types.mjs. 다시 만들기: node scripts/gen/build.mjs */
import type { AccordionSpec, AppShellSpec, BannerSpec, BottomSheetSpec, CalendarSpec, ChartSpec, ChatSpec, ChatPanelSpec, CodeBlockSpec, ComboboxSpec, CommandPaletteSpec, ComposerSpec, ContextMenuSpec, CopySpec, DatatableSpec, DateInputSpec, DateRangeInputSpec, DatetimeInputSpec, DialogSpec, DrawerSpec, FieldValidateSpec, FilterBarSpec, FormLayoutSpec, FrameSpec, HoverCardSpec, InlineConfirmSpec, ListSpec, MenuSpec, MermaidSpec, MetadataListSpec, MobileMenuSpec, MobileNavSpec, MultiSelectSpec, NumberInputSpec, OtpInputSpec, OverflowSpec, OverflowListSpec, PaginationSpec, PopoverSpec, RowListSpec, ScrollAreaSpec, SegmentedSpec, SelectSpec, SidebarSpec, SliderSpec, StatSpec, StepperSpec, TableOfContentsSpec, TabsSpec, TagInputSpec, TimeInputSpec, TimerSpec, TimestampSpec, ToastSpec, ToggleButtonSpec, ToggleGroupSpec, ToolbarSpec, TooltipSpec, TopNavSpec, TreeListSpec, UploadSpec } from "./spec-types.js";
export type * from "./spec-types.js";
export declare const accordion: AccordionSpec;
export declare const appShell: AppShellSpec;
export declare const banner: BannerSpec;
export declare const bottomSheet: BottomSheetSpec;
export declare const calendar: CalendarSpec;
export declare const chart: ChartSpec;
export declare const chat: ChatSpec;
export declare const chatPanel: ChatPanelSpec;
export declare const codeBlock: CodeBlockSpec;
export declare const combobox: ComboboxSpec;
export declare const commandPalette: CommandPaletteSpec;
export declare const composer: ComposerSpec;
export declare const contextMenu: ContextMenuSpec;
export declare const copy: CopySpec;
export declare const copyButton: CopySpec;
export declare const datatable: DatatableSpec;
export declare const dateInput: DateInputSpec;
export declare const dateRangeInput: DateRangeInputSpec;
export declare const datetimeInput: DatetimeInputSpec;
export declare const dialog: DialogSpec;
export declare const drawer: DrawerSpec;
export declare const fieldValidate: FieldValidateSpec;
export declare const filterBar: FilterBarSpec;
export declare const formLayout: FormLayoutSpec;
export declare const frame: FrameSpec;
export declare const hoverCard: HoverCardSpec;
export declare const inlineConfirm: InlineConfirmSpec;
export declare const list: ListSpec;
export declare const menu: MenuSpec;
export declare const mermaid: MermaidSpec;
export declare const metadataList: MetadataListSpec;
export declare const mobileMenu: MobileMenuSpec;
export declare const mobileNav: MobileNavSpec;
export declare const multiSelect: MultiSelectSpec;
export declare const numberInput: NumberInputSpec;
export declare const otpInput: OtpInputSpec;
export declare const overflow: OverflowSpec;
export declare const overflowList: OverflowListSpec;
export declare const pagination: PaginationSpec;
export declare const popover: PopoverSpec;
export declare const rowList: RowListSpec;
export declare const scrollArea: ScrollAreaSpec;
export declare const segmented: SegmentedSpec;
export declare const select: SelectSpec;
export declare const sidebar: SidebarSpec;
export declare const slider: SliderSpec;
export declare const stat: StatSpec;
export declare const stepper: StepperSpec;
export declare const tableOfContents: TableOfContentsSpec;
export declare const tabs: TabsSpec;
export declare const tagInput: TagInputSpec;
export declare const timeInput: TimeInputSpec;
export declare const timer: TimerSpec;
export declare const timestamp: TimestampSpec;
export declare const toast: ToastSpec;
export declare const toc: TableOfContentsSpec;
export declare const toggleButton: ToggleButtonSpec;
export declare const toggleGroup: ToggleGroupSpec;
export declare const toolbar: ToolbarSpec;
export declare const tooltip: TooltipSpec;
export declare const topNav: TopNavSpec;
export declare const treeList: TreeListSpec;
export declare const upload: UploadSpec;
/* 생성 끝: 명세 선언 */

/** 바닐라 연결 층이 data-cherrie 값으로 찾는 명세 목록 */
export declare const specs: ComponentSpec[];

export declare function createMachine<S, A extends ApiShape = ApiShape>(def: MachineDef<S, A>): Machine<S, A> & { getState(): S };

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
