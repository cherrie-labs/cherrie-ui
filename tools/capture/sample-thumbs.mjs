// 문서 사이트 샘플 쪽(examples/sample-site/system/samples.html) 카드에 쓸 사이트 썸네일을 만든다.
//   node tools/capture/sample-thumbs.mjs [--only commerce,blog] [--check]
// 사이트 폴더(examples/sample-site/<폴더>/capture.json 이 있는 폴더, system·shared 빼고)마다 index.html 을
// 1200×750 화면을 2배 해상도로 열어 첫 화면 전체를 찍고, 한 장에서 두 그림을 만든다(밝음·어두움). 사이트는 prefers-color-scheme 으로 테마를 바꾼다.
//   카드용 880×550 JPEG(품질 0.8) — 카드 칸은 880px 을 넘지 않는다.
//   설명 화면용 2400×1500 JPEG(품질 0.72, <폴더>-<테마>-large.jpg) — 찍은 그대로다. 그림 틀은 본문 칸 끝까지 가고(쪽 안 오른쪽 끝선 하나)
//   본문 칸 상한(content-max 1200)을 2배 화면에서도 늘리지 않고 채운다. 카드 그림을 늘려 쓰면 2배 화면에서 2.7배로 커져 글자가 뭉개진다.
// 사이트 첫 화면 전체를 찍는 까닭: 카드는 그 사이트의 겉 틀(앱 틀·상단 막대·띠 쪽)을 알아보게 하는 그림이다. 글자를 읽히게 하는
// 템플릿 썸네일(thumbs.mjs, 576×360 창)과 다르다.
// 글꼴·사진(picsum)은 실제로 받는다. 받기를 기다린 뒤 쪽이 조용해지면 찍는다(settle.mjs).
// 찍은 그림이 거의 한 색이면(빈 썸네일) 종료 코드 1이고 원래 파일을 덮어쓰지 않는다(<폴더>-<테마>.blank.jpg).
// --check 는 찍지 않고 사이트마다 네 장(두 테마 × 두 크기)이 있는지, 크기가 맞는지 본다.
// 결과: examples/sample-site/system/assets/sample-thumbs/<폴더>-<테마>.jpg · <폴더>-<테마>-large.jpg
// 찍은 뒤 python3 examples/sample-site/system/build.py 를 다시 돌린다(data.js 의 samples[].thumb).
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { eagerImagesInit, loadImages } from './images.mjs';
import { settle, settleInit } from './settle.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const sampleRoot = path.join(root, 'examples/sample-site');
const out = path.join(sampleRoot, 'system/assets/sample-thumbs');
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
const only = arg('--only') ? new Set(arg('--only').split(',')) : null;
const checkOnly = process.argv.includes('--check');
const VIEW = { width: 1200, height: 750 }, SCALE = 2;
// 이름 뒤붙이 → [가로, 세로, JPEG 품질]
const SIZES = { '': [880, 550, 0.8], '-large': [2400, 1500, 0.72] };
const BLANK_RATIO = 0.01;

const sites = [];
for (const e of (await fs.readdir(sampleRoot, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
  if (!e.isDirectory() || e.name === 'system' || e.name === 'shared') continue;
  try { await fs.access(path.join(sampleRoot, e.name, 'capture.json')); } catch { continue; }
  if (!only || only.has(e.name)) sites.push(e.name);
}
if (only && sites.length !== only.size) throw new Error('사이트 폴더 이름을 확인한다: ' + [...only].filter((n) => !sites.includes(n)).join(','));

const problems = [];
if (checkOnly) {
  for (const site of sites) for (const theme of ['light', 'dark']) for (const [suffix, SIZE] of Object.entries(SIZES)) {
    const f = path.join(out, `${site}-${theme}${suffix}.jpg`);
    try {
      const b = await fs.readFile(f);
      // JPEG SOF0/SOF2 표지에서 크기를 읽는다
      let i = 2, size = null;
      while (i < b.length) { const m = b[i + 1], len = b.readUInt16BE(i + 2); if (m === 0xc0 || m === 0xc2) { size = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; } i += 2 + len; }
      if (!size || size[0] !== SIZE[0] || size[1] !== SIZE[1]) problems.push(`${site}-${theme}${suffix}: 크기 ${size ? size.join('×') : '?'}(기대 ${SIZE.slice(0, 2).join('×')})`);
    } catch { problems.push(`${site}-${theme}${suffix}: 썸네일이 없다(node tools/capture/sample-thumbs.mjs --only ${site})`); }
  }
  console.log(`살폈다: 사이트 ${sites.length}개 × 두 테마`);
  if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
  process.exit();
}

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
await fs.mkdir(out, { recursive: true });
const judge = await browser.newPage();

// PNG → w×h JPEG, 그리고 빈 그림인지(왼쪽 위 화소와 다른 화소가 1% 미만)
async function toJpeg(png, [w, h, quality]) {
  return judge.evaluate(async ({ src, w, h, quality, ratio }) => {
    const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true }); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    let differ = 0;
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - d[0]) + Math.abs(d[i + 1] - d[1]) + Math.abs(d[i + 2] - d[2]) > 48) differ++;
    return { url: c.toDataURL('image/jpeg', quality), blank: differ / (w * h) < ratio };
  }, { src: `data:image/png;base64,${Buffer.from(png).toString('base64')}`, w, h, quality, ratio: BLANK_RATIO });
}

let made = 0;
for (const site of sites) for (const theme of ['light', 'dark']) {
  const context = await browser.newContext({ viewport: VIEW, deviceScaleFactor: SCALE, colorScheme: theme, locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
  await context.addInitScript(settleInit);
  await context.addInitScript(eagerImagesInit);
  const page = await context.newPage();
  const requests = new Set();
  page.on('request', (r) => requests.add(r));
  page.on('requestfinished', (r) => requests.delete(r));
  page.on('requestfailed', (r) => requests.delete(r));
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  try {
    await page.goto(`${origin}/examples/sample-site/${site}/index.html`, { waitUntil: 'load', timeout: 30000 });
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 10000))]));
    // 샘플은 데이터를 load 뒤 setTimeout 으로 넘겨 그린다. 그린 뒤의 사진까지 받고 다시 조용해지길 기다린다
    await settle(page, requests);
    await loadImages(page);
    await settle(page, requests);
    const png = await page.screenshot({ type: 'png' });
    for (const [suffix, size] of Object.entries(SIZES)) {
      const { url, blank } = await toJpeg(png, size);
      const name = `${site}-${theme}${suffix}${blank ? '.blank' : ''}.jpg`;
      await fs.writeFile(path.join(out, name), Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
      if (blank) problems.push(`${site}-${theme}${suffix}: 빈 썸네일이라 ${name} 로 썼다(원래 파일은 그대로)`);
    }
    if (errors.length) problems.push(`${site}-${theme}: 스크립트 오류 ${errors.join(' / ')}`);
    made++;
  } catch (error) {
    problems.push(`${site}-${theme}: ${error.message.split('\n')[0]}`);
  }
  await context.close();
}
await browser.close();
server.close();
console.log(`썼다: ${path.relative(root, out)} (화면 ${made}개 × ${Object.values(SIZES).map((s) => s.slice(0, 2).join('×')).join('·')})`);
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
