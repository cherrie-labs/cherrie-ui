// npm 패키지의 값 진입점(@cherrie-labs/ui/headless, @cherrie-labs/ui/react)이 싣는 파일을 dist/ 에 만든다.
//
//   node scripts/build_packages.mjs           dist/headless·dist/react·dist/design 을 새로 쓴다
//   node scripts/build_packages.mjs --check   쓰지 않고, 지금 dist 가 원천과 같은지만 본다(다르면 종료 코드 1)
//
// 만드는 것
//   dist/headless/index.js   @cherrie-labs/ui/headless: 코어(명세·상태 기계·서식)와 바닐라 연결 층의 start
//   dist/react/index.js      @cherrie-labs/ui/react: React 연결 층(createComponent, CherrieRoot)과 디자인 입힌 생성 부품
//   dist/design/             생성 부품이 읽는 디자인 층(부품별 클래스 표, 아이콘, 꾸미기)
//   그 옆의 .d.ts            공개 타입 선언(손으로 쓴 것과 생성기가 쓴 것 그대로)
//
// 한 파일로 묶지 않고 모듈을 원천(src/)과 같은 자리에 하나씩 둔다. 앱의 묶음 도구가 쓰는 부품의 모듈만 담는다
// (package.json 의 sideEffects 와 함께. 한 파일로 묶으면 Dialog 하나만 가져와도 부품 전부가 딸려 온다).
// 진입점 둘에서 닿는 모듈만 싣는다. Vue 연결 층, 공개하지 않는 React 부품(Chart·Mermaid 의 src/react 파일), 대응표 전체(partmap.js)는 닿지 않아 빠진다.
// Chart·Mermaid 의 코어 명세(src/headless/core)는 @cherrie-labs/ui/headless 가 내보내므로 싣는다.
// JS 는 esbuild 로 주석(JSDoc 포함)만 걷고(문법은 그대로, 압축하지 않는다) d.ts 는 그대로 옮긴다. 같은 원천이면 같은 바이트가 나온다.
// react · react-dom 을 직접 가져오는 모듈에는 첫 문장으로 "use client" 를 단다(서버 구성요소 환경이 클라이언트 모듈로 알아본다).
// React 진입점(react/index.js)에도 단다. 진입점이 서버 모듈이면 webpack 은 서버 구성요소가 부품 하나만 가져와도 진입점이 다시 내보내는
// 클라이언트 모듈 전부(부품 95개)를 브라우저 묶음에 넣는다. 진입점이 클라이언트 모듈이면 쓴 이름만 담는다.
// 그래서 이 진입점이 내보내는 것은 서버에서 모두 클라이언트 참조다. 서버에서 불러야 하는 순수 함수는 "use client" 없는 진입점(@cherrie-labs/ui/code-lines)으로 가져온다.
// 부품별 진입점(@cherrie-labs/ui/react/<부품>)은 dist/react/entry/<부품>.js 다. 그 부품 모듈의 이름만 다시 내보내는 한 줄짜리 클라이언트 모듈이고,
// 이름은 React 진입점(src/react/index.js)의 부품 줄에서 읽는다. 파일 이름은 부품 이름을 낱말마다 끊은 소문자·하이픈 꼴이다(DataTable → data-table).
// 서버 구성요소 쪽이 이 경로로 가져오면 쪽마다 쓴 부품의 묶음만 받는다(진입점 하나로 가져오면 앱의 서버 쪽들이 쓴 부품을 합친 묶음을 함께 받는다).
// esbuild 는 tools/capture 의 개발 의존이다(npm ci --prefix tools/capture). 압축판을 만드는 minify.mjs 와 같은 판을 쓴다.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'src');
const DIST = path.join(root, 'dist');
/** 진입점(원천). package.json 의 exports 가 가리키는 dist 파일과 같은 자리다 */
export const ENTRIES = ['headless/index.js', 'react/index.js'];
/** 이 빌드가 폴더째 새로 쓰는 곳 */
export const OUT_DIRS = ['headless', 'react', 'design'];
/** 통째로 클라이언트 모듈인 진입점(react 를 직접 가져오지 않아도 "use client" 를 단다) */
const CLIENT_ENTRIES = ['react/index.js'];
/** 부품별 진입점을 두는 폴더(dist/react 기준). package.json 의 exports "./react/*" 가 가리킨다 */
export const PART_ENTRY_DIR = 'react/entry';
/** 부품 이름을 부품별 진입점 이름으로: 낱말마다 끊어 소문자·하이픈으로(BottomSheet → bottom-sheet, OtpInput → otp-input) */
export const partEntryName = name => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase();
/** 묶음에 넣지 않는 것(쓰는 쪽이 깐다) */
const EXTERNAL = ['react', 'react-dom'];

const posix = p => p.split(path.sep).join('/');

function loadEsbuild() {
  try {
    return createRequire(path.join(root, 'tools/capture/package.json'))('esbuild');
  } catch {
    throw new Error('esbuild 가 없다. npm ci --prefix tools/capture 를 먼저 돌린다');
  }
}

/** 진입점에서 닿는 JS 모듈(src 기준 경로, 정렬). esbuild 의 해석을 그대로 쓴다 */
async function reachableJs(esbuild) {
  const res = await esbuild.build({
    entryPoints: ENTRIES.map(e => path.join(SRC, e)), absWorkingDir: root,
    bundle: true, write: false, metafile: true, format: 'esm', outdir: path.join(root, '.unused'), external: EXTERNAL, logLevel: 'silent'
  });
  const toRel = f => posix(path.relative(SRC, path.join(root, f)));
  const files = Object.keys(res.metafile.inputs).map(toRel);
  const outside = files.filter(f => f.startsWith('..') || !OUT_DIRS.includes(f.split('/')[0]));
  if (outside.length) throw new Error(`진입점이 ${OUT_DIRS.map(d => `src/${d}`).join('·')} 밖의 모듈을 가져온다: ${outside.join(', ')}`);
  // react · react-dom 을 직접 가져오는 모듈은 클라이언트 모듈이다("use client" 를 단다)
  const client = new Set(Object.entries(res.metafile.inputs)
    .filter(([, v]) => v.imports.some(i => i.external && EXTERNAL.some(e => i.path === e || i.path.startsWith(`${e}/`))))
    .map(([f]) => toRel(f)).concat(CLIENT_ENTRIES));
  return { files: files.sort(), client };
}

/** 주석을 걷어 낸 d.ts(주석 안의 import("./x") 같은 예시를 모듈로 읽지 않게) */
const code = text => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

/** d.ts 가 가리키는 상대 모듈(from "…", import("…")) */
const dtsSpecifiers = text => [...code(text).matchAll(/(?:from\s+|import\(\s*)["'](\.{1,2}\/[^"']+)["']/g)].map(m => m[1]);

/** d.ts 가 값을 다시 내보내는 상대 모듈(export { X } from, export * from). 타입만 내보내는 export type 은 뺀다 */
const valueReexports = text => [...code(text).matchAll(/^export\s+(?!type\b)[^;]*?from\s+["'](\.{1,2}\/[^"']+)["']/gm)].map(m => m[1]);

/** 진입점의 d.ts 에서 닿는 d.ts(src 기준 경로, 정렬). "./x.js" 는 그 옆의 x.d.ts 다 */
function reachableDts() {
  const seen = new Set();
  const visit = rel => {
    if (seen.has(rel)) return;
    const file = path.join(SRC, rel);
    if (!fs.existsSync(file)) throw new Error(`타입 선언이 없다: src/${rel}(공개 d.ts 가 가리키는 모듈마다 d.ts 가 있어야 한다)`);
    seen.add(rel);
    for (const spec of dtsSpecifiers(fs.readFileSync(file, 'utf8'))) {
      visit(posix(path.normalize(path.join(path.dirname(rel), spec.replace(/\.js$/, '.d.ts')))));
    }
  };
  ENTRIES.forEach(e => visit(e.replace(/\.js$/, '.d.ts')));
  return [...seen].sort();
}

const head = rel => `/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/${rel}. 다시 만들기: node scripts/build_packages.mjs */\n`;

/**
 * 주석을 모두 걷은 JS(JSDoc 포함. 타입은 옆의 d.ts 가 싣는다). 문법은 그대로 두고 이름도 바꾸지 않는다.
 * esbuild 는 한 번 옮길 때 식 앞의 주석을 남기므로, 빈칸을 없애며 주석을 걷은 뒤 다시 풀어 쓴다
 */
function stripComments(esbuild, source) {
  const base = { loader: 'js', charset: 'utf8', legalComments: 'none', logLevel: 'error' };
  return esbuild.transformSync(esbuild.transformSync(source, { ...base, minifyWhitespace: true }).code, base).code;
}

/** 서버 구성요소 환경(React Server Components)이 클라이언트 모듈을 알아보는 표지. 모듈의 첫 문장이어야 한다 */
const CLIENT = '"use client";\n';

/**
 * 부품별 진입점: { dist 기준 경로: 내용 }. React 진입점의 부품 줄(export { … } from "./<부품>.js")마다 JS 와 d.ts 를 하나씩 만든다.
 * "use client" 모듈은 export * 를 쓸 수 없어(프레임워크가 클라이언트 참조의 이름을 미리 알아야 한다) 이름을 적어 다시 내보낸다
 */
export function partEntries() {
  const index = fs.readFileSync(path.join(SRC, 'react/index.js'), 'utf8');
  /** @type {Record<string, string>} */
  const out = {};
  for (const m of index.matchAll(/^export \{ ([^}]+) \} from "\.\/([A-Z]\w*)\.js";$/gm)) {
    const [, names, file] = m;
    const rel = `${PART_ENTRY_DIR}/${partEntryName(file)}`;
    if (out[`${rel}.js`]) throw new Error(`부품별 진입점 이름이 겹친다: ${rel}`);
    const line = `export { ${names} } from "../${file}.js";\n`;
    out[`${rel}.js`] = head(`react/${file}.js`) + CLIENT + line;
    out[`${rel}.d.ts`] = head(`react/${file}.d.ts`) + line;
  }
  if (!Object.keys(out).length) throw new Error('src/react/index.js 에서 부품 줄을 찾지 못했다');
  return out;
}

/** 만들 파일 전부: { dist 기준 경로: 내용 } */
export async function build() {
  const esbuild = loadEsbuild();
  /** @type {Record<string, string>} */
  const out = {};
  const { files, client } = await reachableJs(esbuild);
  for (const rel of files) {
    const js = stripComments(esbuild, fs.readFileSync(path.join(SRC, rel), 'utf8'));
    if (/^\s*["']use client["']/.test(js)) throw new Error(`src/${rel}: "use client" 는 원천에 적지 않는다. 빌드가 단다`);
    out[rel] = head(rel) + (client.has(rel) ? CLIENT : '') + js;
  }
  for (const rel of reachableDts()) out[rel] = head(rel) + fs.readFileSync(path.join(SRC, rel), 'utf8');
  // 값 진입점마다 선언이 있고, 선언이 가리키는 JS 모듈이 묶음에 있는가(선언만 있고 구현이 빠지면 실행 때 모듈을 못 찾는다)
  for (const e of ENTRIES) if (!out[e.replace(/\.js$/, '.d.ts')]) throw new Error(`진입점 ${e} 의 타입 선언이 없다`);
  for (const [rel, text] of Object.entries(out)) {
    if (!rel.endsWith('.d.ts')) continue;
    for (const spec of valueReexports(text)) {
      const js = posix(path.normalize(path.join(path.dirname(rel), spec)));
      if (!out[js] && fs.existsSync(path.join(SRC, js))) throw new Error(`dist/${rel} 가 값을 다시 내보내는 ${spec} 의 구현(src/${js})이 묶음에 없다`);
    }
  }
  for (const [rel, text] of Object.entries(partEntries())) {
    if (out[rel]) throw new Error(`부품별 진입점 ${rel} 이 원천 모듈과 같은 자리다`);
    out[rel] = text;
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

/** dist 의 지금 파일(이 빌드가 맡는 폴더만): { 경로: 내용 } */
function current() {
  /** @type {Record<string, string>} */
  const out = {};
  const walk = dir => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      else out[posix(path.relative(DIST, p))] = fs.readFileSync(p, 'utf8');
    }
  };
  OUT_DIRS.forEach(d => { if (fs.existsSync(path.join(DIST, d))) walk(path.join(DIST, d)); });
  return out;
}

/** 지금 dist 와 다른 파일 이름(새로 생길 것, 바뀔 것, 사라질 것) */
export function stale(next) {
  const now = current();
  return [...new Set([...Object.keys(now), ...Object.keys(next)])].filter(f => now[f] !== next[f]).sort();
}

function write(next) {
  OUT_DIRS.forEach(d => fs.rmSync(path.join(DIST, d), { recursive: true, force: true }));
  for (const [rel, text] of Object.entries(next)) {
    const file = path.join(DIST, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const next = await build();
  const names = Object.keys(next);
  const bytes = names.reduce((n, f) => n + Buffer.byteLength(next[f]), 0);
  const summary = `모듈 ${names.filter(f => f.endsWith('.js')).length}개, 선언 ${names.filter(f => f.endsWith('.d.ts')).length}개, ${(bytes / 1024).toFixed(0)} KB`;
  if (process.argv.includes('--check')) {
    const diff = stale(next);
    if (diff.length) {
      console.error(`dist 가 원천보다 낡았다(${diff.length}개): ${diff.slice(0, 10).map(f => `dist/${f}`).join(', ')}${diff.length > 10 ? ' …' : ''}\nnode scripts/build_packages.mjs 를 돌리고 함께 커밋한다`);
      process.exit(1);
    }
    console.log(`dist/{${OUT_DIRS.join(',')}} 가 원천과 맞다: ${summary}`);
  } else {
    write(next);
    console.log(`dist/{${OUT_DIRS.join(',')}} 를 썼다: ${summary}`);
  }
}
