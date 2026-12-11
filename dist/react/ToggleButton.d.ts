/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ToggleButton.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-button.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const ToggleButton: ((props: ProviderProps<{ set(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; isOn(...args: unknown[]): unknown }> & { radio?: boolean; disabled?: boolean; managed?: boolean; pressed?: boolean; defaultPressed?: boolean; onPressedChange?: (pressed: boolean) => void }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"button">, "variant" | "size" | "iconOnly"> & { as?: React.ElementType; variant?: "outline"; size?: "sm"; iconOnly?: boolean } & React.RefAttributes<HTMLElementTagNameMap["button"]>>;
  useApi(): { set(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; isOn(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root">;
};
