#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { audit } from './audit.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2), options = {};
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--help') { console.log('node tools/capture/capture.mjs [--only A,B] [--out folder] [--compare previous-folder]'); process.exit(0); }
  if (!['--only', '--out', '--compare'].includes(args[i]) || !args[i + 1] || args[i + 1].startsWith('--')) throw new Error('알 수 없거나 값이 없는 옵션: ' + args[i]);
  options[args[i].slice(2)] = args[++i];
}
const now = new Date();
const stamp = `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}-${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}`;
const out = path.resolve(options.out || path.join(root, 'out/capture', stamp));
const compare = options.compare ? path.resolve(options.compare) : null;
if (compare === out) throw new Error('--compare 와 --out 은 다른 폴더여야 합니다.');
const available = [];
for (const name of (await fs.readdir(path.join(root, 'components'))).sort()) {
  try { await fs.access(path.join(root, 'components', name, 'preview.html')); available.push(name); } catch {}
}
const names = options.only ? [...new Set(options.only.split(',').map(n => n.trim()).filter(Boolean))] : available;
if (!names.length || names.some(n => !available.includes(n))) throw new Error('컴포넌트 이름을 확인하세요: ' + names.join(','));
await fs.mkdir(out, { recursive: true });
const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-capture-'));
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const conditions = [1200, 390].flatMap(width => ['light', 'dark'].map(theme => ({ width, theme, id: `${theme}-${width}` })));
const report = { version: 1, startedAt: now.toISOString(), root, output: out, compare, conditions, components: names, captures: [], notes: ['정지 화면만 검사하며 닫힌 메뉴·대화상자와 상호작용 이후 상태는 열지 않습니다.', '배경 이미지·그라데이션·겹친 형제 요소·가상 요소의 글자는 대비 계산에서 완전히 재현하지 못합니다. unsupported 항목과 캡처를 함께 확인하세요.', '반복 애니메이션은 끄지 않으며 2초 뒤의 프레임을 찍습니다. 픽셀 비교는 글꼴·브라우저·시간 의존 콘텐츠의 영향도 받습니다.'] };
let browser, context, server;
const files = new Map();
try {
  for (const name of names) {
    const preview = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8');
    for (const condition of conditions) {
      // Preserve the complete preview, including head scripts, CDN links and body attributes.
      let html = preview.replace(/<html\b([^>]*)>/i, (_, attrs) => `<html${attrs.replace(/\sdata-theme\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')} data-theme="${condition.theme}">`);
      html = html.replace(/<head\b[^>]*>/i, match => `${match}\n<base href="/components/${encodeURIComponent(name)}/"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/components/bundle.css"><style>html{background:var(--bg);color:var(--text)}</style><script src="/components/bundle.js"></script>`);
      const key = `${name}-${condition.id}.html`, filename = path.join(temporary, key);
      await fs.writeFile(filename, html); files.set('/harness/' + key, filename);
    }
  }
  server = http.createServer(async (req, res) => {
    try {
      const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let filename = files.get(url);
      if (!filename) {
        const base = url.startsWith('/capture/') ? out : url.startsWith('/baseline/') && compare ? compare : root;
        const relative = base === root ? url.slice(1) : url.split('/').slice(2).join('/');
        filename = path.resolve(base, relative);
        if (!filename.startsWith(base + path.sep)) { res.writeHead(403); res.end(); return; }
      }
      const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.svg':'image/svg+xml', '.json':'application/json' }[path.extname(filename)] || 'application/octet-stream';
      const bytes = await fs.readFile(filename); res.writeHead(200, { 'Content-Type': mime }); res.end(bytes);
    } catch { res.writeHead(404); res.end('Not found'); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  report.browser = browser.version();
  context = await browser.newContext({ viewport: { width: 1200, height: 900 }, reducedMotion: 'no-preference', locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
  // Actually fetch Google Fonts and external CDN resources; bound a stalled network.
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, async route => {
    try { await route.fulfill({ response: await route.fetch({ timeout: 15000 }) }); }
    catch { await route.abort('timedout').catch(() => {}); }
  });
  const queue = names.flatMap(name => conditions.map(condition => ({ name, ...condition })));
  async function run() {
    while (queue.length) {
      const job = queue.shift(), page = await context.newPage();
      const item = { component: job.name, condition: job.id, theme: job.theme, width: job.width, image: `${job.name}-${job.id}.png`, consoleErrors: [], pageErrors: [], networkFailures: [], fonts: null, comparison: null };
      page.on('console', message => { if (message.type() === 'error') item.consoleErrors.push(message.text()); });
      page.on('pageerror', error => item.pageErrors.push(error.message));
      page.on('requestfailed', request => item.networkFailures.push({ url: request.url(), error: request.failure()?.errorText }));
      try {
        await page.setViewportSize({ width: job.width, height: 900 });
        await page.goto(`${origin}/harness/${job.name}-${job.id}.html`, { waitUntil: 'load', timeout: 45000 });
        item.fonts = await page.evaluate(async () => {
          await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 10000))]);
          return { status: document.fonts.status, faces: [...document.fonts].map(f => ({ family: f.family, status: f.status })) };
        });
        await page.waitForTimeout(2000);
        item.audit = await page.evaluate(audit);
        await page.screenshot({ path: path.join(out, item.image), fullPage: true, animations: 'allow', timeout: 30000 });
        if (compare) {
          try {
            await fs.access(path.join(compare, item.image));
            item.comparison = await page.evaluate(async ({ current, previous }) => {
              async function load(src) { const img = new Image(); img.src = src; await img.decode(); return img; }
              const [a, b] = await Promise.all([load(current), load(previous)]);
              const w = Math.max(a.naturalWidth, b.naturalWidth), h = Math.max(a.naturalHeight, b.naturalHeight);
              function pixels(img) { const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d', {willReadFrequently:true}); ctx.drawImage(img, 0, 0); return ctx.getImageData(0, 0, w, h).data; }
              const ap = pixels(a), bp = pixels(b); let changed = 0;
              for (let i = 0; i < ap.length; i += 4) if (ap[i] !== bp[i] || ap[i+1] !== bp[i+1] || ap[i+2] !== bp[i+2] || ap[i+3] !== bp[i+3]) changed++;
              const percent = changed / (w * h) * 100;
              return { percent, changed: percent > .5, changedPixels: changed, totalPixels: w*h, currentSize: [a.naturalWidth,a.naturalHeight], previousSize: [b.naturalWidth,b.naturalHeight] };
            }, { current: `${origin}/capture/${item.image}`, previous: `${origin}/baseline/${item.image}` });
          } catch (error) { item.comparison = { error: error.message, missingOrUnreadable: true }; }
        }
      } catch (error) { item.captureError = error.message; }
      finally { await page.close(); }
      item.failures = [];
      if (item.captureError) item.failures.push('capture');
      if (item.consoleErrors.length) item.failures.push('console');
      if (item.pageErrors.length) item.failures.push('pageerror');
      // 표지(Cover)는 960px 고정 그림을 페이지가 줄여 보이는 규약이라 넘침을 보지 않는다
      if (item.audit?.overflow && item.component !== 'Cover') item.failures.push('overflow');
      if (item.audit?.blank) item.failures.push('blank');
      if (item.audit?.icons.length) item.failures.push('icons');
      if (item.audit?.contrast.length) item.failures.push('contrast');
      item.passed = !item.failures.length;
      report.captures.push(item);
      console.log(`${report.captures.length}/${names.length * 4} ${job.name} ${job.id}: ${item.passed ? 'PASS' : item.failures.join(', ')}${item.comparison?.changed ? ' 바뀜' : ''}`);
    }
  }
  await Promise.all(Array.from({ length: 4 }, run));
} finally {
  await context?.close(); await browser?.close();
  if (server) await new Promise(resolve => server.close(resolve));
  await fs.rm(temporary, { recursive: true, force: true });
}
report.captures.sort((a,b) => names.indexOf(a.component)-names.indexOf(b.component) || conditions.findIndex(c => c.id===a.condition)-conditions.findIndex(c => c.id===b.condition));
report.finishedAt = new Date().toISOString();
report.summary = { total: report.captures.length, passed: report.captures.filter(c => c.passed).length, failed: report.captures.filter(c => !c.passed).length, changed: report.captures.filter(c => c.comparison?.changed).length, byCondition: Object.fromEntries(conditions.map(c => { const rows=report.captures.filter(r=>r.condition===c.id);return [c.id,{passed:rows.filter(r=>r.passed).length,failed:rows.filter(r=>!r.passed).length}]; })) };
await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2) + '\n');
const cards = names.map(name => `<section><h2>${escape(name)}</h2><div class="grid">${report.captures.filter(c=>c.component===name).map(c=>`<article class="${c.passed?'pass':'fail'}"><h3>${escape(c.condition)} · ${c.passed?'통과':'실패'}</h3><p>${escape(c.failures.join(', '))}${c.comparison ? c.comparison.error ? ' · 비교 불가' : ` · ${c.comparison.percent.toFixed(3)}% ${c.comparison.changed?'바뀜':'동일 범위'}` : ''}</p><a href="${escape(c.image)}"><img loading="lazy" src="${escape(c.image)}" alt="${escape(name+' '+c.condition)}"></a><details><summary>검사 상세</summary><pre>${escape(JSON.stringify({failures:c.failures,consoleErrors:c.consoleErrors,pageErrors:c.pageErrors,captureError:c.captureError,audit:c.audit,comparison:c.comparison,networkFailures:c.networkFailures},null,2))}</pre></details></article>`).join('')}</div></section>`).join('');
await fs.writeFile(path.join(out,'index.html'), `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Armatura 화면 캡처 검사</title><style>body{margin:24px;font:14px/1.5 system-ui;background:#eee;color:#222}section{margin:32px 0}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}article{padding:12px;background:white;border:2px solid #398044;min-width:0}.fail{border-color:#b42318}h3,p{margin:4px 0 8px}img{display:block;width:100%;max-height:500px;object-fit:contain;object-position:top;background:#ddd}pre{overflow:auto;max-height:500px;font-size:12px}@media(max-width:600px){body{margin:8px}.grid{gap:6px}article{padding:6px}}</style><h1>Armatura 화면 캡처 검사</h1><p>${escape(report.startedAt)} · Chrome ${escape(report.browser)} · 전체 ${report.summary.total}, 통과 ${report.summary.passed}, 실패 ${report.summary.failed}, 바뀜 ${report.summary.changed}</p><p><a href="report.json">report.json</a> · 각 행의 왼쪽은 밝음, 오른쪽은 어두움입니다. 첫 행은 1200px, 둘째 행은 390px입니다.</p><ul>${report.notes.map(n=>`<li>${escape(n)}</li>`).join('')}</ul>${cards}</html>`);
console.log(JSON.stringify({ output: out, ...report.summary }, null, 2));
process.exitCode = report.summary.failed ? 1 : 0;
