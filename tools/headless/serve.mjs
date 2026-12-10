// 헤드리스 시범 화면을 내는 작은 서버. ES 모듈은 file:// 에서 돌지 않으므로 http 로 낸다.
//   node tools/headless/serve.mjs            → http://127.0.0.1:4174/components/Dialog/headless.html 등
// 저장소 파일은 그대로 내고, 아래 두 주소만 만들어 낸다.
//   /components/<부품>/headless.html : 그 부품의 preview.html 에서 행동 스크립트만 헤드리스로 바꿔 끼운 쪽
//   /tools/headless/edge.html·edge-old.html : 경계 장면 쪽(edge.html)에 헤드리스 또는 옛 행동 스크립트를 끼운 쪽
//   /tools/headless/legacy.js        : src/js 가운데 시범 부품(Dialog·Drawer·Menu·Combobox)의 행동을 뺀 나머지(아이콘·Segmented 등)
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** 시범 부품. 새 헤드리스가 맡으므로 옛 행동 스크립트를 싣지 않는다 */
export const PILOT_SCRIPTS = ['dialog.js', 'drawer.js', 'menu.js', 'combobox.js'];
// data 묶음(7단계)
PILOT_SCRIPTS.push('timestamp.js', 'stat.js', 'metadata-list.js', 'timer.js');

/**
 * 미리보기 마크업에 더하는 것(부품별). 판정 자료 「클래스와 data-cherrie-part 를 둘 다 다는 부위」가 여기서 나온다.
 * 바꾸는 것은 data-cherrie-part 더하기와, 옛 전역 API 를 부르던 예시 스크립트 한 줄뿐이다.
 */
export const MARKUP_EDITS = {
  Dialog: [
    // 머리의 X 단추: 첫 초점 후보에서 빼야 하는데 role·네이티브 요소로는 「취소」와 가를 수 없다
    { part: 'close', from: /(<button[^>]*class="cherrie-dialog__close"[^>]*?)(\s*)>/g, to: '$1 data-cherrie-part="close">' }
  ],
  Drawer: [
    // 패널: 서랍은 열 때 패널 자체에 초점을 준다. role 이 없는 section 이라 이름표가 필요하다
    { part: 'panel', from: /(<section class="cherrie-drawer[^"]*")/g, to: '$1 data-cherrie-part="panel"' },
    // 몸: 열 때 맨 위로 되돌린다
    { part: 'body', from: /(<div class="cherrie-drawer__body")/g, to: '$1 data-cherrie-part="body"' }
  ],
  Menu: [],
  Combobox: [
    { part: null, from: /Cherrie\.combobox\.setOptions\(root, /g, to: 'CherrieHeadless.get(root).setOptions(' }
  ]
};
// data 묶음(7단계). 옛 전역 API 를 부르던 예시 스크립트 줄만 바꾼다. 부위는 마크업의 Q9 자리 속성(data-copy, data-timer-*)으로 찾아 data-cherrie-part 를 더하지 않는다
Object.assign(MARKUP_EDITS, {
  Stat: [{ part: null, from: /Cherrie\.stat\.set\(("[^"]+"), /g, to: 'CherrieHeadless.get($1).set(' }],
  // datetime 을 바꾸면 헤드리스가 다시 읽는다. 붙기 전(인라인 예시 스크립트)에는 부를 것이 없다
  Timestamp: [{ part: null, from: /Cherrie\.timestamp\.refresh\(el\)/g, to: '(window.CherrieHeadless && CherrieHeadless.get(el) && CherrieHeadless.get(el).refresh())' }],
  MetadataList: [],
  Timer: []
});

const HEAD = `<link rel="stylesheet" href="../../dist/armatura.css">
<link rel="stylesheet" href="../../tools/headless/compat-state.css">
<style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}</style>
<script src="../../tools/headless/legacy.js"></script>
<script type="module" src="../../tools/headless/boot.js"></script>`;

/** @param {string} name 부품 폴더 이름(Dialog 등) */
export async function demoPage(name) {
  let html = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8');
  html = html.replace('<script src="../standalone.js"></script>', HEAD);
  for (const e of MARKUP_EDITS[name] || []) html = html.replace(e.from, e.to);
  return html;
}

/** 옛 행동 스크립트(지금 묶음)를 싣는 머리. 경계 장면 쪽의 견줄 쪽이다 */
const OLD_HEAD = `<link rel="stylesheet" href="../../tokens.css">
<link rel="stylesheet" href="../../components/bundle.css">
<style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}</style>
<script src="../../components/bundle.js"></script>`;

/** @param {boolean} old */
export async function edgePage(old) {
  const html = await fs.readFile(path.join(root, 'tools/headless/edge.html'), 'utf8');
  return html.replace('<!--BEHAVIOR-->', old ? OLD_HEAD : HEAD);
}

/** @param {string[]} [skip] 더 뺄 옛 스크립트(React 쪽은 React 가 그리는 부품의 그리기 스크립트를 뺀다: REACT_DRAWN) */
export async function legacyScript(skip = []) {
  const dir = path.join(root, 'src/js');
  const files = (await fs.readdir(dir)).filter(f => f.endsWith('.js') && !PILOT_SCRIPTS.includes(f) && !skip.includes(f)).sort();
  const parts = await Promise.all(files.map(f => fs.readFile(path.join(dir, f), 'utf8')));
  return parts.join('\n;\n');
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://x');
      const p = decodeURIComponent(url.pathname);
      const demo = p.match(/^\/components\/([A-Za-z]+)\/headless\.html$/);
      let body, type;
      if (demo) { body = await demoPage(demo[1]); type = TYPES['.html']; }
      else if (p === '/tools/headless/edge.html' || p === '/tools/headless/edge-old.html') { body = await edgePage(p.endsWith('-old.html')); type = TYPES['.html']; }
      else if (p === '/tools/headless/legacy.js') { body = await legacyScript(); type = TYPES['.js']; }
      else {
        const file = path.join(root, p);
        if (!file.startsWith(root)) throw new Error('밖');
        body = await fs.readFile(file);
        type = TYPES[path.extname(file)] || 'application/octet-stream';
      }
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
// data 묶음(7단계): CodeBlock 은 동작 파일만 뺀다(그리기 code-block.js 는 디자인 층으로 남는다)
PILOT_SCRIPTS.push('code-block-actions.js');
MARKUP_EDITS.CodeBlock = [];
// React 쪽은 그리기도 React 가 한다(src/design/code-lines.js). 옛 그리기 스크립트가 React 의 DOM 을 고치지 않게 뺀다
export const REACT_DRAWN = ['code-block.js'];
// 대화 묶음(7단계): 동작 파일만 뺀다(메시지 짓기 chat.js 는 디자인 층으로 남는다)
PILOT_SCRIPTS.push('chat-actions.js');
// 부위 이름표(message·text·retry·stop)는 공개 마크업(preview.html·README)에 있다. 여기서 더하지 않고 공개 마크업 그대로 시험한다.
// 바꾸는 것은 옛 전역 API 를 부르던 예시 스크립트 한 줄뿐이다
const CHAT_PARTS = [
  { part: null, from: /Cherrie\.composer\.setStreaming\(comp, (true|false)\)/g, to: 'CherrieHeadless.get(comp).setStreaming($1)' }
];
Object.assign(MARKUP_EDITS, { Chat: CHAT_PARTS, Composer: CHAT_PARTS, ChatPanel: CHAT_PARTS });
PILOT_SCRIPTS.push('chart-actions.js');
MARKUP_EDITS.Chart = [];
PILOT_SCRIPTS.push('mermaid-actions.js');
MARKUP_EDITS.Mermaid = [];
// 데이터 표(7단계): 옛 스크립트(datatable.js)를 빼고 그리기(datatable-draw.js)만 남긴다. 도구 막대·일괄 막대는 class 말고 가를 표시가 없어 이름표를 단다
PILOT_SCRIPTS.push('datatable.js');
MARKUP_EDITS.DataTable = [
  { part: 'toolbar', from: /class="cherrie-datatable__toolbar"/g, to: 'data-cherrie-part="toolbar" class="cherrie-datatable__toolbar"' },
  { part: 'bulk', from: /class="cherrie-datatable__bulk"/g, to: 'data-cherrie-part="bulk" class="cherrie-datatable__bulk"' }
];
// React 쪽은 행을 앱이 그린다. 바닐라 그리기(datatable-draw.js)가 React 의 DOM 을 고치지 않게 뺀다
REACT_DRAWN.push('datatable-draw.js');
