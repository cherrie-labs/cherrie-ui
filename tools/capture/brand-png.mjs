// Armatura 상징(docs/brand/*.svg)을 PNG 로 굽는다. SVG 를 고친 뒤 다시 돌려 함께 커밋한다.
//   node tools/capture/brand-png.mjs
// 만드는 파일(docs/brand/png/):
//   favicon-16.png · favicon-32.png   파비콘 PNG 대체(SVG 를 못 읽는 브라우저). 흰 둥근 네모 바탕(모서리 한 변의 3/16), ㄱ 잉크색.
//                                      투명 바탕이면 어두운 탭에서 잉크색 ㄱ이 묻히므로 바탕을 깐다(밝은 탭·어두운 탭 모두 보인다)
//   apple-touch-icon.png               180px 흰 바탕. iOS 가 모서리를 둥글게 깎으므로 상징을 144px 로 줄여 가운데 둔다
//   mark-512.png                       투명 바탕, ㄱ 잉크색(밝은 바탕용)
//   mark-512-white.png                 흰 바탕, ㄱ 잉크색
//   mark-dark-512.png                  투명 바탕, ㄱ 흰색(어두운 바탕용)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dir = path.join(root, 'docs/brand');
const out = path.join(dir, 'png');

// [파일, 원본 SVG, 그림 한 변, 상징 한 변, 바탕(null 이면 투명), 바탕 모서리(0 이면 네모 그대로)]
const JOBS = [
  ['favicon-16.png', 'mark-light.svg', 16, 16, '#FFFFFF', 3],
  ['favicon-32.png', 'mark-light.svg', 32, 32, '#FFFFFF', 6],
  ['apple-touch-icon.png', 'mark-light.svg', 180, 144, '#FFFFFF'],
  ['mark-512.png', 'mark-light.svg', 512, 512, null],
  ['mark-512-white.png', 'mark-light.svg', 512, 512, '#FFFFFF'],
  ['mark-dark-512.png', 'mark-dark.svg', 512, 512, null],
];

await fs.mkdir(out, { recursive: true });
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const [file, src, size, mark, bg, radius = 0] of JOBS) {
    const svg = await fs.readFile(path.join(dir, src), 'utf8');
    await page.setViewportSize({ width: size, height: size });
    // 둥근 바탕은 모서리 밖이 투명해야 하므로 바탕을 body 가 아니라 안쪽 상자에 칠하고 화면 바탕은 뺀다
    const box = `width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg || 'transparent'};border-radius:${radius}px`;
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent"><div style="${box}">${svg.replace('<svg ', `<svg width="${mark}" height="${mark}" `)}</div></body></html>`);
    await page.screenshot({ path: path.join(out, file), omitBackground: !bg || radius > 0, clip: { x: 0, y: 0, width: size, height: size } });
    console.log(`brand-png: ${path.relative(root, path.join(out, file))} ${size}×${size}`);
  }
} finally {
  await browser.close();
}
