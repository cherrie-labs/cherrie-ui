// 컴포넌트 목록 카드(Catalog)에 쓸 썸네일을 만든다.
//   node tools/capture/thumbs.mjs [--only A,B]
// 1) 미리보기를 820px 폭으로 띄워 내용이 차지하는 영역을 잰다(위쪽 900px 안).
// 2) 그 영역을 16:10 으로 잘라 440×275 JPEG 로 찍는다(밝음·어두움).
// 열리는 컴포넌트는 여는 단추를 먼저 눌러 열린 모습을 찍는다(OPEN).
// 결과: components/Catalog/thumbs/<이름>-light.jpg · <이름>-dark.jpg
import { chromium } from 'playwright-core';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'components/Catalog/thumbs');
const SKIP = new Set(['Cover', 'Catalog']);
const W = 440, H = 275, LAYOUT = 820;
// 썸네일을 찍기 전에 할 일: 열리는 것은 연다
const OPEN = {
  Dialog: '[data-ui-open]', Drawer: '[data-ui-open]', BottomSheet: '[data-ui-open]',
  Menu: '[data-ui="menu"]', Popover: '[data-ui="popover"]', CommandPalette: '[data-ui-open], [data-command-open], button',
  Toast: '[data-ui-toast]', Combobox: 'input[role="combobox"]', DateInput: '.ui-date-input button, [data-ui="date-input"] button',
};
const only = (() => { const i = process.argv.indexOf('--only'); return i > 0 ? new Set(process.argv[i + 1].split(',')) : null; })();

const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const js = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
await fs.mkdir(out, { recursive: true });

const names = (await fs.readdir(path.join(root, 'components'), { withFileTypes: true }))
  .filter((d) => d.isDirectory() && !SKIP.has(d.name) && (!only || only.has(d.name))).map((d) => d.name).sort();

function doc(html, theme) {
  return html.replace(/^<!--.*?-->\n/, '')
    .replace(/<html([^>]*)>/, `<html$1 data-theme="${theme}">`)
    // 바꿀 글자를 함수로 넘긴다: 문자열로 넘기면 bundle.js 안의 $` · $' 가 치환 기호로 읽혀 스크립트가 깨진다
    .replace('<head>', () => `<head><style>${tokens}\n${css}\nhtml{scrollbar-width:none}</style><script>${js.replace(/<\/script/gi, '<\\/script')}</script>`);
}

async function load(page, html, theme, name) {
  try { await page.setContent(doc(html, theme), { waitUntil: 'networkidle', timeout: 20000 }); } catch { /* 늦은 CDN 은 기다리지 않는다 */ }
  // loading="lazy" 이미지는 eager 로 바꿔 모두 decode 될 때까지(최대 10초) 기다린다
  await page.evaluate(async () => {
    const imgs = [...document.images];
    for (const img of imgs) if (img.loading === 'lazy') img.loading = 'eager';
    await Promise.race([Promise.all(imgs.map((img) => img.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 10000))]);
  });
  await page.waitForTimeout(1000);
  if (OPEN[name]) {
    try { await page.locator(OPEN[name]).first().click({ timeout: 2000 }); await page.waitForTimeout(700); } catch { /* 못 열면 닫힌 모습 */ }
  }
}

// 찍을 영역: 열린 겹침 요소가 있으면 그것, 아니면 위에서부터 첫 컴포넌트 예시 몇 개(높이 220px 이상이 될 때까지, 최대 4개)
async function contentBox(page) {
  return page.evaluate(() => {
    const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 4 && r.height > 4; };
    // 열린 층: <dialog open> 안의 패널, 떠 있는 층(:popover-open), 토스트. 닫힌 dialog·popover 는 display:none 이라 vis() 가 거른다
    const SEL = '.ui-dialog, .ui-drawer, .ui-bottom-sheet__panel, .ui-command-palette__panel, .ui-mobile-menu__panel, .ui-menu, .ui-popover, .ui-hover-card, .ui-toast, .ui-listbox, .ui-calendar';
    const shown = (el) => { const host = el.closest('dialog, [popover]'); return !host || host.matches('dialog[open], :popover-open'); };
    const overlay = [...document.querySelectorAll(SEL)].find((el) => vis(el) && shown(el) && !el.closest('[hidden]'));
    const rectOf = (els) => {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const el of els) { const r = el.getBoundingClientRect(); x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); }
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    };
    if (overlay) return Object.assign(rectOf([overlay]), { overlay: true });
    // 맨 바깥 ui- 요소들(다른 ui- 요소 안에 들어 있지 않은 것). ui-root·sr-only 는 뺀다
    const tops = [...document.body.querySelectorAll('[class*="ui-"]')].filter((el) => {
      if (el.classList.contains('ui-sr-only') || !vis(el)) return false;
      const p = el.parentElement && el.parentElement.closest('[class*="ui-"]');
      return !p || p === document.body;
    });
    if (!tops.length) return { x: 0, y: 0, w: innerWidth, h: innerWidth * 0.625 };
    const picked = [];
    for (const el of tops) {
      picked.push(el);
      const r = rectOf(picked);
      if (r.h >= 220 || picked.length >= 4) break;
    }
    const r = rectOf(picked);
    return { x: r.x, y: r.y, w: Math.min(r.w, innerWidth), h: Math.min(r.h, 520) };
  });
}

const browser = await chromium.launch({ channel: 'chrome' });
let made = 0;
for (const name of names) {
  let html;
  try { html = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8'); } catch { continue; }
  // 1) 잰다(밝음 기준 — 두 테마의 배치는 같다)
  const probe = await browser.newPage({ viewport: { width: LAYOUT, height: 900 } });
  await load(probe, html, 'light', name);
  const b = await contentBox(probe);
  await probe.close();
  // 16:10 으로 넓히고 여백 16px, 너무 작으면 최소 360px 폭
  const pad = 16;
  let cw = Math.max(320, b.w + pad * 2), ch = Math.max(b.h + pad * 2, cw / 1.6);
  cw = Math.max(cw, ch * 1.6); ch = cw / 1.6;
  let cx = Math.max(0, b.x - pad - (cw - (b.w + pad * 2)) / 2);
  // 열린 겹침 요소는 가운데에, 나머지는 위쪽에 맞춘다
  let cy = b.overlay ? Math.max(0, b.y - (ch - b.h) / 2) : Math.max(0, b.y - pad);
  if (b.overlay && cy + ch > 900) cy = Math.max(0, 900 - ch);
  if (cx + cw > LAYOUT) cx = Math.max(0, LAYOUT - cw);
  cw = Math.min(cw, LAYOUT); ch = cw / 1.6;
  // 토스트는 화면 오른쪽 아래에 쌓이므로 그 모서리를 찍는다
  if (name === 'Toast') { cw = 420; ch = cw / 1.6; cx = LAYOUT - cw; cy = 900 - ch; }
  const dpr = W / cw;
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: LAYOUT, height: name === 'Toast' ? 900 : Math.max(900, Math.ceil(cy + ch + 40)) }, deviceScaleFactor: dpr });
    await load(page, html, theme, name);
    await page.screenshot({ path: path.join(out, `${name}-${theme}.jpg`), type: 'jpeg', quality: 80, clip: { x: cx, y: cy, width: cw, height: ch } });
    await page.close();
    made++;
  }
}
await browser.close();
console.log(`썼다: components/Catalog/thumbs (${made}장, ${W}×${H})`);
