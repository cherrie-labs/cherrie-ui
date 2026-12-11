// 헤드리스 시범 화면을 내는 작은 서버.
//   node tools/headless/serve.mjs            → http://127.0.0.1:4174/components/Dialog/headless.html 등
// 저장소 파일은 그대로 내고, 아래 주소만 만들어 낸다.
//   /components/<부품>/headless.html : 그 부품의 preview.html 에 지금 묶음(components/bundle.js)을 끼운 쪽. 마크업은 미리보기 그대로다
//   /tools/headless/edge.html : 경계 장면 쪽(edge.html)에 지금 묶음을 끼운 쪽
//   /legacy/…                        : 견줄 옛 쪽. 작업 트리가 아니라 얼린 기준(legacy.mjs, 태그의 파일)에서 낸다
//        /legacy/components/<부품>/preview.html 옛 행동 스크립트로 도는 미리보기 · /legacy/tools/headless/edge-old.html 경계 장면 쪽에 옛 묶음을 끼운 쪽
//   /tools/headless/legacy.js        : React·Vue 시범 쪽이 싣는 디자인 층 스크립트(src/js: 전역 Cherrie, 아이콘, 서식, 그리기). React 가 그리는 부품의 그리기는 뺀다
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { legacyPath, legacyRoot } from './legacy.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/* 지금 묶음을 싣는 머리. boot.js 는 묶음 뒤에 와서 장면이 쓰는 이름(window.CherrieHeadless)과 준비 표시(data-headless-ready)를 단다 */
const HEAD = `<link rel="stylesheet" href="../../dist/armatura.css">
<link rel="stylesheet" href="../../tools/headless/compat-state.css">
<style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}</style>
<script src="../../components/bundle.js"></script>
<script src="../../tools/headless/boot.js"></script>`;

/** @param {string} name 부품 폴더 이름(Dialog 등) */
export async function demoPage(name) {
  const html = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8');
  return html.replace('<script src="../standalone.js"></script>', HEAD);
}

/** 옛 행동 스크립트(얼린 기준의 묶음)를 싣는 머리. 경계 장면 쪽의 견줄 쪽이다. /legacy/ 아래에서 열리므로 상대 주소가 얼린 기준으로 풀린다 */
const OLD_HEAD = `<link rel="stylesheet" href="../../tokens.css">
<link rel="stylesheet" href="../../components/bundle.css">
<style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}</style>
<script src="../../components/bundle.js"></script>`;

/** @param {boolean} old */
export async function edgePage(old) {
  const html = await fs.readFile(path.join(root, 'tools/headless/edge.html'), 'utf8');
  return html.replace('<!--BEHAVIOR-->', old ? OLD_HEAD : HEAD);
}

/** React·Vue 쪽에서 React 가 직접 그리는 부품의 그리기 스크립트. 바닐라 그리기가 React 의 DOM 을 고치지 않게 뺀다(코드 블록은 src/design/code-lines.js, 표의 행은 앱이 그린다) */
export const REACT_DRAWN = ['code-block.js', 'datatable-draw.js'];

/** @param {string[]} [skip] 빼고 실을 디자인 층 스크립트(REACT_DRAWN) */
export async function legacyScript(skip = []) {
  const dir = path.join(root, 'src/js');
  const files = (await fs.readdir(dir)).filter(f => f.endsWith('.js') && !skip.includes(f)).sort();
  const parts = await Promise.all(files.map(f => fs.readFile(path.join(dir, f), 'utf8')));
  return parts.join('\n;\n');
}

/** 경계 장면 쪽에 옛 묶음을 끼운 쪽. 장면 마크업(edge.html)은 시험 자료라 작업 트리 것을 쓰고, 묶음·스타일만 얼린 기준에서 온다 */
const EDGE_OLD = '/tools/headless/edge-old.html';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

/** @param {string} base 뿌리 폴더 @param {string} p 주소 경로 */
async function staticFile(base, p) {
  const file = path.join(base, p);
  if (!file.startsWith(base + path.sep)) throw new Error('밖');
  return { body: await fs.readFile(file), type: TYPES[path.extname(file)] || 'application/octet-stream' };
}

/**
 * 옛 쪽 주소(/legacy/…)면 얼린 기준에서 낸다. React 시범 서버(tools/react/serve.mjs)도 같이 쓴다
 * @param {string} p 주소 경로 @returns {Promise<{ body: string | Buffer, type: string } | null>} 옛 쪽 주소가 아니면 null
 */
export async function legacyResponse(p) {
  const inner = legacyPath(p);
  if (inner === null) return null;
  if (inner === EDGE_OLD) return { body: await edgePage(true), type: TYPES['.html'] };
  return staticFile(await legacyRoot(), inner);
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://x');
      const p = decodeURIComponent(url.pathname);
      const demo = p.match(/^\/components\/([A-Za-z]+)\/headless\.html$/);
      const old = await legacyResponse(p);
      let body, type;
      if (old) ({ body, type } = old);
      else if (demo) { body = await demoPage(demo[1]); type = TYPES['.html']; }
      else if (p === '/tools/headless/edge.html') { body = await edgePage(false); type = TYPES['.html']; }
      else if (p === '/tools/headless/legacy.js') { body = await legacyScript(); type = TYPES['.js']; }
      else ({ body, type } = await staticFile(root, p));
      res.writeHead(200, { 'content-type': type });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end('없음');
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4174);
  createServer().listen(port, '127.0.0.1', () => {
    console.log(`http://127.0.0.1:${port}/components/Dialog/headless.html`);
    console.log(`http://127.0.0.1:${port}/tools/headless/bare.html`);
  });
}
