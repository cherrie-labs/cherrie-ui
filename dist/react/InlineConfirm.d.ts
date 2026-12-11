/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/InlineConfirm.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/inline-confirm.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { InlineConfirmSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const InlineConfirm: ((props: ProviderProps<SpecApi<InlineConfirmSpec>, SpecEvents<InlineConfirmSpec>> & { async?: boolean | undefined; busyLabel?: string | undefined; idleLabel?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Content: StaticPart<"div", {  }>;
  Text: StaticPart<"p", {  }>;
  Actions: StaticPart<"div", {  }>;
  Confirm: StaticPart<"button", {  }>;
  Cancel: StaticPart<"button", {  }>;
  useApi(): SpecApi<InlineConfirmSpec> | null;
  Headless: HeadlessOf<InlineConfirmSpec>;
};
/** `<InlineConfirm.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const InlineConfirmRoot: (typeof InlineConfirm)["Root"];
/** `<InlineConfirm.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const InlineConfirmTrigger: (typeof InlineConfirm)["Trigger"];
/** `<InlineConfirm.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const InlineConfirmContent: (typeof InlineConfirm)["Content"];
/** `<InlineConfirm.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const InlineConfirmText: (typeof InlineConfirm)["Text"];
/** `<InlineConfirm.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const InlineConfirmActions: (typeof InlineConfirm)["Actions"];
/** `<InlineConfirm.Confirm>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const InlineConfirmConfirm: (typeof InlineConfirm)["Confirm"];
/** `<InlineConfirm.Cancel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const InlineConfirmCancel: (typeof InlineConfirm)["Cancel"];
