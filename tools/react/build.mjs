// React 시범 쪽 묶기. esbuild 로 tools/react/.build/ 에 낸다. 저장소 루트에는 의존성을 두지 않는다.
//   npm ci --prefix tools/react && npm ci --prefix tools/react/r18   (처음 한 번)
//   node tools/react/build.mjs
// 낸 것: styled.js·styled-18.js(브라우저, React 19·18), ssr.mjs·ssr-18.mjs(node), tailwind.js·tailwind.css, controlled·edge(-18).js·edge-input(-18).js·filterbar-edge(-18).js, vue-dialog.js·vue-filterbar.js, demo-icons.json,
//        static-react(-18).mjs·static-vue.mjs(코어 없는 부품의 서버 그리기, node), doc-examples(-18).js·doc-examples-ssr(-18).mjs(문서에서 뽑은 예, doc-examples.mjs)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INPUT_DEMO_ICONS } from '../headless/input/registry.mjs';
import { buildDocExamples } from './doc-examples.mjs';

export const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, '../..');
export const OUT = path.join(here, '.build');
const require = createRequire(path.join(here, 'package.json'));
const esbuild = require('esbuild');

/** react·react-dom 을 고른 판의 폴더에서 찾게 한다(src/ 는 node_modules 위에 있지 않다) */
const reactFrom = dir => ({
  name: 'react-version',
  setup(b) {
    const req = createRequire(path.join(dir, 'package.json'));
    b.onResolve({ filter: /^(react|react-dom|scheduler|vue)(\/.*)?$/ }, a => ({ path: req.resolve(a.path) }));
  }
});

export async function build() {
  await fs.mkdir(OUT, { recursive: true });
  // 시범 쪽이 쓰는 아이콘(대응표 밖의 것). vendor/phosphor 에서 읽는다
  const names = ['x', 'dots-three', 'pencil-simple', 'copy', 'arrow-right', 'trash', 'caret-down', 'check', 'map-pin', 'globe-simple', 'warning-circle',
    'star', 'bell', 'heart', 'text-b', 'text-italic', 'text-underline', 'text-align-left', 'text-align-center', 'text-align-right',
    'list-bullets', 'squares-four', 'lock-simple', 'users', 'eye'];
  // 켜진 ToggleButton 이 채운 굵기로 그리는 아이콘(src/design/pressed-icons.js FILL_ON)
  const fills = ['star', 'bell', 'heart', 'eye', 'lock-simple'];
  names.push('file-text', 'folder-open', 'export', 'caret-right');
  names.push('magnifying-glass', 'gear', 'house', 'plus', 'link-simple', 'palette', 'sun', 'moon', 'sign-out');
  // Toolbar 시범 쪽의 칸 아이콘
  names.push('image', 'arrow-u-up-left', 'arrow-u-up-right');
  // 7단계 묶음 B(float) 시범 쪽
  names.push('funnel', 'sparkle', 'warning', 'wifi-slash', 'info', 'check-circle', 'plus', 'magnifying-glass', 'question', 'export');
  // 7단계 묶음 D(탐색·쪽 틀)
  names.push('caret-left', 'archive', 'check-square', 'folder', 'list', 'chat-circle', 'user', 'chart-bar');
  names.push(...INPUT_DEMO_ICONS.filter(n => !names.includes(n))); // 입력 부품 묶음(0.2 7단계 input)의 쪽이 쓰는 아이콘
  const icons = {};
  for (const n of new Set(names)) {
    icons[n] = {};
    // fill 은 켜진 ToggleButton(fills)과 마크업이 data-weight="fill" 로 부를 때(사이드바의 지금 쪽 집 아이콘)만 쓴다. 없는 굵기는 건너뛴다
    for (const w of ['regular', 'bold', 'fill']) {
      const file = path.join(root, 'vendor/phosphor', w, `${n}.svg`);
      if (w === 'fill' && !fills.includes(n) && !(await fs.stat(file).catch(() => null))) continue;
      const svg = await fs.readFile(file, 'utf8');
      icons[n][w] = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    }
  }
  // data 묶음(7단계): Timer 의 재생·멈춤(채움 굵기)·재설정, Stat 의 증감 화살표
  // 대화 묶음: 도우미 아바타(채움), 붙이기 단추
  for (const n of ['play', 'pause', 'arrow-counter-clockwise', 'arrow-up', 'arrow-down', 'sparkle', 'paperclip', 'image']) {
    icons[n] = {};
    for (const w of ['regular', 'bold', 'fill']) {
      const svg = await fs.readFile(path.join(root, 'vendor/phosphor', w, `${n}.svg`), 'utf8');
      icons[n][w] = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    }
  }
  // 7단계 DataTable: 쪽 넘김 화살표, 검색·빈 행·내보내기·열 메뉴·행 메뉴 아이콘
  for (const n of ['caret-left', 'caret-right', 'magnifying-glass', 'tray', 'export', 'columns', 'dots-three-vertical']) {
    icons[n] = {};
    for (const w of ['regular', 'bold']) {
      const svg = await fs.readFile(path.join(root, 'vendor/phosphor', w, `${n}.svg`), 'utf8');
      icons[n][w] = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    }
  }
  // 목록 묶음 A(List·RowList·TreeList) 쪽이 쓰는 아이콘. 폴더는 fill 굵기다
  for (const [n, weights] of [['chat-circle', ['regular']], ['bell', ['regular']], ['caret-right', ['regular']], ['file', ['regular']], ['folder', ['fill']], ['folder-open', ['fill']]]) {
    icons[n] = icons[n] || {};
    for (const w of weights) icons[n][w] = (await fs.readFile(path.join(root, 'vendor/phosphor', w, `${n}.svg`), 'utf8')).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  }
  await fs.writeFile(path.join(OUT, 'demo-icons.json'), JSON.stringify(icons));

  const common = { bundle: true, jsx: 'transform', logLevel: 'error', define: { 'process.env.NODE_ENV': '"development"' }, loader: { '.jsx': 'jsx' } };
  const r19 = reactFrom(here), r18 = reactFrom(path.join(here, 'r18'));
  const node = { platform: 'node', banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" } };
  await Promise.all([
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/entry.jsx')], outfile: path.join(OUT, 'styled.js'), format: 'esm', plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/entry.jsx')], outfile: path.join(OUT, 'styled-18.js'), format: 'esm', plugins: [r18] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/ssr.jsx')], outfile: path.join(OUT, 'ssr.mjs'), format: 'esm', ...node, plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/ssr.jsx')], outfile: path.join(OUT, 'ssr-18.mjs'), format: 'esm', ...node, plugins: [r18] }),
    // 코어 없는 부품(순수 표현 부품)의 서버 그리기: React 19·18, Vue(tools/react/test-static.mjs)
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/static-react.jsx')], outfile: path.join(OUT, 'static-react.mjs'), format: 'esm', ...node, plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/static-react.jsx')], outfile: path.join(OUT, 'static-react-18.mjs'), format: 'esm', ...node, plugins: [r18] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/static-vue.js')], outfile: path.join(OUT, 'static-vue.mjs'), format: 'esm', ...node, plugins: [r19],
      define: { ...common.define, __VUE_OPTIONS_API__: 'false', __VUE_PROD_DEVTOOLS__: 'false' } }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/tailwind.jsx')], outfile: path.join(OUT, 'tailwind.js'), format: 'esm', plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/controlled.jsx')], outfile: path.join(OUT, 'controlled.js'), format: 'esm', plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/controlled.jsx')], outfile: path.join(OUT, 'controlled-18.js'), format: 'esm', plugins: [r18] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/edge.jsx')], outfile: path.join(OUT, 'edge.js'), format: 'esm', plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/edge.jsx')], outfile: path.join(OUT, 'edge-18.js'), format: 'esm', plugins: [r18] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/edge-input.jsx')], outfile: path.join(OUT, 'edge-input.js'), format: 'esm', plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/edge-input.jsx')], outfile: path.join(OUT, 'edge-input-18.js'), format: 'esm', plugins: [r18] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/filterbar-edge.jsx')], outfile: path.join(OUT, 'filterbar-edge.js'), format: 'esm', plugins: [r19] }),
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/filterbar-edge.jsx')], outfile: path.join(OUT, 'filterbar-edge-18.js'), format: 'esm', plugins: [r18] }),
    ...['vue-dialog', 'vue-filterbar'].map(n => esbuild.build({ ...common, entryPoints: [path.join(here, `pages/${n}.js`)], outfile: path.join(OUT, `${n}.js`), format: 'esm', plugins: [r19],
      define: { ...common.define, __VUE_OPTIONS_API__: 'false', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false' } })),
    // Vue 템플릿 꼴: 문자열 템플릿을 런타임에 컴파일하므로 컴파일러가 든 판을 쓴다
    esbuild.build({ ...common, entryPoints: [path.join(here, 'pages/vue-edge.js')], outfile: path.join(OUT, 'vue-edge.js'), format: 'esm',
      plugins: [{ name: 'vue-full', setup(b) { b.onResolve({ filter: /^vue$/ }, () => ({ path: require.resolve('vue/dist/vue.esm-bundler.js') })); } }, r19],
      define: { ...common.define, __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false' } })
  ]);
  // 문서의 React 예: 문서 파일에서 뽑아 묶는다(doc-examples(-18).js, doc-examples-ssr(-18).mjs)
  await buildDocExamples({ esbuild, common, r19, r18, node, OUT });
  // Tailwind 쪽 CSS: 층 순서 견본(설계 「Tailwind와 함께 쓰기」)대로
  execFileSync(path.join(here, 'node_modules/.bin/tailwindcss'), ['-i', path.join(here, 'pages/tailwind.css'), '-o', path.join(OUT, 'tailwind.css')], { cwd: here, stdio: 'pipe' });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await build();
  console.log('tools/react/.build 에 묶음');
}
