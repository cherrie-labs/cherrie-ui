// 문서 사이트(examples/sample-site/system)의 문서 쪽끼리 본문 칸의 시작선(x)과 폭이 화면 폭마다 같은지 잰다.
//   node tools/capture/test-docs-width.mjs [--root <저장소>]
// 쪽 머리 제목 x, 본문 칸(#view) x·폭, 쪽 틀 안쪽(cherrie-page 의 여백 안) x·폭을 2560 · 1920 · 1440 · 1200 · 1024 · 768 · 390 에서 잰다.
// 같은 폭에서 문서 쪽끼리 하나라도 1px 넘게 다르면 실패다. 목차가 있는 쪽 · 없는 쪽(목록 쪽, 목차가 셋 미만이라 숨는 그림자 쪽),
// 상세 쪽(component.html?name=…) · 샘플 설명(samples.html?site=…)을 함께 견준다.
// 빼는 쪽은 둘이다. 놀이터(playground)는 편집기 도구 쪽이라 본문 폭 상한을 넓힌다(data-width="full"). 테마(themes)는 왼쪽 탐색이 없는
// 구역이라 시작선이 탐색 칸 폭만큼 다르고, 고르기 칸 + 견본 화면 두 칸 구성을 쓴다. 두 쪽은 왼쪽 탐색 칸이 없는지와 가로 넘침만 본다.
// 고치기 전(2026-12-09, 옆 칸 자리 잡아 두기 data-aside="reserve" 전) 저장소에 --root 를 주면 1440 에서 848 · 1136, 2560 에서 656 · 800 으로 갈려 실패한다.
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const arg = process.argv.indexOf('--root');
const root = arg > 0 ? path.resolve(process.argv[arg + 1]) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const sys = path.join(root, 'examples/sample-site/system');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try { const b = await fs.readFile(path.join(root, p)); res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const EXCEPT = ['playground.html', 'themes.html'];
const files = [];
for (const f of (await fs.readdir(sys)).sort()) if (f.endsWith('.html') && (await fs.readFile(path.join(sys, f), 'utf8')).includes('data-shell="frame"')) files.push(f);
const VARIANTS = {
  'component.html': ['component.html?name=Button', 'component.html?name=DataTable', 'component.html?name=Toolbar', 'component.html?name=TemplateDashboard'],
  'samples.html': ['samples.html', 'samples.html?site=docs', 'samples.html?site=commerce'],
};
const pages = files.flatMap(f => VARIANTS[f] || [f]);
const WIDTHS = [2560, 1920, 1440, 1200, 1024, 768, 390];
const jobs = pages.flatMap(p => WIDTHS.map(w => ({ p, w })));

function measure() {
  const main = document.querySelector('main.cherrie-page'), r = main.getBoundingClientRect(), s = getComputedStyle(main);
  const box = el => el && el.getClientRects().length ? el.getBoundingClientRect() : null;
  const t = box(document.querySelector('.cherrie-page > .cherrie-page-header .cherrie-page-header__title')), v = box(document.getElementById('view'));
  return {
    inner: [Math.round(r.left + parseFloat(s.paddingLeft)), Math.round(r.width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight))],
    title: t ? Math.round(t.left) : null, view: v ? [Math.round(v.left), Math.round(v.width)] : null,
    toc: !!document.querySelector('.cherrie-page > .cherrie-page__aside:not([hidden]) .cherrie-toc:not([data-shell-static] *)'),
    side: !!box(document.querySelector('.cherrie-page-shell__nav')), over: document.documentElement.scrollWidth > innerWidth + 1,
  };
}

const browser = await launchBrowser();
const out = {}, failures = [];
try {
  const ctx = await browser.newContext({ locale: 'ko-KR' });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const queue = jobs.slice();
  await Promise.all([0, 1, 2, 3].map(async () => {
    const page = await ctx.newPage();
    while (queue.length) {
      const { p, w } = queue.shift();
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(`${origin}/examples/sample-site/system/${p}`, { waitUntil: 'load' });
      await page.waitForFunction(() => !document.querySelector('[data-shell-static]:not(nav):not(.cherrie-top-nav)') && document.getElementById('view')?.childElementCount > 0, null, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(150);
      (out[p] ||= {})[w] = await page.evaluate(measure);
    }
    await page.close();
  }));
} finally { await browser.close(); server.close(); }

const docs = pages.filter(p => !EXCEPT.includes(p));
const table = [];
for (const w of WIDTHS) {
  const by = k => { const m = new Map(); for (const p of docs) { const v = JSON.stringify(out[p][w][k]); m.set(v, [...(m.get(v) || []), p]); } return m; };
  for (const k of ['title', 'view', 'inner']) {
    const m = by(k);
    if (m.size > 1) failures.push(`${w}px ${k} 갈림: ${[...m].map(([v, ps]) => `${v} ← ${ps.length > 3 ? `${ps.slice(0, 3).join(', ')} 외 ${ps.length - 3}` : ps.join(', ')}`).join(' / ')}`);
  }
  const toc = docs.filter(p => out[p][w].toc).length;
  const v = out[docs[0]][w].view;
  table.push(`${String(w).padStart(4)}  x ${v?.[0]}  폭 ${v?.[1]}  (목차 있는 쪽 ${toc} · 없는 쪽 ${docs.length - toc})`);
  for (const p of pages) if (out[p][w].over) failures.push(`${w}px ${p} 가로 넘침`);
  for (const p of EXCEPT) if (out[p]?.[w]?.side) failures.push(`${w}px ${p}: 예외 쪽인데 왼쪽 탐색 칸이 있다 — 예외를 풀고 같은 폭 시험에 넣는다`);
}
// 목차 있는 쪽과 없는 쪽이 넓은 폭에서 모두 있어야 견준 의미가 있다
if (!docs.some(p => out[p][1440].toc) || !docs.some(p => !out[p][1440].toc)) failures.push('1440px 에서 목차 있는 쪽과 없는 쪽이 함께 있지 않다');
console.log(`문서 쪽 ${docs.length}개(예외 ${EXCEPT.join(' · ')}) × 폭 ${WIDTHS.length}`);
console.log(table.join('\n'));
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log('통과: 같은 폭에서 문서 쪽끼리 제목 x · 본문 칸 x · 폭 차이 0');
