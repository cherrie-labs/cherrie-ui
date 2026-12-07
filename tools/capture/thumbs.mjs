// 컴포넌트 목록 카드(Catalog)에 쓸 썸네일을 만든다.
//   node tools/capture/thumbs.mjs [--only A,B] [--out 폴더] [--check]
// 1) 저장소 루트를 띄운 서버에서 미리보기(components/<이름>/preview.html?theme=…)를 820px 폭으로 연다.
//    standalone.js 가 tokens.css·bundle.css·bundle.js 를 불러오고 테마를 건다. ../standalone.js 같은 상대 주소도 열린다.
// 2) 열리는 컴포넌트는 먼저 연다(OPEN). 찍을 영역은 열린 겹침 요소, 없으면 위에서부터 첫 컴포넌트 예시 몇 개다.
//    영역은 상자 폭이 아니라 글자·그림·테두리가 실제로 그려진 범위로 잰다(폭 100% 상자 때문에 썸네일이 작아지지 않게).
// 3) 영역을 16:10 으로 넓힌다. 위·왼쪽·오른쪽 끝에 걸린 글자와 작은 그림은 영역을 넓혀 들이고,
//    그래도 위·아래 끝에 걸린 한 줄 글자는 숨긴다.
// 4) 440×275 JPEG 로 찍는다(밝음·어두움). 찍은 그림이 거의 한 색이면(빈 썸네일) 종료 코드 1이다.
// --check 는 찍지 않고 결과 폴더의 파일만 본다: 컴포넌트마다 두 장이 있는지, 크기가 맞는지, 빈 썸네일이 없는지.
// 결과: components/Catalog/thumbs/<이름>-light.jpg · <이름>-dark.jpg
import { chromium } from 'playwright-core';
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
// 썸네일을 찍기 전에 할 일: 열리는 것은 연다. 값은 [누를 선택자, 동작]. hover 는 포인터를 올리고, right 는 오른쪽 단추로 누른다
const OPEN = {
  Dialog: ['[data-ui-open]'], Drawer: ['[data-ui-open]'], BottomSheet: ['[data-ui-open]'],
  Menu: ['[data-ui="menu"]'], Popover: ['[data-ui="popover"]'], CommandPalette: ['[data-ui-open], [data-command-open], button'],
  Toast: ['[data-ui-toast]'], Combobox: ['input[role="combobox"]'], DateInput: ['.ui-date-input button, [data-ui="date-input"] button'],
  Tooltip: ['[data-ui="tooltip"]', 'hover'], HoverCard: ['[data-ui="hover-card"]', 'hover'],
  ContextMenu: ['[data-ui~="context-menu"] [data-context-menu], [data-ui~="context-menu"]', 'right'],
};
// 빈 썸네일: 왼쪽 위 화소와 세 채널 차이의 합이 48을 넘는 화소가 1% 미만
const BLANK_RATIO = 0.01;

const names = (await fs.readdir(path.join(root, 'components'), { withFileTypes: true }))
  .filter((d) => d.isDirectory() && !SKIP.has(d.name) && (!only || only.has(d.name))).map((d) => d.name).sort();
if (only && names.length !== only.size) throw new Error('컴포넌트 이름을 확인한다: ' + [...only].filter((n) => !names.includes(n)).join(','));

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
const browser = await chromium.launch({ channel: 'chrome' });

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
    return { share, blank: share < ratio, size: [c.width, c.height] };
  }, { src: `data:image/jpeg;base64,${Buffer.from(bytes).toString('base64')}`, ratio: BLANK_RATIO });
}
// 배율과 소수 좌표 때문에 찍은 그림이 한두 화소 모자랄 수 있다. 무손실 PNG 로 찍고 440×275 캔버스에 맞춰 JPEG(품질 0.8)로 만든다
async function toJpeg(png) {
  const url = await judge.evaluate(async ({ src, w, h }) => {
    const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.8);
  }, { src: `data:image/png;base64,${Buffer.from(png).toString('base64')}`, w: W, h: H });
  return Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');
}
const problems = [];
function judgeShot(label, j) {
  if (j.blank) problems.push(`${label}: 빈 썸네일(다른 화소 ${(j.share * 100).toFixed(2)}%)`);
  if (j.size[0] !== W || j.size[1] !== H) problems.push(`${label}: 크기 ${j.size.join('×')}(기대 ${W}×${H})`);
}

if (checkOnly) {
  for (const name of names) {
    for (const theme of ['light', 'dark']) {
      let bytes;
      try { bytes = await fs.readFile(path.join(out, `${name}-${theme}.jpg`)); } catch { problems.push(`${name}-${theme}: 파일 없음`); continue; }
      judgeShot(`${name}-${theme}`, await inspect(bytes));
    }
  }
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
  const open = OPEN[name];
  if (open) {
    try {
      const target = page.locator(open[0]).first();
      if (open[1] === 'hover') await target.hover({ timeout: 2000 });
      else if (open[1] === 'right') await target.click({ button: 'right', timeout: 2000 });
      else await target.click({ timeout: 2000 });
      await page.waitForTimeout(900);
    } catch { /* 못 열면 닫힌 모습 */ }
  }
}

// 찍을 영역을 잰다. 돌려주는 값은 쪽 좌표의 {x, y, w, h, overlay}
function contentBox() {
  const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && Number(s.opacity) > 0 && r.width > 4 && r.height > 4; };
  // 열린 층: <dialog open> 안의 패널, 떠 있는 층(:popover-open), 토스트, 보이는 말풍선. 닫힌 dialog·popover 는 display:none 이라 vis() 가 거른다
  const SEL = '.ui-dialog, .ui-drawer, .ui-bottom-sheet__panel, .ui-command-palette__panel, .ui-mobile-menu__panel, .ui-menu, .ui-popover, .ui-hover-card, .ui-toast, .ui-listbox, .ui-calendar, .ui-tooltip';
  const shown = (el) => { const host = el.closest('dialog, [popover]'); return !host || host.matches('dialog[open], :popover-open'); };
  const overlay = [...document.querySelectorAll(SEL)].find((el) => vis(el) && shown(el) && !el.closest('[hidden]'));
  const union = (rects) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const r of rects) { x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); }
    return { x: x0, y: y0 + scrollY, w: x1 - x0, h: y1 - y0 };
  };
  if (overlay) {
    // 말풍선·호버 카드는 띄운 요소(앵커)와 함께 찍는다
    const anchor = overlay.matches('.ui-tooltip, .ui-hover-card') ? overlay.parentElement : null;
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
  // 맨 바깥 ui- 요소들(다른 ui- 요소 안에 들어 있지 않은 것). sr-only 는 뺀다
  const tops = [...document.body.querySelectorAll('[class*="ui-"]')].filter((el) => {
    if (el.classList.contains('ui-sr-only') || !vis(el)) return false;
    const p = el.parentElement && el.parentElement.closest('[class*="ui-"]');
    return !p || p === document.body;
  });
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
function settleEdges({ crop, layout, ratio, hide }) {
  const shown = (el) => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden'; };
  // 글자 줄, 작은 그림·조작 요소(높이 64px 이하), 바탕·테두리가 있는 작은 상자(배지·칩·타일, 80×360 이하).
  // 큰 상자(카드·표)는 잘려도 상자로 읽히므로 다루지 않는다
  const alpha = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? Number(p[3]) : 1; };
  const chip = (el, r) => {
    if (r.height > 80 || r.width > 360) return false;
    const s = getComputedStyle(el);
    return alpha(s.backgroundColor) > 0 || ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && alpha(s[`border${k}Color`]) > 0);
  };
  const pieces = [];
  const walk = (n) => {
    if (n.nodeType === 3) {
      if (!n.nodeValue.trim() || !n.parentElement) return;
      const range = document.createRange(); range.selectNodeContents(n);
      for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) pieces.push({ el: n.parentElement, r });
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
      if (inX && b.top < y - 0.5 && b.bottom > y && y - b.top <= 48) { y = Math.max(0, b.top - 8); moved = true; }
    }
    w = Math.min(w, layout);
    if (x + w > layout) x = Math.max(0, layout - w);
    if (!moved) break;
  }
  const h = w / ratio;
  let cut = 0;
  const hidden = new Set();
  for (const p of pieces) {
    const b = box(p);
    if (!(b.bottom > y && b.top < y + h && b.right > x && b.left < x + w) || hidden.has(p.el)) continue;
    const top = b.top < y - 0.5, bottom = b.bottom > y + h + 0.5, side = b.left < x - 0.5 || b.right > x + w + 0.5;
    if (!top && !bottom && !side) continue;
    // 한 줄 높이(40px 이하) 요소면 숨긴다. 여러 줄 문단은 아래로 이어지는 글이므로 아래 끝에서는 그대로 둔다
    if (hide && (top || bottom) && p.el.getBoundingClientRect().height <= 40) { p.el.style.visibility = 'hidden'; hidden.add(p.el); continue; }
    if (top || side) cut++;
  }
  return { x, y, w, h, hidden: hidden.size, cut };
}

let made = 0;
for (const name of names) {
  try { await fs.access(path.join(root, 'components', name, 'preview.html')); } catch { continue; }
  // 1) 잰다(밝음 기준 — 두 테마의 배치는 같다)
  const probe = await browser.newPage({ viewport: { width: LAYOUT, height: VIEW_H } });
  await load(probe, name, 'light');
  const b = await probe.evaluate(contentBox);
  // 16:10 으로 넓히고 여백 16px, 너무 작으면 최소 320px 폭
  let cw = Math.max(320, b.w + PAD * 2), ch = Math.max(b.h + PAD * 2, cw / RATIO);
  cw = Math.min(Math.max(cw, ch * RATIO), LAYOUT); ch = cw / RATIO;
  let cx = Math.max(0, b.x - PAD - (cw - (b.w + PAD * 2)) / 2);
  // 열린 겹침 요소는 가운데에, 나머지는 위쪽에 맞춘다
  let cy = b.overlay ? Math.max(0, b.y - (ch - b.h) / 2) : Math.max(0, b.y - PAD);
  if (b.overlay && cy + ch > VIEW_H) cy = Math.max(0, VIEW_H - ch);
  if (cx + cw > LAYOUT) cx = Math.max(0, LAYOUT - cw);
  // 토스트는 화면 오른쪽 아래에 쌓이므로 그 모서리를 찍는다
  const toast = name === 'Toast';
  if (toast) { cw = 420; ch = cw / RATIO; cx = LAYOUT - cw; cy = VIEW_H - ch; }
  const crop = toast ? { x: cx, y: cy, w: cw, h: ch } : await probe.evaluate(settleEdges, { crop: { x: cx, y: cy, w: cw }, layout: LAYOUT, ratio: RATIO, hide: false });
  if (process.env.THUMB_DEBUG) console.log(name, JSON.stringify(b), JSON.stringify(crop));
  await probe.close();
  // 2) 찍는다. 배율은 영역 폭이 440px 이 되게 한다
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: LAYOUT, height: toast ? VIEW_H : Math.max(VIEW_H, Math.ceil(crop.y + crop.h + 40)) }, deviceScaleFactor: W / crop.w });
    await load(page, name, theme);
    // 찍는 쪽에서 다시 정리한다. 배율이 달라 글자 폭이 조금 바뀌면 영역도 따라 넓어진다(그림은 toJpeg 가 440×275 로 맞춘다)
    const done = toast ? { ...crop, cut: 0 } : await page.evaluate(settleEdges, { crop: { x: crop.x, y: crop.y, w: crop.w }, layout: LAYOUT, ratio: RATIO, hide: true });
    if (process.env.THUMB_DEBUG) console.log(' ', theme, JSON.stringify(done));
    const png = await page.screenshot({ type: 'png', clip: { x: done.x, y: done.y, width: done.w, height: done.w / RATIO } });
    await page.close();
    const bytes = await toJpeg(png);
    judgeShot(`${name}-${theme}`, await inspect(bytes));
    if (done.cut) console.log(`  ${name}-${theme}: 위·옆 끝에 걸린 글자·그림 ${done.cut}개`);
    await fs.mkdir(out, { recursive: true });
    await fs.writeFile(path.join(out, `${name}-${theme}.jpg`), bytes);
    made++;
  }
}
await browser.close();
server.close();
console.log(`썼다: ${out.startsWith(root + path.sep) ? path.relative(root, out) : out} (${made}장, ${W}×${H})`);
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
