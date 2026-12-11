/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SelectableCard.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/selectable-card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const SelectableCard: StaticPart<"label", { check?: boolean | undefined }> & {
  List: StaticPart<"ul", {  }>;
  Input: StaticPart<"input", { children?: never }>;
  Body: StaticPart<"span", {  }>;
  Header: StaticPart<"span", {  }>;
  Price: StaticPart<"span", {  }>;
  Description: StaticPart<"span", {  }>;
  Mark: StaticPart<"span", {  }>;
  Group: StaticPart<"fieldset", {  }>;
};
/** `<SelectableCard.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardList: (typeof SelectableCard)["List"];
/** `<SelectableCard.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardInput: (typeof SelectableCard)["Input"];
/** `<SelectableCard.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardBody: (typeof SelectableCard)["Body"];
/** `<SelectableCard.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardHeader: (typeof SelectableCard)["Header"];
/** `<SelectableCard.Price>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardPrice: (typeof SelectableCard)["Price"];
/** `<SelectableCard.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardDescription: (typeof SelectableCard)["Description"];
/** `<SelectableCard.Mark>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardMark: (typeof SelectableCard)["Mark"];
/** `<SelectableCard.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectableCardGroup: (typeof SelectableCard)["Group"];
