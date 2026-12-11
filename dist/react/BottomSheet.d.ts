/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/BottomSheet.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/bottom-sheet.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { BottomSheetSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const BottomSheet: ((props: ProviderProps<SpecApi<BottomSheetSpec>, SpecEvents<BottomSheetSpec>> & { alert?: boolean | undefined; dismissible?: string | undefined; grabberLabel?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined; snap?: string | null | undefined; defaultSnap?: string | null | undefined; onSnapChange?: ((snap: string) => void) | undefined }) => React.ReactElement) & {
  Trigger: StaticPart<"button", {  }>;
  Root: StaticPart<"dialog", { variant?: "adaptive" | undefined }>;
  Content: StaticPart<"section", {  }>;
  Grabber: StaticPart<"button", {  }>;
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"h2", {  }>;
  CloseIcon: StaticPart<"button", {  }>;
  Body: StaticPart<"div", {  }>;
  Footer: StaticPart<"div", {  }>;
  Cancel: StaticPart<"button", {  }>;
  Close: StaticPart<"button", {  }>;
  useApi(): SpecApi<BottomSheetSpec> | null;
  Headless: HeadlessOf<BottomSheetSpec>;
};
/** `<BottomSheet.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetTrigger: (typeof BottomSheet)["Trigger"];
/** `<BottomSheet.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetRoot: (typeof BottomSheet)["Root"];
/** `<BottomSheet.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetContent: (typeof BottomSheet)["Content"];
/** `<BottomSheet.Grabber>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetGrabber: (typeof BottomSheet)["Grabber"];
/** `<BottomSheet.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetHeader: (typeof BottomSheet)["Header"];
/** `<BottomSheet.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetTitle: (typeof BottomSheet)["Title"];
/** `<BottomSheet.CloseIcon>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetCloseIcon: (typeof BottomSheet)["CloseIcon"];
/** `<BottomSheet.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetBody: (typeof BottomSheet)["Body"];
/** `<BottomSheet.Footer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetFooter: (typeof BottomSheet)["Footer"];
/** `<BottomSheet.Cancel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetCancel: (typeof BottomSheet)["Cancel"];
/** `<BottomSheet.Close>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BottomSheetClose: (typeof BottomSheet)["Close"];
