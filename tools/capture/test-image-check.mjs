// 찍은 그림 판정(image-check.mjs)과 조각 잇기(png.mjs) 시험.
//   node tools/capture/test-image-check.mjs
// 양성: 700×813 조각이 1200×1014 그림에 2×2 로 되풀이된 그림(Button dark-1200 에서 본 꼴), 16,384px 아래가 위 띠로 다시 채워진 그림.
// 그림 폭: 요청 폭과 다른 그림(양성), 같은 폭·가로 넘침(음성).
// 음성: 줄마다 다른 그림, 한 색 바탕, 같은 카드가 같은 간격으로 여럿 놓였지만 띠 전체는 다른 그림, 끝 몇 줄만 같은 그림.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { pixelHashes, findRepeat, bandRepeat, widthCheck } from './image-check.mjs';
import { encodePNG, decodePNG, stackPNG } from './png.mjs';

// 위치마다 다른 무늬(글자가 가득한 쪽을 흉내). seed 를 바꾸면 다른 그림이 된다
function image(width, height, paint) {
  const data = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const [r, g, b] = paint(x, y), o = (y * width + x) * 4;
    data[o] = r; data[o + 1] = g; data[o + 2] = b; data[o + 3] = 255;
  }
  return { width, height, data };
}
const noise = seed => (x, y) => { const v = Math.imul((x * 73856093) ^ (y * 19349663) ^ seed, 2654435761) >>> 0; return [v & 255, (v >> 8) & 255, (v >> 16) & 255]; };

// 해시만 보는 판정
assert.equal(bandRepeat(Array.from({ length: 2000 }, (_, i) => i)), null, '줄마다 다르면 반복 아님');
assert.equal(bandRepeat(Array(2000).fill(7)), null, '한 색 바탕은 반복 아님');
assert.deepEqual(bandRepeat([...Array.from({ length: 813 }, (_, i) => i), ...Array.from({ length: 201 }, (_, i) => i)]), { offset: 813, span: 201 }, '아래 201줄이 위 띠와 같으면 반복');
assert.equal(bandRepeat([...Array.from({ length: 1000 }, (_, i) => i), ...Array.from({ length: 60 }, (_, i) => i)]), null, '끝 60줄만 같으면(120줄 미만) 반복 아님');

// PNG 왕복과 잇기
const sample = image(37, 23, noise(1));
assert.deepEqual(decodePNG(encodePNG(sample)), sample, 'PNG 왕복');
const top = image(40, 30, noise(2)), bottom = image(40, 20, noise(3));
const joined = decodePNG(stackPNG([encodePNG(top), encodePNG(bottom)]));
assert.equal(joined.height, 50);
assert.deepEqual(joined.data.subarray(30 * 40 * 4), bottom.data, '아래 조각이 그대로 이어짐');

// 그림 폭 = 요청 폭(image-width)
// 양성: 700px 을 요청했는데 1200px 그림이 왔다(다른 크기 화면의 조각). 음성: 폭이 같다, 가로 넘침이 있어 넓어진 그림은 overflow 가 맡는다
const wide = encodePNG(image(1200, 40, noise(9)));
assert.deepEqual(widthCheck(wide, 700), { width: 1200, height: 40, requested: 700, widthOk: false }, '요청 700 에 1200 그림은 폭 실패');
assert.equal(widthCheck(encodePNG(image(700, 40, noise(9))), 700).widthOk, true, '폭이 같으면 통과');
assert.equal(widthCheck(wide, 700, { scrollWidth: 1200 }).widthOk, true, '가로 넘침이 있으면 폭 판정은 넘긴다');

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage();
  const hashesOf = img => page.evaluate(pixelHashes, 'data:image/png;base64,' + encodePNG(img).toString('base64'));
  // 양성 1: 700×813 조각의 2×2 반복
  const tile = noise(4);
  const tiled = await hashesOf(image(1200, 1014, (x, y) => tile(x % 700, y % 813)));
  const hit = findRepeat(tiled);
  assert(hit && hit.dy === 813 && hit.dx === 700, '2×2 반복: ' + JSON.stringify(hit));
  // 양성 2: 아래가 맨 위 띠로 다시 채워짐(가로로는 반복 없음)
  const page1 = noise(5);
  const refilled = findRepeat(await hashesOf(image(120, 1400, (x, y) => page1(x, y < 1000 ? y : y - 1000))));
  assert(refilled && refilled.dy === 1000 && refilled.dx === null, '아래 반복: ' + JSON.stringify(refilled));
  // 음성 1: 줄마다 다른 그림
  assert.equal(findRepeat(await hashesOf(image(390, 1200, noise(6)))), null, '보통 그림');
  // 음성 2: 같은 카드(100×80)가 같은 간격으로 놓였지만 카드 사이 글자가 달라 띠 전체는 다르다
  const card = noise(7), text = noise(8);
  const cards = await hashesOf(image(400, 900, (x, y) => (y % 120 < 80 && x % 200 < 100) ? card(x % 200, y % 120) : text(x, y)));
  assert.equal(findRepeat(cards), null, '같은 카드 반복은 띠 반복이 아님');
  // 음성 3: 한 색 바탕
  assert.equal(findRepeat(await hashesOf(image(300, 900, () => [255, 255, 255]))), null, '한 색 바탕');
} finally { await browser.close(); }
console.log('그림 판정 시험 통과(반복 양성 2·음성 3, 폭 양성 1·음성 2, PNG 왕복·잇기)');
