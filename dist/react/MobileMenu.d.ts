/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MobileMenu.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/mobile-menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MobileMenuSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const MobileMenu: ((props: ProviderProps<SpecApi<MobileMenuSpec>, SpecEvents<MobileMenuSpec>> & { alert?: boolean | undefined; variant?: "dialog" | "drawer" | undefined; sheet?: boolean | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }) => React.ReactElement) & {
  Trigger: StaticPart<"button", {  }>;
  Overlay: StaticPart<"dialog", {  }>;
  Content: StaticPart<"div", {  }>;
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"p", {  }>;
  CloseIcon: StaticPart<"button", {  }>;
  Body: StaticPart<"div", {  }>;
  GroupLabel: StaticPart<"p", {  }>;
  List: StaticPart<"ul", {  }>;
  Link: StaticPart<"a", {  }>;
  Footer: StaticPart<"div", {  }>;
  Cancel: StaticPart<"button", {  }>;
  Close: StaticPart<"button", {  }>;
  useApi(): SpecApi<MobileMenuSpec> | null;
  Headless: HeadlessOf<MobileMenuSpec>;
};
/** `<MobileMenu.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuTrigger: (typeof MobileMenu)["Trigger"];
/** `<MobileMenu.Overlay>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuOverlay: (typeof MobileMenu)["Overlay"];
/** `<MobileMenu.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuContent: (typeof MobileMenu)["Content"];
/** `<MobileMenu.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuHeader: (typeof MobileMenu)["Header"];
/** `<MobileMenu.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuTitle: (typeof MobileMenu)["Title"];
/** `<MobileMenu.CloseIcon>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuCloseIcon: (typeof MobileMenu)["CloseIcon"];
/** `<MobileMenu.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuBody: (typeof MobileMenu)["Body"];
/** `<MobileMenu.GroupLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuGroupLabel: (typeof MobileMenu)["GroupLabel"];
/** `<MobileMenu.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuList: (typeof MobileMenu)["List"];
/** `<MobileMenu.Link>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuLink: (typeof MobileMenu)["Link"];
/** `<MobileMenu.Footer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuFooter: (typeof MobileMenu)["Footer"];
/** `<MobileMenu.Cancel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuCancel: (typeof MobileMenu)["Cancel"];
/** `<MobileMenu.Close>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MobileMenuClose: (typeof MobileMenu)["Close"];
