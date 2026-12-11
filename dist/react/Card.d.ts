/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Card.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Card: StaticPart<"article", { interactive?: boolean | undefined; density?: "compact" | undefined; variant?: "sunken" | undefined; product?: boolean | undefined }> & {
  Header: StaticPart<"div", {  }>;
  Title: StaticPart<"h3", {  }>;
  Meta: StaticPart<"div", {  }>;
  End: StaticPart<"div", {  }>;
  Body: StaticPart<"div", {  }>;
  Price: StaticPart<"span", {  }>;
  Footer: StaticPart<"div", {  }>;
};
/** `<Card.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CardHeader: (typeof Card)["Header"];
/** `<Card.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CardTitle: (typeof Card)["Title"];
/** `<Card.Meta>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CardMeta: (typeof Card)["Meta"];
/** `<Card.End>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CardEnd: (typeof Card)["End"];
/** `<Card.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CardBody: (typeof Card)["Body"];
/** `<Card.Price>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CardPrice: (typeof Card)["Price"];
/** `<Card.Footer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CardFooter: (typeof Card)["Footer"];
