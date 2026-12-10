// 헤드리스 연결 층(src/headless/react/index.js)의 strict 타입 검사(tsconfig.headless.json)가 쓰는 react-dom 선언.
// react-dom 19 는 타입을 싣지 않고 이 시험 폴더에 @types/react-dom 이 없어, 연결 층이 부르는 두 함수만 적는다.
// 꼴은 @types/react-dom 19 와 같다. 연결 층이 react-dom 의 다른 것을 부르게 되면 여기에 더한다.
import type { ReactNode, ReactPortal } from "react";

export function flushSync<R>(fn: () => R): R;
export function createPortal(children: ReactNode, container: Element | DocumentFragment, key?: string | null): ReactPortal;
