/* 생성물 — 고치지 않는다. 원천: src/design/icons.js + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { h, Text } from "vue";
import { iconInner, iconWeight } from "../design/icons.js";

/**
 * 클래스 이름 잇기(빈 값과 겹친 이름은 뺀다. 두 부품의 부위를 as 로 한 요소에 겹치면 같은 클래스가 두 번 온다)
 * @type {(...list: unknown[]) => string | undefined}
 */
export const cx = (...list) => [...new Set(list.filter(Boolean).join(" ").split(/\s+/).filter(Boolean))].join(" ") || undefined;

/**
 * 아이콘 하나. 바닐라 아이콘 런타임이 만드는 svg 와 같은 꼴이다. extra 는 svg 에 더하는 속성(class 는 합친다)
 * @param {string} name
 * @param {"regular" | "bold" | "fill"} [weight]
 * @param {{ class?: unknown, [attr: string]: unknown }} [extra]
 * @returns {import("vue").VNode}
 */
export function icon(name, weight, extra) {
  const w = iconWeight(name, weight);
  const { class: cls, ...rest } = extra || {};
  return h("svg", {
    viewBox: "0 0 256 256", fill: "currentColor", "data-icon": name, "data-weight": w, "aria-hidden": "true", ...rest,
    class: cx("cherrie-icon", cls),
    innerHTML: iconInner(name, w) || ""
  });
}

/**
 * 글자 덩어리가 정확히 하나일 때만 Wrap 컴포넌트로 감싼다(바닐라 badge-text 스크립트와 같다)
 * @param {import("vue").VNode[]} nodes
 * @param {import("vue").Component} Wrap
 * @returns {import("vue").VNode[]}
 */
export function wrapText(nodes, Wrap) {
  /** @param {import("vue").VNode} n */
  const textOf = n => (typeof n === "string" ? n : n && n.type === Text ? String(n.children) : "");
  const texts = nodes.filter(n => textOf(n).trim());
  if (texts.length !== 1) return nodes;
  return nodes.map(n => (n === texts[0] ? h(Wrap, null, { default: () => [n] }) : n));
}
