// 코어 없는 부품(순수 표현 부품, src/react 의 static 부품)을 서버에서 그린다. 시험(tools/react/test-static.mjs)이 쓴다.
// 식 하나({ path | tag, props, children })를 마크업 문자열로 바꾼다. path 는 "Card.Header" 꼴이다.
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as S from '../../../src/react/index.js';
import { reactProp } from '../../../scripts/gen/attrs.mjs';

const pick = path => path.split('.').reduce((o, k) => o[k], S);

function toElement(node, key) {
  if (typeof node === 'string') return node;
  if (node.icon) return S.icon(node.icon);
  const { class: cls, ...raw } = node.props || {};
  const props = Object.fromEntries(Object.entries(raw).map(([k, v]) => [reactProp(k), v]));
  const kids = (node.children || []).map(toElement);
  return React.createElement(node.path ? pick(node.path) : node.tag, { ...props, ...(cls ? { className: cls } : {}), key }, ...kids);
}

/** @param {any[]} nodes */
export function render(nodes) {
  return nodes.map(n => renderToStaticMarkup(toElement(n)));
}
export const version = React.version;
export const exported = Object.keys(S);
