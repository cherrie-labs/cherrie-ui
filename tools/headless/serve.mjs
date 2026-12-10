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
// 7단계 묶음 D(탐색·쪽 틀)
PILOT_SCRIPTS.push('tabs.js', 'accordion.js', 'stepper.js', 'pagination.js', 'sidebar.js', 'mobile-nav.js', 'top-nav.js', 'scroll-area.js');
PILOT_SCRIPTS.push('app-shell.js', 'table-of-contents.js', 'frame.js');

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
  ],
  // 7단계 묶음 D(탐색·쪽 틀)
  Tabs: [
    // 분할 단추: 표시줄이 탭 끝에서 끝까지다. 옛 스크립트는 클래스(cherrie-tabs--segmented)로 알았다
    { part: null, from: /(<section class="cherrie-tabs cherrie-tabs--segmented")/g, to: '$1 data-variant="segmented"' }
  ],
  Accordion: [
    // 옛 판은 행동 스크립트 없이 <details> 만 썼다. 헤드리스는 data-open(Tailwind 용)과 명령형 toggle 을 더하려고 붙인다
    { part: null, from: /(<div class="cherrie-accordion")/g, to: '$1 data-cherrie="accordion"' }
  ],
  Stepper: [
    // 단계마다의 낭독 글자: role·네이티브 요소로 가를 수 없다
    { part: 'status', from: /(<span class="cherrie-sr-only cherrie-stepper__status")/g, to: '$1 data-cherrie-part="status"' },
    { part: null, from: /Cherrie\.stepper\.set\(el, Cherrie\.stepper\.get\(el\) ([+-]) 1\)/g, to: "CherrieHeadless.get(el).set((+el.getAttribute('data-step') || 0) $1 1)" },
    { part: null, from: /Cherrie\.stepper\.get\(el\)/g, to: "(+el.getAttribute('data-step') || 0)" }
  ],
  Pagination: [
    { part: null, from: /Cherrie\.pagination\.set\("pg-filtered", /g, to: 'CherrieHeadless.get("pg-filtered").set(' }
  ]
};
// 앱 틀의 서랍은 Drawer 부품 그대로다: 같은 부위 이름표(패널·몸)를 단다
MARKUP_EDITS.AppShell = MARKUP_EDITS.Drawer.slice();
MARKUP_EDITS.TableOfContents = [
  { part: null, from: /Cherrie\.toc\.open\("toc-open"\)/g, to: 'CherrieHeadless.get("toc-open").open()' }
];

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

export async function legacyScript() {
  const dir = path.join(root, 'src/js');
  const files = (await fs.readdir(dir)).filter(f => f.endsWith('.js') && !PILOT_SCRIPTS.includes(f)).sort();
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
