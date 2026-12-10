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
// 7단계 묶음 B(float): 떠 있는 층·알림
PILOT_SCRIPTS.push('popover.js', 'tooltip.js', 'hover-card.js', 'banner.js', 'toast.js', 'inline-confirm.js', 'copy-button.js', 'bottom-sheet.js', 'overflow-list.js');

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

// 7단계 묶음 B(float): 떠 있는 층·알림
Object.assign(MARKUP_EDITS, {
  Popover: [],
  HoverCard: [],
  CopyButton: [],
  Tooltip: [
    // 말풍선: 옛 스크립트는 클래스로 찾아 role 을 달았다. 헤드리스는 작성자가 쓴 role="tooltip" 으로 찾는다(ARIA 라 부위 이름표가 아니다)
    // 놓인 쪽은 미리보기가 이미 data-side·data-align 으로 적는다(디자인 CSS 도 그 값을 읽는다)
    { part: null, from: /(<span class="cherrie-tooltip"[^>]*? id="pv-tip\d")/g, to: '$1 role="tooltip"' }
  ],
  Banner: [
    { part: null, from: /Cherrie\.banner\.show\(el\)/g, to: 'CherrieHeadless.get(el).show()' }
  ],
  Toast: [
    // 알림 영역: 옛 스크립트는 처음 띄울 때 body 끝에 만든다. 헤드리스는 작성자가 둔 영역(data-cherrie="toast")에 붙는다
    { part: null, from: /<\/body>/, to: '<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>\n</body>' },
    { part: null, from: /Cherrie\.toast\.show\(/g, to: "CherrieHeadless.get('toast-region').show(" }
  ],
  BottomSheet: [
    // 패널·몸·손잡이: role 이 없는 section·div·button 이라 이름표가 필요하다(서랍과 같다)
    { part: 'panel', from: /(<section class="cherrie-bottom-sheet__panel")/g, to: '$1 data-cherrie-part="panel"' },
    { part: 'body', from: /(<div class="cherrie-bottom-sheet__body")/g, to: '$1 data-cherrie-part="body"' },
    { part: 'grabber', from: /(<button type="button" class="cherrie-bottom-sheet__grabber")/g, to: '$1 data-cherrie-part="grabber"' },
    // 머리의 X 단추: 첫 초점 후보에서 빼는 부위(대화상자와 같다)
    { part: 'close', from: /(<button type="button" class="cherrie-bottom-sheet__close")/g, to: '$1 data-cherrie-part="close"' },
    { part: null, from: /Cherrie\.bottomSheet\.close\("share"\)/g, to: "CherrieHeadless.get('share').close()" }
  ],
  OverflowList: [
    // 줄·항목·+N 단추·상자·상자 목록: role 로 가를 수 없어 이름표가 필요하다
    { part: 'track', from: /class="cherrie-overflow__track"/g, to: 'class="cherrie-overflow__track" data-cherrie-part="track"' },
    { part: 'item', from: /class="cherrie-overflow__item"/g, to: 'class="cherrie-overflow__item" data-cherrie-part="item"' },
    { part: 'more', from: /cherrie-overflow__more"/g, to: 'cherrie-overflow__more" data-cherrie-part="more"' },
    { part: 'panel', from: /cherrie-overflow__panel" popover/g, to: 'cherrie-overflow__panel" popover data-cherrie-part="panel"' },
    { part: 'list', from: /class="cherrie-overflow__panel-list"/g, to: 'class="cherrie-overflow__panel-list" data-cherrie-part="list"' }
  ],
  InlineConfirm: [
    // 시작·확인 단추: role·네이티브 요소로 가를 수 없어 이름표가 필요하다. 취소는 닫는 단추(data-cherrie-close)다
    { part: 'start', from: /data-confirm-start>/g, to: 'data-confirm-start data-cherrie-part="start">' },
    { part: 'confirm', from: /data-confirm-ok /g, to: 'data-confirm-ok data-cherrie-part="confirm" ' },
    { part: null, from: /data-confirm-cancel>/g, to: 'data-confirm-cancel data-cherrie-close>' }
  ]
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
