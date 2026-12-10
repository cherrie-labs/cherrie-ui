// 서버 그리기: 부품 쪽 하나를 renderToString 으로. 시험(test-react.mjs)과 수화 쪽(serve.mjs ?ssr)이 쓴다.
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { addIcons, Combobox, Menu } from '../../../src/react/index.js';
import { CherrieRoot } from '../../../src/headless/react/index.js';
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

/** 경계(반대 검토의 재현): 섬마다 다른 id, 생성 부위의 자리와 중복 */
export function edge() {
  const island = prefix => renderToString(
    <CherrieRoot idPrefix={prefix}><Menu><Menu.Anchor><Menu.Root>m</Menu.Root><Menu.Content><Menu.Item>a</Menu.Item></Menu.Content></Menu.Anchor></Menu></CherrieRoot>
  );
  return {
    islandA: island('a'), islandB: island('b'),
    noControl: renderToString(<Combobox name="country"><Combobox.Root><Combobox.Input aria-label="x" /></Combobox.Root></Combobox>),
    withControl: renderToString(<Combobox name="country"><Combobox.Root><Combobox.Control><Combobox.Input aria-label="x" /></Combobox.Control></Combobox.Root></Combobox>),
    exported: ['Listbox', 'Hidden', 'Clear', 'Toggle', 'Live'].filter(n => Combobox[n] !== undefined)
  };
}
