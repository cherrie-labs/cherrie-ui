#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { audit, auditLayout } from './audit.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2), options = {};
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--help') { console.log('node tools/capture/capture.mjs [--only A,B,Sample-*] [--out folder] [--compare previous-folder] [--layout-strict]'); process.exit(0); }
  if (args[i] === '--layout-strict') { options.layoutStrict = true; continue; }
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
// Sample site pages are captured as they are served, one entry per URL state (query string).
// The portal's capture.json lists portal states; each site folder (commerce/, blog/ …) has its own,
// with paths relative to that folder.
const samples = new Map();
const sampleRoot = path.join(root, 'examples/sample-site');
async function readManifest(dir, prefix) {
  try {
    const manifest = JSON.parse(await fs.readFile(path.join(sampleRoot, dir, 'capture.json'), 'utf8'));
    for (const p of manifest.pages) samples.set('Sample-' + prefix + p.name, { url: '/examples/sample-site/' + (dir ? dir + '/' : '') + p.path, note: p.note || '' });
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
}
await readManifest('', '');
try {
  for (const entry of (await fs.readdir(sampleRoot, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isDirectory() && entry.name !== 'shared') await readManifest(entry.name, '');
  }
} catch (error) { if (error.code !== 'ENOENT') throw error; }
available.push(...samples.keys());
// --only accepts exact names and a trailing * as a prefix match (Sample-*).
const names = options.only ? [...new Set(options.only.split(',').map(n => n.trim()).filter(Boolean).flatMap(n => n.endsWith('*') ? available.filter(a => a.startsWith(n.slice(0, -1))) : [n]))] : available;
if (!names.length || names.some(n => !available.includes(n))) throw new Error('컴포넌트·샘플 이름을 확인하세요: ' + (options.only || names.join(',')));
await fs.mkdir(out, { recursive: true });
const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-capture-'));
// loading="lazy" 이미지·iframe 은 화면 밖에서는 안 불러오므로 eager 로 바꾸고, 이미지는 decode, iframe 은 load 될 때까지(합쳐 최대 10초) 기다린다.
// 문서 사이트의 예시 틀(Example data-src)이 lazy iframe 이라, 바꾸지 않으면 전체 쪽 캡처에서 화면 밖 예시가 빈 상자로 찍힌다.
// 못 불러온 이미지는 건너뛰고 item.images.pending 에, 못 불러온 iframe 은 item.images.framesPending 에 적는다.
async function loadLazyImages(page) {
  return page.evaluate(async () => {
    const imgs = [...document.images];
    for (const img of imgs) if (img.loading === 'lazy') img.loading = 'eager';
    const loaded = frame => { try { const d = frame.contentDocument; return !!d && d.readyState === 'complete' && d.URL !== 'about:blank'; } catch { return false; } };
    const frames = [...document.querySelectorAll('iframe')];
    const waits = frames.map(frame => {
      const done = new Promise(resolve => frame.addEventListener('load', resolve, { once: true }));
      if (frame.loading === 'lazy') frame.loading = 'eager';
      return loaded(frame) ? null : done;
    }).filter(Boolean);
    await Promise.race([
      Promise.all([...imgs.map(img => img.decode().catch(() => {})), ...waits]),
      new Promise(resolve => setTimeout(resolve, 10000)),
    ]);
    return {
      total: imgs.length, pending: imgs.filter(i => !i.complete || !i.naturalWidth).map(i => i.currentSrc || i.src),
      frames: frames.length, framesPending: frames.filter(f => !loaded(f)).map(f => f.src),
    };
  });
}
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const conditions = [1200, 390].flatMap(width => ['light', 'dark'].map(theme => ({ width, theme, id: `${theme}-${width}` })));
const report = { version: 1, startedAt: now.toISOString(), root, output: out, compare, conditions, components: names, samples: Object.fromEntries(names.filter(n => samples.has(n)).map(n => [n, samples.get(n)])), captures: [], notes: ['정지 화면만 검사하며 닫힌 메뉴·대화상자와 상호작용 이후 상태는 열지 않습니다.', '배경 이미지·그라데이션·겹친 형제 요소·가상 요소의 글자는 대비 계산에서 완전히 재현하지 못합니다. unsupported 항목과 캡처를 함께 확인하세요.', '반복 애니메이션은 끄지 않으며 2초 뒤의 프레임을 찍습니다. 픽셀 비교는 글꼴·브라우저·시간 의존 콘텐츠의 영향도 받습니다.'] };
// Read source tokens once; the fallback supports isolated fixture repositories.
let layoutTokens = { controlHeights: [32,40,48], spacing: [0,2,4,6,8,10,12,16,20,24,32,40,48,64] };
try {
  const tokens = JSON.parse(await fs.readFile(path.join(root,'tokens.json'),'utf8'));
  layoutTokens = { controlHeights: tokens.size.tokens.filter(t=>/^control-/.test(t.name)).map(t=>parseFloat(t.value)), spacing: tokens.spacing.tokens.map(t=>parseFloat(t.value)) };
} catch (error) { if (error.code !== 'ENOENT') throw error; }
report.layout = { strict: !!options.layoutStrict, conditions: ['light-1200: all five checks', 'light-390: control-height only'], tokens: layoutTokens, warnings: 0, byCategory: {}, checkedCaptures: 0, textMethod: 'Range.getClientRects() first visual line; multi-line list body group box; native input content-box approximation', scope: 'pv-* layout branches excluded; nested ui-* component starts a fresh scope', notes: ['닫힌 상태와 상호작용 뒤 상태는 검사하지 않습니다.', '텍스트 Range 상자는 글꼴 메트릭 상자이며 실제 잉크 윤곽과 다를 수 있습니다.', 'calc/auto 및 토큰에서 1px 차이는 눈금 밖(계산) 후보로 분류합니다. 원인 확정은 CSS 확인이 필요합니다.'] };
let browser, context, server;
const files = new Map();
try {
  // Freeze shared built assets for one run, even if another worker rebuilds them.
  report.resources = {};
  for (const relative of ['tokens.css','components/bundle.css','components/bundle.js']) {
    const bytes = await fs.readFile(path.join(root,relative));
    const target = path.join(temporary,path.basename(relative));
    await fs.writeFile(target,bytes); files.set('/'+relative,target);
    report.resources[relative] = { sha256: createHash('sha256').update(bytes).digest('hex'), bytes: bytes.length };
  }
  for (const name of names.filter(n => !samples.has(n))) {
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
      const sample = samples.get(job.name);
      const item = { component: job.name, kind: sample ? 'sample' : 'component', url: sample?.url, condition: job.id, theme: job.theme, width: job.width, image: `${job.name}-${job.id}.png`, consoleErrors: [], pageErrors: [], networkFailures: [], fonts: null, comparison: null };
      page.on('console', message => { if (message.type() === 'error') item.consoleErrors.push(message.text()); });
      page.on('pageerror', error => item.pageErrors.push(error.message));
      page.on('requestfailed', request => item.networkFailures.push({ url: request.url(), error: request.failure()?.errorText }));
      try {
        await page.setViewportSize({ width: job.width, height: 900 });
        // Samples carry no data-theme, so the system setting picks the theme, as in a real product.
        await page.emulateMedia({ colorScheme: job.theme });
        await page.goto(sample ? origin + encodeURI(sample.url) : `${origin}/harness/${job.name}-${job.id}.html`, { waitUntil: 'load', timeout: 45000 });
        item.fonts = await page.evaluate(async () => {
          await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 10000))]);
          return { status: document.fonts.status, faces: [...document.fonts].map(f => ({ family: f.family, status: f.status })) };
        });
        item.images = await loadLazyImages(page);
        await page.waitForTimeout(2000);
        // 스크립트가 늦게 그린 쪽(문서 사이트 상세의 예시 틀)은 2초 뒤에야 iframe 이 생긴다. 한 번 더 eager 로 바꾸고 기다린 뒤 높이 알림을 받는다
        const late = await loadLazyImages(page);
        if (late.frames) { item.images = late; await page.waitForTimeout(1500); }
        if (sample) {
          // The app shell scrolls inside its main area; grow the viewport so the whole main area is drawn.
          const height = await page.evaluate(() => { const m = document.querySelector('.ui-app-shell__main'); return m ? Math.ceil(m.getBoundingClientRect().top + m.scrollHeight) : 0; });
          if (height > 900) { item.viewportHeight = Math.min(height, 6000); await page.setViewportSize({ width: job.width, height: item.viewportHeight }); await page.waitForTimeout(400); }
        }
        item.audit = await page.evaluate(audit);
        if (job.theme === 'light') item.layout = await page.evaluate(auditLayout, { ...layoutTokens, heightOnly: job.width === 390 });
        // 아주 긴 쪽(Catalog 390 은 약 27,000px)은 Chrome 이 한 장으로 못 찍을 때가 있다. 전체 실행 중 부하가 클 때는 19,000px 쪽도 가끔 실패한다.
        // 1초 쉬고 한 번 더 찍고, 그래도 안 되면 위 12,000px, 다시 안 되면 6,000px 만 찍고 표시한다.
        // 검사(audit·layout)는 이미 쪽 전체 DOM 에서 끝났으므로 그림만 잘린다.
        const shoot = options => page.screenshot({ path: path.join(out, item.image), animations: 'allow', timeout: 30000, ...options });
        const attempts = [
          { wait: 0, fullPage: true },
          { wait: 1000, fullPage: true },
          { wait: 1000, height: 12000 },
          { wait: 1000, height: 6000 },
        ];
        let png, lastError;
        for (const attempt of attempts) {
          try {
            if (attempt.wait) await page.waitForTimeout(attempt.wait);
            if (attempt.height) await page.setViewportSize({ width: page.viewportSize().width, height: attempt.height });
            png = await shoot({ fullPage: Boolean(attempt.fullPage) });
            if (attempt.height) item.imageTruncated = attempt.height;
            break;
          } catch (error) { lastError = error; }
        }
        if (!png) throw lastError;
        item.imageSize = { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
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
      if (options.layoutStrict && item.layout?.warnings.length) item.failures.push('layout');
      item.passed = !item.failures.length;
      report.captures.push(item);
      console.log(`${report.captures.length}/${names.length * 4} ${job.name} ${job.id}: ${item.passed ? 'PASS' : item.failures.join(', ')}${item.comparison?.changed ? ' 바뀜' : ''}${item.layout?.warnings.length ? ' · 간격/정렬 경고 '+item.layout.warnings.length : ''}`);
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
// CSS source locations are candidates: matching rules and variables still need
// cascade/contents review before attributing a defect to a particular rule.
const sourceRules = new Map();
const normalizeRule = value => value.replace(/\s+/g,' ').trim();
try {
  for (const file of await fs.readdir(path.join(root,'src/css'))) {
    if (!file.endsWith('.css')) continue;
    const css = await fs.readFile(path.join(root,'src/css',file),'utf8');
    const clean = css.replace(/\/\*[\s\S]*?\*\//g, match=>match.replace(/[^\n]/g,' '));
    for (const match of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const rule = normalizeRule(match[1]);
      if (!rule.includes('.ui-')) continue;
      const offset = match.index+match[1].search(/\S/);
      const entry = { file: 'src/css/'+file, line: clean.slice(0,offset).split('\n').length, rule };
      if (!sourceRules.has(rule)) sourceRules.set(rule,[]);
      sourceRules.get(rule).push(entry);
    }
  }
} catch (error) { if (error.code !== 'ENOENT') throw error; }
function sourceHints(w) {
  const authored = [...(w.authored||[]), ...(w.values||[]).flatMap(v=>v.authored||[])];
  return [...new Map(authored.flatMap(a=>sourceRules.get(normalizeRule(a.rule))||[]).map(s=>[s.file+':'+s.line,s])).values()];
}
for (const c of report.captures) if (c.layout) {
  report.layout.checkedCaptures++;
  report.layout.warnings += c.layout.warnings.length;
  for (const w of c.layout.warnings) {
    w.sourceCandidates = sourceHints(w);
    report.layout.byCategory[w.category] = (report.layout.byCategory[w.category] || 0) + 1;
  }
}
// Standalone SVG crops reuse the unchanged PNG: red boxes show the actual
// measured geometry, and viewBox supplies a zoom without changing the page.
await fs.mkdir(path.join(out,'layout'), { recursive:true });
function layoutSVG(c, rectangles, crop = false) {
  const docHeight = c.imageSize?.height || 900, docWidth = c.imageSize?.width || c.width;
  const left = Math.max(0, Math.min(...rectangles.map(r=>r.x))-12);
  const top = Math.max(0, Math.min(...rectangles.map(r=>r.y))-12);
  const right = Math.min(docWidth, Math.max(...rectangles.map(r=>r.x+r.width))+12);
  const bottom = Math.min(docHeight, Math.max(...rectangles.map(r=>r.y+r.height))+12);
  const view = crop ? [left,top,Math.max(1,right-left),Math.max(1,bottom-top)] : [0,0,docWidth,docHeight];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.min(1400,view[2]*2)}" height="${Math.min(1200,view[3]*2)}" viewBox="${view.join(' ')}"><image href="../${escape(c.image)}" width="${docWidth}" height="${docHeight}" preserveAspectRatio="xMinYMin meet"/>${rectangles.map(r=>`<rect x="${r.x}" y="${r.y}" width="${Math.max(.5,r.width)}" height="${Math.max(.5,r.height)}" fill="none" stroke="#ff2020" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`;
}
for (const c of report.captures) if (c.layout?.warnings.length) {
  const prefix = `${c.component}-${c.condition}`;
  const rectangles = c.layout.warnings.flatMap(w=>w.peers?.map(p=>p.textRect || p.rect) || [w.rect]);
  c.layout.annotated = `layout/${prefix}.svg`;
  await fs.writeFile(path.join(out,c.layout.annotated), layoutSVG(c,rectangles));
  for (const [i,w] of c.layout.warnings.entries()) {
    w.crop = `layout/${prefix}-${i+1}.svg`;
    const boxes = w.peers?.map(p=>p.textRect || p.rect) || [w.rect];
    await fs.writeFile(path.join(out,w.crop), layoutSVG(c,boxes,true));
  }
}
await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2) + '\n');
function layoutHTML(c) {
  if (!c.layout) return '';
  if (!c.layout.warnings.length) return '<p>간격·정렬 경고 0</p>';
  return `<details><summary>간격·정렬 경고 ${c.layout.warnings.length}</summary><p><a href="${escape(c.layout.annotated)}">빨간 상자 전체 캡처</a></p><ol>${c.layout.warnings.map(w=>`<li><strong>${escape(w.category)}</strong> · ${escape(w.message)}<br><code>${escape(w.classes || w.selector)}</code> · <a href="${escape(w.crop)}" target="_blank">빨간 상자로 확대</a><details><summary>확대 캡처 보기</summary><iframe loading="lazy" title="${escape(w.category+' '+w.classes)}" src="${escape(w.crop)}" width="100%" height="220"></iframe></details><details><summary>위치·실측값</summary><pre>${escape(JSON.stringify(w,null,2))}</pre></details></li>`).join('')}</ol></details>`;
}
const cards = names.map(name => `<section><h2>${escape(name)}</h2>${samples.has(name) ? `<p><code>${escape(samples.get(name).url)}</code> ${escape(samples.get(name).note)}</p>` : ''}<div class="grid">${report.captures.filter(c=>c.component===name).map(c=>`<article class="${c.passed?'pass':'fail'}"><h3>${escape(c.condition)} · ${c.passed?'통과':'실패'}</h3><p>${escape(c.failures.join(', '))}${c.comparison ? c.comparison.error ? ' · 비교 불가' : ` · ${c.comparison.percent.toFixed(3)}% ${c.comparison.changed?'바뀜':'동일 범위'}` : ''}</p><a href="${escape(c.image)}"><img loading="lazy" src="${escape(c.image)}" alt="${escape(name+' '+c.condition)}"></a>${layoutHTML(c)}<details><summary>검사 상세</summary><pre>${escape(JSON.stringify({failures:c.failures,consoleErrors:c.consoleErrors,pageErrors:c.pageErrors,captureError:c.captureError,audit:c.audit,layout:c.layout,comparison:c.comparison,networkFailures:c.networkFailures},null,2))}</pre></details></article>`).join('')}</div></section>`).join('');
await fs.writeFile(path.join(out,'index.html'), `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Armatura 화면 캡처 검사</title><style>body{margin:24px;font:14px/1.5 system-ui;background:#eee;color:#222}section{margin:32px 0}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}article{padding:12px;background:white;border:2px solid #398044;min-width:0}.fail{border-color:#b42318}h3,p{margin:4px 0 8px}img{display:block;width:100%;max-height:500px;object-fit:contain;object-position:top;background:#ddd}pre{overflow:auto;max-height:500px;font-size:12px}@media(max-width:600px){body{margin:8px}.grid{gap:6px}article{padding:6px}}</style><h1>Armatura 화면 캡처 검사</h1><p>${escape(report.startedAt)} · Chrome ${escape(report.browser)} · 전체 ${report.summary.total}, 통과 ${report.summary.passed}, 실패 ${report.summary.failed}, 바뀜 ${report.summary.changed} · 간격·정렬 경고 ${report.layout.warnings}${report.layout.strict?' (실패 판정)':' (참고)'}</p><p><a href="report.json">report.json</a> · 각 행의 왼쪽은 밝음, 오른쪽은 어두움입니다. 첫 행은 1200px, 둘째 행은 390px입니다.</p><ul>${report.notes.map(n=>`<li>${escape(n)}</li>`).join('')}</ul>${cards}</html>`);
console.log(JSON.stringify({ output: out, ...report.summary, layout: report.layout }, null, 2));
process.exitCode = report.summary.failed ? 1 : 0;
