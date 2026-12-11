// 꾸러미 실행 시험: npm pack 결과를 깨끗한 폴더에 풀고, 앱이 쓰는 그대로(import "@cherrie-labs/ui/headless", "@cherrie-labs/ui/react") 돌려 본다.
//
//   node tools/react/test-package.mjs
//
// 본다
//   1. node 로 @cherrie-labs/ui/headless 를 가져온다(React 없이). specs 가 명세 목록이고 start 가 함수다
//   2. React 18 · 19 로 @cherrie-labs/ui/react 의 Dialog 를 서버에서 그린다(renderToString). 클래스와 부위가 나온다
//   3. 부품마다 보이는 이름(displayName · name)이 내보낸 이름과 같다. 부위마다 이름 붙은 내보내기(DialogTrigger)가 있고 점 표기(Dialog.Trigger)와 같은 값이다
//   4. 서버 구성요소 환경: "use client" 규칙을 흉내 낸 적재 갈고리와 react-server 조건으로 @cherrie-labs/ui/react 를 가져온다. 문서 예가 쓰는 이름 붙은 내보내기가 클라이언트 참조로 온다
//   3-2. 부품별 진입점(@cherrie-labs/ui/react/<부품>)이 부품마다 있고 진입점 하나와 같은 값을 내보낸다
//   5. 부품 · 명세를 하나씩 가져온 앱을 esbuild 로 묶어 한도 표(bundle-budget.json)와 견준다. Dialog 묶음에 다른 부품이 딸려 오지 않는다
//   node tools/react/test-package.mjs --update-budget   한도 표를 지금 크기 + 5% 로 다시 쓴다
// 타입은 tools/types/check-consumer.mjs 가 본다. React 는 tools/react(19) · tools/react/r18(18)에 깐 것을 쓴다.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { pack, unpackInto, PKG } from '../types/lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORK = path.join(HERE, '.build', 'package');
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

// 1. @cherrie-labs/ui/headless (React 없는 폴더)
{
  const dir = consumer('headless', tgz, null);
  const r = runNode(dir, 'main.mjs', `
import { specs, start, dialog, createMachine } from "@cherrie-labs/ui/headless";
const names = specs.map(s => s.name);
console.log(JSON.stringify({ specs: Array.isArray(specs) ? specs.length : -1, start: typeof start, dialog: dialog.name, inSpecs: names.includes("dialog"), parts: Object.keys(dialog.parts).length, machine: typeof createMachine }));
`);
  if (!r.ok) fail(`@cherrie-labs/ui/headless 를 node 로 가져오지 못했다:\n${r.out}`);
  else {
    const got = JSON.parse(r.out);
    const ok = got.specs >= 60 && got.start === 'function' && got.dialog === 'dialog' && got.inSpecs && got.parts > 0 && got.machine === 'function';
    if (!ok) fail(`@cherrie-labs/ui/headless 가 내보낸 것이 기대와 다르다: ${r.out.trim()}`);
    else console.log(`통과  @cherrie-labs/ui/headless (node, React 없음): 명세 ${got.specs}개, start 는 함수`);
  }
}

// 2. @cherrie-labs/ui/react 의 Dialog 를 React 18 · 19 로 서버에서 그린다
for (const react of REACTS) {
  const dir = consumer(react.name.replace(/\W+/g, '').toLowerCase(), tgz, react.modules);
  const r = runNode(dir, 'main.mjs', `
import * as React from "react";
import { renderToString } from "react-dom/server";
import { Dialog, Button, CherrieRoot } from "@cherrie-labs/ui/react";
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
  if (!r.ok) { fail(`${react.name}: @cherrie-labs/ui/react 의 Dialog 를 그리지 못했다:\n${r.out}`); continue; }
  const { version, html } = JSON.parse(r.out);
  const want = ['<dialog', 'cherrie-dialog',  'cherrie-dialog__title', 'aria-haspopup="dialog"', '>제목<', '<svg', 'cherrie-btn--primary', '>저장<'];
  const missing = want.filter(w => !html.includes(w));
  if (!version.startsWith(react.name.slice(-2))) fail(`${react.name}: 깔린 React 가 ${version} 이다`);
  else if (missing.length) fail(`${react.name}(${version}): 그린 HTML 에 ${missing.join(', ')} 가 없다\n${html.slice(0, 600)}`);
  else console.log(`통과  @cherrie-labs/ui/react Dialog renderToString (React ${version}): ${html.length}자`);
}

// 3. 부품마다 name 이나 displayName 이 내보낸 이름과 같다(React 개발 도구와 오류 글에 보이는 이름)
{
  const r = runNode(path.join(WORK, 'react19'), 'names.mjs', `
import * as all from "@cherrie-labs/ui/react";
const bad = [];
let n = 0;
// 부위의 이름 붙은 내보내기(DialogTrigger)는 점 표기(Dialog.Trigger)와 같은 값이고, 보이는 이름은 점 표기 쪽이다
const dotted = new Map();
const unnamed = [];
for (const [c, v] of Object.entries(all)) {
  if (!/^[A-Z]/.test(c) || c === "CherrieRoot") continue;
  for (const [p, part] of Object.entries(v)) {
    if (!/^[A-Z]/.test(p) || p === "Headless") continue;
    if (all[c + p] === part) dotted.set(c + p, c + "." + p); else unnamed.push(c + "." + p);
  }
}
let parts = 0;
for (const [k, v] of Object.entries(all)) {
  if (!/^[A-Z]/.test(k) || k === "CherrieRoot") continue;
  const shown = v.displayName || v.name;
  if (dotted.has(k)) { parts++; if (shown !== dotted.get(k)) bad.push(k + " → " + shown); continue; }
  n++;
  if (shown !== k) bad.push(k + " → " + shown);
}
console.log(JSON.stringify({ n, parts, bad, unnamed }));
`);
  if (!r.ok) fail(`부품 이름을 읽지 못했다:\n${r.out}`);
  else {
    const { n, parts, bad, unnamed } = JSON.parse(r.out);
    if (n < 90) fail(`@cherrie-labs/ui/react 가 내보낸 부품이 ${n}개뿐이다`);
    else if (n > 120) fail(`부품으로 센 내보내기가 ${n}개다. 부위의 이름 붙은 내보내기가 부품으로 세어졌다`);
    else if (bad.length) fail(`보이는 이름(displayName · name)이 내보낸 이름과 다른 부품: ${bad.slice(0, 12).join(', ')}${bad.length > 12 ? ` 외 ${bad.length - 12}개` : ''}`);
    else if (unnamed.length) fail(`이름 붙은 내보내기(<부품><부위>)가 없는 부위: ${unnamed.slice(0, 12).join(', ')}${unnamed.length > 12 ? ` 외 ${unnamed.length - 12}개` : ''}`);
    else console.log(`통과  부품 ${n}개의 보이는 이름이 내보낸 이름과 같고, 부위 ${parts}개가 모두 이름 붙은 내보내기(<부품><부위>)로도 나온다`);
  }
}

// 3-2. 부품별 진입점(@cherrie-labs/ui/react/<부품>): 부품마다 하나씩 있고, 내보내는 값이 진입점 하나(@cherrie-labs/ui/react)의 것과 같다
{
  const r = runNode(path.join(WORK, 'react19'), 'part-entries.mjs', `
import fs from "node:fs";
import * as all from "@cherrie-labs/ui/react";
const dir = "node_modules/@cherrie-labs/ui/dist/react/entry";
const files = fs.readdirSync(dir).filter(f => f.endsWith(".js")).map(f => f.replace(/\\.js$/, "")).sort();
const seen = new Set();
const bad = [];
for (const f of files) {
  const m = await import("@cherrie-labs/ui/react/" + f);
  for (const [k, v] of Object.entries(m)) { seen.add(k); if (all[k] !== v) bad.push(f + ": " + k); }
  if (!fs.existsSync(dir + "/" + f + ".d.ts")) bad.push(f + ": 선언 없음");
  if (f !== f.toLowerCase()) bad.push(f + ": 소문자·하이픈 꼴이 아니다");
}
const missing = Object.keys(all).filter(k => /^[A-Z]/.test(k) && k !== "CherrieRoot" && !seen.has(k));
console.log(JSON.stringify({ n: files.length, names: seen.size, bad, missing }));
`);
  if (!r.ok) fail(`부품별 진입점을 가져오지 못했다:\n${r.out.split('\n').slice(0, 12).join('\n')}`);
  else {
    const { n, names, bad, missing } = JSON.parse(r.out);
    if (bad.length) fail(`부품별 진입점이 진입점 하나와 다르다: ${bad.slice(0, 12).join(', ')}`);
    else if (missing.length) fail(`부품별 진입점 어디에도 없는 이름: ${missing.slice(0, 12).join(', ')}`);
    else console.log(`통과  부품별 진입점 ${n}개가 이름 ${names}개를 진입점 하나와 같은 값으로 내보낸다`);
  }
}

// 4. 서버 구성요소 환경(React Server Components): "use client" 를 단 모듈은 서버에서 돌지 않고 참조로 바뀐다.
//    그 규칙을 흉내 낸 적재 갈고리(rsc-hooks.mjs)와 react-server 조건으로 @cherrie-labs/ui/react 를 가져온다.
//    표지가 빠진 모듈이 react 의 클라이언트 전용 API 를 쓰면 여기서 그대로 돌아 실패한다
{
  const dir = path.join(WORK, 'react19');
  const cherrie = path.join(dir, 'node_modules', PKG.name, 'dist');
  // 정적 검사: react · react-dom 을 가져오는 모듈은 첫 문장이 "use client" 다
  const unmarked = [];
  let marked = 0;
  for (const f of fs.readdirSync(cherrie, { recursive: true })) {
    if (!String(f).endsWith('.js')) continue;
    const text = fs.readFileSync(path.join(cherrie, String(f)), 'utf8');
    const first = text.replace(/^\s*(\/\*[\s\S]*?\*\/\s*)*/, '');
    const isClient = /^["']use client["'];?/.test(first);
    if (isClient) marked++;
    if (!isClient && /from\s*["']react(-dom)?(\/[^"']*)?["']/.test(text)) unmarked.push(String(f));
  }
  if (unmarked.length) fail(`react 를 가져오는데 "use client" 가 없는 모듈: ${unmarked.slice(0, 8).join(', ')}`);
  if (!marked) fail('"use client" 를 단 모듈이 하나도 없다');
  fs.writeFileSync(path.join(dir, 'rsc-hooks.mjs'), `
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const names = text => [
  ...[...text.matchAll(/^export\\s+(?:const|let|function|class)\\s+(\\w+)/gm)].map(m => m[1]),
  ...[...text.matchAll(/^export\\s*\\{([^}]*)\\}\\s*(?:from\\s*["'][^"']+["'])?\\s*;?\\s*$/gm)].flatMap(m => m[1].split(",").map(x => x.trim().split(/\\s+as\\s+/).pop()).filter(Boolean))
];
export async function load(url, context, next) {
  if (url.startsWith("file:") && url.includes("/node_modules/@cherrie-labs/ui/") && url.endsWith(".js")) {
    const text = fs.readFileSync(fileURLToPath(url), "utf8");
    if (/^["']use client["'];?/.test(text.replace(/^\\s*(\\/\\*[\\s\\S]*?\\*\\/\\s*)*/, ""))) {
      if (/^export\\s*\\*/m.test(text)) throw new Error(url + ': "use client" 모듈은 export * 를 쓸 수 없다');
      const source = names(text).map(n => "export const " + n + " = { $$typeof: Symbol.for('react.client.reference'), $$id: " + JSON.stringify(url + "#" + n) + " };").join("\\n");
      return { format: "module", shortCircuit: true, source };
    }
  }
  return next(url, context);
}
`);
  fs.writeFileSync(path.join(dir, 'rsc-register.mjs'), 'import { register } from "node:module";\nregister("./rsc-hooks.mjs", import.meta.url);\n');
  const r = (() => {
    fs.writeFileSync(path.join(dir, 'rsc.mjs'), `
const m = await import("@cherrie-labs/ui/react");
const ref = Symbol.for("react.client.reference");
const names = Object.keys(m).filter(k => /^[A-Z]/.test(k));
// 서버 구성요소 파일은 클라이언트 참조의 속성(점 표기)을 읽지 못한다. 부위는 이름 붙은 내보내기로 가져온다(문서 「서버 구성요소에서 쓰기」의 예가 쓰는 이름)
const used = ["Dialog", "DialogTrigger", "DialogOverlay", "DialogContent", "DialogHeader", "DialogTitle", "DialogCloseIcon", "DialogBody", "DialogFooter", "DialogCancel", "Button"];
// 진입점도 클라이언트 모듈이다(webpack 이 서버 구성요소가 쓴 이름만 브라우저 묶음에 담는다). 서버에서 부르는 순수 함수는 "use client" 없는 진입점에서 온다
const pure = await import("@cherrie-labs/ui/code-lines");
const entryClient = typeof m.codeLines !== "function" && m.codeLines.$$typeof === ref;
// 부품별 진입점도 클라이언트 모듈이고 이름 붙은 내보내기가 클라이언트 참조다
const part = await import("@cherrie-labs/ui/react/dialog");
const partOk = ["Dialog", "DialogTrigger", "DialogCancel"].every(k => part[k] && part[k].$$typeof === ref) && (await import("@cherrie-labs/ui/react/button")).Button.$$typeof === ref;
const pureOk = typeof pure.codeLines === "function" && pure.codeLines({ source: "a\\nb" }).lines.length === 2 && pure.langName("js") === "JavaScript";
console.log(JSON.stringify({ n: names.length, real: names.filter(k => m[k].$$typeof !== ref), lost: used.filter(k => !m[k] || m[k].$$typeof !== ref), dot: m.Dialog.Trigger === undefined, entryClient, pureOk, partOk }));
`);
    try {
      return { ok: true, out: execFileSync(process.execPath, ['--conditions=react-server', '--import', './rsc-register.mjs', 'rsc.mjs'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
    } catch (e) {
      return { ok: false, out: `${e.stdout || ''}${e.stderr || ''}` };
    }
  })();
  if (!r.ok) fail(`서버 구성요소 환경(react-server 조건)에서 @cherrie-labs/ui/react 를 가져오지 못했다:\n${r.out.split('\n').slice(0, 12).join('\n')}`);
  else {
    const { n, real, lost, dot, entryClient, pureOk, partOk } = JSON.parse(r.out);
    if (real.length) fail(`서버에서 그대로 돈 부품(클라이언트 참조가 아니다): ${real.join(', ')}`);
    else if (lost.length) fail(`서버 구성요소가 가져올 이름 붙은 내보내기가 없다: ${lost.join(', ')}`);
    else if (!entryClient) fail('진입점 dist/react/index.js 가 클라이언트 모듈이 아니다("use client" 가 없으면 webpack 이 서버 구성요소가 가져온 부품 하나에 부품 전부를 딸려 넣는다)');
    else if (!partOk) fail('부품별 진입점(@cherrie-labs/ui/react/dialog · button)의 이름 붙은 내보내기가 클라이언트 참조가 아니다');
    else if (!pureOk) fail('서버에서 @cherrie-labs/ui/code-lines 의 codeLines·langName 을 부를 수 없다');
    else if (!dot) fail('시험 갈고리가 클라이언트 참조의 점 표기를 막지 않는다(서버 구성요소 환경을 흉내 내지 못했다)');
    else console.log(`통과  서버 구성요소 환경: @cherrie-labs/ui/react 를 가져오고 부품 ${n}개가 클라이언트 참조다("use client" 모듈 ${marked}개)`);
  }
}

// 5. 하나만 가져온 앱의 묶음: 부품(@cherrie-labs/ui/react)과 명세(@cherrie-labs/ui/headless)를 하나씩 esbuild 로 묶어 한도 표(bundle-budget.json)와 견준다.
//    한도는 잰 값에 여유 5% 다. 표에 없는 이름은 실패다(새 부품은 --update-budget 으로 더한다)
{
  const esbuild = createRequire(path.join(HERE, 'package.json'))('esbuild');
  const dir = path.join(WORK, 'react19');
  const BUDGET_FILE = path.join(HERE, 'bundle-budget.json');
  const budget = JSON.parse(fs.readFileSync(BUDGET_FILE, 'utf8'));
  const bundle = (from, name) => {
    const entry = path.join(dir, 'app.mjs');
    fs.writeFileSync(entry, `import { ${name} } from ${JSON.stringify(from)};\nglobalThis.app = ${name};\n`);
    const res = esbuild.buildSync({ entryPoints: [entry], bundle: true, minify: true, format: 'esm', write: false, metafile: true, external: ['react', 'react-dom'], logLevel: 'silent' });
    const code = res.outputFiles[0].text;
    // 묶음에 실제로 남은 모듈(읽기만 하고 털어 낸 모듈은 뺀다)
    const kept = Object.values(res.metafile.outputs)[0].inputs;
    return { code, bytes: Buffer.byteLength(code), kept, inputs: Object.keys(kept).filter(f => kept[f].bytesInOutput > 0) };
  };
  const names = {
    react: fs.readdirSync(path.join(dir, 'node_modules/@cherrie-labs/ui/dist/react')).filter(f => /^[A-Z]\w*\.js$/.test(f)).map(f => f.replace(/\.js$/, '')).sort(),
    headless: JSON.parse(runNode(dir, 'specs.mjs', 'import * as m from "@cherrie-labs/ui/headless";\nconsole.log(JSON.stringify(Object.keys(m).filter(k => m[k] && m[k].parts && m[k].create).sort()));\n').out)
  };
  const sizes = { react: {}, headless: {} };
  for (const kind of ['react', 'headless']) for (const n of names[kind]) sizes[kind][n] = bundle(`${PKG.name}/${kind}`, n).bytes;

  if (process.argv.includes('--update-budget')) {
    const next = { '//': budget['//'], ...Object.fromEntries(Object.entries(sizes).map(([kind, m]) => [kind, Object.fromEntries(Object.entries(m).map(([n, b]) => [n, Math.ceil(b * 1.05 / 100) * 100]))])) };
    fs.writeFileSync(BUDGET_FILE, JSON.stringify(next, null, 2) + '\n');
    console.log(`한도 표를 다시 썼다: 부품 ${names.react.length}개, 명세 ${names.headless.length}개`);
  } else {
    for (const kind of ['react', 'headless']) {
      const over = [];
      for (const n of names[kind]) {
        const limit = budget[kind]?.[n];
        if (limit === undefined) over.push(`${n}: 한도 표에 없다(${sizes[kind][n]}B)`);
        else if (sizes[kind][n] > limit) over.push(`${n}: ${sizes[kind][n]}B > 한도 ${limit}B`);
      }
      const gone = Object.keys(budget[kind] ?? {}).filter(n => !names[kind].includes(n));
      if (gone.length) over.push(`한도 표에만 있는 이름: ${gone.join(', ')}`);
      const top = Object.entries(sizes[kind]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, b]) => `${n} ${(b / 1024).toFixed(1)}KB`).join(', ');
      if (over.length) fail(`${PKG.name}/${kind} 하나만 가져온 묶음이 한도를 넘었다. 까닭을 본 뒤 node tools/react/test-package.mjs --update-budget:\n  ${over.join('\n  ')}`);
      else console.log(`통과  ${PKG.name}/${kind} 하나씩 묶은 ${names[kind].length}개가 한도 안이다(가장 큰 것: ${top})`);
    }
  }

  // 부품별 진입점으로 가져온 묶음도 같은 한도 안이다(진입점 하나로 가져온 것과 같은 모듈을 담는다)
  {
    const entryDir = path.join(dir, 'node_modules', PKG.name, 'dist/react/entry');
    const over = [];
    let count = 0;
    for (const f of fs.readdirSync(entryDir).filter(x => x.endsWith('.js')).sort()) {
      const n = (/from "\.\.\/(\w+)\.js"/.exec(fs.readFileSync(path.join(entryDir, f), 'utf8')) || [])[1];
      const limit = budget.react?.[n];
      const bytes = bundle(`${PKG.name}/react/${f.replace(/\.js$/, '')}`, n).bytes;
      count++;
      if (limit !== undefined && bytes > limit) over.push(`${f}: ${bytes}B > 한도 ${limit}B`);
    }
    if (count !== names.react.length) fail(`부품별 진입점이 ${count}개다(부품 ${names.react.length}개)`);
    else if (over.length && !process.argv.includes('--update-budget')) fail(`부품별 진입점으로 가져온 묶음이 한도를 넘었다:\n  ${over.join('\n  ')}`);
    else console.log(`통과  부품별 진입점 ${count}개로 하나씩 묶은 것이 한도 안이다`);
  }

  // Dialog 하나만 가져온 앱: 다른 부품의 디자인 클래스와 모듈이 딸려 오지 않는다(코어 명세끼리는 서로 가져올 수 있어 디자인 층으로 본다)
  const d = bundle('@cherrie-labs/ui/react', 'Dialog');
  const gzip = zlib.gzipSync(d.code, { level: 9 }).length;
  const leaked = ['cherrie-datatable', 'cherrie-select__', 'cherrie-calendar', 'cherrie-chat'].filter(c => d.code.includes(c));
  const stray = d.inputs.filter(f => /dist\/react\/(?!Dialog\.js|shared\.js)[A-Z]/.test(f) || /dist\/design\/classes\/(?!dialog\.js)/.test(f));
  console.log(`Dialog 하나만 가져온 앱: ${(d.bytes / 1024).toFixed(1)} KB(gzip ${(gzip / 1024).toFixed(1)} KB), 모듈 ${d.inputs.length}개`);
  if (leaked.length) fail(`Dialog 묶음에 다른 부품의 클래스가 있다: ${leaked.join(', ')}`);
  if (stray.length) fail(`Dialog 묶음에 다른 부품의 모듈이 있다: ${stray.slice(0, 8).join(', ')}`);
  // 명세 하나만 가져온 앱: 다른 명세가 딸려 오지 않는다
  const s = bundle('@cherrie-labs/ui/headless', 'tooltip');
  const others = s.inputs.filter(f => /dist\/headless\/core\/(dialog|datatable|select|calendar)\.js$/.test(f));
  console.log(`tooltip 명세 하나만 가져온 앱: ${(s.bytes / 1024).toFixed(1)} KB, 모듈 ${s.inputs.length}개`);
  if (others.length) fail(`명세 하나만 가져온 묶음에 다른 명세가 있다: ${others.join(', ')}`);
  if (process.argv.includes('--inputs')) for (const f of d.inputs) console.log(`  ${d.kept[f].bytesInOutput}\t${f.split(`node_modules/${PKG.name}/`).pop()}`);
}

fs.rmSync(path.dirname(tgz), { recursive: true, force: true });
if (failures.length) { console.error(`꾸러미 실행 시험: 실패 ${failures.length}`); process.exit(1); }
console.log('꾸러미 실행 시험 통과');
