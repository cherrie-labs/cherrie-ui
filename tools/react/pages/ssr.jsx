// 서버 그리기: 부품 쪽 하나를 renderToString 으로. 시험(test-react.mjs)과 수화 쪽(serve.mjs ?ssr)이 쓴다.
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { addIcons } from '../../../src/react/index.js';
import { demos } from './demos.jsx';
import icons from '../.build/demo-icons.json';

addIcons(icons);

function Ready({ children }) { return children; }

/** @param {string} name @param {boolean} [strict] */
export function render(name, strict = false) {
  const tree = <Ready>{React.createElement(demos[name])}</Ready>;
  return renderToString(strict ? <React.StrictMode>{tree}</React.StrictMode> : tree);
}
export const version = React.version;
