// 헤드리스 시범 화면을 내는 작은 서버. ES 모듈은 file:// 에서 돌지 않으므로 http 로 낸다.
//   node tools/headless/serve.mjs            → http://127.0.0.1:4174/components/Dialog/headless.html 등
// 저장소 파일은 그대로 내고, 아래 두 주소만 만들어 낸다.
//   /components/<부품>/headless.html : 그 부품의 preview.html 에서 행동 스크립트만 헤드리스로 바꿔 끼운 쪽
//   /tools/headless/edge.html : 경계 장면 쪽(edge.html)에 헤드리스를 끼운 쪽
//   /legacy/…                        : 견줄 옛 쪽. 작업 트리가 아니라 얼린 기준(legacy.mjs, 태그의 파일)에서 낸다
//        /legacy/components/<부품>/preview.html 옛 행동 스크립트로 도는 미리보기 · /legacy/tools/headless/edge-old.html 경계 장면 쪽에 옛 묶음을 끼운 쪽
//   /tools/headless/legacy.js        : src/js 가운데 시범 부품(Dialog·Drawer·Menu·Combobox)의 행동을 뺀 나머지(아이콘·Segmented 등)
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INPUT_SCRIPTS, INPUT_MARKUP_EDITS } from './input/registry.mjs';
import { legacyPath, legacyRoot } from './legacy.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** 시범 부품. 새 헤드리스가 맡으므로 옛 행동 스크립트를 싣지 않는다 */
export const PILOT_SCRIPTS = ['dialog.js', 'drawer.js', 'menu.js', 'combobox.js'];
// data 묶음(7단계)
PILOT_SCRIPTS.push('timestamp.js', 'stat.js', 'metadata-list.js', 'timer.js');
PILOT_SCRIPTS.push('multi-select.js');
PILOT_SCRIPTS.push('select.js');
PILOT_SCRIPTS.push('toggle-button.js', 'toggle-group.js', 'segmented.js', 'toolbar.js');
PILOT_SCRIPTS.push('context-menu.js');
PILOT_SCRIPTS.push('command-palette.js');
PILOT_SCRIPTS.push('list.js', 'row-list.js', 'tree-list.js');
// 7단계 묶음 B(float): 떠 있는 층·알림
PILOT_SCRIPTS.push('popover.js', 'tooltip.js', 'hover-card.js', 'banner.js', 'toast.js', 'inline-confirm.js', 'copy-button.js', 'bottom-sheet.js', 'overflow-list.js');
// 7단계 묶음 D(탐색·쪽 틀)
PILOT_SCRIPTS.push('tabs.js', 'accordion.js', 'stepper.js', 'pagination.js', 'sidebar.js', 'mobile-nav.js', 'top-nav.js', 'scroll-area.js');
PILOT_SCRIPTS.push('app-shell.js', 'table-of-contents.js', 'frame.js');
// 7단계 FilterBar: 좁은 폭에서 거르기 묶음을 바닥 시트로 접는다(바닥 시트 자체는 아직 옛 스크립트가 맡는다)
PILOT_SCRIPTS.push('filter-bar.js');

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
    { part: null, page: true, from: /Cherrie\.combobox\.setOptions\(root, /g, to: 'CherrieHeadless.get(root).setOptions(' }
  ],
  // 옛 ToggleButton 은 클래스 선택자(.cherrie-toggle-button[aria-pressed])로 붙는다. 헤드리스는 data-cherrie 로만 붙는다(부위 이름표가 아니라 붙이기 표시)
  ToggleButton: [
    { part: null, from: /(<button[^>]*class="cherrie-toggle-button[^"]*"[^>]*?)(\saria-pressed=)/g, to: '$1 data-cherrie="toggle-button"$2' }
  ],
  // 알약: role 도 네이티브 요소도 아닌 span 이라 이름표가 필요하다(없으면 헤드리스가 만들어 넣는다)
  SegmentedControl: [
    { part: 'thumb', from: /(<span class="cherrie-segmented__thumb")/g, to: '$1 data-cherrie-part="thumb"' }
  ],
  ToggleGroup: [],
  Toolbar: [
    // 넘침을 재는 칸 띠와 접히는 단위인 묶음: role 이 없는 div 라 이름표가 필요하다
    { part: 'strip', from: /(<div class="cherrie-toolbar__items")/g, to: '$1 data-cherrie-part="strip"' },
    { part: 'group', from: /(<div class="cherrie-toolbar__group")/g, to: '$1 data-cherrie-part="group"' },
    { part: null, from: /(<button[^>]*class="cherrie-toggle-button[^"]*"[^>]*?)(\saria-pressed=)/g, to: '$1 data-cherrie="toggle-button"$2' },
    { part: 'thumb', from: /(<span class="cherrie-segmented__thumb")/g, to: '$1 data-cherrie-part="thumb"' }

  ],
  ContextMenu: [
    // 하위 메뉴를 여는 항목의 「›」 표시. 옛 스크립트가 만들어 넣던 아이콘을 마크업에 둔다(헤드리스는 아이콘을 만들지 않는다)
    { part: null, from: /(aria-controls="file-menu-sub">[\s\S]*?)(<\/button>)/, to: '$1<i class="cherrie-icon cherrie-context-menu__next" data-icon="caret-right"></i>$2' }
  ],
  CommandPalette: [
    // 상자·경로·목록·빈 상태: role 이 없는 div·span 이라 이름표가 필요하다
    { part: 'panel', from: /(<div class="cherrie-command-palette__panel")>/, to: '$1 data-cherrie-part="panel">' },
    { part: 'crumb', from: /(<span class="cherrie-command-palette__crumb")/, to: '$1 data-cherrie-part="crumb"' },
    { part: 'list', from: /(<div class="cherrie-command-palette__list")>/, to: '$1 data-cherrie-part="list">' },
    // 빈 상태의 Empty 모양(cherrie-empty·__actions)은 옛 스크립트가 붙이던 클래스다. 마크업에 둔다
    { part: 'empty', from: /<div class="cherrie-command-palette__empty" hidden>/, to: '<div class="cherrie-command-palette__empty cherrie-empty" data-cherrie-part="empty" hidden>' },
    { part: null, from: /class="cherrie-command-palette__empty-actions"/, to: 'class="cherrie-command-palette__empty-actions cherrie-empty__actions"' },
    // 미리보기 스크립트는 헤드리스가 붙은 뒤(모듈 boot.js 다음)에 돈다
    { part: null, page: true, from: /<script>\n\(\(\) => \{\n  const cp = /, to: '<script type="module">\n(() => {\n  const cp = ' },
    { part: null, page: true, from: /Cherrie\.commandPalette\.setItems\(cp, /g, to: 'CherrieHeadless.get(cp).setItems(' }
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
// Select: 옛판은 select.cherrie-select 에 클래스로 붙는다. 헤드리스는 감싸는 상자의 data-cherrie 로만 붙는다(부위 이름표는 없다)
MARKUP_EDITS.Select = [
  { part: null, from: /<div class="cherrie-select-wrap">/g, to: '<div class="cherrie-select-wrap" data-cherrie="select">' },
  { part: null, from: /Cherrie\.select\.open\("sel-d", \{ focus: false, sheet: false \}\)/g, to: 'CherrieHeadless.get(document.getElementById("sel-d").parentElement).open({ focus: false, sheet: false })' }
];
Object.assign(MARKUP_EDITS, {
  List: [],
  RowList: [],
  TreeList: [
    // 이름표: 항목 글자(textContent)는 자손 항목의 이름까지 담는다. 자기 이름만 읽으려면 표시가 필요하다
    { part: 'label', from: /(<span class="cherrie-tree__label")/g, to: '$1 data-cherrie-part="label"' },
    // 갈매기: 누르면 펼침만 바꾼다. 장식 아이콘이라 role·네이티브 요소로 가를 수 없다
    { part: 'caret', from: /(<i class="cherrie-icon cherrie-tree__caret")/g, to: '$1 data-cherrie-part="caret"' },
  ]
});
Object.assign(MARKUP_EDITS, {
  // 7단계 묶음 D(탐색·쪽 틀)
  // 분할 단추는 미리보기 마크업이 data-variant="segmented" 를 단다(옛 스크립트는 클래스로, 헤드리스는 이 속성으로 안다)
  Tabs: [],
  Accordion: [
    // 옛 판은 행동 스크립트 없이 <details> 만 썼다. 헤드리스는 data-open(Tailwind 용)과 명령형 toggle 을 더하려고 붙인다
    { part: null, from: /(<div class="cherrie-accordion")/g, to: '$1 data-cherrie="accordion"' }
  ],
  Stepper: [
    // 단계마다의 낭독 글자: role·네이티브 요소로 가를 수 없다
    { part: 'status', from: /(<span class="cherrie-sr-only cherrie-stepper__status")/g, to: '$1 data-cherrie-part="status"' },
    { part: null, page: true, from: /Cherrie\.stepper\.set\(el, Cherrie\.stepper\.get\(el\) ([+-]) 1\)/g, to: "CherrieHeadless.get(el).set((+el.getAttribute('data-step') || 0) $1 1)" },
    { part: null, page: true, from: /Cherrie\.stepper\.get\(el\)/g, to: "(+el.getAttribute('data-step') || 0)" }
  ],
  Pagination: [
    { part: null, page: true, from: /Cherrie\.pagination\.set\("pg-filtered", /g, to: 'CherrieHeadless.get("pg-filtered").set(' }
  ]
});
// 앱 틀의 서랍은 Drawer 부품 그대로다: 같은 부위 이름표(패널·몸)를 단다
MARKUP_EDITS.AppShell = MARKUP_EDITS.Drawer.slice();
MARKUP_EDITS.TableOfContents = [
  { part: null, page: true, from: /Cherrie\.toc\.open\("toc-open"\)/g, to: 'CherrieHeadless.get("toc-open").open()' }
];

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
    { part: null, from: /Cherrie\.banner\.show\(el\)/g, to: 'CherrieHeadless.get(el).show()', page: true }
  ],
  Toast: [
    // 알림 영역: 옛 스크립트는 처음 띄울 때 body 끝에 만든다. 헤드리스는 작성자가 둔 영역(data-cherrie="toast")에 붙는다
    { part: null, from: /<\/body>/, to: '<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>\n</body>', page: true },
    { part: null, from: /Cherrie\.toast\.show\(/g, to: "CherrieHeadless.get('toast-region').show(", page: true }
  ],
  BottomSheet: [
    // 패널·머리·몸·손잡이의 이름표는 미리보기 마크업에 있다(이전 도구 rules.json addAttribute 가 옛 마크업에 다는 것과 같다)
    // 머리의 X 단추: 첫 초점 후보에서 빼는 부위(대화상자와 같다)
    { part: 'close', from: /(<button type="button" class="cherrie-bottom-sheet__close")/g, to: '$1 data-cherrie-part="close"' },
    { part: null, from: /Cherrie\.bottomSheet\.close\("share"\)/g, to: "CherrieHeadless.get('share').close()", page: true }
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
// 입력 부품 묶음(0.2 7단계 input): 옛 행동 스크립트와 마크업 더하기는 input/registry.mjs 에서 온다
PILOT_SCRIPTS.push(...INPUT_SCRIPTS);
Object.assign(MARKUP_EDITS, INPUT_MARKUP_EDITS);

const HEAD = `<link rel="stylesheet" href="../../dist/armatura.css">
<link rel="stylesheet" href="../../tools/headless/compat-state.css">
<style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}
/* 연결 층(boot.js 는 module 이라 첫 그림 뒤에 돈다)이 붙기 전에는 그리지 않는다. 안 가리면 마크업 그대로의 첫 그림(열 폭을 잠그기 전, 행을 그리기 전)이 붙은 채로
   뒤에 칸이 옮겨 가고, 붙은 머리 칸(sticky 합성 층)의 글자 래스터가 옛 소수 화소 자리 그대로 남아 글자 하나가 1 화소 밀린다(DataTable 「역할」의 「할」) */
html:not([data-headless-ready]){visibility:hidden}</style>
<script src="../../tools/headless/legacy.js"></script>
<script type="module" src="../../tools/headless/boot.js"></script>`;

/** @param {string} name 부품 폴더 이름(Dialog 등) */
export async function demoPage(name) {
  let html = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8');
  html = html.replace('<script src="../standalone.js"></script>', HEAD);
  // 부위 이름표·붙이기 표시는 그 부품의 마크업이 어느 쪽에 있든 단다(Dialog 머리 안의 Segmented, Toolbar 안의 ToggleButton).
  // 옛 스크립트를 legacy.js 에서 뺐으므로 다른 쪽에 든 같은 부품도 헤드리스가 맡아야 한다. 같은 고침은 한 번만 한다.
  // 예시 스크립트의 옛 전역 API 를 바꾸는 고침(page: true)은 그 부품 쪽에서만 한다
  const done = new Set();
  const edits = [...(MARKUP_EDITS[name] || []), ...Object.values(MARKUP_EDITS).flat().filter(e => !e.page)];
  for (const e of edits) {
    if (done.has(String(e.from))) continue;
    done.add(String(e.from));
    html = html.replace(e.from, e.to);
  }
  return html;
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

/** @param {string[]} [skip] 더 뺄 옛 스크립트(React 쪽은 React 가 그리는 부품의 그리기 스크립트를 뺀다: REACT_DRAWN) */
export async function legacyScript(skip = []) {
  const dir = path.join(root, 'src/js');
  const files = (await fs.readdir(dir)).filter(f => f.endsWith('.js') && !PILOT_SCRIPTS.includes(f) && !skip.includes(f)).sort();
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
  { part: 'bulk', from: /class="cherrie-datatable__bulk"/g, to: 'data-cherrie-part="bulk" class="cherrie-datatable__bulk"' },
  // 쪽당 개수 고르기: 헤드리스 Select 는 감싸는 상자의 data-cherrie 로만 붙는다(MARKUP_EDITS.Select 와 같다)
  { part: null, from: /<span class="cherrie-select-wrap">/g, to: '<span class="cherrie-select-wrap" data-cherrie="select">' }
];
// React 쪽은 행을 앱이 그린다. 바닐라 그리기(datatable-draw.js)가 React 의 DOM 을 고치지 않게 뺀다
REACT_DRAWN.push('datatable-draw.js');
