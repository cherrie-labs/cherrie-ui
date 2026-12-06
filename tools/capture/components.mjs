#!/usr/bin/env node
// 컴포넌트별 쓰임 모음: 샘플 사이트에서 각 컴포넌트가 놓인 영역만 잘라 찍어 컴포넌트마다 한 장으로 모은다.
//   node tools/capture/components.mjs [--only Calendar,DataTable] [--out out/components] [--max 3]
// 쓰인 곳은 examples/sample-site/system/usage.py 가 센다(포털의 「샘플에서 쓴 곳」과 같은 기준).
// 쪽마다 그 쪽의 capture.json 상태(주소 매개변수)를 모두 연다. 조건: 밝음·어두움 × 1200·390px.
// 결과: <out>/<컴포넌트>/sheet-N.png(모음, 24장씩), crops/*.png(낱장), <out>/index.html, <out>/report.json
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { eagerImagesInit, loadImages } from './images.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const samples = path.join(root, 'examples/sample-site');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const only = arg('--only') ? new Set(arg('--only').split(',')) : null;
const out = path.resolve(arg('--out', path.join(root, 'out/components')));
const maxPer = Number(arg('--max', 2));      // 한 화면에서 컴포넌트당 잘라 찍는 수
const perPage = Number(arg('--states', 2));   // 컴포넌트마다 한 쪽에서 찍는 주소 상태 수(그 컴포넌트가 보이는 상태만 센다)
const perSheet = 24;                            // 모음 한 장에 넣는 수(넘으면 sheet-2.png …)
const CONDITIONS = [
  { id: 'light-1200', theme: 'light', width: 1200 }, { id: 'dark-1200', theme: 'dark', width: 1200 },
  { id: 'light-390', theme: 'light', width: 390 }, { id: 'dark-390', theme: 'dark', width: 390 },
];

// 1. 컴포넌트 → 표지(선택자)와 쓰인 쪽
const py = `
import json, sys
sys.path.insert(0, ${JSON.stringify(path.join(samples, 'system'))})
import usage
names = sorted(p.name for p in (usage.ROOT / 'components').iterdir() if (p / 'preview.html').exists() and not p.name.startswith('Template'))
used, mk = usage.used_in(names)
print(json.dumps({'used': used, 'markers': {k: {kk: sorted(vv) for kk, vv in v.items()} for k, v in mk.items()}}))
`;
const { used, markers } = JSON.parse(execFileSync('python3', ['-c', py], { encoding: 'utf8', maxBuffer: 64 << 20 }));

function selectors(name) {
  const m = markers[name] || {};
  return [...(m.blocks || []).map(b => '.' + b), ...(m.dataUi || []).map(u => `[data-ui~="${u}"]`)];
}

// 쪽 → 열 주소들(그 쪽의 capture.json 상태 + 쪽 자체)
const manifests = {};
async function states(site, file) {
  if (!manifests[site]) {
    try { manifests[site] = JSON.parse(await fs.readFile(path.join(samples, site, 'capture.json'), 'utf8')).pages; } catch { manifests[site] = []; }
  }
  const list = manifests[site].filter(p => p.path.split(/[?#]/)[0] === file).map(p => ({ name: p.name, path: p.path }));
  if (!list.some(p => p.path === file)) list.unshift({ name: `${site}-${file.replace(/\.html$/, '')}`, path: file });
  return list;
}

const jobs = new Map(); // url → { site, name, path, components:Set }
const names = Object.keys(markers).filter(n => (!only || only.has(n)) && selectors(n).length);
for (const name of names) {
  for (const u of (used[name] || [])) {
    for (const pg of u.pages) {
      for (const st of await states(u.site, pg.file)) {
        const key = `${u.site}/${st.path}`;
        if (!jobs.has(key)) jobs.set(key, { site: u.site, name: st.name, path: st.path, components: new Set() });
        jobs.get(key).components.add(name);
      }
    }
  }
}

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const seenStates = new Map();
const crops = {}; // name → [{ file, site, state, cond, w, h, issues }]
const errors = [];

async function run(cond) {
  const context = await browser.newContext({ viewport: { width: cond.width, height: 900 }, colorScheme: cond.theme, locale: 'ko-KR', timezoneId: 'Asia/Seoul', deviceScaleFactor: 1 });
  await context.addInitScript(eagerImagesInit);
  const page = await context.newPage();
  page.on('pageerror', e => errors.push({ cond: cond.id, url: page.url(), error: e.message }));
  for (const job of jobs.values()) {
    const m = job.path.match(/^([^?#]*)(.*)$/);
    const url = pathToFileURL(path.join(samples, job.site, m[1])).href + m[2];
    try {
      await page.setViewportSize({ width: cond.width, height: 900 });
      await page.goto(url, { waitUntil: 'load', timeout: 20000 });
      await page.waitForTimeout(1200);
      // 쪽 전체를 그리도록 높이를 늘린다(앱 틀은 본문 안에서 스크롤한다)
      const h = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, ...[...document.querySelectorAll('main, .ui-app-shell__main')].map(m => m.scrollHeight)));
      if (h > 900) { await page.setViewportSize({ width: cond.width, height: Math.min(h + 40, 8000) }); await page.waitForTimeout(300); }
      await loadImages(page);
    } catch (e) { errors.push({ cond: cond.id, url, error: String(e.message || e) }); continue; }
    for (const name of job.components) {
      const pageKey = `${name}|${job.site}|${job.path.split(/[?#]/)[0]}|${cond.id}`;
      if ((seenStates.get(pageKey) || 0) >= perPage) continue;
      const found = await page.evaluate(({ sels, max }) => {
        document.querySelectorAll('[data-cc-pick]').forEach(e => e.removeAttribute('data-cc-pick'));
        const vw = document.documentElement.clientWidth;
        const els = [...new Set(sels.flatMap(s => [...document.querySelectorAll(s)]))]
          .filter(el => !sels.some(s => el.parentElement && el.parentElement.closest(s))); // 바깥쪽 것만
        const out = [];
        for (const el of els) {
          const r = el.getBoundingClientRect();
          if (r.width < 2 || r.height < 2 || getComputedStyle(el).visibility === 'hidden') continue;
          const issues = [];
          if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX === 'visible') issues.push(`안 내용이 ${el.scrollWidth - el.clientWidth}px 넘침`);
          if (r.right > vw + 1) issues.push(`화면 오른쪽 밖으로 ${Math.round(r.right - vw)}px`);
          el.setAttribute('data-cc-pick', String(out.length));
          out.push({ w: r.width, h: r.height, issues });
          if (out.length >= max) break;
        }
        return out;
      }, { sels: selectors(name), max: maxPer });
      if (found.length) seenStates.set(pageKey, (seenStates.get(pageKey) || 0) + 1);
      for (const [i, b] of found.entries()) {
        const dir = path.join(out, name, 'crops');
        await fs.mkdir(dir, { recursive: true });
        const file = `${job.name}-${cond.id}-${i + 1}.png`.replace(/[^\w.-]+/g, '_');
        try {
          const handle = await page.$(`[data-cc-pick="${i}"]`);
          await handle.screenshot({ path: path.join(dir, file), timeout: 8000 });
          (crops[name] ||= []).push({ file, site: job.site, state: job.name, path: job.path, cond: cond.id, w: Math.round(b.w), h: Math.round(b.h), issues: b.issues });
        } catch (e) { errors.push({ cond: cond.id, url, name, error: String(e.message || e).split('\n')[0] }); }
      }
    }
  }
  await context.close();
}
await Promise.all(CONDITIONS.map(run));

// 2. 컴포넌트마다 모음 장(sheet.png)과 목록 HTML
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sheetPage = await (await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })).newPage();
const summary = [];
for (const name of names) {
  const list = (crops[name] || []).sort((a, b) => (a.site + a.state + a.cond).localeCompare(b.site + b.state + b.cond));
  summary.push({ name, crops: list.length, sites: [...new Set(list.map(c => c.site))], flagged: list.filter(c => c.issues.length).length });
  if (!list.length) continue;
  for (let k = 0; k * perSheet < list.length; k++) {
  const part = list.slice(k * perSheet, (k + 1) * perSheet);
  const html = `<!doctype html><meta charset="utf-8"><style>body{margin:16px;font:13px/1.4 system-ui;background:#e9e9ec;color:#111}h1{font-size:18px;margin:0 0 12px}.g{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start}figure{margin:0;background:#fff;padding:6px;border:1px solid #ccc;max-width:1210px}figure img{max-height:900px;object-fit:contain;object-position:top left}figure.bad{border:2px solid #c22}img{display:block;max-width:100%}figcaption{margin-top:4px;color:#444}b{color:#c22}</style><h1>${esc(name)} — 샘플 사이트에서 쓰인 곳 ${list.length}장${list.length > perSheet ? ` (${k + 1}/${Math.ceil(list.length / perSheet)})` : ''}</h1><div class="g">${part.map(c => `<figure class="${c.issues.length ? 'bad' : ''}"><img src="${pathToFileURL(path.join(out, name, 'crops', c.file)).href}"><figcaption>${esc(c.site)} · ${esc(c.path)} · ${c.cond} · ${c.w}×${c.h}${c.issues.length ? ' · <b>' + esc(c.issues.join(', ')) + '</b>' : ''}</figcaption></figure>`).join('')}</div>`;
  const f = path.join(out, name, `sheet-${k + 1}.html`);
  await fs.writeFile(f, html);
  await sheetPage.goto(pathToFileURL(f).href);
  await sheetPage.waitForTimeout(200);
  await sheetPage.screenshot({ path: path.join(out, name, `sheet-${k + 1}.png`), fullPage: true });
  }
}
await browser.close();

const unused = names.filter(n => !(crops[n] || []).length);
await fs.writeFile(path.join(out, 'report.json'), JSON.stringify({ at: new Date().toISOString(), pages: jobs.size, conditions: CONDITIONS.map(c => c.id), summary, unused, errors, crops }, null, 2));
await fs.writeFile(path.join(out, 'index.html'), `<!doctype html><meta charset="utf-8"><title>컴포넌트별 쓰임 모음</title><style>body{margin:24px;font:14px/1.5 system-ui}td,th{padding:4px 10px;border-bottom:1px solid #ddd;text-align:left}</style><h1>컴포넌트별 쓰임 모음</h1><p>쪽 ${jobs.size}개 × ${CONDITIONS.length}조건. 찍히지 않은 컴포넌트: ${esc(unused.join(', ') || '없음')}. 쪽 오류 ${errors.length}건(report.json).</p><table><tr><th>컴포넌트</th><th>장</th><th>사이트</th><th>표시된 문제</th></tr>${summary.map(s => `<tr><td><a href="${esc(s.name)}/sheet-1.html">${esc(s.name)}</a></td><td>${s.crops}</td><td>${esc(s.sites.join(', '))}</td><td>${s.flagged || ''}</td></tr>`).join('')}</table>`);
console.log(JSON.stringify({ out, pages: jobs.size, components: names.length, cropped: names.length - unused.length, unused, errors: errors.length, flagged: summary.reduce((a, s) => a + s.flagged, 0) }));
