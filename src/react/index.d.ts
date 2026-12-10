/* 생성물 — 고치지 않는다. 원천: src/partmap/*.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";

/** 공급자 공통 prop. on<사건> 은 코어가 내는 cherrie-<부품>:<사건> 을 받는다(onSelect, onQuery, onCreate …) */
export interface ProviderProps {
  children?: React.ReactNode;
  /** 부위 id 를 정해 줄 때(작성자 id 가 필요한 부위: Menu 의 content 등) */
  ids?: Record<string, string>;
  /** 명령형 API(open, close, setOptions …)를 받는 ref */
  apiRef?: React.Ref<Record<string, (...args: any[]) => any> | null>;
  [event: `on${string}`]: ((...args: any[]) => void) | undefined;
}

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

export declare const Blockquote: StaticPart<"figure", { pull?: boolean }> & {
  Mark: StaticPart<"svg", {  }>;
  Body: StaticPart<"blockquote", {  }>;
  Cite: StaticPart<"figcaption", {  }>;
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

export declare const Card: StaticPart<"article", { interactive?: boolean; density?: "compact"; variant?: "sunken"; product?: boolean }> & {
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"h3", {  }>;
  Meta: StaticPart<"div", {  }>;
  End: StaticPart<"div", {  }>;
  Body: StaticPart<"div", {  }>;
  Price: StaticPart<"span", {  }>;
  Footer: StaticPart<"div", {  }>;
};

export declare const ChatPanel: ((props: ProviderProps & { hidden?: boolean }) => React.ReactElement) & {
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
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Chat: ((props: ProviderProps & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Day: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Note: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Intro: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Suggestions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Message: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; variant?: "mine" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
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
  Status: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType; tone?: "failed" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Retry: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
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

export declare const CodeBlock: ((props: ProviderProps & { collapsible?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"figure"> & { as?: React.ElementType; numbered?: boolean; wrapLines?: boolean } & React.RefAttributes<HTMLElementTagNameMap["figure"]>>;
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
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Combobox: ((props: ProviderProps & { disabled?: boolean; readOnly?: boolean; invalid?: boolean; async?: boolean; creatable?: boolean; debounce?: number; name?: string; emptyText?: string; loadingText?: string; inputValue?: string; hiddenValue?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }) => React.ReactElement) & {
  Field: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  InputGroup: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["select"]>>;
  Option: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["option"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Composer: ((props: ProviderProps & { value?: string; disabled?: boolean; streaming?: boolean }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"form"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"textarea"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["textarea"]>>;
  Bar: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Hint: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType; variant?: "keys" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Send: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Stop: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Container: StaticPart<"div", { measure?: "fluid" | "prose" }>;

export declare const DataTable: ((props: ProviderProps & { mode?: string; total?: number; rowOpen?: boolean; sort?: string | null; defaultSort?: string | null; onSortChange?: (sort: string) => void; selected?: readonly string[]; defaultSelected?: readonly string[]; onSelectedChange?: (selected: readonly string[]) => void; expanded?: readonly string[]; defaultExpanded?: readonly string[]; onExpandedChange?: (expanded: readonly string[]) => void; search?: string | null; defaultSearch?: string | null; onSearchChange?: (search: string) => void; pageSize?: number; defaultPageSize?: number; onPageSizeChange?: (pageSize: number) => void; page?: number; defaultPage?: number; onPageChange?: (page: number) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; variant?: "scroll" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Toolbar: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SearchBox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Search: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Filters: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Filter: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Bulk: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  CountBox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Count: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  BulkActions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Clear: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Wrap: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; scroll?: boolean; stack?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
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
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Dialog: ((props: ProviderProps & { alert?: boolean; variant?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType; sheet?: boolean } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; size?: "lg" | "full" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  CloseIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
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

export declare const Drawer: ((props: ProviderProps & { alert?: boolean; variant?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Overlay: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dialog"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"section"> & { as?: React.ElementType; side?: "left" | "bottom" } & React.RefAttributes<HTMLElementTagNameMap["section"]>>;
  Header: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["h2"]>>;
  CloseIcon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const EmptyState: StaticPart<"section", { tone?: "danger"; density?: "compact" }> & {
  Mark: StaticPart<"div", { art?: boolean; wiggle?: boolean }>;
  Title: StaticPart<"h3", {  }>;
  Text: StaticPart<"p", {  }>;
  Actions: StaticPart<"div", {  }>;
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

export declare const Kbd: StaticPart<"kbd", { size?: "sm" | "lg" }> & {
  Combo: StaticPart<"span", {  }>;
  Separator: StaticPart<"span", {  }>;
};

export declare const Lines: StaticPart<"div", {  }>;

export declare const Link: StaticPart<"a", { tone?: "subtle"; more?: boolean; external?: boolean }> & {
  ExternalMark: StaticPart<"span", {  }>;
};

export declare const Menu: ((props: ProviderProps & { popover?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) => React.ReactElement) & {
  Anchor: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Trigger: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; align?: "end" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType; tone?: "danger" } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  ItemIndicator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  ItemText: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Separator: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["hr"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const MetadataList: ((props: ProviderProps & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dl"> & { as?: React.ElementType; orientation?: "horizontal"; columns?: "2" } & React.RefAttributes<HTMLElementTagNameMap["dl"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Key: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dt"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dt"]>>;
  Detail: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dd"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["dd"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Empty: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Copy: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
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

export declare const Skeleton: StaticPart<"span", { shape?: "circle" | "title" | "text" | "block" }>;

export declare const Spinner: StaticPart<"span", { size?: "md" | "lg" | "xl"; accent?: boolean }>;

export declare const Stack: StaticPart<"div", { gap?: "2" | 2 | "4" | 4 | "8" | 8 | "12" | 12 | "16" | 16 | "24" | 24 | "32" | 32 | "tight" | "item" | "group" | "block" | "section"; align?: "start" | "center" | "end" | "stretch" }>;

export declare const Stat: ((props: ProviderProps & { text?: string; format?: string; decimals?: string; locale?: string }) => React.ReactElement) & {
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; variant?: "joined" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; interactive?: boolean } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Value: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Number: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Unit: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Delta: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; tone?: "success" | "danger" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Vs: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Spark: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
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

export declare const Switch: StaticPart<"label", {  }> & {
  Input: StaticPart<"input", { children?: never }>;
  Track: StaticPart<"span", {  }>;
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

export declare const Timeline: StaticPart<"ol", {  }> & {
  Item: StaticPart<"li", { tone?: "info" | "success" | "warning" | "danger" }>;
  Dot: StaticPart<"span", {  }>;
  Body: StaticPart<"div", {  }>;
  Time: StaticPart<"time", {  }>;
  Title: StaticPart<"p", {  }>;
  Description: StaticPart<"p", {  }>;
  Who: StaticPart<"span", {  }>;
};

export declare const Timer: ((props: ProviderProps & { mode?: string; duration?: number; warnAt?: number; autostart?: boolean; endLabel?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; size?: "sm"; variant?: "resend" } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Display: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"output"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["output"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Action: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  When: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType; variant?: "count" } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Timestamp: ((props: ProviderProps & { datetime?: string; format?: string; now?: Date | string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"time"> & { as?: React.ElementType; size?: "body" } & React.RefAttributes<HTMLElementTagNameMap["time"]>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

/** 부위 태그의 요소 타입(HTML·SVG) */
type PartElement<Tag extends string> = Tag extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[Tag] : Tag extends keyof SVGElementTagNameMap ? SVGElementTagNameMap[Tag] : Element;

/** 코어 없는 부품(순수 표현 부품)의 부위. 기본 태그의 속성과 변형 prop(V)을 받고(같은 이름의 네이티브 속성은 V 가 이긴다), as 로 다른 태그를 고르면 그 태그의 속성을 받는다 */
export interface StaticPart<Tag extends keyof React.JSX.IntrinsicElements, V = {}> {
  (props: Omit<React.ComponentPropsWithoutRef<Tag>, keyof V> & V & { as?: undefined } & React.RefAttributes<PartElement<Tag>>): React.ReactElement | null;
  <As extends React.ElementType>(props: { as: As } & Omit<React.ComponentPropsWithoutRef<As>, keyof V | "as"> & V & { ref?: React.Ref<any> }): React.ReactElement | null;
  displayName?: string;
}

export declare function icon(name: string, weight?: "regular" | "bold" | "fill", extra?: Record<string, any>): React.ReactElement;
export declare function addIcons(data: Record<string, Partial<Record<"regular" | "bold" | "fill", string>>>): void;
export { createComponent, CherrieRoot } from "../headless/react/index.js";
export { codeLines, langName } from "../design/code-lines.js";
