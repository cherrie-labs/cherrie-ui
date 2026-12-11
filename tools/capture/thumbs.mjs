// 컴포넌트 목록 카드(Catalog)에 쓸 썸네일을 만든다.
//   node tools/capture/thumbs.mjs [--only A,B] [--out 폴더] [--check]
// 1) 저장소 루트를 띄운 서버에서 미리보기(components/<이름>/preview.html?theme=…)를 820px 폭(예외 표 LAYOUT_W 는 그 폭)으로 연다.
//    standalone.js 가 tokens.css·bundle.css·bundle.js 를 불러오고 테마를 건다. ../standalone.js 같은 상대 주소도 열린다.
// 2) 준비 단추(PREP)를 누르고, 열리는 컴포넌트는 연다(OPEN). 열린 층이 안 보이면 실패(종료 코드 1)다.
//    찍을 영역은 예외 표(REGION)가 있으면 그것, 아니면 열린 겹침 요소, 없으면 위에서부터 첫 컴포넌트 예시 몇 개다.
//    영역은 상자 폭이 아니라 글자·그림·테두리가 실제로 그려진 범위로 잰다(폭 100% 상자 때문에 썸네일이 작아지지 않게).
// 3) 영역을 16:10 으로 넓힌다. 위·왼쪽·오른쪽 끝에 걸린 글자와 작은 그림은 영역을 넓혀 들인다.
//    아래 끝에 걸린 큰 글자·그림·타일은 영역 높이를 그 위에서 끊고, 걸린 입력 칸 묶음과 한 줄 글자는 숨긴다.
//    화면 한 장짜리 미리보기(첫 줄 @dsCard 에 page, 템플릿)는 높이를 끊지 않는다(끊으면 폭이 줄어 오른쪽 끝이 잘린다).
// 4) 440×275 JPEG 로 찍는다(밝음·어두움). 찍은 그림이 거의 한 색이면(빈 썸네일) 종료 코드 1이고,
//    원래 파일을 덮어쓰지 않고 <이름>-<테마>.blank.jpg 로 쓴다. 끝에 걸려 잘린 것, 옆 끝에서 잘린 큰 상자,
//    아무것도 그려지지 않은 칸이 많은 썸네일은 경고로 알린다(종료 코드는 그대로).
// 템플릿(미리보기 1행 group="Templates")은 한 화면 전체다. 1200×750 화면으로 열고, 그 가운데 576×360(16:10) 창만 880×550 JPEG 로 찍는다.
//    화면 전체를 줄이면 문서 사이트 템플릿 카드(썸네일 폭 292~398px)에서 원래 크기의 0.27배가 되어 글자가 뭉개진다.
//    576px 창이면 가장 좁은 카드(700px 화면의 292px)에서도 0.5배 이상이다.
//    창 자리는 글자·그림이 그려진 범위로 정한다. 앱 틀(AppShell) 견본은 본문 칸(cherrie-app-shell__main)만, 나머지는 쪽 전체를 잰다. 범위가 창보다 좁으면 범위 가운데에, 넓으면 범위 왼쪽 위에 둔다.
//    가운데 덩어리 하나인 견본(로그인·오류·빈 화면)도 빈 면이 아니라 그 덩어리가 찍힌다.
// --check 는 찍지 않고 결과 폴더의 파일만 본다: 컴포넌트마다 두 장이 있는지, 크기가 맞는지, 빈 썸네일이 없는지.
// 결과: components/Catalog/thumbs/<이름>-light.jpg · <이름>-dark.jpg
import { launchBrowser } from './browser.mjs';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadImages } from './images.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
const out = path.resolve(arg('--out') || path.join(root, 'components/Catalog/thumbs'));
const checkOnly = process.argv.includes('--check');
const only = arg('--only') ? new Set(arg('--only').split(',')) : null;
const SKIP = new Set(['Cover', 'Catalog']);
const W = 440, H = 275, RATIO = W / H, LAYOUT = 820, VIEW_H = 900, PAD = 16;
// 템플릿 판: 화면 1200×750 에서 576×360 창(crop)을 골라 880×550 으로 찍는다(배율 880/576 로 그려 흐리지 않다)
const TPL = { layout: 1200, viewH: 750, crop: [576, 360], pad: 24, w: 880, h: 550 };
// 썸네일을 찍기 전에 할 일: 열리는 것은 연다. 값은 [누를 선택자, 동작]. hover 는 포인터를 올리고, right 는 오른쪽 단추로 누른다
const OPEN = {
  // Dialog 는 여는 단추가 둘(삭제 확인 · 거의 화면 전체)이라 삭제 확인 단추를 골라 연다
  Dialog: ['[data-cherrie-open="dlg"]'], Drawer: ['[data-cherrie-open]'], BottomSheet: ['[data-cherrie-open]'],
  Menu: ['[data-cherrie="menu"]'], Popover: ['[data-cherrie="popover"]'], CommandPalette: ['[data-cherrie-open], [data-command-open], button'],
  Toast: ['[data-cherrie-toast]'], Combobox: ['input[role="combobox"]'], DateInput: ['.cherrie-date-input__toggle, .cherrie-date-input button:not([hidden]):not(.cherrie-date-input__clear)'],
  Tooltip: ['[data-cherrie="tooltip"]', 'hover'], HoverCard: ['[data-cherrie="hover-card"]', 'hover'],
  ContextMenu: ['[data-cherrie~="context-menu"] [data-context-menu], [data-cherrie~="context-menu"]', 'right'],
};
// 자동으로 잰 영역이 카드에서 읽히지 않는 부품은 찍을 영역을 손으로 정한다(예외 표).
//   sel: 영역으로 삼을 요소들(합친 범위). maxW·maxH: 폭·높이를 이만큼으로 자른다(왼쪽·위를 남긴다).
//   bottom: true 면 높이를 자를 때 아래쪽을 남긴다. pad: 영역 둘레 여백(기본 16px)
const REGION = {
  // 첫 예시의 큰 회색 상자 대신 비율 두 개를 나란히 둔 예시를 찍는다
  // 21:9 로 바꾼 미디어 자리(PREP)를 비율 단추·안내 글과 함께 통째로 찍는다
  AspectRatio: { sel: '[data-example="미디어 자리"]' },
  // 아이콘 타일 다섯 열·네 줄만 찍어 타일 글자가 읽히게 한다(여백 4px 로 여섯째 열이 끝에 걸리지 않게)
  Icon: { sel: '[data-example="들인 아이콘"]', maxW: 560, maxH: 272, pad: 4 },
  // 오른쪽 아래에 뜬 대화창의 머리와 첫 안내만 찍는다(왼쪽 빈 쪽을 뺀다)
  ChatPanel: { sel: '.cherrie-chat-panel__head, .cherrie-chat__intro' },
  // 사이드를 빼고 상단 막대 · 작업 기록 · 문서 칸의 위쪽을 찍는다(1280px 폭에서 셋이 나란하다). 여백 0 — 여백을 두면 영역 왼쪽 끝이 사이드 글자에 걸려 사이드까지 넓어진다
  TemplateAgentWork: { sel: '.cherrie-app-shell__top, .cherrie-app-shell__main, .cherrie-app-shell__detail', maxH: 600, pad: 0 },
  // 휴대폰 틀 바닥에 붙은 단추 줄과 그 위 몇 줄을 찍는다
  ActionBar: { sel: '[data-example^="390px"] .cherrie-app-shell', maxH: 250, bottom: true },
  // 단계 이름표 열과 함께 큰 단계 세 개를 견주어 찍는다
  Typography: { sel: '[data-example="display"], [data-example="heading-1"], [data-example="heading-2"]' },
  // 첫 예시(그림 두 틀과 캡션)만 찍는다. 자동 영역은 아래 예시까지 넣으려고 폭을 줄여 그림 틀의 오른쪽 끝을 잘랐다
  DoDont: { sel: '[data-example="예시와 설명"] .cherrie-do-dont' },
};
// 찍기 전에 누를 단추(겹침 층을 여는 것이 아닌 준비 동작). AspectRatio 는 키가 낮은 21:9 로 바꿔 상자가 영역에 다 들어오게 한다
const PLAIN = new Set(['Dialog']);
const PREP = { AspectRatio: '[data-ratio="21-9"]' };
// 화면 견본(템플릿)은 화면 위쪽이 읽히게 찍는다. 처음 열 때 대화 바닥으로 내려가는 견본은 대화 목록([data-cherrie="chat"])을 맨 위로 올린다
const TOP = new Set(['TemplateChat', 'TemplateAgentWork']);
// 820px 이 아닌 폭으로 찍을 부품. TemplateAgentWork 는 앱 틀이 1024px 이상일 때만 문서 칸이 기록 옆에 열린다(이 견본의 핵심 구성)
const LAYOUT_W = { TemplateAgentWork: 1280 };
// 찍기 전에 더 기다릴 시간(ms). Skeleton 은 1.5초 뒤 내용이 흐림에서 선명해진다
const WAIT = { Skeleton: 2600 };
// 빈 썸네일: 왼쪽 위 화소와 세 채널 차이의 합이 48을 넘는 화소가 1% 미만
const BLANK_RATIO = 0.01;

const names = (await fs.readdir(path.join(root, 'components'), { withFileTypes: true }))
  .filter((d) => d.isDirectory() && !SKIP.has(d.name) && (!only || only.has(d.name))).map((d) => d.name).sort();
if (only && names.length !== only.size) throw new Error('컴포넌트 이름을 확인한다: ' + [...only].filter((n) => !names.includes(n)).join(','));
const templates = new Set();
for (const n of names) {
  try {
    const head = (await fs.readFile(path.join(root, 'components', n, 'preview.html'), 'utf8')).split('\n', 1)[0];
    if (/group="Templates"/.test(head)) templates.add(n);
  } catch { /* 미리보기 없는 폴더 */ }
}
const sizeOf = (name) => templates.has(name) ? [TPL.w, TPL.h] : [W, H];

const server = http.createServer(async (req, res) => {
  try {
    const file = path.resolve(root, decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1));
    if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
    const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' }[path.extname(file)] || 'application/octet-stream';
    const bytes = await fs.readFile(file); res.writeHead(200, { 'Content-Type': type }); res.end(bytes);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await launchBrowser();

// 그림 바이트가 빈 썸네일인지 브라우저 캔버스로 센다
const judge = await browser.newPage();
async function inspect(bytes) {
  return judge.evaluate(async ({ src, ratio }) => {
    const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    const ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let differ = 0;
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - d[0]) + Math.abs(d[i + 1] - d[1]) + Math.abs(d[i + 2] - d[2]) > 48) differ++;
    const share = differ / (c.width * c.height);
    // 민 칸 비율: 40px 칸을 20px 간격으로 옮기며 밝기 폭(최대-최소)이 14 미만인 칸을 센다.
    // 바탕이든 큰 회색 상자든 아무것도 그려지지 않은 면이 넓을수록 높다
    const lum = (x, y) => { const i = (y * c.width + x) * 4; return d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; };
    let cells = 0, flatCells = 0;
    for (let cy = 0; cy + 40 <= c.height; cy += 20) for (let cx = 0; cx + 40 <= c.width; cx += 20) {
      let lo = 255, hi = 0;
      for (let y = cy; y < cy + 40; y += 2) for (let x = cx; x < cx + 40; x += 2) { const v = lum(x, y); if (v < lo) lo = v; if (v > hi) hi = v; }
      cells++; if (hi - lo < 14) flatCells++;
    }
    const flat = flatCells / cells;
    return { share, flat, blank: share < ratio, size: [c.width, c.height] };
  }, { src: `data:image/jpeg;base64,${Buffer.from(bytes).toString('base64')}`, ratio: BLANK_RATIO });
}
// 배율과 소수 좌표 때문에 찍은 그림이 한두 화소 모자랄 수 있다. 무손실 PNG 로 찍고 440×275 캔버스에 맞춰 JPEG(품질 0.8)로 만든다
async function toJpeg(png, [w, h] = [W, H]) {
  const url = await judge.evaluate(async ({ src, w, h }) => {
    const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.8);
  }, { src: `data:image/png;base64,${Buffer.from(png).toString('base64')}`, w, h });
  return Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');
}
const problems = [];
// 민 칸이 이 비율을 넘으면 경고한다(종료 코드는 바꾸지 않는다). 2026-12-07 썸네일 196장에서 위쪽 열댓 장이 걸리는 값
const FLAT_WARN = 0.65;
const warnings = [];
function judgeShot(label, j, [w, h] = [W, H]) {
  if (j.blank) problems.push(`${label}: 빈 썸네일(다른 화소 ${(j.share * 100).toFixed(2)}%)`);
  if (j.size[0] !== w || j.size[1] !== h) problems.push(`${label}: 크기 ${j.size.join('×')}(기대 ${w}×${h})`);
  if (!j.blank && j.flat > FLAT_WARN) warnings.push(`${label}: 아무것도 그려지지 않은 칸이 ${(j.flat * 100).toFixed(0)}%`);
}

if (checkOnly) {
  for (const name of names) {
    for (const theme of ['light', 'dark']) {
      let bytes;
      try { bytes = await fs.readFile(path.join(out, `${name}-${theme}.jpg`)); } catch { problems.push(`${name}-${theme}: 파일 없음`); continue; }
      judgeShot(`${name}-${theme}`, await inspect(bytes), sizeOf(name));
    }
  }
  if (warnings.length) console.log('경고\n' + warnings.join('\n'));
  console.log(problems.length ? problems.join('\n') : `썸네일 ${names.length * 2}장 확인: 빠진 것·빈 것·크기 다른 것 0`);
  await browser.close(); server.close();
  process.exit(problems.length ? 1 : 0);
}

async function load(page, name, theme) {
  try { await page.goto(`${origin}/components/${encodeURIComponent(name)}/preview.html?theme=${theme}`, { waitUntil: 'networkidle', timeout: 20000 }); } catch { /* 늦은 CDN 은 기다리지 않는다 */ }
  await page.addStyleTag({ content: 'html{scrollbar-width:none}' });
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 5000))]));
  await page.waitForTimeout(1000);
  // loading="lazy" 이미지를 eager 로 바꾸고 모두 decode 될 때까지(최대 10초) 기다린다(images.mjs)
  await loadImages(page);
  if (WAIT[name]) await page.waitForTimeout(WAIT[name]);
  if (TOP.has(name)) {
    await page.evaluate(() => { for (const el of document.querySelectorAll('[data-cherrie="chat"]')) { el.style.scrollBehavior = 'auto'; el.scrollTop = 0; } });
    await page.waitForTimeout(100);
  }
  if (PREP[name]) {
    try { await page.locator(PREP[name]).first().click({ timeout: 2000 }); await page.waitForTimeout(300); } catch (err) { return `준비 단추를 누르지 못함(${String(err.message).split('\n')[0]})`; }
  }
  const open = OPEN[name];
  if (open) {
    try {
      const target = page.locator(open[0]).first();
      if (open[1] === 'hover') await target.hover({ timeout: 2000 });
      else if (open[1] === 'right') await target.click({ button: 'right', timeout: 2000 });
      else await target.click({ timeout: 2000 });
      await page.waitForTimeout(900);
    } catch (err) { return `열지 못함(${String(err.message).split('\n')[0]})`; }
    // 열린 대화상자 뒤의 쪽을 숨긴다(PLAIN): 막 뒤로 다른 예시(멈춘 열린 모양 그림)가 비쳐 대화상자 둘이 겹친 것처럼 보이지 않게
    if (PLAIN.has(name)) await page.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) { document.body.style.visibility = 'hidden'; d.style.visibility = 'visible'; } });
  }
  // 끝나는 애니메이션(드러남·열림)은 끝날 때까지(최대 3초) 기다린다. 무한 반복(맥박)은 기다리지 않는다
  await page.evaluate(() => Promise.race([
    Promise.all(document.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))),
    new Promise((r) => setTimeout(r, 3000)),
  ]));
  return null;
}

// 찍을 영역을 잰다. 돌려주는 값은 쪽 좌표의 {x, y, w, h, overlay}
function contentBox(region) {
  const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && Number(s.opacity) > 0 && r.width > 4 && r.height > 4; };
  // 열린 층: <dialog open> 안의 패널, 떠 있는 층(:popover-open), 토스트, 보이는 말풍선. 닫힌 dialog·popover 는 display:none 이라 vis() 가 거른다
  const SEL = '.cherrie-dialog, .cherrie-drawer, .cherrie-bottom-sheet__panel, .cherrie-command-palette__panel, .cherrie-mobile-menu__panel, .cherrie-menu, .cherrie-popover, .cherrie-hover-card, .cherrie-toast, .cherrie-listbox, .cherrie-calendar, .cherrie-tooltip';
  const shown = (el) => { const host = el.closest('dialog, [popover]'); return !host || host.matches('dialog[open], :popover-open'); };
  const overlay = [...document.querySelectorAll(SEL)].find((el) => vis(el) && shown(el) && !el.closest('[hidden]'));
  const union = (rects) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const r of rects) { x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); }
    return { x: x0, y: y0 + scrollY, w: x1 - x0, h: y1 - y0 };
  };
  if (overlay && !region) {
    // 말풍선·호버 카드는 띄운 요소(앵커)와 함께 찍는다
    const anchor = overlay.matches('.cherrie-tooltip, .cherrie-hover-card') ? overlay.parentElement : null;
    return Object.assign(union([overlay, anchor].filter(Boolean).map((e) => e.getBoundingClientRect())), { overlay: true });
  }
  // 그려진 것: 글자 줄, 그림·입력 요소, 바탕·테두리·그림자가 있는 상자
  const alpha = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? Number(p[3]) : 1; };
  const painted = (el) => {
    const s = getComputedStyle(el);
    if (alpha(s.backgroundColor) > 0 || s.backgroundImage !== 'none' || s.boxShadow !== 'none') return true;
    return ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && alpha(s[`border${k}Color`]) > 0);
  };
  const marks = (top) => {
    const rects = [];
    const walk = (n) => {
      if (n.nodeType === 3) {
        if (!n.nodeValue.trim()) return;
        const range = document.createRange(); range.selectNodeContents(n);
        for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) rects.push(r);
        return;
      }
      if (n.nodeType !== 1 || !vis(n)) return;
      if (n.matches('img, svg, canvas, video, iframe, input, select, textarea, progress, meter, hr') || painted(n)) {
        rects.push(n.getBoundingClientRect());
        if (n.matches('svg, canvas, video, iframe, img')) return;
      }
      for (const c of n.childNodes) walk(c);
    };
    walk(top);
    return rects;
  };
  // 맨 바깥 cherrie- 요소들(다른 cherrie- 요소 안에 들어 있지 않은 것). sr-only 는 뺀다
  const tops = [...document.body.querySelectorAll('[class*="cherrie-"]')].filter((el) => {
    if (el.classList.contains('cherrie-sr-only') || !vis(el)) return false;
    const p = el.parentElement && el.parentElement.closest('[class*="cherrie-"]');
    return !p || p === document.body;
  });
  if (region) {
    const els = [...document.querySelectorAll(region.sel)].filter(vis);
    if (!els.length) return { missing: region.sel };
    const r = union(els.flatMap((e) => { const m = marks(e); return m.length ? m : [e.getBoundingClientRect()]; }));
    if (region.maxH && r.h > region.maxH) { if (region.bottom) r.y += r.h - region.maxH; r.h = region.maxH; }
    if (region.maxW && r.w > region.maxW) r.w = region.maxW;
    return { x: Math.max(0, r.x), y: r.y, w: Math.min(r.w, innerWidth), h: r.h, overlay: false, pad: region.pad };
  }
  if (!tops.length) return { x: 0, y: 0, w: innerWidth, h: innerWidth * 0.625 };
  const picked = [];
  for (const el of tops) {
    picked.push(el);
    if (union(picked.map((e) => e.getBoundingClientRect())).h >= 220 || picked.length >= 4) break;
  }
  const r = union(picked.flatMap((e) => { const m = marks(e); return m.length ? m : [e.getBoundingClientRect()]; }));
  return { x: Math.max(0, r.x), y: r.y, w: Math.min(r.w, innerWidth), h: Math.min(r.h, 520) };
}

// 영역 끝에 걸린 글자·작은 그림을 정리한다. 위·왼쪽·오른쪽은 영역을 넓혀 들이고, 그래도 위·아래 끝에 걸린 한 줄 글자는 숨긴다(hide).
// 어두운 테마 쪽도 배치가 같으므로 찍는 쪽마다 같은 결과가 나온다. 돌려주는 값은 고친 영역 {x, y, w, h}, 숨긴 요소 수, 남은 잘림 수
function settleEdges({ crop, layout, ratio, hide, overlay, page }) {
  const shown = (el) => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden'; };
  // 글자 줄, 작은 그림·조작 요소(높이 64px 이하), 바탕·테두리가 있는 작은 상자(배지·칩·타일, 100×360 이하).
  // 큰 상자(카드·표)는 잘려도 상자로 읽히므로 다루지 않는다
  const alpha = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? Number(p[3]) : 1; };
  const chip = (el, r) => {
    // 표 칸(바탕이 칠해진 선택 칸·고정 열)은 큰 상자인 표의 일부다. 작은 상자로 세면 이웃 행 칸마다 걸려 영역 높이를 한 행씩 계속 끊는다
    if (r.height > 100 || r.width > 360 || el.matches('td, th, tr')) return false;
    const s = getComputedStyle(el);
    return alpha(s.backgroundColor) > 0 || ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && alpha(s[`border${k}Color`]) > 0);
  };
  const pieces = [];
  const walk = (n) => {
    if (n.nodeType === 3) {
      if (!n.nodeValue.trim() || !n.parentElement) return;
      const range = document.createRange(); range.selectNodeContents(n);
      for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) pieces.push({ el: n.parentElement, r, text: true });
      return;
    }
    if (n.nodeType !== 1 || !shown(n) || n.matches('script, style, template, dialog:not([open]), [hidden]')) return;
    const r = n.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && ((n.matches('img, svg, input, select, textarea, button') && r.height <= 64) || (n !== document.body && chip(n, r)))) pieces.push({ el: n, r });
    if (n.matches('svg, img')) return;
    for (const c of n.childNodes) walk(c);
  };
  walk(document.body);
  const box = (p) => ({ left: p.r.left, right: p.r.right, top: p.r.top + scrollY, bottom: p.r.bottom + scrollY });
  let { x, y, w } = crop;
  for (let round = 0; round < 4; round++) {
    const h = w / ratio;
    let moved = false;
    for (const p of pieces) {
      const b = box(p);
      const inY = b.bottom > y && b.top < y + h, inX = b.right > x && b.left < x + w;
      // 끝에서 8px 안에 붙은 것도 걸린 것으로 본다(끝에 딱 붙으면 잘려 보인다)
      if (inY && b.left < x + w && b.right + 8 > x + w + 0.5 && b.right + 8 <= layout) { w = b.right + 8 - x; moved = true; }
      if (inY && b.right > x && b.left - 8 < x - 0.5 && b.left - 8 >= 0) { w += x - (b.left - 8); x = b.left - 8; moved = true; }
      if (!overlay && inX && b.top < y - 0.5 && b.bottom > y && y - b.top <= 48) { y = Math.max(0, b.top - 8); moved = true; }
    }
    w = Math.min(w, layout);
    if (x + w > layout) x = Math.max(0, layout - w);
    if (!moved) break;
  }
  // 아래 끝: 숨길 수 없는 것(키 40px 넘는 요소의 글자 줄, 그림·조작 요소, 타일)이 걸리면 영역 높이를 그 위에서 끊는다.
  // 끊을 줄 바로 위에 이름표·예시 제목만 남으면 그 위로 한 번 더 올린다. 높이가 60% 밑으로 줄면 끊지 않고 잘림으로 센다
  const hideable = (p) => p.text && p.el.getBoundingClientRect().height <= 40;
  // 아래 끝에 걸린 입력 칸 묶음(.cherrie-field, 키 160px 이하)은 이름표·도움말까지 통째로 숨긴다(이름표만 남지 않게)
  const fieldCut = () => {
    const h = w / ratio, set = new Set();
    for (const f of document.querySelectorAll('.cherrie-field')) {
      const r = f.getBoundingClientRect(), top = r.top + scrollY, bottom = r.bottom + scrollY;
      if (r.height > 0 && r.height <= 160 && top > y && top < y + h && bottom > y + h + 0.5 && r.right > x && r.left < x + w) set.add(f);
    }
    return set;
  };
  const inCut = (p, set) => [...set].some((f) => f.contains(p.el));
  const LABEL = 'label, legend, .cherrie-field__label, .pv-cap, .pv-group';
  const h0 = w / ratio;
  // 열린 겹침 층은 층 전체가 들어오게 잡았으므로 높이를 끊지 않는다.
  // 화면 한 장짜리 미리보기(@dsCard … page, 템플릿)도 끊지 않는다: 화면 위쪽을 찍으면 아래 끝은 늘 내용 중간이고,
  // 끊으면 폭이 같은 비율로 줄어 오른쪽 끝(주 단추·마지막 열)이 잘린다. 아래 끝에 걸린 한 줄 글자는 그대로 숨긴다
  for (let round = 0; round < (overlay || page ? 0 : 3); round++) {
    const h = w / ratio;
    const fields = fieldCut();
    let line = Infinity;
    for (const p of pieces) {
      const b = box(p);
      if (inCut(p, fields)) continue;
      if (b.top > y + 0.5 && b.top < y + h - 0.5 && b.bottom > y + h + 0.5 && b.right > x && b.left < x + w && !hideable(p)) line = Math.min(line, b.top - 6);
    }
    if (line === Infinity) break;
    for (const p of pieces) {
      const b = box(p);
      if (b.right > x && b.left < x + w && b.top >= line - 48 && b.bottom <= line + 6 && b.bottom > line - 36 && p.el.closest(LABEL)) line = Math.min(line, b.top - 6);
    }
    const nh = line - y;
    if (nh < h0 * 0.6) break;
    // 왼쪽 끝은 그대로 두고 오른쪽을 줄인다(미리보기 내용은 왼쪽에서 시작한다)
    w = nh * ratio;
    // 줄여서 오른쪽 끝에 걸린 것이 생기면 왼쪽 여백만큼 영역을 오른쪽으로 민다
    let over = 0, slack = Infinity;
    for (const p of pieces) {
      const b = box(p);
      if (!(b.bottom > y && b.top < y + nh)) continue;
      if (b.left < x + w && b.right > x + w) over = Math.max(over, b.right + 2 - (x + w));
      if (b.right > x && b.left < x + w) slack = Math.min(slack, b.left - x);
    }
    if (over > 0 && slack > 2) x = Math.min(x + Math.min(over, slack - 2), layout - w);
  }
  const h = w / ratio;
  let cut = 0;
  const hidden = new Set();
  const fields = fieldCut();
  if (hide) for (const f of fields) { f.style.visibility = 'hidden'; hidden.add(f); }
  for (const p of pieces) {
    const b = box(p);
    if (inCut(p, fields)) continue;
    if (!(b.bottom > y && b.top < y + h && b.right > x && b.left < x + w) || hidden.has(p.el)) continue;
    const top = b.top < y - 0.5, bottom = b.bottom > y + h + 0.5, side = b.left < x - 0.5 || b.right > x + w + 0.5;
    if (!top && !bottom && !side) continue;
    // 한 줄 높이(40px 이하) 글자면 숨긴다
    if (hide && (top || bottom) && hideable(p)) { p.el.style.visibility = 'hidden'; hidden.add(p.el); continue; }
    cut++;
  }
  // 옆 끝에서 잘린 큰 상자(카드·자리표시 상자, 키 80px 넘음)는 따로 센다. 아래 끝에서 잘린 큰 상자는 상자로 읽히므로 세지 않는다
  let bigCut = 0;
  for (const el of document.body.querySelectorAll('*')) {
    if (!shown(el) || el.closest('[hidden], dialog:not([open])')) continue;
    const r = el.getBoundingClientRect();
    if (r.height <= 80 || r.width <= 120) continue;
    const s = getComputedStyle(el);
    if (!(alpha(s.backgroundColor) > 0 && s.backgroundColor !== getComputedStyle(document.body).backgroundColor)) continue;
    const b = { left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY };
    if (b.bottom <= y || b.top >= y + h || b.right <= x || b.left >= x + w) continue;
    if ((b.left < x - 0.5 && b.right < x + w) || (b.right > x + w + 0.5 && b.left > x)) bigCut++;
  }
  return { x, y, w, h, hidden: hidden.size, cut, bigCut };
}

// 템플릿 썸네일 창: 글자·그림·입력 칸이 그려진 범위(화면 안만)를 재서 창 자리를 고른다. 앱 틀 견본은 옆 탐색이 아니라 본문 칸을 찍는다
function templateWindow({ layout, viewH, crop: [cw, ch], pad }) {
  const scope = document.querySelector('.cherrie-app-shell__main') || document.body;
  const box = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
  const take = (r) => {
    if (r.width < 1 || r.height < 1 || r.right <= 0 || r.bottom <= 0 || r.left >= layout || r.top >= viewH) return;
    box.l = Math.min(box.l, Math.max(0, r.left)); box.t = Math.min(box.t, Math.max(0, r.top));
    box.r = Math.max(box.r, Math.min(layout, r.right)); box.b = Math.max(box.b, Math.min(viewH, r.bottom));
  };
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.data.trim()) continue;
    range.selectNodeContents(n);
    for (const r of range.getClientRects()) take(r);
  }
  scope.querySelectorAll('img, svg, canvas, input, select, textarea, button, .cherrie-icon').forEach((el) => take(el.getBoundingClientRect()));
  if (box.l === Infinity) return { x: 0, y: 0, width: cw, height: ch };
  const place = (lo, hi, size, limit) => {
    const at = hi - lo <= size - 2 * pad ? (lo + hi) / 2 - size / 2 : lo - pad;
    return Math.round(Math.min(Math.max(0, at), limit - size));
  };
  return { x: place(box.l, box.r, cw, layout), y: place(box.t, box.b, ch, viewH), width: cw, height: ch };
}

let made = 0;
// 빈 썸네일은 원래 파일을 덮어쓰지 않고 <이름>-<테마>.blank.jpg 로 따로 쓴다
async function save(name, theme, bytes) {
  await fs.mkdir(out, { recursive: true });
  const blank = problems.some((m) => m.startsWith(`${name}-${theme}: 빈 썸네일`));
  await fs.writeFile(path.join(out, `${name}-${theme}${blank ? '.blank' : ''}.jpg`), bytes);
  if (blank) console.error(`  ${name}-${theme}: 빈 썸네일이라 ${name}-${theme}.blank.jpg 로 썼다(원래 파일은 그대로)`);
  made++;
}
for (const name of names) {
  try { await fs.access(path.join(root, 'components', name, 'preview.html')); } catch { continue; }
  // 템플릿: 영역을 재지 않고 화면 위쪽을 그대로 찍는다
  if (templates.has(name)) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width: TPL.layout, height: TPL.viewH }, deviceScaleFactor: TPL.w / TPL.crop[0] });
      const fail = await load(page, name, theme);
      if (fail) problems.push(`${name}-${theme}: ${fail}`);
      const clip = await page.evaluate(templateWindow, TPL);
      const png = await page.screenshot({ type: 'png', clip });
      await page.close();
      const bytes = await toJpeg(png, sizeOf(name));
      judgeShot(`${name}-${theme}`, await inspect(bytes), sizeOf(name));
      await save(name, theme, bytes);
    }
    continue;
  }
  // 1) 잰다(밝음 기준 — 두 테마의 배치는 같다)
  const layout = LAYOUT_W[name] || LAYOUT;
  const probe = await browser.newPage({ viewport: { width: layout, height: VIEW_H } });
  const openFail = await load(probe, name, 'light');
  const b = await probe.evaluate(contentBox, REGION[name] || null);
  const isPage = /^<!--\s*@dsCard\b[^>]*\bpage\b/.test(await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8'));
  // 여는 부품이 열리지 않았거나(겹침 층이 없음) 예외 표의 요소가 없으면 실패로 센다
  if (openFail) problems.push(`${name}: ${openFail}`);
  else if (OPEN[name] && !b.overlay) problems.push(`${name}: 눌렀지만 열린 층(겹침 요소)이 없다 — OPEN 선택자를 확인한다`);
  if (b.missing) { problems.push(`${name}: 예외 표 선택자에 맞는 요소가 없다(${b.missing})`); await probe.close(); continue; }
  // 16:10 으로 넓히고 여백 16px, 너무 작으면 최소 320px 폭
  const pad = b.pad ?? PAD;
  let cw = Math.max(320, b.w + pad * 2), ch = Math.max(b.h + pad * 2, cw / RATIO);
  cw = Math.min(Math.max(cw, ch * RATIO), layout); ch = cw / RATIO;
  let cx = Math.max(0, b.x - pad - (cw - (b.w + pad * 2)) / 2);
  // 열린 겹침 요소는 가운데에, 나머지는 위쪽에 맞춘다
  let cy = b.overlay ? Math.max(0, b.y - (ch - b.h) / 2) : Math.max(0, b.y - pad);
  if (b.overlay && cy + ch > VIEW_H) cy = Math.max(0, VIEW_H - ch);
  if (cx + cw > layout) cx = Math.max(0, layout - cw);
  // 토스트는 화면 오른쪽 아래에 쌓이므로 그 모서리를 찍는다
  const toast = name === 'Toast';
  if (toast) { cw = 420; ch = cw / RATIO; cx = layout - cw; cy = VIEW_H - ch; }
  const crop = toast ? { x: cx, y: cy, w: cw, h: ch } : await probe.evaluate(settleEdges, { crop: { x: cx, y: cy, w: cw }, layout, ratio: RATIO, hide: false, overlay: !!b.overlay, page: isPage });
  if (process.env.THUMB_DEBUG) console.log(name, JSON.stringify(b), JSON.stringify(crop));
  await probe.close();
  // 2) 찍는다. 배율은 영역 폭이 440px 이 되게 한다
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: layout, height: toast ? VIEW_H : Math.max(VIEW_H, Math.ceil(crop.y + crop.h + 40)) }, deviceScaleFactor: W / crop.w });
    const fail = await load(page, name, theme);
    if (fail) problems.push(`${name}-${theme}: ${fail}`);
    // 찍는 쪽에서 다시 정리한다. 배율이 달라 글자 폭이 조금 바뀌면 영역도 따라 넓어진다(그림은 toJpeg 가 440×275 로 맞춘다)
    const done = toast ? { ...crop, cut: 0 } : await page.evaluate(settleEdges, { crop: { x: crop.x, y: crop.y, w: crop.w }, layout, ratio: RATIO, hide: true, overlay: !!b.overlay, page: isPage });
    if (process.env.THUMB_DEBUG) console.log(' ', theme, JSON.stringify(done));
    const png = await page.screenshot({ type: 'png', clip: { x: done.x, y: done.y, width: done.w, height: done.w / RATIO } });
    await page.close();
    const bytes = await toJpeg(png);
    judgeShot(`${name}-${theme}`, await inspect(bytes));
    if (done.cut) warnings.push(`${name}-${theme}: 끝에 걸려 잘린 글자·그림 ${done.cut}개`);
    if (done.bigCut) warnings.push(`${name}-${theme}: 옆 끝에서 잘린 큰 상자 ${done.bigCut}개`);
    await save(name, theme, bytes);
  }
}
await browser.close();
server.close();
console.log(`썼다: ${out.startsWith(root + path.sep) ? path.relative(root, out) : out} (${made}장, ${W}×${H} · 템플릿 ${TPL.w}×${TPL.h})`);
if (warnings.length) console.log('경고(종료 코드는 그대로)\n' + warnings.join('\n'));
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
