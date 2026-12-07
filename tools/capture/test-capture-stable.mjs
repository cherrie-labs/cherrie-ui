// 동시 찍기 시험. capture.mjs 가 여러 쪽을 함께 찍어도 한 쪽씩 찍은 그림과 같은지 본다.
//   node tools/capture/test-capture-stable.mjs [--runs 5]
// Example 미리보기를 일곱 폭 × 두 테마(14장)로 한 번은 --jobs 1, 그다음 --runs 번은 --jobs 8 로 찍는다.
//   - 동시에 찍은 그림이 한 쪽씩 찍은 그림과 크기가 다르거나, 32×32 칸 하나에서 다른 화소가 64개(6%)를 넘으면 실패
//     (shotLock 전에는 화면 밖 부분이 다른 탭·예전 크기의 조각으로 채워져 위 띠가 아래로 되풀이되고 예시 틀 막대의 조작 묶음이 빠졌다. 36장 중 1~4장)
//   - 글자 경계의 안티에일리어싱 흔들림은 넘기고 건수만 알린다. 부하가 클 때 12회 168장 중 1장꼴로
//     쪽 전체 글자에 흩어진 화소 136개가 0~51 만큼 달라졌다(32×32 칸 하나에 많아야 9개)
//   - 보고서의 exampleControls(예시 틀 조작 묶음이 그림에 그려졌는지)에 빠진 것이 있으면 실패
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const run = promisify(execFile);
const here = path.dirname(fileURLToPath(import.meta.url));
const runs = process.argv.includes('--runs') ? Number(process.argv[process.argv.indexOf('--runs') + 1]) : 5;
const widths = '1200,1100,1000,900,800,700,390';
const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-capture-stable-'));

async function capture(name, jobs) {
  const out = path.join(tmp, name);
  // capture.mjs 는 실패한 쪽이 있으면 종료 코드가 0 이 아니다. 판정은 보고서로 하므로 종료 코드는 넘긴다
  await run('node', [path.join(here, 'capture.mjs'), '--only', 'Example', '--widths', widths, '--jobs', String(jobs), '--out', out], { maxBuffer: 64 << 20 }).catch(() => {});
  return { out, report: JSON.parse(await fs.readFile(path.join(out, 'report.json'), 'utf8')) };
}

const problems = [];
const ref = await capture('ref', 1);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
const TILE = 32, TILE_LIMIT = 64;
// 다른 화소 수(pixels)와, 다른 화소가 가장 많은 32×32 칸의 화소 수(worst)를 돌려준다. 크기가 다르면 null
async function differ(a, b) {
  const [x, y] = await Promise.all([fs.readFile(a), fs.readFile(b)]);
  if (x.equals(y)) return { pixels: 0, worst: 0 };
  return page.evaluate(async ({ a, b, TILE }) => {
    const load = async src => { const img = new Image(); img.src = src; await img.decode(); return img; };
    const [p, q] = await Promise.all([load(a), load(b)]);
    if (p.naturalWidth !== q.naturalWidth || p.naturalHeight !== q.naturalHeight) return null;
    const px = img => { const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const t = c.getContext('2d', { willReadFrequently: true }); t.drawImage(img, 0, 0); return t.getImageData(0, 0, c.width, c.height).data; };
    const u = px(p), v = px(q), w = p.naturalWidth, cols = Math.ceil(w / TILE);
    const tiles = new Map();
    let pixels = 0;
    for (let i = 0; i < u.length; i += 4) {
      if (u[i] === v[i] && u[i + 1] === v[i + 1] && u[i + 2] === v[i + 2] && u[i + 3] === v[i + 3]) continue;
      pixels++;
      const k = i / 4, key = Math.floor(k / w / TILE) * cols + Math.floor((k % w) / TILE);
      tiles.set(key, (tiles.get(key) || 0) + 1);
    }
    let worst = 0;
    for (const n of tiles.values()) worst = Math.max(worst, n);
    return { pixels, worst };
  }, { a: `data:image/png;base64,${x.toString('base64')}`, b: `data:image/png;base64,${y.toString('base64')}`, TILE });
}

let shots = 0;
const noise = [];
for (let i = 1; i <= runs; i++) {
  const now = await capture(`run${i}`, 8);
  for (const item of now.report.captures) {
    shots++;
    if (item.exampleControls?.missing) problems.push(`${i}회 ${item.image}: 예시 틀 조작 묶음 ${item.exampleControls.missing}개가 그림에 없음`);
    const d = await differ(path.join(ref.out, item.image), path.join(now.out, item.image));
    if (!d) problems.push(`${i}회 ${item.image}: 한 쪽씩 찍은 그림과 크기가 다름`);
    else if (d.worst > TILE_LIMIT) problems.push(`${i}회 ${item.image}: 한 쪽씩 찍은 그림과 다름(화소 ${d.pixels}개, 32×32 칸 하나에 ${d.worst}개)`);
    else if (d.pixels) noise.push(`${i}회 ${item.image}: 화소 ${d.pixels}개, 32×32 칸 하나에 많아야 ${d.worst}개`);
  }
}
await browser.close();
await fs.rm(tmp, { recursive: true, force: true });
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
if (noise.length) console.log(`흩어진 글자 경계 흔들림(넘김)\n${noise.join('\n')}`);
console.log(`동시 찍기 ${shots}장이 한 쪽씩 찍은 그림과 뭉친 차이 없이 같다`);
