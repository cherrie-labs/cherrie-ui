// 찍은 그림 자체를 보는 판정. DOM 이 정상이어도 그림이 망가지는 경우를 잡는다(capture.mjs 가 쓴다).
//
// 같은 띠 반복: Chrome 이 전체 쪽 그림의 화면 밖 부분을 예전 크기의 조각으로 채우면, 700×813 같은 조각이 1200px 그림에
// 2×2 로 되풀이됐다(Button·Card·RowList dark-1200, TreeList light-1200). 위 띠(가로 줄)나 왼쪽 띠(세로 줄)가 그림의
// 다른 자리에 화소 하나 다르지 않고 다시 나오면 반복으로 본다.
//
// 그림은 Node 에서 읽는다(png.mjs decodePNG 가 푼 RGBA). 예전에는 브라우저 <img>.decode() 로 읽었는데, Chrome 141 은
// 2^26 = 67,108,864화소(RGBA 256 MiB)를 넘는 그림을 「EncodingError: The source image cannot be decoded」로 거절했다
// (1440px 은 46,603px, 2560px 은 26,214px 부터. 문서 사이트 변경 기록 쪽 1440 × 49,250 = 70,920,000화소).
// 디코더가 그림 전체를 거절하므로 캔버스에 세로 조각씩 그려 읽는 방법도 막힌다. Node 는 이 한계가 없다.
// pixelHashes·inkMissing·compareImages 는 푼 그림({ width, height, data })만 받는 순수 함수라 Node 에서 바로 시험한다(test-image-check.mjs).

// RGBA 바이트를 화소 하나당 Uint32 하나로 본다. 바이트 자리가 4의 배수가 아니면 복사한다
function pixels32({ width, height, data }) {
  if (data.byteOffset % 4) data = Uint8Array.from(data);
  return new Uint32Array(data.buffer, data.byteOffset, width * height);
}

// 줄마다·열마다 해시 하나(FNV-1a, 화소를 Uint32 로)
export function pixelHashes(image) {
  const { width: w, height: h } = image, px = pixels32(image);
  const rows = new Array(h), cols = new Uint32Array(w).fill(2166136261);
  for (let y = 0, i = 0; y < h; y++) {
    let r = 2166136261;
    for (let x = 0; x < w; x++, i++) {
      const v = px[i];
      r = Math.imul(r ^ v, 16777619) >>> 0;
      cols[x] = Math.imul(cols[x] ^ v, 16777619) >>> 0;
    }
    rows[y] = r;
  }
  return { width: w, height: h, rows, cols: [...cols] };
}

// 예시 틀 막대의 조작 묶음 자리(marks, 문서 좌표)에 글자·테두리가 있는지 센다. 왼쪽 위 화소와 RGB 차의 합이 48 넘는 화소가
// 2% 미만이면 빠진 것(missing), 그림 밖으로 나간 자리는 outside 로 센다(capture.mjs exampleMarks)
export function inkMissing({ width, height, data }, marks) {
  const missing = [];
  let outside = 0;
  for (const m of marks) {
    if (m.y < 0 || m.x < 0 || m.y + m.h > height || m.x + m.w > width) { outside++; continue; }
    const o = (m.y * width + m.x) * 4, r0 = data[o], g0 = data[o + 1], b0 = data[o + 2];
    let differ = 0;
    for (let y = m.y; y < m.y + m.h; y++) for (let x = m.x, i = (y * width + x) * 4; x < m.x + m.w; x++, i += 4) {
      if (Math.abs(data[i] - r0) + Math.abs(data[i + 1] - g0) + Math.abs(data[i + 2] - b0) > 48) differ++;
    }
    if (differ / (m.w * m.h) < 0.02) missing.push(m);
  }
  return { missing, outside };
}

// --compare: 두 그림을 큰 쪽 크기의 판에 왼쪽 위로 맞춰 놓고 RGBA 가 하나라도 다른 화소를 센다. 한쪽 그림 밖 자리는 투명(0)으로 본다
export function compareImages(current, previous) {
  const w = Math.max(current.width, previous.width), h = Math.max(current.height, previous.height);
  const a = pixels32(current), b = pixels32(previous);
  let changed = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const va = x < current.width && y < current.height ? a[y * current.width + x] : 0;
    const vb = x < previous.width && y < previous.height ? b[y * previous.width + x] : 0;
    if (va !== vb) changed++;
  }
  const percent = changed / (w * h) * 100;
  return { percent, changed: percent > .5, changedPixels: changed, totalPixels: w * h, currentSize: [current.width, current.height], previousSize: [previous.width, previous.height] };
}

// 한 줄(또는 열) 해시 목록에서, 앞 띠 [0, L) 가 offset 만큼 떨어진 자리 [offset, offset + L) 에 그대로 다시 나오는지 찾는다.
// L 은 min(band, 길이 − offset) 이고 minSpan 이상이어야 한다. 단색 바탕처럼 같은 줄만 이어진 띠는 반복으로 치지 않도록,
// 견준 띠 안에 서로 다른 해시가 minDistinct 개 이상이어야 한다. 처음 맞은 자리를 돌려주고, 없으면 null.
export function bandRepeat(hashes, { band = 800, minSpan = 120, minDistinct = 24, minOffset = 40 } = {}) {
  const n = hashes.length;
  for (let offset = minOffset; offset + minSpan <= n; offset++) {
    if (hashes[offset] !== hashes[0]) continue;
    const span = Math.min(band, n - offset);
    let same = true;
    for (let i = 1; i < span; i++) if (hashes[offset + i] !== hashes[i]) { same = false; break; }
    if (!same) continue;
    if (new Set(hashes.slice(0, span)).size < minDistinct) continue;
    return { offset, span };
  }
  return null;
}

// 위 띠가 아래에서(dy), 왼쪽 띠가 오른쪽에서(dx) 다시 나오면 반복이다. 둘 다 없으면 null
export function findRepeat({ rows, cols }, options = {}) {
  const down = bandRepeat(rows, options);
  const across = bandRepeat(cols, { ...options, band: options.band ?? 400 });
  if (!down && !across) return null;
  return { dy: down?.offset ?? null, rowsMatched: down?.span ?? 0, dx: across?.offset ?? null, colsMatched: across?.span ?? 0 };
}

// 그림 폭 = 요청 폭: PNG 머리(IHDR)의 폭이 요청한 창 폭과 다르면 다른 크기 화면의 조각이 섞인 그림이다(700px 쪽에 1200px 배치).
// 가로 넘침이 있는 쪽은 그림이 넓어지는 것이 맞고, 그 결함은 overflow 실패로 이미 센다
export function widthCheck(png, requested, overflow = false) {
  const width = png.readUInt32BE(16), height = png.readUInt32BE(20);
  return { width, height, requested, widthOk: width === requested || Boolean(overflow) };
}
