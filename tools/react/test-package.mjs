// 꾸러미 실행 시험: npm pack 결과를 깨끗한 폴더에 풀고, 앱이 쓰는 그대로(import "cherrie/headless", "cherrie/react") 돌려 본다.
//
//   node tools/react/test-package.mjs
//
// 본다
//   1. node 로 cherrie/headless 를 가져온다(React 없이). specs 가 명세 목록이고 start 가 함수다
//   2. React 18 · 19 로 cherrie/react 의 Dialog 를 서버에서 그린다(renderToString). 클래스와 부위가 나온다
//   3. Dialog 하나만 가져온 앱을 esbuild 로 묶는다. 다른 부품의 클래스 표가 딸려 오지 않고, 크기가 한도(BUDGET) 안이다
// 타입은 tools/types/check-consumer.mjs 가 본다. React 는 tools/react(19) · tools/react/r18(18)에 깐 것을 쓴다.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { pack, unpackInto } from '../types/lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORK = path.join(HERE, '.build', 'package');
/** Dialog 하나만 가져온 앱의 묶음 한도(압축 전, 바이트). 넘으면 딸려 오는 모듈이 늘어난 것이다 */
const BUDGET = Number(process.env.CHERRIE_DIALOG_BUDGET || 100 * 1024);
const REACTS = [
  { name: 'React 19', modules: path.join(HERE, 'node_modules') },
  { name: 'React 18', modules: path.join(HERE, 'r18', 'node_modules') }
];
const failures = [];
const fail = msg => { failures.push(msg); console.error(`실패: ${msg}`); };

/** 꾸러미만 깐 소비자 폴더를 만든다. react 를 주면 그 판의 react · react-dom 을 이어 둔다 */
function consumer(name, tgz, reactModules) {
  const dir = path.join(WORK, name);
  fs.mkdirSync(path.join(dir, 'node_modules'), { recursive: true });
  unpackInto(tgz, path.join(dir, 'node_modules'));
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: `cherrie-${name}`, private: true, type: 'module' }));
  if (reactModules) {
    for (const dep of ['react', 'react-dom']) {
      const from = path.join(reactModules, dep);
      if (!fs.existsSync(from)) throw new Error(`${from} 이 없다. npm ci --prefix tools/react 와 npm ci --prefix tools/react/r18 을 먼저 돌린다`);
      fs.symlinkSync(from, path.join(dir, 'node_modules', dep), 'dir');
    }
  }
  return dir;
}

function runNode(dir, file, source) {
  fs.writeFileSync(path.join(dir, file), source);
  try {
    return { ok: true, out: execFileSync(process.execPath, [file], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
  } catch (e) {
    return { ok: false, out: `${e.stdout || ''}${e.stderr || ''}` };
  }
}

fs.rmSync(WORK, { recursive: true, force: true });
const tgz = pack();

// 1. cherrie/headless (React 없는 폴더)
{
  const dir = consumer('headless', tgz, null);
  const r = runNode(dir, 'main.mjs', `
import { specs, start, dialog, createMachine } from "cherrie/headless";
const names = specs.map(s => s.name);
console.log(JSON.stringify({ specs: Array.isArray(specs) ? specs.length : -1, start: typeof start, dialog: dialog.name, inSpecs: names.includes("dialog"), parts: Object.keys(dialog.parts).length, machine: typeof createMachine }));
`);
  if (!r.ok) fail(`cherrie/headless 를 node 로 가져오지 못했다:\n${r.out}`);
  else {
    const got = JSON.parse(r.out);
    const ok = got.specs >= 60 && got.start === 'function' && got.dialog === 'dialog' && got.inSpecs && got.parts > 0 && got.machine === 'function';
    if (!ok) fail(`cherrie/headless 가 내보낸 것이 기대와 다르다: ${r.out.trim()}`);
    else console.log(`통과  cherrie/headless (node, React 없음): 명세 ${got.specs}개, start 는 함수`);
  }
}

// 2. cherrie/react 의 Dialog 를 React 18 · 19 로 서버에서 그린다
for (const react of REACTS) {
  const dir = consumer(react.name.replace(/\W+/g, '').toLowerCase(), tgz, react.modules);
  const r = runNode(dir, 'main.mjs', `
import * as React from "react";
import { renderToString } from "react-dom/server";
import { Dialog, Button, CherrieRoot } from "cherrie/react";
const h = React.createElement;
const html = renderToString(h(CherrieRoot, { idPrefix: "t" }, h(Dialog, { defaultOpen: false },
  h(Dialog.Trigger, { className: "cherrie-btn" }, "열기"),
  h(Dialog.Overlay, null, h(Dialog.Content, { size: "lg" },
    h(Dialog.Header, null, h(Dialog.Title, null, "제목"), h(Dialog.CloseIcon)),
    h(Dialog.Body, null, "본문"),
    h(Dialog.Footer, null, h(Dialog.Close, { className: "cherrie-btn" }, "닫기"))))),
  h(Button, { variant: "primary" }, h(Button.Label, null, "저장"))));
console.log(JSON.stringify({ version: React.version, html }));
`);
  if (!r.ok) { fail(`${react.name}: cherrie/react 의 Dialog 를 그리지 못했다:\n${r.out}`); continue; }
  const { version, html } = JSON.parse(r.out);
  const want = ['<dialog', 'cherrie-dialog',  'cherrie-dialog__title', 'aria-haspopup="dialog"', '>제목<', '<svg', 'cherrie-btn--primary', '>저장<'];
  const missing = want.filter(w => !html.includes(w));
  if (!version.startsWith(react.name.slice(-2))) fail(`${react.name}: 깔린 React 가 ${version} 이다`);
  else if (missing.length) fail(`${react.name}(${version}): 그린 HTML 에 ${missing.join(', ')} 가 없다\n${html.slice(0, 600)}`);
  else console.log(`통과  cherrie/react Dialog renderToString (React ${version}): ${html.length}자`);
}

// 3. Dialog 하나만 가져온 앱의 묶음
{
  const esbuild = createRequire(path.join(HERE, 'package.json'))('esbuild');
  const dir = path.join(WORK, 'react19');
  fs.writeFileSync(path.join(dir, 'app.mjs'), 'import { Dialog } from "cherrie/react";\nglobalThis.app = Dialog;\n');
  const res = esbuild.buildSync({
    entryPoints: [path.join(dir, 'app.mjs')], bundle: true, minify: true, format: 'esm', write: false, metafile: true,
    external: ['react', 'react-dom'], logLevel: 'silent'
  });
  const code = res.outputFiles[0].text;
  const bytes = Buffer.byteLength(code);
  const gzip = zlib.gzipSync(code, { level: 9 }).length;
  // 묶음에 실제로 남은 모듈(읽기만 하고 털어 낸 모듈은 뺀다)
  const kept = Object.values(res.metafile.outputs)[0].inputs;
  const inputs = Object.keys(kept).filter(f => kept[f].bytesInOutput > 0);
  // 다른 부품의 디자인 클래스가 묶음에 있으면 부품별로 나뉘지 않은 것이다(코어 명세끼리는 서로 가져올 수 있어 디자인 층으로 본다)
  const leaked = ['cherrie-datatable', 'cherrie-select__', 'cherrie-calendar', 'cherrie-chat'].filter(c => code.includes(c));
  const stray = inputs.filter(f => /dist\/react\/(?!Dialog\.js|shared\.js)[A-Z]/.test(f) || /dist\/design\/classes\/(?!dialog\.js)/.test(f));
  console.log(`Dialog 하나만 가져온 앱: ${(bytes / 1024).toFixed(1)} KB(gzip ${(gzip / 1024).toFixed(1)} KB), 모듈 ${inputs.length}개`);
  if (leaked.length) fail(`Dialog 묶음에 다른 부품의 클래스가 있다: ${leaked.join(', ')}`);
  if (stray.length) fail(`Dialog 묶음에 다른 부품의 모듈이 있다: ${stray.slice(0, 8).join(', ')}`);
  if (BUDGET && bytes > BUDGET) fail(`Dialog 묶음이 한도 ${BUDGET}B 를 넘었다(${bytes}B)`);
  if (process.argv.includes('--inputs')) for (const f of inputs) console.log(`  ${kept[f].bytesInOutput}\t${f.replace(/^.*node_modules\/cherrie\//, '')}`);
}

fs.rmSync(path.dirname(tgz), { recursive: true, force: true });
if (failures.length) { console.error(`꾸러미 실행 시험: 실패 ${failures.length}`); process.exit(1); }
console.log('꾸러미 실행 시험 통과');
