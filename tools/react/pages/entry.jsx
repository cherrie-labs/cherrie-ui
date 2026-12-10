// 브라우저 쪽 시작. <html data-component="Dialog"> 의 부품 쪽을 그린다.
//   ?strict  StrictMode 로 그린다(붙였다 떼었다 다시 붙이기)
//   ?ssr     서버가 그려 넣은 HTML 을 수화한다(hydrateRoot)
import * as React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { addIcons } from '../../../src/react/index.js';
import { demos } from './demos.jsx';
import icons from '../.build/demo-icons.json';

addIcons(icons);
const params = new URLSearchParams(location.search);
const Demo = demos[document.documentElement.dataset.component];

function Ready({ children }) {
  React.useEffect(() => {
    // 부위 등록·효과는 레이아웃 효과와 마이크로태스크에서 끝난다. 한 박자 뒤에 준비 표시를 단다
    const t = setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 30);
    return () => clearTimeout(t);
  }, []);
  return children;
}

const tree = <Ready><Demo /></Ready>;
const app = params.has('strict') ? <React.StrictMode>{tree}</React.StrictMode> : tree;
const el = document.getElementById('root');
if (params.has('ssr')) hydrateRoot(el, app);
else createRoot(el).render(app);
