/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FormLayout.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/form-layout.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { FormLayoutSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const FormLayout: ((props: ProviderProps<SpecApi<FormLayoutSpec>, SpecEvents<FormLayoutSpec>> & {  }) => React.ReactElement) & {
  Root: StaticPart<"form", { orientation?: "horizontal" | undefined }>;
  Summary: StaticPart<"div", {  }>;
  SummaryBody: StaticPart<"div", {  }>;
  SummaryTitle: StaticPart<"div", {  }>;
  SummaryList: StaticPart<"ul", {  }>;
  Control: StaticPart<"input", {  }>;
  Group: StaticPart<"fieldset", {  }>;
  Legend: StaticPart<"legend", {  }>;
  Description: StaticPart<"p", {  }>;
  Row: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
  useApi(): SpecApi<FormLayoutSpec> | null;
  Headless: HeadlessOf<FormLayoutSpec>;
};
/** `<FormLayout.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutRoot: (typeof FormLayout)["Root"];
/** `<FormLayout.Summary>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutSummary: (typeof FormLayout)["Summary"];
/** `<FormLayout.SummaryBody>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutSummaryBody: (typeof FormLayout)["SummaryBody"];
/** `<FormLayout.SummaryTitle>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutSummaryTitle: (typeof FormLayout)["SummaryTitle"];
/** `<FormLayout.SummaryList>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutSummaryList: (typeof FormLayout)["SummaryList"];
/** `<FormLayout.Control>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutControl: (typeof FormLayout)["Control"];
/** `<FormLayout.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutGroup: (typeof FormLayout)["Group"];
/** `<FormLayout.Legend>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutLegend: (typeof FormLayout)["Legend"];
/** `<FormLayout.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutDescription: (typeof FormLayout)["Description"];
/** `<FormLayout.Row>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutRow: (typeof FormLayout)["Row"];
/** `<FormLayout.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FormLayoutActions: (typeof FormLayout)["Actions"];
