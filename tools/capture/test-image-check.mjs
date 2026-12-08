// 찍은 그림 판정(image-check.mjs)과 조각 잇기(png.mjs) 시험.
//   node tools/capture/test-image-check.mjs
// 양성: 700×813 조각이 1200×1014 그림에 2×2 로 되풀이된 그림(Button dark-1200 에서 본 꼴), 16,384px 아래가 위 띠로 다시 채워진 그림.
// 그림 폭: 요청 폭과 다른 그림(양성), 같은 폭·가로 넘침(음성).
// 음성: 줄마다 다른 그림, 한 색 바탕, 같은 카드가 같은 간격으로 여럿 놓였지만 띠 전체는 다른 그림, 끝 몇 줄만 같은 그림.
// 디코딩 한계: 브라우저가 거절하는 2^26화소보다 큰 그림(1440 × 46,700)도 Node 에서 풀어 반복을 찾는다.
// 잉크(inkMissing)·비교(compareImages): 조작 묶음 자리의 글자 있음·없음·그림 밖, 같은 그림·다른 그림·크기가 다른 그림.
// PNG 읽기: RGB·RGBA 와 줄 필터 다섯(없음·왼쪽·위·평균·Paeth).
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { pixelHashes, findRepeat, bandRepeat, widthCheck, inkMissing, compareImages } from './image-check.mjs';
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

// PNG 읽기: 줄마다 다른 필터로 적은 RGB·RGBA(Chrome 이 고르는 필터와 상관없이 같은 화소가 나와야 한다)
function encodeFiltered({ width, height, data }, channels) {
  const stride = width * channels, rows = [];
  const px = (y, i) => y < 0 || i < 0 ? 0 : data[(y * width + Math.floor(i / channels)) * 4 + i % channels];
  for (let y = 0; y < height; y++) {
    const f = y % 5, row = Buffer.alloc(stride + 1); row[0] = f;
    for (let i = 0; i < stride; i++) {
      const v = px(y, i), a = px(y, i - channels), b = px(y - 1, i), c = px(y - 1, i - channels);
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      row[1 + i] = (v - [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f]) & 255;
    }
    rows.push(row);
  }
  const chunk = (type, body) => { const h = Buffer.alloc(8); h.writeUInt32BE(body.length); h.write(type, 4, 'latin1'); return Buffer.concat([h, body, Buffer.alloc(4)]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = channels === 4 ? 6 : 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))]);
}
const filtered = image(29, 17, noise(10));
assert.deepEqual(decodePNG(encodeFiltered(filtered, 4)), filtered, 'RGBA 필터 다섯');
assert.deepEqual(decodePNG(encodeFiltered(filtered, 3)), filtered, 'RGB 필터 다섯(알파 255)');

// 그림 폭 = 요청 폭(image-width)
// 양성: 700px 을 요청했는데 1200px 그림이 왔다(다른 크기 화면의 조각). 음성: 폭이 같다, 가로 넘침이 있어 넓어진 그림은 overflow 가 맡는다
const wide = encodePNG(image(1200, 40, noise(9)));
assert.deepEqual(widthCheck(wide, 700), { width: 1200, height: 40, requested: 700, widthOk: false }, '요청 700 에 1200 그림은 폭 실패');
assert.equal(widthCheck(encodePNG(image(700, 40, noise(9))), 700).widthOk, true, '폭이 같으면 통과');
assert.equal(widthCheck(wide, 700, { scrollWidth: 1200 }).widthOk, true, '가로 넘침이 있으면 폭 판정은 넘긴다');

// 반복 판정은 그림을 Node 에서 푼다(PNG 바이트를 거쳐 decodePNG 로, capture.mjs 와 같은 길)
const hashesOf = img => pixelHashes(decodePNG(encodePNG(img)));
// 양성 1: 700×813 조각의 2×2 반복
const tile = noise(4);
const hit = findRepeat(hashesOf(image(1200, 1014, (x, y) => tile(x % 700, y % 813))));
assert(hit && hit.dy === 813 && hit.dx === 700, '2×2 반복: ' + JSON.stringify(hit));
// 양성 2: 아래가 맨 위 띠로 다시 채워짐(가로로는 반복 없음)
const page1 = noise(5);
const refilled = findRepeat(hashesOf(image(120, 1400, (x, y) => page1(x, y < 1000 ? y : y - 1000))));
assert(refilled && refilled.dy === 1000 && refilled.dx === null, '아래 반복: ' + JSON.stringify(refilled));
// 음성 1: 줄마다 다른 그림
assert.equal(findRepeat(hashesOf(image(390, 1200, noise(6)))), null, '보통 그림');
// 음성 2: 같은 카드(100×80)가 같은 간격으로 놓였지만 카드 사이 글자가 달라 띠 전체는 다르다
const card = noise(7), text = noise(8);
assert.equal(findRepeat(hashesOf(image(400, 900, (x, y) => (y % 120 < 80 && x % 200 < 100) ? card(x % 200, y % 120) : text(x, y)))), null, '같은 카드 반복은 띠 반복이 아님');
// 음성 3: 한 색 바탕
assert.equal(findRepeat(hashesOf(image(300, 900, () => [255, 255, 255]))), null, '한 색 바탕');

// 디코딩 한계보다 큰 그림: 1440 × 46,700 = 67,248,000화소(> 2^26 = 67,108,864). 줄마다 다른 그림의 아래 2,000줄을 맨 위 띠로 다시 채웠다.
// 무늬는 줄 번호로만 칠해 만드는 시간을 줄이고, 줄 안에서는 열 번호를 섞어 열 해시도 서로 다르게 한다
{
  const W = 1440, H = 46700, data = Buffer.alloc(W * H * 4, 255);
  const line = y => { const r = Math.imul(y, 2654435761) >>> 0; return [r & 255, (r >> 8) & 255, (r >> 16) & 255]; };
  for (let y = 0; y < H; y++) {
    const [r, g, b] = line(y < H - 2000 ? y : y - (H - 2000));
    for (let x = 0, o = y * W * 4; x < W; x++, o += 4) { data[o] = r ^ (x & 255); data[o + 1] = g; data[o + 2] = b ^ (x >> 8); }
  }
  const big = { width: W, height: H, data };
  assert(W * H > 2 ** 26);
  const bigHit = findRepeat(pixelHashes(decodePNG(encodePNG(big))));
  assert(bigHit && bigHit.dy === H - 2000, '큰 그림 아래 반복: ' + JSON.stringify(bigHit));
  const top = { width: W, height: H - 2000, data: data.subarray(0, W * (H - 2000) * 4) };
  assert.equal(findRepeat(pixelHashes(top)), null, '큰 그림 반복 없음');
}

// 잉크: 흰 바탕 200×100 에 (20,20)부터 60×20 글자 띠
{
  const ink = image(200, 100, (x, y) => (y >= 20 && y < 40 && x >= 20 && x < 80 && (x + y) % 3 === 0) ? [20, 20, 20] : [255, 255, 255]);
  const r = inkMissing(ink, [{ x: 10, y: 15, w: 80, h: 30 }, { x: 100, y: 60, w: 80, h: 30 }, { x: 150, y: 80, w: 80, h: 30 }]);
  assert.deepEqual(r.missing, [{ x: 100, y: 60, w: 80, h: 30 }], '글자 없는 자리만 빠짐');
  assert.equal(r.outside, 1, '그림 밖 자리');
}
// 비교: 같은 그림 0%, 한 화소 다름, 크기가 다르면 넘친 자리는 투명과 견준다
{
  const a = image(100, 50, noise(11));
  assert.deepEqual(compareImages(a, a), { percent: 0, changed: false, changedPixels: 0, totalPixels: 5000, currentSize: [100, 50], previousSize: [100, 50] });
  const b = { ...a, data: Buffer.from(a.data) }; b.data[0] ^= 1;
  assert.equal(compareImages(a, b).changedPixels, 1);
  const taller = image(100, 60, (x, y) => y < 50 ? noise(11)(x, y) : [0, 0, 0]);
  const t = compareImages(taller, a);
  assert.equal(t.totalPixels, 6000); assert.equal(t.changedPixels, 1000, '아래 10줄은 투명과 다름'); assert.equal(t.changed, true);
}
console.log('그림 판정 시험 통과(반복 양성 2·음성 3, 디코딩 한계보다 큰 그림 양성 1·음성 1, 폭 양성 1·음성 2, 잉크·비교, PNG 왕복·필터 다섯·잇기)');
