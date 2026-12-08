// 아주 긴 쪽을 여러 조각으로 찍어 한 장으로 잇는 데 쓰는 작은 PNG 읽기·쓰기(8비트 RGB·RGBA, 비월 없음).
// Chrome 은 16,384px 보다 긴 전체 쪽 그림에서 그 아래를 쪽 맨 위 조각으로 다시 채웠다(Catalog 390, 문서 사이트 컴포넌트 목록 등).
// 그래서 capture.mjs 는 16,000px 씩 잘라 찍고 여기서 잇는다. 브라우저 캔버스는 32,767px 를 넘는 그림을 못 만들어 Node 에서 한다.
// 찍은 그림의 판정(image-check.mjs)도 여기서 푼 RGBA 를 읽는다. 브라우저는 2^26화소를 넘는 그림을 디코딩하지 못한다.
import zlib from 'node:zlib';

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const CRC_TABLE = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
function crc32(buf) { let c = 0xffffffff; for (const b of buf) c = CRC_TABLE[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }

export function decodePNG(buf) {
  if (!buf.subarray(0, 8).equals(SIGNATURE)) throw new Error('PNG 가 아닙니다');
  let width = 0, height = 0, colorType = 0;
  const idat = [];
  for (let at = 8; at < buf.length;) {
    const len = buf.readUInt32BE(at), type = buf.toString('latin1', at + 4, at + 8), data = buf.subarray(at + 8, at + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9];
      if (data[8] !== 8 || ![2, 6].includes(colorType) || data[12] !== 0) throw new Error('8비트 RGB·RGBA, 비월 없는 PNG 만 읽습니다');
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    at += 12 + len;
  }
  const channels = colorType === 6 ? 4 : 3, stride = width * channels;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const out = Buffer.alloc(width * height * 4);
  // RGBA 는 푼 줄을 결과 버퍼에 바로 쓴다(위 줄도 결과 버퍼에서 읽는다). RGB 는 줄 버퍼에 풀고 알파 255 를 붙여 옮긴다
  const zero = Buffer.alloc(stride);
  let prev = zero, line = channels === 4 ? null : Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    if (channels === 4) line = out.subarray(y * stride, (y + 1) * stride);
    const filter = raw[y * (stride + 1)], src = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    if (filter === 0) src.copy(line);
    else if (filter === 2) for (let i = 0; i < stride; i++) line[i] = (src[i] + prev[i]) & 255;
    else for (let i = 0; i < stride; i++) {
      const a = i >= channels ? line[i - channels] : 0, b = prev[i], c = i >= channels ? prev[i - channels] : 0;
      let v = src[i];
      if (filter === 1) v += a;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      line[i] = v & 255;
    }
    if (channels === 4) { prev = line; continue; }
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4, s = x * channels;
      out[o] = line[s]; out[o + 1] = line[s + 1]; out[o + 2] = line[s + 2]; out[o + 3] = 255;
    }
    [prev, line] = [line, prev === zero ? Buffer.alloc(stride) : prev];
  }
  return { width, height, data: out };
}

function chunk(type, data) {
  const head = Buffer.alloc(8); head.writeUInt32BE(data.length, 0); head.write(type, 4, 'latin1');
  const tail = Buffer.alloc(4); tail.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, tail]);
}

export function encodePNG({ width, height, data }) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 6;
  const stride = width * 4, raw = Buffer.alloc((stride + 1) * height);
  // 줄마다 「위 줄과의 차」(필터 2)로 적는다. 쪽 그림은 위아래 줄이 비슷해 없음(0)보다 작게 줄어든다
  for (let y = 0; y < height; y++) {
    const o = y * (stride + 1), row = y * stride;
    raw[o] = 2;
    for (let i = 0; i < stride; i++) raw[o + 1 + i] = (data[row + i] - (y ? data[row - stride + i] : 0)) & 255;
  }
  return Buffer.concat([SIGNATURE, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 6 })), chunk('IEND', Buffer.alloc(0))]);
}

// 폭이 같은 푼 조각을 위에서 아래로 잇는다. 이은 그림을 그대로 판정(image-check.mjs)에 넘기려고 푼 채로 돌려준다
export function stackImages(parts) {
  const width = parts[0].width;
  if (parts.some(p => p.width !== width)) throw new Error('조각 폭이 다릅니다: ' + parts.map(p => p.width).join(', '));
  const height = parts.reduce((s, p) => s + p.height, 0);
  return { width, height, data: Buffer.concat(parts.map(p => p.data)) };
}

// PNG 조각을 이어 PNG 한 장으로
export function stackPNG(buffers) {
  return encodePNG(stackImages(buffers.map(decodePNG)));
}
