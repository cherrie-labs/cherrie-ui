// 찍은 그림 자체를 보는 판정. DOM 이 정상이어도 그림이 망가지는 경우를 잡는다(capture.mjs 가 쓴다).
//
// 같은 띠 반복: Chrome 이 전체 쪽 그림의 화면 밖 부분을 예전 크기의 조각으로 채우면, 700×813 같은 조각이 1200px 그림에
// 2×2 로 되풀이됐다(Button·Card·RowList dark-1200, TreeList light-1200). 위 띠(가로 줄)나 왼쪽 띠(세로 줄)가 그림의
// 다른 자리에 화소 하나 다르지 않고 다시 나오면 반복으로 본다.
//
// pixelHashes 는 브라우저에서 돈다(page.evaluate 로 넘긴다). 그림을 1,000줄씩 잘라 읽어, 줄마다·열마다 해시 하나를 만든다.
// findRepeat 는 그 해시만 보는 순수 함수라 Node 에서 바로 시험한다(test-image-check.mjs).

export async function pixelHashes(src) {
  const img = new Image(); img.src = src; await img.decode();
  const w = img.naturalWidth, h = img.naturalHeight, strip = 1000;
  const c = document.createElement('canvas'); c.width = w; c.height = Math.min(strip, h);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const rows = new Array(h), cols = new Uint32Array(w).fill(2166136261);
  for (let top = 0; top < h; top += strip) {
    const n = Math.min(strip, h - top);
    ctx.clearRect(0, 0, w, c.height);
    ctx.drawImage(img, 0, top, w, n, 0, 0, w, n);
    const px = new Uint32Array(ctx.getImageData(0, 0, w, n).data.buffer);
    for (let y = 0; y < n; y++) {
      let r = 2166136261;
      for (let x = 0, i = y * w; x < w; x++, i++) {
        const v = px[i];
        r = Math.imul(r ^ v, 16777619) >>> 0;
        cols[x] = Math.imul(cols[x] ^ v, 16777619) >>> 0;
      }
      rows[top + y] = r;
    }
  }
  return { width: w, height: h, rows, cols: [...cols] };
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
