// 부품별 묶음이 혼자 도는지 본다. 부품마다 그 부품의 묶음(dist/parts.json 의 파일을 차례대로 이은 것)만 실은 미리보기를 연다.
//   node tools/capture/test-part-bundles.mjs [--only <부품,…>]
// 실패로 보는 것:
//   1. 쪽 오류(pageerror)와 콘솔 오류
//   2. 그려지지 않은 아이콘(data-icon 이 있는데 svg 가 없다. 스크립트가 실행 중에 만든 아이콘이 묶음에 빠졌을 때다)
//   3. 붙지 못한 부품(data-cherrie 이름의 조각이 전체 묶음에는 있는데 이 부품의 묶음에 없다. 스크립트가 실행 중에 만든 중첩 부품이 빠졌을 때다)
// 시연용 조작부(<!-- pv-demo -->)는 부품의 의존이 아니라 걷고 본다(build_dist.py preview_text 와 같다).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const data = JSON.parse(await fs.readFile(path.join(root, 'dist/parts.json'), 'utf8'));
// data-cherrie 이름 → 그 이름에 붙는 스크립트(scripts/build_dist.py js_index)
const owners = JSON.parse(execFileSync('python3', ['-c',
  'import json, sys; sys.path.insert(0, "scripts"); import build_dist as b; print(json.dumps({k: sorted(v) for k, v in b.js_index().items()}))'],
  { cwd: root, encoding: 'utf8' }));
const onlyAt = process.argv.indexOf('--only');
const only = onlyAt > 0 ? new Set(process.argv[onlyAt + 1].split(',')) : null;
const names = Object.keys(data.components).filter(n => !only || only.has(n)).sort();
const read = rel => fs.readFile(path.join(root, rel), 'utf8');
const DEMO = /<!--\s*pv-demo\s*-->[\s\S]*?<!--\s*\/pv-demo\s*-->/g;
// 부품마다 묶음 주소 규칙(scripts/parts.py resolve)이 내는 파일 목록. 경로는 data.dir 기준이다
const resolved = JSON.parse(execFileSync('python3', ['-c',
  'import json, sys; sys.path.insert(0, "scripts"); import parts; d = parts.load(); print(json.dumps({n: {k: parts.resolve([n], d)[k] for k in ("css", "js")} for n in d["components"]}))'],
  { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
/** 묶음에 든 스크립트 이름(js/h-dialog.min.js → h-dialog.js) */
const shipped = n => new Set(resolved[n].js.map(p => path.basename(p).replace(/\.min\.js$/, '.js')));
const bundleOf = async (n, kind) => (await Promise.all(resolved[n][kind].map(p => read(data.dir + p)))).join('\n');

const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const m = url.match(/^\/(page|css|js)\/([A-Za-z0-9]+)$/);
  const type = p => ({ '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' }[path.extname(p)] || 'application/octet-stream');
  try {
    if (m && m[1] === 'page') {
      const html = (await read(`components/${m[2]}/preview.html`)).replace(DEMO, '')
        .replace(/<script src="\.\.\/standalone\.js"><\/script>/, '')
        .replace(/<head\b[^>]*>/i, h => `${h}\n<base href="/components/${m[2]}/"><link rel="icon" href="data:,"><link rel="stylesheet" href="/css/${m[2]}"><script src="/js/${m[2]}"></script>`);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html); return;
    }
    if (m) { res.writeHead(200, { 'Content-Type': m[1] === 'css' ? 'text/css' : 'text/javascript' }); res.end(await bundleOf(m[2], m[1])); return; }
    const file = path.resolve(root, url.slice(1));
    if (!file.startsWith(root + path.sep)) throw new Error('밖');
    res.writeHead(200, { 'Content-Type': type(file) }); res.end(await fs.readFile(file));
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await launchBrowser();
const failures = [];
const JOBS = Number(process.env.JOBS || 4);
try {
  const one = async n => {
    const ctx = await browser.newContext({ viewport: { width: 1200, height: 800 }, reducedMotion: 'reduce', locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
    // 바깥 주소(글꼴·문법 색 CDN)는 부품 묶음과 상관없어 막는다
    await ctx.route(u => !String(u).startsWith(origin), r => r.abort());
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(`쪽 오류: ${String(e).slice(0, 200)}`));
    page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push(`콘솔 오류: ${m.text().slice(0, 200)}`); });
    await page.goto(`${origin}/page/${n}`, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(400);
    const seen = await page.evaluate(() => ({
      icons: [...new Set([...document.querySelectorAll('i.cherrie-icon[data-icon], span.cherrie-icon[data-icon]')].filter(i => !i.querySelector('svg')).map(i => i.getAttribute('data-icon')))],
      tokens: [...new Set([...document.querySelectorAll('[data-cherrie]')].flatMap(el => (el.getAttribute('data-cherrie') || '').split(/\s+/).filter(Boolean)))]
    }));
    await ctx.close();
    const has = shipped(n);
    const missing = seen.tokens.filter(t => owners[t] && !owners[t].every(f => has.has(f))).map(t => `${t}(${owners[t].filter(f => !has.has(f)).join('·')})`);
    if (seen.icons.length) errors.push(`그려지지 않은 아이콘: ${seen.icons.join(', ')}`);
    if (missing.length) errors.push(`묶음에 없는 부품: ${missing.join(', ')}`);
    if (errors.length) failures.push(`${n}\n  ${[...new Set(errors)].join('\n  ')}`);
  };
  const queue = [...names];
  await Promise.all(Array.from({ length: JOBS }, async () => { for (let n = queue.shift(); n; n = queue.shift()) await one(n); }));
} finally {
  await browser.close();
  server.close();
}
if (failures.length) { console.error(failures.sort().join('\n')); console.error(`\n부품 묶음 시험 실패: ${failures.length}/${names.length}개`); process.exit(1); }
console.log(`부품 묶음 시험 통과: ${names.length}개 부품이 자기 묶음만으로 오류 없이 돈다`);
