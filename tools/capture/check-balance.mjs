// 「한쪽 빈 상자」·「감긴 마지막 줄」 판정(audit.mjs auditPage 의 18·19번)을 샘플 사이트 모든 쪽 · 부품 미리보기(템플릿 포함)에 돌린다.
// 찍지 않고 검사만 해서 빠르다. 경고가 하나라도 있으면 실패(종료 코드 1)다.
//   node tools/capture/check-balance.mjs                    # 전부, 1440·1200·700·390
//   node tools/capture/check-balance.mjs --only Calendar,Sample-booking-*  --widths 1440
//   node tools/capture/check-balance.mjs --skip-system      # 문서 사이트(system) 쪽은 빼고
// 기준과 고친 목록은 components/Page/README.md 「한쪽 빈 상자」.
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { auditPage } from './audit.mjs';
import { loadLayoutTokens } from './layout-tokens.mjs';
import { eagerImagesInit, loadImages } from './images.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const opt = { widths: '1440,1200,700,390' };
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--skip-system') { opt.skipSystem = true; continue; }
  if (args[i] === '--json') { opt.json = true; continue; }
  if (!['--only', '--widths', '--jobs'].includes(args[i]) || !args[i + 1]) throw new Error('알 수 없거나 값이 없는 옵션: ' + args[i]);
  opt[args[i].slice(2)] = args[++i];
}
const widths = opt.widths.split(',').map(Number);
const jobs = Number(opt.jobs || Math.min(8, Math.max(2, os.cpus().length - 4)));

// 대상: 부품 미리보기(preview.html 이 있는 폴더 전부, Template* 포함)와 샘플 사이트 capture.json 의 쪽
const targets = new Map();
for (const name of (await fs.readdir(path.join(root, 'components'))).sort()) {
  try { await fs.access(path.join(root, 'components', name, 'preview.html')); targets.set(name, { preview: name }); } catch {}
}
const sampleRoot = path.join(root, 'examples/sample-site');
for (const dir of ['', ...(await fs.readdir(sampleRoot, { withFileTypes: true })).filter(e => e.isDirectory() && e.name !== 'shared').map(e => e.name).sort()]) {
  if (opt.skipSystem && dir === 'system') continue;
  let manifest;
  try { manifest = JSON.parse(await fs.readFile(path.join(sampleRoot, dir, 'capture.json'), 'utf8')); } catch (e) { if (e.code === 'ENOENT') continue; throw e; }
  for (const p of manifest.pages) targets.set('Sample-' + p.name, { url: '/examples/sample-site/' + (dir ? dir + '/' : '') + p.path });
}
const all = [...targets.keys()];
const names = opt.only ? [...new Set(opt.only.split(',').flatMap(n => n.endsWith('*') ? all.filter(a => a.startsWith(n.slice(0, -1))) : [n]))] : all;
if (!names.length || names.some(n => !targets.has(n))) throw new Error('이름을 확인하세요: ' + opt.only);

const { spacing } = await loadLayoutTokens(root);
const JUDGMENTS = ['한쪽 빈 상자', '감긴 마지막 줄'];
const options = { spacing, only: JUDGMENTS };
const harness = name => fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8').then(html => html.replace(/<head\b[^>]*>/i, m => `${m}\n<base href="/components/${encodeURIComponent(name)}/"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/components/bundle.css"><style>html{background:var(--bg);color:var(--text)}</style><script src="/components/bundle.js"></script>`));
const server = http.createServer(async (req, res) => {
  try {
    const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (url.startsWith('/harness/')) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(await harness(url.slice(9))); return; }
    const file = path.resolve(root, url.slice(1));
    if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
    const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' }[path.extname(file)] || 'application/octet-stream';
    const bytes = await fs.readFile(file); res.writeHead(200, { 'Content-Type': type }); res.end(bytes);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
try {
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 }, locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
  await context.addInitScript(eagerImagesInit);
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const queue = names.flatMap(name => widths.map(width => ({ name, width })));
  const worker = async () => {
    while (queue.length) {
      const job = queue.shift(), t = targets.get(job.name), page = await context.newPage();
      try {
        await page.setViewportSize({ width: job.width, height: 900 });
        await page.goto(origin + (t.preview ? `/harness/${t.preview}` : encodeURI(t.url)), { waitUntil: 'load', timeout: 45000 });
        await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]));
        await page.waitForTimeout(600);
        await loadImages(page, { timeout: 5000 });
        const r = await page.evaluate(auditPage, options);
        for (const w of r.warnings) results.push({ target: job.name, width: job.width, message: w.message, selector: w.selector, host: w.host, category: w.category });
      } catch (e) { results.push({ target: job.name, width: job.width, error: String(e.message || e).split('\n')[0] }); }
      finally { await page.close(); }
    }
  };
  await Promise.all(Array.from({ length: jobs }, worker));
} finally { await browser.close(); server.close(); }

results.sort((a, b) => a.target.localeCompare(b.target) || b.width - a.width);
if (opt.json) console.log(JSON.stringify(results, null, 2));
else for (const r of results) console.log(r.error ? `오류 ${r.target} @${r.width}: ${r.error}` : `${r.target} @${r.width}: [${r.category}] ${r.message}\n    ${r.selector}\n    그릇 ${r.host || '-'}`);
const count = results.length;
const tally = JUDGMENTS.map(j => `${j} ${results.filter(r => r.category === j).length}건`).join(' · ');
console.log(count ? `FAIL: ${tally}, 오류 ${results.filter(r => r.error).length}건 (${names.length}곳 × ${widths.join('·')})` : `PASS: ${tally} (${names.length}곳 × ${widths.join('·')})`);
process.exit(count ? 1 : 0);
