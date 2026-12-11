// 문서의 React 예를 그리는 쪽(tools/react/doc-examples.html). tools/react/doc-examples.mjs 가 돈다.
//   ?react=18 이면 React 18. 서버가 그린 내용(?ssr)이 있으면 수화로 붙는다.
import * as React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App, names, missing } from './doc-examples-app.jsx';

/** @type {string[]} */
const log = [];
const host = document.getElementById('root');
const ssr = host.childElementCount > 0;
window.T = { log, names, missing, ssr, ssrError: host.getAttribute('data-ssr-error') || '' };
const warn = console.warn;
console.warn = (...a) => { log.push(`WARN ${a.map(String).join(' ').split('\n')[0]}`); warn(...a); };
window.addEventListener('error', e => log.push(`UNCAUGHT ${e.message}`));

function Ready() {
  React.useEffect(() => { document.documentElement.setAttribute('data-react-ready', ''); }, []);
  return null;
}
const tree = <><App onError={l => log.push(l)} /><Ready /></>;
const onRecoverableError = e => log.push(`RECOVERABLE ${e && e.message ? e.message.split('\n')[0] : e}`);
if (ssr) hydrateRoot(host, tree, { onRecoverableError });
else createRoot(host, { onRecoverableError }).render(tree);
