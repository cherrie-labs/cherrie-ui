/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Dialog.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/dialog.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { DialogSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Dialog: ((props: ProviderProps<SpecApi<DialogSpec>, SpecEvents<DialogSpec>> & { alert?: boolean | undefined; variant?: "dialog" | "drawer" | undefined; sheet?: boolean | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }) => React.ReactElement) & {
  Trigger: StaticPart<"button", {  }>;
  Overlay: StaticPart<"dialog", {  }>;
  Content: StaticPart<"div", { size?: "lg" | "full" | undefined }>;
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"h2", {  }>;
  Tools: StaticPart<"div", {  }>;
  CloseIcon: StaticPart<"button", {  }>;
  Body: StaticPart<"div", {  }>;
  Footer: StaticPart<"div", {  }>;
  Cancel: StaticPart<"button", {  }>;
  Close: StaticPart<"button", {  }>;
  useApi(): SpecApi<DialogSpec> | null;
  Headless: HeadlessOf<DialogSpec>;
};
/** `<Dialog.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogTrigger: (typeof Dialog)["Trigger"];
/** `<Dialog.Overlay>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogOverlay: (typeof Dialog)["Overlay"];
/** `<Dialog.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogContent: (typeof Dialog)["Content"];
/** `<Dialog.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogHeader: (typeof Dialog)["Header"];
/** `<Dialog.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogTitle: (typeof Dialog)["Title"];
/** `<Dialog.Tools>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogTools: (typeof Dialog)["Tools"];
/** `<Dialog.CloseIcon>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogCloseIcon: (typeof Dialog)["CloseIcon"];
/** `<Dialog.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogBody: (typeof Dialog)["Body"];
/** `<Dialog.Footer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogFooter: (typeof Dialog)["Footer"];
/** `<Dialog.Cancel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogCancel: (typeof Dialog)["Cancel"];
/** `<Dialog.Close>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const DialogClose: (typeof Dialog)["Close"];
