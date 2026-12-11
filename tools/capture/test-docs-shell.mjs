// 문서 사이트(examples/sample-site/system) 쪽마다 스크립트가 그리기 전과 그린 뒤의 겉 틀 상자 좌표를 견준다.
//   node tools/capture/test-docs-shell.mjs [--root <저장소>]
// 그리기 전: 쪽의 외부 스크립트(data.js · app.js · bundle.js …)를 막고 연 첫 그리기 상태. 쪽 안 짧은 스크립트(상세 쪽의 구역 고르기)는 돈다.
// 그린 뒤: 스크립트가 본문을 그리고 목차를 만든 상태. 둘의 위 막대(x·y·폭·높이) · 상표(x·y·폭) · 왼쪽 탐색(x·y·폭·높이) ·
// 첫 탐색 항목(x·y·폭, 탐색 상자 스크롤을 더한 y) · 지금 탐색 항목(x·y·폭) · 쪽 제목(x·y) · 본문 칸(x·폭) · 목차 칸(x·폭, 옆에 설 때는 y 까지)이 4px 넘게 다르면 실패다.
// 쪽 머리 설명의 줄 수는 쪽마다 달라 본문 칸 y 와 접힌 목차 y 는 견주지 않는다. 바뀔 때의 레이아웃 이동(CLS)은 잰 값을 알리기만 한다.
// 샘플 사이트 설명(samples.html?site=<폴더>)은 쪽 안 짧은 스크립트가 지금 항목과 쪽 머리(경로 줄)를 고르므로 그 주소도 연다.
// 고치기 전(2026-12-08, 겉 틀을 스크립트만 그리던 때) 저장소에 --root 를 주면 위 막대·왼쪽 탐색이 그리기 전에 없어 실패한다.
// build.py(shell.py)로 쪽 HTML 의 겉 틀 뼈대를 만든 뒤 돌린다.
import assert from 'node:assert/strict';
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

const files = [];
for (const f of (await fs.readdir(sys)).sort()) if (f.endsWith('.html') && (await fs.readFile(path.join(sys, f), 'utf8')).includes('data-shell="frame"')) files.push(f);
// 파일 하나가 주소 꼬리로 다른 쪽을 보이는 곳: 상세(?name=)와 샘플 사이트 설명(?site=). 없는 폴더 이름은 목록 쪽 그대로다
const VARIANTS = {
  'component.html': ['component.html?name=Button', 'component.html?name=Toolbar', 'component.html?name=TemplateDashboard'],
  'samples.html': ['samples.html', 'samples.html?site=docs', 'samples.html?site=commerce', 'samples.html?site=nope'],
};
const pages = files.flatMap(f => VARIANTS[f] || [f]);
// 모든 쪽은 1440 · 390, 겉 틀이 바뀌는 경계 폭(2560 · 1200 · 1023)은 탐색 모양이 다른 쪽 다섯만
const WIDE = ['foundations-type.html', 'component.html?name=Button', 'component.html?name=TemplateDashboard', 'templates.html', 'themes.html', 'samples.html?site=docs'];
const jobs = pages.flatMap(p => [1440, 390, ...(WIDE.includes(p) ? [2560, 1200, 1023] : [])].map(w => ({ p, w })));

function boxes() {
  const b = sel => {
    const el = [...document.querySelectorAll(sel)].find(e => e.getClientRects().length && !e.closest('[hidden]'));
    if (!el) return null;
    const r = el.getBoundingClientRect(), nav = el.closest('.cherrie-page-shell__nav');
    return { x: Math.round(r.left), y: Math.round(r.top + scrollY + (nav && nav !== el ? nav.scrollTop : 0)), w: Math.round(r.width), h: Math.round(r.height) };
  };
  return {
    bar: b('.cherrie-top-nav'), brand: b('.cherrie-top-nav__brand'), side: b('.cherrie-page-shell__nav'), sideItem: b('.cherrie-page-shell__nav .cherrie-sidebar__item'),
    sideCur: b('.cherrie-page-shell__nav .cherrie-sidebar [aria-current="page"]'),
    title: b('.cherrie-page > .cherrie-page-header .cherrie-page-header__title'), body: b('#view'), toc: b('.cherrie-page > .cherrie-page__aside'),
  };
}
const KEYS = { bar: ['x', 'y', 'w', 'h'], brand: ['x', 'y', 'w'], side: ['x', 'y', 'w', 'h'], sideItem: ['x', 'y', 'w'], sideCur: ['x', 'y', 'w'], title: ['x', 'y'], body: ['x', 'w'], toc: ['x', 'w'] };
function compare(pre, post) {
  const diffs = [];
  for (const [k, dims] of Object.entries(KEYS)) {
    const a = pre[k], c = post[k];
    if (!a && !c) continue;
    if (!a || !c) { diffs.push(`${k} ${a ? '있음' : '없음'} → ${c ? '있음' : '없음'}`); continue; }
    const beside = k === 'toc' && post.body && c.x >= post.body.x + post.body.w;
    for (const d of beside ? [...dims, 'y'] : dims) if (Math.abs(a[d] - c[d]) > 4) diffs.push(`${k}.${d} ${a[d]} → ${c[d]}`);
  }
  return diffs;
}

const browser = await launchBrowser();
const failures = [], rows = [];
try {
  const before = await browser.newContext({ locale: 'ko-KR' });
  await before.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await before.route(/\.js(\?|$)/, r => r.abort());
  const after = await browser.newContext({ locale: 'ko-KR' });
  await after.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await after.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
  });
  // 넷이 함께 돈다. 쪽마다 두 번(그리기 전·후) 연다
  const queue = jobs.slice();
  await Promise.all(Array.from({ length: 4 }, async () => {
    const p0 = await before.newPage(), p1 = await after.newPage();
    const errors = [];
    p1.on('pageerror', e => errors.push(e.message));
    for (let job = queue.shift(); job; job = queue.shift()) {
      const { p, w } = job, url = `${origin}/examples/sample-site/system/${p}`;
      await p0.setViewportSize({ width: w, height: 900 }); await p1.setViewportSize({ width: w, height: 900 });
      await p0.goto(url, { waitUntil: 'load' });
      const pre = await p0.evaluate(boxes);
      errors.length = 0;
      await p1.goto(url, { waitUntil: 'load' });
      await p1.waitForFunction(() => { const v = document.getElementById('view'); return v && !v.hasAttribute('aria-busy') && !v.querySelector('.cherrie-skeleton'); }, null, { timeout: 15000 });
      await p1.waitForTimeout(600);
      const post = await p1.evaluate(boxes);
      const cls = await p1.evaluate(() => window.__cls);
      if (errors.length) failures.push(`${p} ${w}: 스크립트 오류 ${errors.join(' / ')}`);
      const diffs = compare(pre, post);
      if (diffs.length) failures.push(`${p} ${w}: ${diffs.join(' · ')}`);
      rows.push({ p, w, cls });
    }
  }));
} finally {
  await browser.close();
  server.close();
}
rows.sort((a, b) => a.p.localeCompare(b.p) || b.w - a.w);
const worst = rows.reduce((m, r) => r.cls > m.cls ? r : m, rows[0]);
console.log(`CLS(그리기 전 → 그린 뒤): 쪽·폭 ${rows.length}개, 가장 큰 값 ${worst.cls.toFixed(3)}(${worst.p} ${worst.w}), 0.1 초과 ${rows.filter(r => r.cls > 0.1).length}개`);
assert.deepEqual(failures, [], `그리기 전·후 겉 틀 좌표가 4px 넘게 다르다(${failures.length}건)`);
console.log(`PASS: 문서 사이트 ${pages.length}쪽(상세 셋 · 샘플 설명 셋 포함) × 1440·390, ${WIDE.length}쪽 × 2560·1200·1023 — 그리기 전·후 위 막대·상표·왼쪽 탐색·첫 항목·지금 항목·쪽 제목·본문 칸·목차 칸 4px 안`);
