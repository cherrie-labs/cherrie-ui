/* 생성물 — 고치지 않는다. 원천: src/partmap/*.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";

/**
 * 공급자 공통 prop. on<사건> 은 코어가 내는 cherrie-<부품>:<사건> 을 받는다(onSelect, onQuery, onCreate …).
 * Api 는 부품마다의 명령형 API(이름은 코어 명세에서 읽는다)
 */
export interface ProviderProps<Api = Record<string, (...args: unknown[]) => unknown>> {
  children?: React.ReactNode;
  /** 부위 id 를 정해 줄 때(작성자 id 가 필요한 부위: Menu 의 content 등) */
  ids?: Record<string, string>;
  /** 명령형 API(open, close, setOptions …)를 받는 ref */
  apiRef?: React.Ref<Api | null>;
  /** 처음 항목({ 부위: 항목[] }). 코어가 목록을 그리는 부위(Upload 의 처음 행)에 마크업 대신 준다 */
  defaultItems?: Record<string, Array<Record<string, unknown>>>;
  /** 받는 값은 사건마다 다르다(사건의 detail 과 DOM 사건). 어떤 꼴의 처리 함수도 받는다 */
  [event: `on${string}`]: ((...args: never[]) => void) | undefined;
}

/** 부품의 명령형 API 타입: React.useRef<ApiOf<typeof Dialog> | null>(null) 로 apiRef 에 준다 */
export type ApiOf<C> = C extends { useApi(): infer A } ? NonNullable<A> : never;

export declare const Accordion: ((props: ProviderProps<{ toggle(...args: unknown[]): unknown }> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"details"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["details"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"summary"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["summary"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Panel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { toggle(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const ActionBar: StaticPart<"div", {  }>;

export declare const Alert: StaticPart<"div", { tone?: "success" | "warning" | "danger"; variant?: "outline" }> & {
  Body: StaticPart<"div", {  }>;
  Title: StaticPart<"div", {  }>;
  Text: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
};

export declare const AspectRatio: StaticPart<"div", { ratio?: "1:1" | "4:3" | "16:9" | "21:9" }> & {
  Placeholder: StaticPart<"span", {  }>;
};

export declare const Avatar: StaticPart<"span", { size?: "sm" | "lg" | "xl"; more?: boolean }> & {
  Status: StaticPart<"span", { status?: "online" | "away" | "busy" }>;
  Group: StaticPart<"div", {  }>;
};

export declare const Badge: StaticPart<"span", { tone?: "success" | "warning" | "danger" | "info" | "accent" | "later"; variant?: "subtle"; count?: boolean; ring?: boolean }> & {
  Dot: StaticPart<"span", {  }>;
  Text: StaticPart<"span", {  }>;
};

export declare const Banner: ((props: ProviderProps<{ dismiss(...args: unknown[]): unknown; show(...args: unknown[]): unknown }> & { hidden?: boolean }) => React.ReactElement) & {
  Stack: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "tone"> & { as?: React.ElementType; tone?: "success" | "warning" | "danger" | "brand" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Icon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"i"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["i"]>>;
  Text: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Link: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { dismiss(...args: unknown[]): unknown; show(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Blockquote: StaticPart<"figure", { pull?: boolean }> & {
  Mark: StaticPart<"svg", {  }>;
  Body: StaticPart<"blockquote", {  }>;
  Cite: StaticPart<"figcaption", {  }>;
};

export declare const BottomSheet: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; snap(...args: unknown[]): unknown; isOpen(...args: unknown[]): unknown }> & { alert?: boolean; dismissible?: string; grabberLabel?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; snap?: string | null; defaultSnap?: string | null; onSnapChange?: (snap: string) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"dialog">, "variant"> & { as?: React.ElementType; variant?: "adaptive" } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"section"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  Grabber: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  CloseIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; snap(...args: unknown[]): unknown; isOpen(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Breadcrumb: StaticPart<"nav", {  }> & {
  List: StaticPart<"ol", {  }>;
  Item: StaticPart<"li", {  }>;
  Link: StaticPart<"a", {  }>;
  Separator: StaticPart<"span", {  }>;
  Current: StaticPart<"span", {  }>;
  More: StaticPart<"button", {  }>;
};

export declare const ButtonGroup: StaticPart<"div", { orientation?: "vertical" }>;

export declare const Button: StaticPart<"button", { variant?: "primary" | "key" | "secondary" | "text" | "danger" | "ghost"; size?: "xs" | "sm" | "lg"; block?: boolean; iconOnly?: boolean; pill?: boolean }> & {
  Label: StaticPart<"span", {  }>;
};

export declare const Calendar: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; getRange(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setRange(...args: unknown[]): unknown; setMarks(...args: unknown[]): unknown; mark(...args: unknown[]): unknown; setView(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown }> & { mode?: string; weekStart?: string; months?: string; min?: string; max?: string; start?: string; end?: string; name?: string; nameStart?: string; nameEnd?: string; weekends?: boolean; marks?: string; markLabel?: string; month?: string; today?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; getRange(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setRange(...args: unknown[]): unknown; setMarks(...args: unknown[]): unknown; mark(...args: unknown[]): unknown; setView(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Card: StaticPart<"article", { interactive?: boolean; density?: "compact"; variant?: "sunken"; product?: boolean }> & {
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"h3", {  }>;
  Meta: StaticPart<"div", {  }>;
  End: StaticPart<"div", {  }>;
  Body: StaticPart<"div", {  }>;
  Price: StaticPart<"span", {  }>;
  Footer: StaticPart<"div", {  }>;
};

export declare const ChatPanel: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown }> & { hidden?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"section"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  Launcher: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Head: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"header"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["header"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  Sub: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Suggest: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Foot: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"textarea"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["textarea"]>>;
  Composer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"form"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Chat: ((props: ProviderProps<{ scrollToEnd(...args: unknown[]): unknown }> & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Day: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Note: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Intro: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Suggestions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Message: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant"> & { as?: React.ElementType; variant?: "mine" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Avatar: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Head: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Author: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Time: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"time"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["time"]>>;
  Text: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Typing: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Caret: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Cites: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cite: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Foot: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Copy: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Status: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"span">, "tone"> & { as?: React.ElementType; tone?: "failed" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Retry: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { scrollToEnd(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Checkbox: StaticPart<"label", {  }> & {
  Input: StaticPart<"input", { children?: never }>;
  Box: StaticPart<"span", {  }>;
  Tick: StaticPart<"svg", {  }>;
  Dash: StaticPart<"svg", {  }>;
  Text: StaticPart<"span", {  }>;
  Description: StaticPart<"span", {  }>;
};

export declare const Cluster: StaticPart<"div", { gap?: "2" | 2 | "4" | 4 | "8" | 8 | "12" | 12 | "16" | 16 | "24" | 24 | "32" | 32 | "tight" | "item" | "group" | "block" | "section"; justify?: "start" | "center" | "end" | "between"; align?: "top" | "bottom" | "baseline"; nowrap?: boolean }>;

export declare const CodeBlock: ((props: ProviderProps<{ copy(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown }> & { collapsible?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"figure">, "numbered" | "wrapLines"> & { as?: React.ElementType; numbered?: boolean; wrapLines?: boolean } & React.RefAttributes<HTMLElementTagNameMap["figure"]>>;
  Head: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"figcaption"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["figcaption"]>>;
  File: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Lang: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Copy: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  CopyIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  CopyLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Code: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"pre"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["pre"]>>;
  Line: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Sign: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Status: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  More: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Expand: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  ExpandLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { copy(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Combobox: ((props: ProviderProps<{ setOptions(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown }> & { disabled?: boolean; readOnly?: boolean; invalid?: boolean; async?: boolean; creatable?: boolean; debounce?: number; name?: string; emptyText?: string; loadingText?: string; inputValue?: string; hiddenValue?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  useApi(): { setOptions(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const CommandPalette: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; setItems(...args: unknown[]): unknown }> & { variant?: string; listId?: string; placeholder?: string; emptyTitle?: string; emptyText?: string; shortcut?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Search: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Crumb: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Empty: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  EmptyActions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; setItems(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Composer: ((props: ProviderProps<{ setStreaming(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown }> & { value?: string; disabled?: boolean; streaming?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"form"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"textarea"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["textarea"]>>;
  Bar: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Hint: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"span">, "variant"> & { as?: React.ElementType; variant?: "keys" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Send: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Stop: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { setStreaming(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Container: StaticPart<"div", { measure?: "fluid" | "prose" }>;

export declare const ContextMenu: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { contentId?: string }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Target: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"button">, "tone"> & { as?: React.ElementType; tone?: "danger" } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  ItemText: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Sub: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SubContent: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Separator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["hr"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const CopyButton: ((props: ProviderProps<{ copy(...args: unknown[]): unknown }> & { copy?: string; targetText?: string; label?: string; ownText?: string; type?: string; copied?: boolean }) => React.ReactElement) & {
  Text: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Target: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"code"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["code"]>>;
  Button: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { copy(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const DataTable: ((props: ProviderProps<{ setRows(...args: unknown[]): unknown; isLatest(...args: unknown[]): unknown; sync(...args: unknown[]): unknown; setHidden(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; getSelection(...args: unknown[]): unknown; clearSelection(...args: unknown[]): unknown; setCurrent(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; relock(...args: unknown[]): unknown; announce(...args: unknown[]): unknown }> & { mode?: string; total?: number; rowOpen?: boolean; sort?: string | null; defaultSort?: string | null; onSortChange?: (sort: string) => void; selected?: readonly string[] | null; defaultSelected?: readonly string[] | null; onSelectedChange?: (selected: readonly string[]) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void; search?: string | null; defaultSearch?: string | null; onSearchChange?: (search: string) => void; pageSize?: number | null; defaultPageSize?: number | null; onPageSizeChange?: (pageSize: number) => void; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant"> & { as?: React.ElementType; variant?: "scroll" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Toolbar: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SearchBox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Search: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Filters: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Filter: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Bulk: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  CountBox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Count: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  BulkActions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Clear: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Wrap: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "scroll" | "stack"> & { as?: React.ElementType; scroll?: boolean; stack?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Table: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"table"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["table"]>>;
  ColumnHeader: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"th"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["th"]>>;
  SortButton: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  SelectAll: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"tbody"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["tbody"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"tr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["tr"]>>;
  RowSelect: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Expand: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  ClearSearch: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Foot: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Range: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  FootEnd: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SizeLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  PageSize: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Page: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Live: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { setRows(...args: unknown[]): unknown; isLatest(...args: unknown[]): unknown; sync(...args: unknown[]): unknown; setHidden(...args: unknown[]): unknown; setLoading(...args: unknown[]): unknown; getSelection(...args: unknown[]): unknown; clearSelection(...args: unknown[]): unknown; setCurrent(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; relock(...args: unknown[]): unknown; announce(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const DateInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; setDisabled(...args: unknown[]): unknown; setReadOnly(...args: unknown[]): unknown; validate(...args: unknown[]): unknown }> & { min?: string; max?: string; format?: string; weekStart?: string; weekends?: boolean; today?: string; now?: string; name?: string; inputValue?: string; quick?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; described?: string; label?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; setDisabled(...args: unknown[]): unknown; setReadOnly(...args: unknown[]): unknown; validate(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const DateRangeInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; setDisabled(...args: unknown[]): unknown; setReadOnly(...args: unknown[]): unknown; validate(...args: unknown[]): unknown }> & { min?: string; max?: string; format?: string; weekStart?: string; weekends?: boolean; today?: string; now?: string; start?: string; end?: string; nameStart?: string; nameEnd?: string; presets?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; label?: string; labelId?: string; helpId?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; setDisabled(...args: unknown[]): unknown; setReadOnly(...args: unknown[]): unknown; validate(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const DateTimeInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; setDisabled(...args: unknown[]): unknown; setReadOnly(...args: unknown[]): unknown; validate(...args: unknown[]): unknown }> & { name?: string; min?: string; max?: string; format?: string; hour12?: boolean; timezone?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; labelId?: string; tzId?: string; dateValue?: string; timeValue?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  DateInput: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  DateField: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  TimeInput: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  TimeField: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; setDisabled(...args: unknown[]): unknown; setReadOnly(...args: unknown[]): unknown; validate(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Dialog: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { alert?: boolean; variant?: string; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "size"> & { as?: React.ElementType; size?: "lg" | "full" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  CloseIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Divider: StaticPart<"hr", { variant?: "strong"; orientation?: "vertical"; labeled?: boolean }> & {
  Label: StaticPart<"span", {  }>;
};

export declare const DoDont: StaticPart<"div", {  }> & {
  Item: StaticPart<"figure", { verdict?: "do" | "dont" }>;
  Example: StaticPart<"div", {  }>;
  Body: StaticPart<"figcaption", {  }>;
  Verdict: StaticPart<"p", {  }>;
  Text: StaticPart<"p", {  }>;
  List: StaticPart<"ul", {  }>;
  Context: StaticPart<"p", {  }>;
};

export declare const Drawer: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { alert?: boolean; variant?: string; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"section">, "side"> & { as?: React.ElementType; side?: "left" | "bottom" } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  CloseIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const EmptyState: StaticPart<"section", { tone?: "danger"; density?: "compact" }> & {
  Mark: StaticPart<"div", { art?: boolean; wiggle?: boolean }>;
  Title: StaticPart<"h3", {  }>;
  Text: StaticPart<"p", {  }>;
  Actions: StaticPart<"div", {  }>;
};

export declare const FieldValidate: ((props: ProviderProps<{ invalid(...args: unknown[]): unknown }> & {  }) => React.ReactElement) & {
  Form: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"form"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  Control: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): { invalid(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const FilterBar: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; count(...args: unknown[]): unknown; isOpen(...args: unknown[]): unknown }> & { sheet?: string; sheetFound?: boolean; sheetMade?: boolean; sheetBody?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Search: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Separator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["hr"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  ActionLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Reset: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; count(...args: unknown[]): unknown; isOpen(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const FormLayout: ((props: ProviderProps<{ showSummary(...args: unknown[]): unknown; hideSummary(...args: unknown[]): unknown; focusField(...args: unknown[]): unknown }> & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"form">, "orientation"> & { as?: React.ElementType; orientation?: "horizontal" } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  Summary: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SummaryBody: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SummaryTitle: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SummaryList: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Control: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"fieldset"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["fieldset"]>>;
  Legend: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"legend"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["legend"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { showSummary(...args: unknown[]): unknown; hideSummary(...args: unknown[]): unknown; focusField(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Grid: StaticPart<"div", { columns?: "2" | 2 | "3" | 3 | "4" | 4 | "6" | 6 | "12" | 12 | "auto"; gap?: "8" | 8 | "12" | 12 | "16" | 16 | "24" | 24 | "32" | 32 | "section"; top?: boolean; alignHeads?: boolean }> & {
  Item: StaticPart<"div", { columns?: "2" | 2 | "3" | 3 | "4" | 4 | "5" | 5 | "6" | 6 | "7" | 7 | "8" | 8 | "9" | 9 | "10" | 10 | "12" | 12; full?: boolean }>;
};

export declare const Heading: StaticPart<"h2", { size?: "1" | 1 | "2" | 2 | "3" | 3 | "4" | 4 | "display" | "display-lg" }> & {
  Eyebrow: StaticPart<"p", {  }>;
  Description: StaticPart<"p", {  }>;
  Group: StaticPart<"div", {  }>;
  Row: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
};

export declare const HoverCard: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { openDelay?: number; closeDelay?: number; popover?: string; role?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Anchor: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Who: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Name: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Meta: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const InlineConfirm: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { async?: boolean; busyLabel?: string; idleLabel?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Text: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Confirm: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Kbd: StaticPart<"kbd", { size?: "sm" | "lg" }> & {
  Combo: StaticPart<"span", {  }>;
  Separator: StaticPart<"span", {  }>;
};

export declare const Lines: StaticPart<"div", {  }>;

export declare const Link: StaticPart<"a", { tone?: "subtle"; more?: boolean; external?: boolean }> & {
  ExternalMark: StaticPart<"span", {  }>;
};

export declare const List: ((props: ProviderProps<{ select(...args: unknown[]): unknown }> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant" | "divided"> & { as?: React.ElementType; variant?: "card" | "plain"; divided?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Leading: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Meta: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { select(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Menu: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { popover?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Anchor: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Content: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "align"> & { as?: React.ElementType; align?: "end" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"button">, "tone"> & { as?: React.ElementType; tone?: "danger" } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  ItemIndicator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  ItemText: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Separator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["hr"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const MetadataList: ((props: ProviderProps<{ copy(...args: unknown[]): unknown }> & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"dl">, "orientation" | "columns"> & { as?: React.ElementType; orientation?: "horizontal"; columns?: "2" } & React.RefAttributes<HTMLElementTagNameMap["dl"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Key: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dt"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dt"]>>;
  Detail: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dd"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dd"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Empty: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Copy: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { copy(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const MobileMenu: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { alert?: boolean; variant?: string; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  CloseIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  GroupLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Link: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const MobileNav: ((props: ProviderProps<{ toggle(...args: unknown[]): unknown; select(...args: unknown[]): unknown }> & { select?: boolean; sync?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"nav"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Icon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Sub: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  useApi(): { toggle(...args: unknown[]): unknown; select(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const MultiSelect: ((props: ProviderProps<{ setOptions(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown }> & { disabled?: boolean; readOnly?: boolean; invalid?: boolean; name?: string; placeholder?: string; maxVisible?: number; max?: number; emptyText?: string; value?: readonly string[] | null; defaultValue?: readonly string[] | null; onValueChange?: (value: readonly string[]) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Tags: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  useApi(): { setOptions(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; getValue(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; clear(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const NumberInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown }> & { min?: string; max?: string; step?: string; pageStep?: string; unit?: string; format?: string; decimals?: string; name?: string; inputName?: string; minusLabel?: string; plusLabel?: string; rangeError?: string; inputValue?: string; disabled?: boolean; readOnly?: boolean; described?: string; value?: number | null; defaultValue?: number | null; onValueChange?: (value: number | null) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "size" | "block"> & { as?: React.ElementType; size?: "sm" | "lg"; block?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const OtpInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setError(...args: unknown[]): unknown; clearError(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown; startTimer(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown }> & { length?: number; name?: string; cellLabel?: string; invalid?: string; disabled?: boolean; readOnly?: boolean; timer?: number; hasTimer?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  ResendRow: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Timer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Resend: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Hint: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setError(...args: unknown[]): unknown; clearError(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown; startTimer(...args: unknown[]): unknown; refresh(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const OverflowList: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; count(...args: unknown[]): unknown }> & { max?: string; count?: number | null; defaultCount?: number | null; onCountChange?: (count: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Track: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  More: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Panel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  PanelList: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { refresh(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; count(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Page: StaticPart<"div", {  }> & {
  Body: StaticPart<"div", {  }>;
  Aside: StaticPart<"aside", { side?: "end" }>;
  Header: StaticPart<"header", {  }>;
  HeaderRow: StaticPart<"div", {  }>;
  Label: StaticPart<"p", {  }>;
  Title: StaticPart<"h1", {  }>;
  Description: StaticPart<"p", {  }>;
  Meta: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
  Shell: StaticPart<"div", { fold?: "lg" }>;
  ShellNav: StaticPart<"nav", {  }>;
};

export declare const Pagination: ((props: ProviderProps<{ set(...args: unknown[]): unknown; get(...args: unknown[]): unknown }> & { total?: number; count?: number; size?: number; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"nav"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  useApi(): { set(...args: unknown[]): unknown; get(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Popover: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { popover?: string; tabindex?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Anchor: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Content: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "side" | "align"> & { as?: React.ElementType; side?: "top"; align?: "end" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Progress: StaticPart<"div", { tone?: "success" | "warning" | "danger"; size?: "sm"; indeterminate?: boolean }> & {
  Bar: StaticPart<"div", {  }>;
  Field: StaticPart<"div", {  }>;
  FieldHead: StaticPart<"div", {  }>;
  FieldLabel: StaticPart<"span", {  }>;
  FieldValue: StaticPart<"span", {  }>;
  Track: StaticPart<"div", {  }>;
  Mark: StaticPart<"span", {  }>;
  MarkLabel: StaticPart<"span", {  }>;
  Steps: StaticPart<"ol", {  }>;
  Step: StaticPart<"li", {  }>;
};

export declare const Prose: StaticPart<"div", { size?: "sm"; nested?: boolean; raw?: boolean }> & {
  Anchor: StaticPart<"a", {  }>;
  TitleNote: StaticPart<"span", {  }>;
  Scroll: StaticPart<"div", {  }>;
};

export declare const Radio: StaticPart<"label", {  }> & {
  Input: StaticPart<"input", { children?: never }>;
  Dot: StaticPart<"span", {  }>;
};

export declare const RowList: ((props: ProviderProps<{  }> & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Head: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Rows: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"li"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["li"]>>;
  Mark: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Cell: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"span">, "align"> & { as?: React.ElementType; align?: "end" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  useApi(): {  } | null;
  Headless: HeadlessComponent;
};

export declare const ScrollArea: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown }> & { tabindex?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "orientation"> & { as?: React.ElementType; orientation?: "horizontal" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const SectionSummary: StaticPart<"nav", {  }> & {
  List: StaticPart<"ul", {  }>;
  Item: StaticPart<"a", { tone?: "danger" | "warning" | "info" | "success"; empty?: boolean }>;
  Count: StaticPart<"span", {  }>;
  Label: StaticPart<"span", {  }>;
};

export declare const Section: StaticPart<"section", { divided?: boolean }> & {
  Header: StaticPart<"div", {  }>;
  Heading: StaticPart<"div", {  }>;
  Eyebrow: StaticPart<"p", {  }>;
  Titleline: StaticPart<"div", {  }>;
  Title: StaticPart<"h2", {  }>;
  Count: StaticPart<"span", {  }>;
  Description: StaticPart<"p", {  }>;
  Actions: StaticPart<"div", {  }>;
  None: StaticPart<"p", {  }>;
};

export declare const SegmentedControl: ((props: ProviderProps<{ value(...args: unknown[]): unknown; set(...args: unknown[]): unknown }> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "size" | "block" | "onSunken"> & { as?: React.ElementType; size?: "sm"; block?: boolean; onSunken?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"label">, "iconOnly"> & { as?: React.ElementType; iconOnly?: boolean } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): { value(...args: unknown[]): unknown; set(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Select: ((props: ProviderProps<{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }> & { disabled?: boolean; invalid?: string; describedby?: string; required?: boolean; ariaLabel?: string; labelledby?: string; inSheet?: boolean; snap?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Source: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"select">, "size"> & { as?: React.ElementType; size?: "sm" | "lg" } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  useApi(): { open(...args: unknown[]): unknown; close(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const SelectableCard: StaticPart<"label", { check?: boolean }> & {
  List: StaticPart<"ul", {  }>;
  Input: StaticPart<"input", { children?: never }>;
  Body: StaticPart<"span", {  }>;
  Header: StaticPart<"span", {  }>;
  Price: StaticPart<"span", {  }>;
  Description: StaticPart<"span", {  }>;
  Mark: StaticPart<"span", {  }>;
  Group: StaticPart<"fieldset", {  }>;
};

export declare const Sidebar: ((props: ProviderProps<{ toggle(...args: unknown[]): unknown; select(...args: unknown[]): unknown }> & { select?: boolean; sync?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"nav"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  Brand: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  GroupLabel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Sub: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  SubItem: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Count: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Chevron: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { toggle(...args: unknown[]): unknown; select(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Skeleton: StaticPart<"span", { shape?: "circle" | "title" | "text" | "block" }>;

export declare const Slider: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; set(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown }> & { unit?: string; format?: string; min?: string; max?: string; step?: string; disabled?: boolean; value?: number | null; defaultValue?: number | null; onValueChange?: (value: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"output"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["output"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Scale: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; set(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Spinner: StaticPart<"span", { size?: "md" | "lg" | "xl"; accent?: boolean }>;

export declare const Stack: StaticPart<"div", { gap?: "2" | 2 | "4" | 4 | "8" | 8 | "12" | 12 | "16" | 16 | "24" | 24 | "32" | 32 | "tight" | "item" | "group" | "block" | "section"; align?: "start" | "center" | "end" | "stretch" }>;

export declare const Stat: ((props: ProviderProps<{ set(...args: unknown[]): unknown }> & { text?: string; format?: string; decimals?: string; locale?: string }) => React.ReactElement) & {
  Group: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant"> & { as?: React.ElementType; variant?: "joined" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "interactive"> & { as?: React.ElementType; interactive?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Number: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Unit: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Delta: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "tone"> & { as?: React.ElementType; tone?: "success" | "danger" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Vs: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Spark: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { set(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const StatusBar: StaticPart<"div", { size?: "lg" }> & {
  Segment: StaticPart<"i", { tone?: "success" | "warning" | "danger" | "info" | "later" }>;
  Legend: StaticPart<"ul", {  }>;
  Key: StaticPart<"li", { tone?: "success" | "warning" | "danger" | "info" | "later" }>;
  Count: StaticPart<"span", {  }>;
  Field: StaticPart<"div", {  }>;
  FieldValue: StaticPart<"span", {  }>;
};

export declare const StatusDot: StaticPart<"span", { tone?: "success" | "warning" | "danger" | "info" | "neutral" | "key"; size?: "sm" | "lg"; hollow?: boolean; live?: boolean }> & {
  Status: StaticPart<"span", { size?: "sm" }>;
};

export declare const Stepper: ((props: ProviderProps<{ set(...args: unknown[]): unknown; get(...args: unknown[]): unknown }> & { labelDone?: string; labelCurrent?: string; labelUpcoming?: string; step?: number | null; defaultStep?: number | null; onStepChange?: (step: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"ol">, "orientation"> & { as?: React.ElementType; orientation?: "vertical" } & React.RefAttributes<HTMLElementTagNameMap["ol"]>>;
  Step: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"li"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["li"]>>;
  Marker: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Number: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Status: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { set(...args: unknown[]): unknown; get(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Switch: StaticPart<"label", {  }> & {
  Input: StaticPart<"input", { children?: never }>;
  Track: StaticPart<"span", {  }>;
};

export declare const TableOfContents: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; build(...args: unknown[]): unknown; fromHeadings(...args: unknown[]): unknown }> & { offset?: number; fold?: number; target?: string; title?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"nav">, "variant"> & { as?: React.ElementType; variant?: "sticky" | "fold" } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ol"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ol"]>>;
  Link: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Target: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"section"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  Scroller: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { refresh(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; build(...args: unknown[]): unknown; fromHeadings(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Table: StaticPart<"table", { density?: "compact" | "comfortable"; fixed?: boolean; single?: boolean; stack?: boolean }> & {
  Wrap: StaticPart<"div", { scroll?: boolean; stack?: boolean }>;
  Head: StaticPart<"thead", {  }>;
  Body: StaticPart<"tbody", {  }>;
  Row: StaticPart<"tr", { interactive?: boolean }>;
  HeaderCell: StaticPart<"th", { column?: "primary" | "num" | "select" | "actions" | "nowrap"; sticky?: boolean }>;
  Cell: StaticPart<"td", { column?: "primary" | "num" | "select" | "actions" | "nowrap" | "muted" | "danger"; sticky?: boolean }>;
  Sort: StaticPart<"button", {  }>;
  Expand: StaticPart<"button", {  }>;
  Primary: StaticPart<"span", {  }>;
  Sub: StaticPart<"span", {  }>;
  Truncate: StaticPart<"span", {  }>;
  SortUp: StaticPart<"polyline", {  }>;
  SortDown: StaticPart<"polyline", {  }>;
  Detail: StaticPart<"tr", {  }>;
  Empty: StaticPart<"tr", {  }>;
  Loading: StaticPart<"tr", {  }>;
  Group: StaticPart<"tr", {  }>;
  GroupName: StaticPart<"span", {  }>;
};

export declare const Tabs: ((props: ProviderProps<{ select(...args: unknown[]): unknown }> & { variant?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"section">, "variant"> & { as?: React.ElementType; variant?: "segmented" } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Tab: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Panel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { select(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const TagInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; add(...args: unknown[]): unknown; clear(...args: unknown[]): unknown; setValidator(...args: unknown[]): unknown; setSuggestions(...args: unknown[]): unknown }> & { disabled?: boolean; readOnly?: boolean; max?: number; validate?: string; pattern?: string; invalidText?: string; initial?: string; name?: string; placeholder?: string; describedBy?: string; value?: readonly string[] | null; defaultValue?: readonly string[] | null; onValueChange?: (value: readonly string[]) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Control: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; add(...args: unknown[]): unknown; clear(...args: unknown[]): unknown; setValidator(...args: unknown[]): unknown; setSuggestions(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Tag: StaticPart<"span", { filter?: boolean }> & {
  Count: StaticPart<"span", {  }>;
  Text: StaticPart<"span", {  }>;
  Remove: StaticPart<"button", {  }>;
  Group: StaticPart<"div", {  }>;
};

export declare const TextField: StaticPart<"input", { size?: "sm" | "lg"; children?: never }> & {
  Field: StaticPart<"div", { measure?: "short" | "medium" }>;
  Label: StaticPart<"label", {  }>;
  Optional: StaticPart<"span", {  }>;
  Help: StaticPart<"div", {  }>;
  Error: StaticPart<"div", {  }>;
  Count: StaticPart<"div", {  }>;
  Wrap: StaticPart<"div", {  }>;
  WrapEnd: StaticPart<"span", {  }>;
};

export declare const Text: StaticPart<"p", { size?: "sm" | "lg" | "caption"; tone?: "muted" | "subtle" | "danger" | "success"; weight?: "medium" | "strong"; meta?: boolean; truncate?: boolean; tabular?: boolean; prose?: boolean; clamp?: "2" | 2 | "3" | 3 }> & {
  Style: StaticPart<"span", { tone?: "muted" | "subtle" | "danger" | "success"; weight?: "medium" | "strong"; meta?: boolean; tabular?: boolean }>;
};

export declare const TimeInput: ((props: ProviderProps<{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; validate(...args: unknown[]): unknown }> & { name?: string; inputName?: string; inputValue?: string; step?: string; min?: string; max?: string; hour12?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; described?: string; label?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): { getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; validate(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Timeline: StaticPart<"ol", {  }> & {
  Item: StaticPart<"li", { tone?: "info" | "success" | "warning" | "danger" }>;
  Dot: StaticPart<"span", {  }>;
  Body: StaticPart<"div", {  }>;
  Time: StaticPart<"time", {  }>;
  Title: StaticPart<"p", {  }>;
  Description: StaticPart<"p", {  }>;
  Who: StaticPart<"span", {  }>;
};

export declare const Timer: ((props: ProviderProps<{ start(...args: unknown[]): unknown; pause(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; state(...args: unknown[]): unknown }> & { mode?: string; duration?: number; warnAt?: number; autostart?: boolean; endLabel?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "size" | "variant"> & { as?: React.ElementType; size?: "sm"; variant?: "resend" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Display: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"output"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["output"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  When: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"span">, "variant"> & { as?: React.ElementType; variant?: "count" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): { start(...args: unknown[]): unknown; pause(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; state(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Timestamp: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown }> & { datetime?: string; format?: string; now?: Date | string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"time">, "size"> & { as?: React.ElementType; size?: "body" } & React.RefAttributes<HTMLElementTagNameMap["time"]>>;
  useApi(): { refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Toast: ((props: ProviderProps<{ show(...args: unknown[]): unknown; dismiss(...args: unknown[]): unknown }> & {  }) => React.ReactElement) & {
  Region: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { show(...args: unknown[]): unknown; dismiss(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const ToggleButton: ((props: ProviderProps<{ set(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; isOn(...args: unknown[]): unknown }> & { radio?: boolean; disabled?: boolean; managed?: boolean; pressed?: boolean; defaultPressed?: boolean; onPressedChange?: (pressed: boolean) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"button">, "variant" | "size" | "iconOnly"> & { as?: React.ElementType; variant?: "outline"; size?: "sm"; iconOnly?: boolean } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { set(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; isOn(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const ToggleGroup: ((props: ProviderProps<{ value(...args: unknown[]): unknown; set(...args: unknown[]): unknown }> & { mode?: string; orientation?: string; inToolbar?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"div">, "variant"> & { as?: React.ElementType; variant?: "outline" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"button">, "variant" | "size" | "iconOnly"> & { as?: React.ElementType; variant?: "outline"; size?: "sm"; iconOnly?: boolean } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { value(...args: unknown[]): unknown; set(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Toolbar: ((props: ProviderProps<{ update(...args: unknown[]): unknown }> & { orientation?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Items: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Separator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["hr"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { update(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Tooltip: ((props: ProviderProps<{  }> & { side?: string; align?: string; describedby?: string }) => React.ReactElement) & {
  Anchor: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): {  } | null;
  Headless: HeadlessComponent;
};

export declare const TopNav: ((props: ProviderProps<{ refresh(...args: unknown[]): unknown }> & { target?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"header"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["header"]>>;
  Scroller: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Inner: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Brand: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Links: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"nav"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["nav"]>>;
  Link: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"a"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["a"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { refresh(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const TreeList: ((props: ProviderProps<{ expand(...args: unknown[]): unknown; select(...args: unknown[]): unknown }> & { checkable?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"ul">, "wrap"> & { as?: React.ElementType; wrap?: boolean } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"li"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["li"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Caret: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  useApi(): { expand(...args: unknown[]): unknown; select(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

export declare const Upload: ((props: ProviderProps<{ progress(...args: unknown[]): unknown; fail(...args: unknown[]): unknown; remove(...args: unknown[]): unknown; rows(...args: unknown[]): unknown }> & { required?: boolean; disabled?: boolean; maxSize?: number; errorMissing?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Dropzone: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Icon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"svg"> & { as?: React.ElementType } & React.RefAttributes<SVGElementTagNameMap["svg"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Hint: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { progress(...args: unknown[]): unknown; fail(...args: unknown[]): unknown; remove(...args: unknown[]): unknown; rows(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent;
};

/** 부위 태그의 요소 타입(HTML·SVG) */
type PartElement<Tag extends string> = Tag extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[Tag] : Tag extends keyof SVGElementTagNameMap ? SVGElementTagNameMap[Tag] : Element;

/** 코어 없는 부품(순수 표현 부품)의 부위. 기본 태그의 속성과 변형 prop(V)을 받고(같은 이름의 네이티브 속성은 V 가 이긴다), as 로 다른 태그를 고르면 그 태그의 속성을 받는다 */
export interface StaticPart<Tag extends keyof React.JSX.IntrinsicElements, V = {}> {
  (props: Omit<React.ComponentPropsWithoutRef<Tag>, keyof V> & V & { as?: undefined } & React.RefAttributes<PartElement<Tag>>): React.ReactElement | null;
  <As extends React.ElementType>(props: { as: As } & Omit<React.ComponentPropsWithoutRef<As>, keyof V | "as"> & V & { ref?: React.Ref<unknown> }): React.ReactElement | null;
  displayName?: string;
}

export declare function icon(name: string, weight?: "regular" | "bold" | "fill", extra?: Record<string, unknown>): React.ReactElement;
export declare function addIcons(data: Record<string, Partial<Record<"regular" | "bold" | "fill", string>>>): void;
export { createComponent, CherrieRoot } from "../headless/react/index.js";
export { codeLines, langName } from "../design/code-lines.js";
