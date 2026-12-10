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

export declare const Combobox: ((props: ProviderProps & { disabled?: any; readOnly?: any; invalid?: any; async?: any; creatable?: any; debounce?: any; name?: any; emptyText?: any; loadingText?: any; inputValue?: any; hiddenValue?: any; open?: any; defaultOpen?: any; onOpenChange?: (value: any) => void; value?: any; defaultValue?: any; onValueChange?: (value: any) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Control: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Source: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"select"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  SourceOption: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"option"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Hidden: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Clear: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Toggle: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Listbox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Live: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Dialog: ((props: ProviderProps & { alert?: any; variant?: any; open?: any; defaultOpen?: any; onOpenChange?: (value: any) => void }) => React.ReactElement) & {
  Opener: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType; sheet?: boolean } & React.RefAttributes<any>>;
  Panel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; size?: "lg" | "full" } & React.RefAttributes<any>>;
  Head: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Tools: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Closer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Back: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Drawer: ((props: ProviderProps & { alert?: any; variant?: any; open?: any; defaultOpen?: any; onOpenChange?: (value: any) => void }) => React.ReactElement) & {
  Opener: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"dialog"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Panel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"section"> & { as?: React.ElementType; side?: "left" | "bottom" } & React.RefAttributes<any>>;
  Head: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"h2"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Close: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Body: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Footer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Cancel: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Closer: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Back: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare const Menu: ((props: ProviderProps & { popover?: any; open?: any; defaultOpen?: any; onOpenChange?: (value: any) => void }) => React.ReactElement) & {
  Anchor: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Content: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType; align?: "end" } & React.RefAttributes<any>>;
  Label: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Item: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"button"> & { as?: React.ElementType; tone?: "danger" } & React.RefAttributes<any>>;
  Check: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Text: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  Sep: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"hr"> & { as?: React.ElementType } & React.RefAttributes<any>>;
  useApi(): Record<string, (...args: any[]) => any> | null;
  Headless: any;
};

export declare function icon(name: string, weight?: "regular" | "bold" | "fill"): React.ReactElement;
export declare function addIcons(data: Record<string, Partial<Record<"regular" | "bold" | "fill", string>>>): void;
export { createComponent, CherrieRoot } from "../headless/react/index.js";
