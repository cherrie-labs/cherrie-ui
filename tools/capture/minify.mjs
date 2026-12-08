// 배포본 압축(scripts/build_dist.py 가 부른다). 표준 입력으로 [{kind: "css"|"js", text}] 를 받아
// 표준 출력으로 [{text, raw, gzip, br}] 를 돌려준다. raw·gzip·br 은 압축한 글의 바이트 수다(크기 표·받는 크기 추정에 쓴다).
// esbuild 는 공백·주석만 걷어 내고 문법을 낮추지 않는다(target 없음 = esnext). 맨 위 이름(Armatura 등)은 바꾸지 않는다 —
// 형식(format)을 주지 않은 변환은 맨 위 이름을 다른 파일이 부르는 전역으로 보고 그대로 둔다. 여러 파일을 이어 붙여도 같은 이름이다.
// brotli 는 품질 11(CDN 이 미리 압축해 둘 때의 값), gzip 은 9 로 잰다. 같은 입력이면 같은 출력이다(test-built-fresh).
import { transformSync } from 'esbuild';
import zlib from 'node:zlib';

const chunks = [];
for await (const c of process.stdin) chunks.push(c);
const items = JSON.parse(Buffer.concat(chunks).toString('utf8'));

const size = text => {
  const buf = Buffer.from(text, 'utf8');
  return {
    raw: buf.length,
    gzip: zlib.gzipSync(buf, { level: 9 }).length,
    br: zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buf.length } }).length
  };
};

const out = items.map(({ kind, text, measureOnly }) => {
  if (measureOnly) return { text, ...size(text) };
  if (kind !== 'css' && kind !== 'js') throw new Error(`minify.mjs: 모르는 종류 ${kind}`);
  // charset utf8: 한글을 \uXXXX 로 늘리지 않는다. legalComments none: /*! */ 주석도 걷는다(머리는 build_dist.py 가 따로 단다)
  const code = transformSync(text, { loader: kind, minify: true, charset: 'utf8', legalComments: 'none', logLevel: 'error' }).code;
  return { text: code, ...size(code) };
});
process.stdout.write(JSON.stringify(out));
