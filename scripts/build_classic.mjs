// 스크립트 태그 묶음의 헤드리스 조각을 만든다(scripts/js_sources.py 가 불러 build_bundle.py·build_dist.py 에 넘긴다).
//   node scripts/build_classic.mjs            → 표준 출력에 JSON { chunks: [{ name, key, text, specs, deps }], whole: { name, text } }
// 조각(부품별 파일 dist/parts/js/ 와 --pick 묶음이 쓴다):
//   h-runtime.js  src/classic/runtime.js 와 그것이 가져오는 모듈 전부(바닐라 연결 층, 효과 실행기, 꾸미기, 아이콘 등록부, 코어의 기계·설정·서식)
//   h-<모듈>.js   나머지 코어 모듈 하나에 조각 하나(src/headless/core/<모듈>.js). 명세와 그 명세의 부위 대응표 몫을 등록한다
//   h-start.js    등록된 명세를 문서에 붙이는 한 줄. 늘 맨 뒤다
// 통째 조각(whole, h-headless.js): 전체 묶음이 쓴다. 위 조각을 모두 이은 것과 같은 모듈·등록·시작을 IIFE 하나로 묶는다
// 조각끼리의 import 는 전역 등록부(Cherrie.__m[경로])에서 읽는다. 그래서 조각은 의존 차례(deps 가 먼저)로 실어야 한다. chunks 는 그 차례다.
// 부위 대응표(src/design/partmap.js)는 꾸미기가 읽는 칸(class·variants)만 남겨 조각마다 나눠 싣는다.
// 묶기는 tools/capture 의 esbuild(개발 의존, npm ci --prefix tools/capture)가 한다. 같은 입력이면 같은 출력이다(test-built-fresh).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'src');
const CORE = path.join(SRC, 'headless/core');
const RUNTIME = path.join(SRC, 'classic/runtime.js');
const PARTMAP = path.join(SRC, 'design/partmap.js');
const REGISTRY = 'Cherrie.__m';
const WHOLE_NAME = 'h-headless.js';

const require = createRequire(path.join(root, 'tools/capture/package.json'));
/** @returns {typeof import('esbuild')} */
function loadEsbuild() {
  try { return require('esbuild'); } catch {
    console.error('esbuild 가 없다. npm ci --prefix tools/capture 로 개발 의존을 설치한다(tools/capture/README.md)');
    process.exit(1);
  }
}
const esbuild = loadEsbuild();

/** 모듈 경로 → 등록부 열쇠(src 기준, / 구분) @param {string} file */
const keyOf = file => path.relative(SRC, file).split(path.sep).join('/');
/** 코어 모듈 → 조각 이름 @param {string} file */
const chunkName = file => `h-${path.basename(file, '.js')}.js`;

const COMMON = { absWorkingDir: root, bundle: true, format: /** @type {const} */ ('iife'), write: false, charset: /** @type {const} */ ('utf8'), legalComments: /** @type {const} */ ('none'), logLevel: /** @type {const} */ ('error'), metafile: true };

/** 부위 대응표를 빈 등록부로 바꾼다. 조각이 define 으로 자기 몫을 채운다 @type {import('esbuild').Plugin} */
const emptyPartmap = {
  name: 'empty-partmap',
  setup(b) {
    b.onLoad({ filter: /[\\/]design[\\/]partmap\.js$/ }, () => ({ contents: 'export const partmap = {};', loader: 'js' }));
  }
};

/** 모듈이 내보내는 이름(node 로 한 번 불러 읽는다. 코어와 실행 조각의 코어 모듈은 DOM 없이 불린다) @type {Map<string, string[]>} */
const exportNames = new Map();
/** @param {string} file */
async function exportsOf(file) {
  if (!exportNames.has(file)) exportNames.set(file, Object.keys(await import(pathToFileURL(file).href)).sort());
  return /** @type {string[]} */ (exportNames.get(file));
}

/**
 * 이 조각 밖의 모듈을 전역 등록부에서 읽게 한다. 내보낸 이름을 그대로 다시 내보내는 모듈로 바꿔, 조각이 쓰는 이름만 남는다
 * @param {Set<string>} inside 이 조각에 싣는 모듈
 * @param {Set<string>} used 밖에서 읽은 모듈을 모은다
 * @returns {import('esbuild').Plugin}
 */
const fromRegistry = (inside, used) => ({
  name: 'from-registry',
  setup(b) {
    b.onResolve({ filter: /^\.{1,2}\// }, args => {
      if (!args.importer) return null;
      const file = path.resolve(args.resolveDir, args.path);
      if (inside.has(file)) return { path: file };
      used.add(file);
      return { path: keyOf(file), namespace: 'registry' };
    });
    // 이름마다 따로 내보내고 읽기를 부수 효과 없는 호출로 감싼다. 조각이 쓰지 않는 이름은 묶을 때 빠진다
    b.onLoad({ filter: /.*/, namespace: 'registry' }, async args => {
      const names = await exportsOf(path.join(SRC, args.path));
      const lines = names.map(n => `export const ${n} = /* @__PURE__ */ (() => from.${n})();`);
      return { contents: `const from = ${REGISTRY}[${JSON.stringify(args.path)}];\n${lines.join('\n')}`, loader: 'js' };
    });
  }
});

/** 꾸미기가 읽는 칸만 남긴 대응표 @param {Record<string, { parts: Record<string, { class?: string, variants?: unknown }> }>} partmap */
function slim(partmap) {
  return Object.fromEntries(Object.entries(partmap).map(([name, map]) => {
    const parts = Object.entries(map.parts)
      .filter(([, p]) => p.class || p.variants)
      .map(([part, p]) => [part, { ...(p.class ? { class: p.class } : {}), ...(p.variants ? { variants: p.variants } : {}) }]);
    return [name, { parts: Object.fromEntries(parts) }];
  }));
}

/** @param {unknown} v */
const isSpec = v => !!v && typeof v === 'object' && typeof (/** @type {Record<string, unknown>} */ (v)).name === 'string' && typeof (/** @type {Record<string, unknown>} */ (v)).create === 'function';

async function main() {
  // 1. 실행 조각: runtime.js 가 가져오는 모듈 전부를 한데 묶고, 모듈마다 등록부에 올린다(다른 조각이 가져다 쓴다)
  const probe = await esbuild.build({ ...COMMON, entryPoints: [RUNTIME], plugins: [emptyPartmap] });
  const runtimeFiles = Object.keys(probe.metafile.inputs).map(f => path.resolve(root, f)).filter(f => f.endsWith('.js')).sort();
  const inRuntime = new Set(runtimeFiles);
  const runtimeEntry = [
    ...runtimeFiles.map((f, i) => `import * as m${i} from ${JSON.stringify(f)};`),
    `import { define } from ${JSON.stringify(RUNTIME)};`,
    ...runtimeFiles.map((f, i) => `define(${JSON.stringify(keyOf(f))}, m${i});`)
  ].join('\n');
  const runtime = await esbuild.build({ ...COMMON, stdin: { contents: runtimeEntry, resolveDir: root, loader: 'js' }, plugins: [emptyPartmap] });

  // 2. 코어 조각: 실행 조각에 들지 않은 코어 모듈마다 하나
  const { partmap } = await import(pathToFileURL(PARTMAP).href);
  const small = slim(partmap);
  const coreFiles = fs.readdirSync(CORE).filter(f => f.endsWith('.js') && f !== 'index.js').map(f => path.join(CORE, f)).filter(f => !inRuntime.has(f)).sort();
  const owned = new Set();
  /** @type {Map<string, { name: string, key: string, text: string, specs: string[], uses: string[] }>} */
  const built = new Map();
  for (const file of coreFiles) {
    const ns = await import(pathToFileURL(file).href);
    const names = [...new Set(Object.values(ns).filter(isSpec).map(s => /** @type {{ name: string }} */ (s).name))].filter(n => !owned.has(n)).sort();
    names.forEach(n => owned.add(n));
    const parts = Object.fromEntries(names.filter(n => small[n]).map(n => [n, small[n]]));
    const entry = `import * as m from ${JSON.stringify(file)};\n${REGISTRY.replace('.__m', '.__define')}(${JSON.stringify(keyOf(file))}, m${Object.keys(parts).length ? `, ${JSON.stringify(parts)}` : ''});`;
    const used = new Set();
    const out = await esbuild.build({ ...COMMON, stdin: { contents: entry, resolveDir: root, loader: 'js' }, plugins: [fromRegistry(new Set([file]), used)] });
    built.set(file, { name: chunkName(file), key: keyOf(file), text: out.outputFiles[0].text, specs: names, uses: [...used].sort() });
  }

  // 명세가 빠지지 않았는지: 코어 index 의 specs 와 조각이 등록하는 명세가 같아야 한다
  const { specs } = await import(pathToFileURL(path.join(CORE, 'index.js')).href);
  const want = specs.map(s => s.name).sort();
  const missing = want.filter(n => !owned.has(n));
  if (missing.length) throw new Error(`조각에 없는 명세: ${missing.join(', ')}`);
  const noMap = Object.keys(small).filter(n => !owned.has(n));
  if (noMap.length) throw new Error(`대응표는 있는데 명세 조각이 없는 부품: ${noMap.join(', ')}`);

  // 3. 의존 차례로 놓는다(이름 차례로 훑어 같은 입력이면 같은 차례)
  /** @type {string[]} */
  const order = [];
  const seen = new Set();
  /** @param {string} file */
  const visit = file => {
    if (seen.has(file) || inRuntime.has(file)) return;
    seen.add(file);
    const c = built.get(file);
    if (!c) throw new Error(`조각 밖 모듈을 가져온다: ${keyOf(file)}`);
    c.uses.forEach(visit);
    order.push(file);
  };
  coreFiles.forEach(visit);

  const RUNTIME_NAME = 'h-runtime.js';
  const START_NAME = 'h-start.js';
  /** 조각이 실리려면 먼저 실려야 하는 조각(실행 조각과 맨 뒤 시작 조각 포함) @param {string} file @param {Set<string>} [acc] */
  const closure = (file, acc = new Set()) => {
    /** @type {{ uses: string[] }} */ (built.get(file)).uses.filter(f => !inRuntime.has(f)).forEach(f => { if (!acc.has(f)) { acc.add(f); closure(f, acc); } });
    return acc;
  };
  const chunks = [
    { name: RUNTIME_NAME, key: keyOf(RUNTIME), text: runtime.outputFiles[0].text, specs: [], deps: [] },
    ...order.map(file => {
      const c = /** @type {{ name: string, key: string, text: string, specs: string[] }} */ (built.get(file));
      return { name: c.name, key: c.key, text: c.text, specs: c.specs, deps: [RUNTIME_NAME, ...[...closure(file)].map(chunkName).sort(), START_NAME] };
    }),
    { name: START_NAME, key: '', text: 'Cherrie.__begin();\n', specs: [], deps: [RUNTIME_NAME] }
  ];

  // 4. 통째 조각: 전체 묶음(components/bundle.js·dist/cherrie.js)은 조각을 잇지 않고 같은 모듈을 IIFE 하나로 묶는다.
  //    조각마다 붙는 등록부 읽기와 esbuild 껍데기가 빠진다. 등록(define)과 시작(begin)의 차례는 조각을 이은 것과 같다
  const all = [...runtimeFiles, ...order];
  const wholeEntry = [
    ...all.map((f, i) => `import * as m${i} from ${JSON.stringify(f)};`),
    `import { define, begin } from ${JSON.stringify(RUNTIME)};`,
    ...runtimeFiles.map((f, i) => `define(${JSON.stringify(keyOf(f))}, m${i});`),
    ...order.map((f, j) => {
      const names = /** @type {{ specs: string[] }} */ (built.get(f)).specs.filter(n => small[n]);
      const parts = Object.fromEntries(names.map(n => [n, small[n]]));
      return `define(${JSON.stringify(keyOf(f))}, m${runtimeFiles.length + j}${names.length ? `, ${JSON.stringify(parts)}` : ''});`;
    }),
    'begin();'
  ].join('\n');
  const whole = await esbuild.build({ ...COMMON, stdin: { contents: wholeEntry, resolveDir: root, loader: 'js' }, plugins: [emptyPartmap] });
  process.stdout.write(JSON.stringify({ chunks, whole: { name: WHOLE_NAME, text: whole.outputFiles[0].text } }));
}

main().catch(err => { console.error(err.stack || String(err)); process.exit(1); });
