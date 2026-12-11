/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/spec-types.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/headless/core/*.js 의 JSDoc(<부품>Api·<부품>Events)과 명세의 실행 값 + scripts/gen/spec-types.mjs. 다시 만들기: node scripts/gen/build.mjs */
/* 코어 명세의 타입. <이름>Spec 하나가 명령형 API, 사건 표(사건 이름 → detail), 부위 표(부위 이름 → 기본 태그), 옵션 표, 제어 값 표를 싣는다 */
import type { ComponentSpec } from "./contract.js";

export type AccordionApi = { toggle: (index: number, force?: boolean) => void };

export type AppShellApi = {
  openDetail: (id: string, opener?: string | { id: string } | null) => void,
  closeDetail: (id: string) => void,
  toggleDetail: (id: string) => void,
};

export type AppShellEvents = { "detail-open": {}, "detail-close": {} };

export type BannerApi = { dismiss: () => void, show: () => void };

export type BannerEvents = { dismiss: { banner: Element | null } };

export type BottomSheetApi = DialogApi & {
  snap: (name?: string) => "half" | "full",
  isOpen: () => boolean,
};

export type BottomSheetEvents = DialogEvents & { snap: { snap: "half" | "full" } };

export type CalendarApi = {
  getValue: () => string,
  getRange: () => { start: string, end: string },
  setValue: (iso?: string | null) => void,
  setRange: (start?: string | null, end?: string | null) => void,
  setMarks: (map?: Record<string, number | boolean | { count?: number }> | null, opts?: { label?: string }) => void,
  mark: (map?: Record<string, number | boolean | { count?: number }> | null, opts?: { label?: string }) => void,
  setView: (year: number, month: number) => void,
  setOptions: (patch?: {
    mode?: "single" | "range", weekStart?: number, months?: number, min?: string, max?: string,
    isDisabled?: ((d: Date, iso: string) => boolean) | null, weekends?: boolean, disableWeekends?: boolean,
    marks?: Record<string, number | boolean | { count?: number }>, markLabel?: string,
    name?: string, nameStart?: string, nameEnd?: string, month?: string, today?: string,
    value?: string, start?: string, end?: string,
  }) => void,
  reset: () => void,
  focus: () => void,
};

export type CalendarEvents = { change: { value?: string, start?: string, end?: string, complete?: boolean } };

export type ChartApi = { point: (i: number) => void, clear: () => void };

export type ChartEvents = { series: { hidden: string[] }, active: { index: number, key: boolean } };

export type ChatApi = { scrollToEnd: (smooth?: boolean) => void };

export type ChatEvents = {
  retry: { message: Element | null },
  cite: { cite: string | null, message: Element | null },
  copy: { text: string, message: Element | null },
};

export type ChatPanelApi = { open: () => void, close: () => void, toggle: () => void };

export type ChatPanelEvents = { open: {}, close: {} };

export type CodeBlockApi = { copy: () => void, toggle: () => void };

export type ComboboxApi = {
  setOptions: (list: ReadonlyArray<{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean }>, meta?: { id?: number, q?: string }) => void,
  setLoading: (on: boolean) => void,
  setValue: (value: string | number | null, label?: string) => void,
  getValue: () => string,
  open: () => void,
  close: () => void,
  clear: () => void,
};

export type ComboboxEvents = {
  query: { q: string, id: number },
  select: { value: string, label: string, option: { value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean, created?: boolean } | null, created: boolean },
  create: { value: string, label: string },
};

export type CommandPaletteApi = DialogApi & {
  toggle: () => void,
  setItems: (items: ReadonlyArray<{ id?: string, name: string, group?: string, hint?: string, icon?: string, kbd?: string | readonly string[],
    keywords?: string | readonly string[], children?: readonly unknown[], placeholder?: string }>) => void,
};

export type CommandPaletteEvents = DialogEvents & {
  run: { id: string | undefined, item: { id?: string, name: string, group?: string, hint?: string, icon?: string, kbd?: string | string[],
    keywords?: string | string[], children?: unknown[], placeholder?: string } },
};

export type ComposerApi = { setStreaming: (on: boolean) => void, setValue: (text: string) => void };

export type ComposerEvents = { send: { text: string }, stop: {} };

export type ContextMenuApi = { open: (x: number, y: number) => void, close: () => void };

export type ContextMenuEvents = {
  open: { target: Element | null, x: number, y: number },
  select: { item: Element | null, value: string, checked: boolean, target: Element | null },
};

export type CopyButtonApi = { copy: () => void };

export type CopyButtonEvents = { done: { text: string, ok: boolean } };

export type DatatableApi = {
  setRows: (rows: ReadonlyArray<{ key: string | number, cells?: Record<string, unknown> }>, opts?: { total?: number, page?: number, announce?: boolean, id?: number }) => void,
  isLatest: (id: number | null | undefined) => boolean,
  sync: (data: { rows?: ReadonlyArray<{ key: string | number, cells?: Record<string, unknown> }>, hidden?: readonly string[], loading?: boolean, total?: number, page?: number, selected?: readonly string[], expanded?: readonly string[], current?: string | null }) => void,
  setHidden: (cols: readonly string[]) => void,
  setLoading: (on: boolean) => void,
  getSelection: () => string[],
  clearSelection: () => void,
  setCurrent: (key: string | null) => void,
  refresh: () => void,
  relock: () => void,
  announce: (text: string) => void,
};

export type DatatableEvents = {
  select: { keys: string[] },
  open: { key: string, row: Element | null, href: string | null },
  bulk: { action: string, keys: string[] },
  page: { page: number, size: number, id: number },
  sort: { key: string, dir: "asc" | "desc" | "none", id: number },
  search: { q: string, id: number },
  filter: { filters: Record<string, string[]>, id: number },
  view: {
    keys: string[], order: string[], from: number, to: number, total: number, page: number, pages: number, size: number,
    loading: boolean, q: string, expanded: string[], selected: string[], current: string | null,
    part: "all" | "foot", reason: string, ready: boolean,
  },
};

export type DateInputApi = {
  getValue: () => string,
  setValue: (iso: string | null) => void,
  setOptions: (patch: { min?: string | null, max?: string | null, isDisabled?: ((d: Date, iso: string) => boolean) | null, format?: "iso" | "long" }) => void,
  open: () => void,
  close: () => void,
  setDisabled: (on: boolean) => void,
  setReadOnly: (on: boolean) => void,
  validate: () => boolean,
};

export type DateInputEvents = { change: { value: string, date: Date | null } };

export type DateRangeInputApi = {
  getValue: () => { start: string, end: string },
  setValue: (start: string | null | undefined, end: string | null | undefined) => void,
  setOptions: (patch: { min?: string | null, max?: string | null, isDisabled?: ((d: Date, iso: string) => boolean) | null, format?: "iso" | "long" }) => void,
  open: () => void,
  close: () => void,
  setDisabled: (on: boolean) => void,
  setReadOnly: (on: boolean) => void,
  validate: () => boolean,
};

export type DateRangeInputEvents = { change: { start: string, end: string } };

export type DatetimeInputApi = {
  getValue: () => string,
  setValue: (iso: string | null) => void,
  setOptions: (patch: { min?: string | null, max?: string | null, timeMin?: string | null, timeMax?: string | null, timeStep?: string | null }) => void,
  setDisabled: (on: boolean) => void,
  setReadOnly: (on: boolean) => void,
  validate: () => boolean,
};

export type DatetimeInputEvents = { change: { value: string } };

export type DialogApi = { open: () => void, close: () => void };

export type DialogEvents = { open: {}, close: {} };

export type FieldValidateApi = { invalid: () => string[] };

export type FieldValidateEvents = { valid: {}, invalid: { fields: Array<Element | null> } };

export type FilterBarApi = { open: () => void, close: () => void, reset: () => void, count: () => number, isOpen: () => boolean };

export type FormLayoutApi = { showSummary: (errors: ReadonlyArray<{ id: string, message: string }>) => void, hideSummary: () => void, focusField: (id: string) => void };

export type FrameApi = { refresh: () => void };

export type HoverCardApi = { open: () => void, close: () => void };

export type HoverCardEvents = { open: {} };

export type InlineConfirmApi = { open: () => void, close: () => void };

export type InlineConfirmEvents = { confirm: { done: () => void, fail: (msg?: string) => void } };

export type ListApi = { select: (value: string) => void };

export type ListEvents = { select: { value: string | null, option: Element | null } };

export type MenuApi = { open: () => void, close: () => void };

export type MenuEvents = { select: { item: Element | null, value: string, checked: boolean } };

export type MermaidEvents = { view: { view: "diagram" | "source" }, zoom: { zoom: number }, fit: {} };

export type MetadataListApi = { copy: (key: string) => void };

export type MobileMenuApi = DialogApi;

export type MobileMenuEvents = DialogEvents;

export type MultiSelectApi = {
  setOptions: (list: ReadonlyArray<{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean }>) => void,
  setValue: (values: string | readonly string[] | null) => void,
  getValue: () => string[],
  open: () => void,
  close: () => void,
  clear: () => void,
};

export type MultiSelectEvents = {
  change: { values: string[], options: Array<{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean }> },
};

export type NumberInputApi = { getValue: () => number | null, setValue: (value: number | string | null) => void, refresh: () => void };

export type NumberInputEvents = { change: { value: number | null, valid: boolean } };

export type OtpInputApi = {
  getValue: () => string,
  setError: (message?: string) => void,
  clearError: () => void,
  reset: () => void,
  focus: () => void,
  startTimer: (sec: number) => void,
  refresh: () => void,
  setValue: (value: string) => void,
};

export type OtpInputEvents = { change: { value: string }, complete: { value: string }, resend: {}, expire: {} };

export type OverflowListApi = { refresh: () => void, open: () => void, close: () => void, count: () => number };

export type OverflowListEvents = import("./contract.js").NoEvents;

export type PaginationApi = {
  set: (arg: number | { total?: number, page?: number, count?: number | null, size?: number, silent?: boolean }, silent?: boolean) => void,
  get: () => number,
};

export type PaginationEvents = { change: { page: number } };

export type PopoverApi = { open: () => void, close: () => void };

export type RowListApi = import("./contract.js").NoApi;

export type RowListEvents = { open: { key: string | null, row: Element | null } };

export type ScrollAreaApi = { refresh: () => void };

export type SegmentedApi = { value: () => string | null, set: (value: string) => void };

export type SegmentedEvents = { change: { value: string | null } };

export type SelectApi = {
  open: (opts?: { focus?: boolean, sheet?: boolean }) => void,
  close: () => void,
};

export type SidebarApi = {
  toggle: (id: string, open?: boolean) => void,
  select: (index: number) => void,
};

export type SidebarEvents = { select: { item: Element | null } };

export type SliderApi = { getValue: () => number, set: (value: number) => void, setValue: (value: number) => void };

export type StatApi = { set: (value: number | string) => void };

export type StepperApi = { set: (index: number) => void, get: () => number };

export type StepperEvents = { change: { index: number } };

export type TableOfContentsApi = {
  refresh: () => void,
  open: () => void,
  close: () => void,
  build: (items: ReadonlyArray<{ id: string, label: string, level: number }>) => void,
  fromHeadings: (root?: string, selector?: string) => number,
};

export type TableOfContentsEvents = { change: { link: Element | null, id: string | null } };

export type TabsApi = { select: (target: string | number) => void };

export type TabsEvents = { change: { tab: Element | null } };

export type TagInputApi = {
  getValue: () => string[],
  setValue: (values?: readonly string[] | null) => void,
  add: (tags: string | readonly string[]) => number,
  clear: () => void,
  setValidator: (fn: ((text: string) => unknown) | null) => void,
  setSuggestions: (list?: ReadonlyArray<string | { value?: string, label?: string, icon?: string, meta?: string, group?: string, disabled?: boolean }>) => void,
};

export type TagInputEvents = { change: { values: string[], invalid: string[] } };

export type TimeInputApi = {
  getValue: () => string,
  setValue: (hhmm: string | null) => void,
  setOptions: (patch: { min?: string | null, max?: string | null, step?: number | string, hour12?: boolean }) => void,
  open: () => void,
  close: () => void,
  validate: () => boolean,
};

export type TimeInputEvents = { change: { value: string } };

export type TimerApi = {
  start: () => void, pause: () => void, reset: () => void, toggle: () => void,
  state: () => { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
};

export type TimerEvents = {
  start: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
  pause: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
  reset: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
  end: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
};

export type TimestampApi = { refresh: () => void };

export type ToastApi = {
  show: (opts?: { tone?: string, duration?: number | string, title?: string, text?: string, action?: { label?: string, onClick?: () => void } }) => { id: string, close: () => void },
  dismiss: (id: string) => void,
};

export type ToastEvents = import("./contract.js").NoEvents;

export type ToggleButtonApi = { set: (on: boolean) => void, toggle: () => void, isOn: () => boolean };

export type ToggleButtonEvents = { change: { pressed: boolean } };

export type ToggleGroupApi = {
  value: () => string | string[] | null,
  set: (v: string | readonly string[] | null) => void,
};

export type ToggleGroupEvents = { change: { value: string | string[] | null } };

export type ToolbarApi = { update: () => void };

export type ToolbarEvents = import("./contract.js").NoEvents;

export type TopNavApi = { refresh: () => void };

export type TopNavEvents = import("./contract.js").NoEvents;

export type TreeListApi = { expand: (value: string, open?: boolean) => void, select: (value: string) => void };

export type TreeListEvents = {
  toggle: { item: Element | null, value: string | null, checked: "true" | "false" | "mixed" | null },
  select: { item: Element | null, value: string | null, checked: "true" | "false" | "mixed" | null },
  check: { item: Element | null, value: string | null, checked: "true" | "false" | "mixed" | null },
};

export type UploadApi = {
  progress: (row: string | { readonly id?: string } | null, fraction: number) => void,
  fail: (row: string | { readonly id?: string } | null, message: string) => void,
  remove: (row: string | { readonly id?: string } | null) => void,
  rows: () => Array<{ id: string, name: string, status: string, progress: number, closing: boolean }>,
};

export type UploadEvents = {
  files: {
    files: File[],
    rows: Array<Element | null>,
    rejected: Array<{ file: File, reason: string }>,
  },
  remove: { file: File | null },
};

/** accordion (src/headless/core/accordion.js) */
export type AccordionSpec = ComponentSpec<
  AccordionApi,
  import("./contract.js").NoEvents,
  { root: "div"; item: "details"; trigger: "summary" },
  {  },
  { value: string }
>;

/** app-shell (src/headless/core/app-shell.js) */
export type AppShellSpec = ComponentSpec<
  AppShellApi,
  AppShellEvents,
  { root: "div"; toggle: "button"; detail: "aside"; detailTitle: "h2"; detailClose: "button"; drawerLink: "a" },
  {  },
  {  }
>;

/** banner (src/headless/core/banner.js) */
export type BannerSpec = ComponentSpec<
  BannerApi,
  BannerEvents,
  { root: "div"; closer: "button" },
  { hidden: boolean },
  {  }
>;

/** bottom-sheet (src/headless/core/bottom-sheet.js) */
export type BottomSheetSpec = ComponentSpec<
  BottomSheetApi,
  BottomSheetEvents,
  { root: "dialog"; opener: "button"; closer: "button"; panel: "div"; title: "h2"; cancel: "button"; close: "button"; body: "div"; footer: "div"; head: "div"; back: "button"; grabber: "button" },
  { alert: boolean; open: boolean; snap: "half" | "full"; dismissible: string; grabberLabel: string },
  { open: boolean; snap: string }
>;

/** calendar (src/headless/core/calendar.js) */
export type CalendarSpec = ComponentSpec<
  CalendarApi,
  CalendarEvents,
  { root: "div" },
  { mode: "single" | "range"; weekStart: string; months: string; min: string; max: string; value: string; start: string; end: string; name: string; nameStart: string; nameEnd: string; weekends: boolean; marks: string; markLabel: string; month: string; today: string; now: string },
  { value: string }
>;

/** chart (src/headless/core/chart.js) */
export type ChartSpec = ComponentSpec<
  ChartApi,
  ChartEvents,
  { root: "div"; plot: "div"; "legend-item": "button" },
  {  },
  {  }
>;

/** chat (src/headless/core/chat.js) */
export type ChatSpec = ComponentSpec<
  ChatApi,
  ChatEvents,
  { root: "div"; jump: "button"; retry: "button"; cite: "button"; copy: "button"; live: "span" },
  {  },
  {  }
>;

/** chat-panel (src/headless/core/chat-panel.js) */
export type ChatPanelSpec = ComponentSpec<
  ChatPanelApi,
  ChatPanelEvents,
  { root: "section"; launcher: "button"; input: "textarea"; composer: "form"; list: "div"; close: "button"; suggest: "button" },
  { hidden: boolean },
  {  }
>;

/** code-block (src/headless/core/code-block.js) */
export type CodeBlockSpec = ComponentSpec<
  CodeBlockApi,
  import("./contract.js").NoEvents,
  { root: "div"; code: "pre"; copy: "button"; "copy-label": "span"; status: "span"; expand: "button"; "expand-label": "span" },
  { collapsible: boolean },
  {  }
>;

/** combobox (src/headless/core/combobox.js) */
export type ComboboxSpec = ComponentSpec<
  ComboboxApi,
  ComboboxEvents,
  { root: "div"; input: "input"; source: "select"; sourceOption: "option"; hidden: "input"; clear: "button"; toggle: "button"; listbox: "div"; live: "div" },
  { disabled: boolean; readOnly: boolean; invalid: boolean; async: boolean; creatable: boolean; debounce: number; name: string; emptyText: string; loadingText: string; inputValue: string; hiddenValue: string },
  { open: boolean; value: string }
>;

/** command-palette (src/headless/core/command-palette.js) */
export type CommandPaletteSpec = ComponentSpec<
  CommandPaletteApi,
  CommandPaletteEvents,
  { root: "dialog"; opener: "button"; closer: "button"; panel: "div"; input: "input"; list: "div"; crumb: "span"; empty: "div"; emptyTitle: "p"; emptyText: "p"; status: "div" },
  { variant: string; open: boolean; listId: string; placeholder: string; emptyTitle: string; emptyText: string; shortcut: string },
  { open: boolean }
>;

/** composer (src/headless/core/composer.js) */
export type ComposerSpec = ComponentSpec<
  ComposerApi,
  ComposerEvents,
  { root: "form"; input: "textarea"; send: "button"; stop: "button" },
  { value: string; disabled: boolean; streaming: boolean },
  {  }
>;

/** context-menu (src/headless/core/context-menu.js) */
export type ContextMenuSpec = ComponentSpec<
  ContextMenuApi,
  ContextMenuEvents,
  { root: "div"; target: "div"; content: "div"; submenu: "div"; item: "button" },
  { contentId: string },
  {  }
>;

/** copy (src/headless/core/copy-button.js) */
export type CopySpec = ComponentSpec<
  CopyButtonApi,
  CopyButtonEvents,
  { root: "button"; target: "code"; icon: "span"; bubble: "span"; live: "span" },
  { copy: string; targetText: string; label: string; ownText: string; type: string; copied: boolean },
  {  }
>;

/** datatable (src/headless/core/datatable.js) */
export type DatatableSpec = ComponentSpec<
  DatatableApi,
  DatatableEvents,
  { root: "div"; toolbar: "div"; bulk: "div"; search: "input"; filter: "button"; action: "button"; clear: "button"; count: "span"; head: "th"; sort: "button"; "select-all": "input"; body: "tbody"; row: "tr"; select: "input"; expand: "button"; "clear-search": "button"; page: "button"; size: "select"; live: "div" },
  { mode: "" | "server"; pageSize: number; total: number; rowOpen: boolean; search: string },
  { sort: string; selected: string[]; expanded: string[]; search: string; pageSize: number; page: number }
>;

/** date-input (src/headless/core/date-input.js) */
export type DateInputSpec = ComponentSpec<
  DateInputApi,
  DateInputEvents,
  { root: "div"; label: "label"; box: "div"; input: "input"; clear: "button"; toggle: "button"; pop: "div"; hidden: "input"; error: "div" },
  { min: string; max: string; format: "iso" | "long"; weekStart: string; weekends: boolean; today: string; now: string; name: string; value: string; inputValue: string; quick: string; required: boolean; disabled: boolean; readOnly: boolean; described: string; label: string },
  { value: string }
>;

/** date-range-input (src/headless/core/date-range-input.js) */
export type DateRangeInputSpec = ComponentSpec<
  DateRangeInputApi,
  DateRangeInputEvents,
  { root: "div"; label: "span"; help: "div"; box: "div"; start: "input"; sep: "span"; end: "input"; clear: "button"; toggle: "button"; pop: "div"; hiddenStart: "input"; hiddenEnd: "input"; live: "span"; error: "div" },
  { min: string; max: string; format: "iso" | "long"; weekStart: string; weekends: boolean; today: string; now: string; start: string; end: string; nameStart: string; nameEnd: string; presets: string; required: boolean; disabled: boolean; readOnly: boolean; label: string; labelId: string; helpId: string },
  { value: string }
>;

/** datetime-input (src/headless/core/datetime-input.js) */
export type DatetimeInputSpec = ComponentSpec<
  DatetimeInputApi,
  DatetimeInputEvents,
  { root: "div"; label: "span"; row: "div"; dateHost: "div"; timeHost: "div"; dateField: "input"; timeField: "input"; timeClear: "button"; help: "div"; tz: "p"; hidden: "input"; error: "div" },
  { name: string; value: string; min: string; max: string; format: string; hour12: boolean; timezone: string; required: boolean; disabled: boolean; readOnly: boolean; labelId: string; tzId: string; dateValue: string; timeValue: string },
  { value: string }
>;

/** dialog (src/headless/core/dialog.js) */
export type DialogSpec = ComponentSpec<
  DialogApi,
  DialogEvents,
  { root: "dialog"; opener: "button"; closer: "button"; panel: "div"; title: "h2"; cancel: "button"; close: "button"; body: "div"; footer: "div"; head: "div"; back: "button" },
  { alert: boolean; variant: "dialog" | "drawer"; sheet: boolean; open: boolean },
  { open: boolean }
>;

/** drawer (src/headless/core/dialog.js) */
export type DrawerSpec = ComponentSpec<
  DialogApi,
  DialogEvents,
  { root: "dialog"; opener: "button"; closer: "button"; panel: "div"; title: "h2"; cancel: "button"; close: "button"; body: "div"; footer: "div"; head: "div"; back: "button" },
  { alert: boolean; variant: "dialog" | "drawer"; sheet: boolean; open: boolean },
  { open: boolean }
>;

/** field-validate (src/headless/core/field-validate.js) */
export type FieldValidateSpec = ComponentSpec<
  FieldValidateApi,
  FieldValidateEvents,
  { root: "form"; control: "input"; error: "div" },
  {  },
  {  }
>;

/** filter-bar (src/headless/core/filter-bar.js) */
export type FilterBarSpec = ComponentSpec<
  FilterBarApi,
  import("./contract.js").NoEvents,
  { root: "div"; search: "div"; group: "div"; toggle: "button"; sheet: "dialog"; reset: "button" },
  { sheet: string; sheetFound: boolean; sheetMade: boolean; sheetBody: string },
  {  }
>;

/** form-layout (src/headless/core/form-layout.js) */
export type FormLayoutSpec = ComponentSpec<
  FormLayoutApi,
  import("./contract.js").NoEvents,
  { root: "form"; summary: "div"; title: "div"; list: "ul"; control: "input" },
  {  },
  {  }
>;

/** frame (src/headless/core/frame.js) */
export type FrameSpec = ComponentSpec<
  FrameApi,
  import("./contract.js").NoEvents,
  { root: "div"; region: "div"; heading: "h2"; current: "a"; opener: "button"; view: "button"; skip: "a" },
  { view: string },
  {  }
>;

/** hover-card (src/headless/core/hover-card.js) */
export type HoverCardSpec = ComponentSpec<
  HoverCardApi,
  HoverCardEvents,
  { root: "span"; card: "span"; trigger: "a" },
  { openDelay: number; closeDelay: number; popover: string; role: string },
  { open: boolean }
>;

/** inline-confirm (src/headless/core/inline-confirm.js) */
export type InlineConfirmSpec = ComponentSpec<
  InlineConfirmApi,
  InlineConfirmEvents,
  { root: "div"; start: "button"; box: "div"; confirm: "button"; cancel: "button"; error: "p" },
  { async: boolean; busyLabel: string; idleLabel: string },
  {  }
>;

/** list (src/headless/core/list.js) */
export type ListSpec = ComponentSpec<
  ListApi,
  ListEvents,
  { root: "div"; option: "div" },
  {  },
  { value: string | null }
>;

/** menu (src/headless/core/menu.js) */
export type MenuSpec = ComponentSpec<
  MenuApi,
  MenuEvents,
  { root: "button"; content: "div"; item: "button" },
  { popover: string },
  { open: boolean }
>;

/** mermaid (src/headless/core/mermaid.js) */
export type MermaidSpec = ComponentSpec<
  import("./contract.js").NoApi,
  MermaidEvents,
  { root: "figure"; tablist: "div"; tab: "button"; "zoom-out": "button"; "zoom-in": "button"; fit: "button"; "zoom-label": "span"; viewport: "div"; source: "pre"; copy: "button"; status: "span" },
  { view: "diagram" | "source"; zoom: string },
  {  }
>;

/** metadata-list (src/headless/core/metadata-list.js) */
export type MetadataListSpec = ComponentSpec<
  MetadataListApi,
  import("./contract.js").NoEvents,
  { root: "dl"; copy: "button"; live: "span" },
  {  },
  {  }
>;

/** mobile-menu (src/headless/core/mobile-nav.js) */
export type MobileMenuSpec = ComponentSpec<
  MobileMenuApi,
  MobileMenuEvents,
  { root: "dialog"; opener: "button"; closer: "button"; panel: "div"; title: "h2"; cancel: "button"; close: "button"; body: "div"; footer: "div"; head: "div"; back: "button"; link: "a" },
  { alert: boolean; variant: "dialog" | "drawer"; sheet: boolean; open: boolean },
  { open: boolean }
>;

/** mobile-nav (src/headless/core/sidebar.js) */
export type MobileNavSpec = ComponentSpec<
  SidebarApi,
  SidebarEvents,
  { root: "nav"; item: "a"; toggle: "button"; sub: "ul" },
  { select: boolean; sync: string },
  {  }
>;

/** multi-select (src/headless/core/multi-select.js) */
export type MultiSelectSpec = ComponentSpec<
  MultiSelectApi,
  MultiSelectEvents,
  { root: "div"; input: "input"; source: "select"; sourceOption: "option"; tagList: "span"; clear: "button"; toggle: "button"; values: "span"; listbox: "div"; live: "div" },
  { disabled: boolean; readOnly: boolean; invalid: boolean; name: string; placeholder: string; maxVisible: number; max: number; emptyText: string },
  { value: string[] }
>;

/** number-input (src/headless/core/number-input.js) */
export type NumberInputSpec = ComponentSpec<
  NumberInputApi,
  NumberInputEvents,
  { root: "div"; input: "input"; minus: "button"; unit: "span"; plus: "button"; hidden: "input"; error: "div" },
  { min: string; max: string; step: string; pageStep: string; unit: string; format: string; decimals: string; name: string; inputName: string; minusLabel: string; plusLabel: string; rangeError: string; inputValue: string; disabled: boolean; readOnly: boolean; described: string },
  { value: number | null }
>;

/** otp-input (src/headless/core/otp-input.js) */
export type OtpInputSpec = ComponentSpec<
  OtpInputApi,
  OtpInputEvents,
  { root: "div"; cells: "div"; hidden: "input"; error: "div"; timer: "span"; resend: "button"; hint: "span" },
  { length: number; name: string; cellLabel: string; value: string; invalid: string; disabled: boolean; readOnly: boolean; timer: number; hasTimer: boolean },
  { value: string }
>;

/** overflow (src/headless/core/overflow.js) */
export type OverflowSpec = ComponentSpec<
  import("./contract.js").NoApi,
  import("./contract.js").NoEvents,
  { root: "div" },
  {  },
  {  }
>;

/** overflow-list (src/headless/core/overflow-list.js) */
export type OverflowListSpec = ComponentSpec<
  OverflowListApi,
  OverflowListEvents,
  { root: "div"; track: "div"; item: "span"; more: "button"; panel: "div"; list: "div"; measure: "div"; gauge: "button" },
  { max: string },
  { count: number }
>;

/** pagination (src/headless/core/pagination.js) */
export type PaginationSpec = ComponentSpec<
  PaginationApi,
  PaginationEvents,
  { root: "nav" },
  { total: number; page: number; count: number; size: number },
  { page: number }
>;

/** popover (src/headless/core/popover.js) */
export type PopoverSpec = ComponentSpec<
  PopoverApi,
  import("./contract.js").NoEvents,
  { root: "button"; content: "div"; closer: "button" },
  { popover: string; tabindex: string },
  { open: boolean }
>;

/** row-list (src/headless/core/row-list.js) */
export type RowListSpec = ComponentSpec<
  RowListApi,
  RowListEvents,
  { root: "div"; row: "li"; action: "a" },
  {  },
  {  }
>;

/** scroll-area (src/headless/core/scroll-area.js) */
export type ScrollAreaSpec = ComponentSpec<
  ScrollAreaApi,
  import("./contract.js").NoEvents,
  { root: "div" },
  { tabindex: string },
  {  }
>;

/** segmented (src/headless/core/segmented.js) */
export type SegmentedSpec = ComponentSpec<
  SegmentedApi,
  SegmentedEvents,
  { root: "div"; thumb: "span"; item: "label"; input: "input" },
  {  },
  { value: string }
>;

/** select (src/headless/core/select.js) */
export type SelectSpec = ComponentSpec<
  SelectApi,
  import("./contract.js").NoEvents,
  { root: "div"; source: "select"; sourceOption: "option"; label: "label"; trigger: "button"; listbox: "div"; sheet: "dialog" },
  { disabled: boolean; invalid: string; describedby: string; required: boolean; ariaLabel: string; labelledby: string; inSheet: boolean; snap: string },
  {  }
>;

/** sidebar (src/headless/core/sidebar.js) */
export type SidebarSpec = ComponentSpec<
  SidebarApi,
  SidebarEvents,
  { root: "nav"; item: "a"; toggle: "button"; sub: "ul" },
  { select: boolean; sync: string },
  {  }
>;

/** slider (src/headless/core/slider.js) */
export type SliderSpec = ComponentSpec<
  SliderApi,
  import("./contract.js").NoEvents,
  { root: "div"; input: "input"; output: "output" },
  { unit: string; format: string; value: string; min: string; max: string; step: string; disabled: boolean },
  { value: number }
>;

/** stat (src/headless/core/stat.js) */
export type StatSpec = ComponentSpec<
  StatApi,
  import("./contract.js").NoEvents,
  { root: "span" },
  { text: string; format: "exact" | "compact"; decimals: string; locale: string },
  {  }
>;

/** stepper (src/headless/core/stepper.js) */
export type StepperSpec = ComponentSpec<
  StepperApi,
  StepperEvents,
  { root: "ol"; step: "li"; status: "span" },
  { step: number; labelDone: string; labelCurrent: string; labelUpcoming: string },
  { step: number }
>;

/** toc (src/headless/core/table-of-contents.js) */
export type TableOfContentsSpec = ComponentSpec<
  TableOfContentsApi,
  TableOfContentsEvents,
  { root: "nav"; title: "p"; list: "ol"; toggle: "button"; link: "a"; target: "section"; scroller: "div" },
  { offset: number; fold: number; target: string; title: string },
  {  }
>;

/** tabs (src/headless/core/tabs.js) */
export type TabsSpec = ComponentSpec<
  TabsApi,
  TabsEvents,
  { root: "div"; list: "div"; tab: "button"; panel: "div"; indicator: "span" },
  { variant: "line" | "segmented" },
  { value: string }
>;

/** tag-input (src/headless/core/tag-input.js) */
export type TagInputSpec = ComponentSpec<
  TagInputApi,
  TagInputEvents,
  { root: "div"; control: "div"; input: "input"; tags: "span"; source: "select"; sourceOption: "option"; values: "span"; error: "div"; listbox: "div"; live: "div" },
  { disabled: boolean; readOnly: boolean; max: number; validate: "email"; pattern: string; invalidText: string; initial: string; name: string; placeholder: string; describedBy: string },
  { value: string[] }
>;

/** time-input (src/headless/core/time-input.js) */
export type TimeInputSpec = ComponentSpec<
  TimeInputApi,
  TimeInputEvents,
  { root: "div"; label: "label"; box: "div"; input: "input"; toggle: "button"; pop: "div"; hidden: "input"; error: "div" },
  { name: string; inputName: string; value: string; inputValue: string; step: string; min: string; max: string; hour12: string; required: boolean; disabled: boolean; readOnly: boolean; described: string; label: string; now: string },
  { value: string }
>;

/** timer (src/headless/core/timer.js) */
export type TimerSpec = ComponentSpec<
  TimerApi,
  TimerEvents,
  { root: "div"; display: "output"; action: "button"; when: "span"; live: "span" },
  { mode: "countdown" | "stopwatch"; duration: number; warnAt: number; autostart: boolean; endLabel: string },
  {  }
>;

/** timestamp (src/headless/core/timestamp.js) */
export type TimestampSpec = ComponentSpec<
  TimestampApi,
  import("./contract.js").NoEvents,
  { root: "time" },
  { datetime: string; format: string; now: Date | string },
  {  }
>;

/** toast (src/headless/core/toast.js) */
export type ToastSpec = ComponentSpec<
  ToastApi,
  ToastEvents,
  { root: "div"; trigger: "button"; status: "div"; alert: "div" },
  {  },
  {  }
>;

/** toggle-button (src/headless/core/toggle-button.js) */
export type ToggleButtonSpec = ComponentSpec<
  ToggleButtonApi,
  ToggleButtonEvents,
  { root: "button" },
  { pressed: boolean; radio: boolean; disabled: boolean; managed: boolean },
  { pressed: boolean }
>;

/** toggle-group (src/headless/core/toggle-group.js) */
export type ToggleGroupSpec = ComponentSpec<
  ToggleGroupApi,
  ToggleGroupEvents,
  { root: "div"; item: "button" },
  { mode: "single" | "multiple"; orientation: "horizontal" | "vertical"; inToolbar: boolean },
  {  }
>;

/** toolbar (src/headless/core/toolbar.js) */
export type ToolbarSpec = ComponentSpec<
  ToolbarApi,
  ToolbarEvents,
  { root: "div"; strip: "div"; group: "div"; sep: "hr"; item: "button"; more: "div" },
  { orientation: "horizontal" | "vertical" },
  {  }
>;

/** tooltip (src/headless/core/tooltip.js) */
export type TooltipSpec = ComponentSpec<
  import("./contract.js").NoApi,
  import("./contract.js").NoEvents,
  { root: "span"; tip: "span"; trigger: "button" },
  { side: "top" | "bottom"; align: "center" | "start" | "end"; describedby: string },
  {  }
>;

/** top-nav (src/headless/core/top-nav.js) */
export type TopNavSpec = ComponentSpec<
  TopNavApi,
  TopNavEvents,
  { root: "header"; scroller: "div" },
  { target: string },
  {  }
>;

/** tree-list (src/headless/core/tree-list.js) */
export type TreeListSpec = ComponentSpec<
  TreeListApi,
  TreeListEvents,
  { root: "ul"; item: "li"; group: "ul" },
  { checkable: boolean },
  { value: string | null; expanded: string[] }
>;

/** upload (src/headless/core/upload.js) */
export type UploadSpec = ComponentSpec<
  UploadApi,
  UploadEvents,
  { root: "div"; drop: "label"; input: "input"; list: "ul"; row: "div" },
  { required: boolean; disabled: boolean; maxSize: number; errorMissing: string },
  {  }
>;
