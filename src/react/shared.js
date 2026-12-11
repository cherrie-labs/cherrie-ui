/* 생성물 — 고치지 않는다. 원천: src/design/icons.js + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { iconInner, iconWeight } from "../design/icons.js";

/**
 * 생성 부위 컴포넌트가 스스로 읽는 prop. 태그 바꾸기(as)·클래스·자식 말고는 요소에 그대로 간다(그 요소의 속성 타입은 공개 선언 <부품>.d.ts 가 부위마다 적는다)
 * @typedef {{ as?: React.ElementType, className?: string, children?: React.ReactNode }} PartProps
 */

/**
 * 코어 없는 부품의 부위를 만든다. React.forwardRef 가 돌려준 값 그대로이고, 타입에 「그리기 함수가 요소(또는 null)를 돌려주면 만든 컴포넌트도 그것을 돌려준다」만 더한다.
 * React 의 forwardRef 타입은 돌려주는 값을 ReactNode 로 넓혀서 공개 선언(StaticPart)의 as 호출 꼴과 견줄 수 없다
 * @template P
 * @param {(props: P, ref: React.ForwardedRef<unknown>) => React.ReactElement | null} render
 * @returns {React.ForwardRefExoticComponent<React.PropsWithoutRef<P> & React.RefAttributes<unknown>> & ((props: P & React.RefAttributes<unknown>) => React.ReactElement | null)}
 */
export function forwardPart(render) {
  // 그리기 함수는 ref 가 없는 prop 을 받는다(P 에 ref 가 없으므로 PropsWithoutRef<P> 는 P 와 같다. 제네릭이라 검사기는 그것을 풀지 못한다)
  const part = React.forwardRef(/** @type {(props: React.PropsWithoutRef<P>, ref: React.ForwardedRef<unknown>) => React.ReactElement | null} */ (render));
  return /** @type {typeof part & ((props: P & React.RefAttributes<unknown>) => React.ReactElement | null)} */ (part);
}

/**
 * 클래스 이름 잇기(빈 값과 겹친 이름은 뺀다. 두 부품의 부위를 as 로 한 요소에 겹치면 같은 클래스가 두 번 온다)
 * @type {(...list: unknown[]) => string | undefined}
 */
export const cx = (...list) => [...new Set(list.filter(Boolean).join(" ").split(/\s+/).filter(Boolean))].join(" ") || undefined;

/** 같은 그림이면 같은 { __html } 객체. React 는 이 prop 의 객체가 바뀌면 innerHTML 을 다시 써서(글자가 같아도) 아이콘을 다시 그린다 @type {Map<string, { __html: string }>} */
const HTML = new Map();
/** @param {string} s @returns {{ __html: string }} */
const html = s => { if (!HTML.has(s)) HTML.set(s, { __html: s }); return /** @type {{ __html: string }} */ (HTML.get(s)); };

/**
 * 아이콘 하나. 바닐라 아이콘 런타임(<i class="cherrie-icon" data-icon>)이 만드는 svg 와 같은 꼴이다. extra 는 svg 에 더하는 속성(className 은 합친다)
 * @param {string} name
 * @param {"regular" | "bold" | "fill"} [weight]
 * @param {{ className?: string, [attr: string]: unknown }} [extra]
 * @returns {React.ReactElement}
 */
export function icon(name, weight, extra) {
  const w = iconWeight(name, weight);
  const { className, ...rest } = extra || {};
  return React.createElement("svg", {
    viewBox: "0 0 256 256", fill: "currentColor", "data-icon": name, "data-weight": w, "aria-hidden": "true", ...rest,
    className: cx("cherrie-icon", className),
    dangerouslySetInnerHTML: html(iconInner(name, w) || "")
  });
}

/**
 * 글자 덩어리가 정확히 하나일 때만 Wrap 컴포넌트로 감싼다(바닐라 badge-text 스크립트와 같다). 글자가 요소 사이에 흩어져 있으면 그대로 둔다
 * @param {React.ReactNode} children
 * @param {React.ElementType} Wrap
 * @returns {React.ReactNode}
 */
export function wrapText(children, Wrap) {
  const list = React.Children.toArray(children);
  const texts = list.filter(n => (typeof n === "string" || typeof n === "number") && String(n).trim());
  if (texts.length !== 1) return children;
  return list.map(n => (n === texts[0] ? React.createElement(Wrap, { key: "text" }, n) : n));
}
