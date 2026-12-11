/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Drawer.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/drawer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { DrawerSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Drawer: ((props: ProviderProps<SpecApi<DrawerSpec>, SpecEvents<DrawerSpec>> & { alert?: boolean | undefined; variant?: "dialog" | "drawer" | undefined; sheet?: boolean | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }) => React.ReactElement) & {
  Trigger: StaticPart<"button", {  }>;
  Overlay: StaticPart<"dialog", {  }>;
  Content: StaticPart<"section", { side?: "left" | "bottom" | undefined }>;
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"h2", {  }>;
  CloseIcon: StaticPart<"button", {  }>;
  Body: StaticPart<"div", {  }>;
  Footer: StaticPart<"div", {  }>;
  Cancel: StaticPart<"button", {  }>;
  Close: StaticPart<"button", {  }>;
  useApi(): SpecApi<DrawerSpec> | null;
  Headless: HeadlessOf<DrawerSpec>;
};
/** `<Drawer.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerTrigger: (typeof Drawer)["Trigger"];
/** `<Drawer.Overlay>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerOverlay: (typeof Drawer)["Overlay"];
/** `<Drawer.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerContent: (typeof Drawer)["Content"];
/** `<Drawer.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerHeader: (typeof Drawer)["Header"];
/** `<Drawer.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerTitle: (typeof Drawer)["Title"];
/** `<Drawer.CloseIcon>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerCloseIcon: (typeof Drawer)["CloseIcon"];
/** `<Drawer.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerBody: (typeof Drawer)["Body"];
/** `<Drawer.Footer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerFooter: (typeof Drawer)["Footer"];
/** `<Drawer.Cancel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerCancel: (typeof Drawer)["Cancel"];
/** `<Drawer.Close>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DrawerClose: (typeof Drawer)["Close"];
