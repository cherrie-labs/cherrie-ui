/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/BottomSheet.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/bottom-sheet.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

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
  Headless: HeadlessComponent<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back" | "grabber">;
};
