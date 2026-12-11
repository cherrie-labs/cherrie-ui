// React 시범 쪽을 내는 작은 서버. 헤드리스 시범 서버(tools/headless/serve.mjs)와 같은 저장소 파일을 내고, 아래 주소를 더 만든다.
//   node tools/react/serve.mjs   (먼저 node tools/react/build.mjs)
//   /components/<부품>/react.html   그 부품 preview.html 의 머리(CSS·문서 틀)에 본문만 React 로 그린 쪽
//        ?react=18  React 18 묶음   ?strict  StrictMode   ?ssr  서버가 그린 HTML 을 수화   ?theme=dark  어두운 테마
//   /tools/react/tailwind.html       헤드리스 React + Tailwind 유틸리티·별칭 변형만으로 꾸민 쪽(디자인 CSS 없음)
//   /tools/react/controlled.html · edge.html   제어 값·여러 루트, 연결 층의 경계 장면(?react=18)
//   /tools/react/doc-examples.html   문서에서 뽑은 React 예(?react=18, ?ssr 이면 서버가 그린 것을 수화)
//   /components/Dialog/vue.html      Vue 연결 층 + Vue 틀로 만든 Dialog(미리보기의 눌러 보는 두 예)
//   /components/FilterBar/vue.html   Vue 틀로 만든 FilterBar(미리보기 전체, 바닥 시트는 body 로 Teleport)
//   /legacy/…                        견줄 옛 쪽(옛 행동 스크립트로 도는 미리보기). 얼린 기준(tools/headless/legacy.mjs)에서 낸다
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { root, legacyScript, legacyResponse, demoPage, REACT_DRAWN } from '../headless/serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

/* 미리보기 쪽 머리의 standalone.js 를 바꿔 끼운다. legacy.js 는 시범 부품 밖의 옛 행동(Segmented 등)이다.
   React 는 본문을 #root(display: contents)에 그리므로, 미리보기 CSS 에 「body > :is(.pv-col …)」 규칙이 있으면 그 규칙을 #root 아래에도 건다
   (쪽 틀 맞춤이고 부품과 상관없다). 규칙이 없는 미리보기(TopNav 등)에는 걸지 않는다 */
const head = bundle => `<link rel="stylesheet" href="../../dist/cherrie.css">
<link rel="stylesheet" href="../../tools/headless/compat-state.css">
<style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}</style>
<script>(() => { const t = new URLSearchParams(location.search).get("theme"); if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t); })();</script>
<script src="../../tools/headless/legacy.js"></script>
<script type="module" src="../../tools/react/.build/${bundle}"></script>`;

const ssrCache = {};
async function ssr(version, name) {
  const file = path.join(here, '.build', version === '18' ? 'ssr-18.mjs' : 'ssr.mjs');
  const mod = ssrCache[file] || (ssrCache[file] = await import(`${pathToFileURL(file).href}?t=${Date.now()}`));
  return mod.render(name);
}

/** @param {string} name 부품 폴더 이름 @param {URLSearchParams} q @param {string} [bundle] 묶음을 정해 줄 때(Vue 증명) */
export async function reactPage(name, q, bundle) {
  let html = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8');
  const version = q.get('react') === '18' ? '18' : '19';
  html = html.replace('<html lang="ko">', `<html lang="ko" data-component="${name}">`);
  html = html.replace(/body > :is\((\.pv-stack, \.pv-col, \.pv-page, \.pv-grid)\)/g, '#root > :is($1), body > :is($1)');
  html = html.replace('<script src="../standalone.js"></script>', head(bundle || (version === '18' ? 'styled-18.js' : 'styled.js')));
  const inner = q.has('ssr') && !bundle ? await ssr(version, name) : '';
  html = html.replace(/<body([^>]*)>[\s\S]*<\/body>/, (_, attrs) => `<body${attrs}>\n<div id="root" style="display:contents">${inner}</div>\n</body>`);
  return html;
}

/** 문서의 React 예 쪽을 서버에서 그려 낸다(?ssr). 그리다 던지면 그 말을 data-ssr-error 에 적고 빈 채로 낸다 @param {URLSearchParams} q */
async function docExamplesPage(q) {
  const html = await fs.readFile(path.join(here, 'doc-examples.html'), 'utf8');
  const file = path.join(here, '.build', q.get('react') === '18' ? 'doc-examples-ssr-18.mjs' : 'doc-examples-ssr.mjs');
  const esc = (/** @type {string} */ t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  try {
    const mod = ssrCache[file] || (ssrCache[file] = await import(`${pathToFileURL(file).href}?t=${Date.now()}`));
    return html.replace('<div id="root"><!--ssr--></div>', () => `<div id="root">${mod.render()}</div>`);
  } catch (e) {
    return html.replace('<div id="root"><!--ssr--></div>', () => `<div id="root" data-ssr-error="${esc(String(/** @type {Error} */ (e).message).split('\n')[0])}"></div>`);
  }
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://x');
      const p = decodeURIComponent(url.pathname);
      const page = p.match(/^\/components\/([A-Za-z]+)\/react\.html$/);
      const demo = p.match(/^\/components\/([A-Za-z]+)\/headless\.html$/);
      const vue = p.match(/^\/components\/(Dialog|FilterBar)\/vue\.html$/);
      const old = await legacyResponse(p);
      let body, type;
      if (old) ({ body, type } = old);
      else if (vue) { body = await reactPage(vue[1], url.searchParams, `vue-${vue[1].toLowerCase()}.js`); type = TYPES['.html']; }
      else if (page) { body = await reactPage(page[1], url.searchParams); type = TYPES['.html']; }
      else if (demo) { body = await demoPage(demo[1]); type = TYPES['.html']; }
      else if (p === '/tools/react/doc-examples.html' && url.searchParams.has('ssr')) { body = await docExamplesPage(url.searchParams); type = TYPES['.html']; }
      else if (p === '/tools/headless/legacy.js') { body = await legacyScript(REACT_DRAWN); type = TYPES['.js']; }
      else {
        const file = path.join(root, p);
        if (!file.startsWith(root)) throw new Error('밖');
        body = await fs.readFile(file);
        type = TYPES[path.extname(file)] || 'application/octet-stream';
      }
      res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end('없음');
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4175);
  createServer().listen(port, '127.0.0.1', () => {
    for (const n of ['Dialog', 'Drawer', 'Menu', 'Combobox']) console.log(`http://127.0.0.1:${port}/components/${n}/react.html`);
    console.log(`http://127.0.0.1:${port}/tools/react/tailwind.html`);
    console.log(`http://127.0.0.1:${port}/components/Dialog/vue.html`);
  });
}
