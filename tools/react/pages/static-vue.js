// static-react.jsx 의 Vue 판. 같은 식({ path | tag, props, children })을 Vue 로 서버에서 그린다.
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import * as S from '../../../src/vue/index.js';

const pick = path => path.split('.').reduce((o, k) => o[k], S);

function toVNode(node) {
  if (typeof node === 'string') return node;
  if (node.icon) return S.icon(node.icon);
  const props = { ...(node.props || {}) };
  const kids = (node.children || []).map(toVNode);
  // 부품은 기본 슬롯 함수로, 태그는 자식 배열로 넘긴다
  return node.path ? h(pick(node.path), props, { default: () => kids }) : h(node.tag, props, kids);
}

/** @param {any[]} nodes */
export function render(nodes) {
  return Promise.all(nodes.map(n => renderToString(createSSRApp({ render: () => toVNode(n) }))));
}
export const exported = Object.keys(S);
