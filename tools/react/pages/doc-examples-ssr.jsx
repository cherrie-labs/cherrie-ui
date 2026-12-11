// 문서의 React 예를 서버에서 그린다(serve.mjs 의 /tools/react/doc-examples.html?ssr). 브라우저 쪽과 같은 나무다(<Ready> 는 아무것도 그리지 않는다)
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './doc-examples-app.jsx';

function Ready() { return null; }

export function render() {
  return renderToString(<><App /><Ready /></>);
}
export const version = React.version;
