// 문서의 React 예가 서버 구성요소를 쓰는 프레임워크(Next.js App Router)에 그대로 넣어도 되는 꼴인지 본다. 브라우저 없이 돈다.
//   node tools/react/check-doc-use-client.mjs
// 대상: README.md · USING.md · docs/*.md · components/*/README.md 의 jsx·tsx 코드 블록 가운데
//       꾸러미의 react 진입점에서 부품을 가져와 점 표기 부위(<Dialog.Trigger>)를 쓰는 블록.
// 규칙 1. 그 블록의 첫 줄은 "use client"; 다. 서버 구성요소 파일에서는 클라이언트 모듈의 속성(점 표기)을 읽을 수 없어
//         빌드가 「Element type is invalid … got: undefined」로 실패한다.
//         파일 전체가 아닌 조각이면 블록 바로 위에 <!-- doc-example-fragment --> 를 달아 조각임을 밝힌다
//         (그 조각을 넣을 파일에 "use client" 가 필요하다는 안내는 글이 맡는다).
// 규칙 2. 블록이 쓰는 <부품.부위> 가 생성 부품의 공개 선언(src/react/<부품>.d.ts)에 있다(문서가 없는 부위를 적지 않는다).
// 규칙 3. 예를 뽑아 그리는 문서(doc-examples.mjs 의 EXAMPLES)만 바뀐 PR 도 브라우저 시험을 돈다(tools/ci/needs-browser.sh 가 건너뛰지 않는다).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { EXAMPLES, PACKAGE_NAMES } from './doc-examples.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const FRAGMENT = /<!--\s*doc-example-fragment\s*-->/;

/** 대상 문서 파일(저장소 루트 기준) */
export async function docFiles() {
  const out = ['README.md', 'USING.md'];
  for (const f of (await fs.readdir(path.join(root, 'docs'))).sort()) if (f.endsWith('.md')) out.push(`docs/${f}`);
  for (const d of (await fs.readdir(path.join(root, 'components'), { withFileTypes: true })).filter(e => e.isDirectory()).map(e => e.name).sort()) {
    if (await fs.stat(path.join(root, 'components', d, 'README.md')).catch(() => null)) out.push(`components/${d}/README.md`);
  }
  return out;
}

/**
 * jsx·tsx 코드 블록과 그 바로 위의 표지 줄들(빈 줄·HTML 주석만 거슬러 읽는다)
 * @param {string} md @returns {Array<{ line: number, code: string, marks: string }>}
 */
export function codeBlocks(md) {
  const lines = md.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const open = /^(\s*)(`{3,})\s*(jsx|tsx)\s*$/.exec(lines[i]);
    if (!open) continue;
    const [, indent, fence] = open;
    const marks = [];
    for (let k = i - 1; k >= 0 && (/^\s*$/.test(lines[k]) || /^\s*<!--.*-->\s*$/.test(lines[k])); k--) marks.push(lines[k]);
    const body = [];
    let j = i + 1;
    for (; j < lines.length && lines[j].trim() !== fence; j++) body.push(lines[j].startsWith(indent) ? lines[j].slice(indent.length) : lines[j].trimStart());
    out.push({ line: i + 1, code: body.join('\n'), marks: marks.join('\n') });
    i = j;
  }
  return out;
}

/** 블록이 react 진입점에서 가져온 이름(type 가져오기는 뺀다) @param {string} code */
export function reactImports(code) {
  const names = new Set();
  const from = PACKAGE_NAMES.map(n => n.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|');
  const re = new RegExp(`import\\s*\\{([^}]*)\\}\\s*from\\s*["'](?:${from})/react["']`, 'g');
  for (const m of code.matchAll(re)) {
    m[1].split(',').map(s => s.trim()).filter(s => s && !s.startsWith('type ')).forEach(s => names.add(s.split(/\s+as\s+/).pop()));
  }
  return names;
}

/** 블록이 쓰는 점 표기 부위: [부품, 부위] @param {string} code */
export const dotParts = code => [...code.matchAll(/<([A-Z]\w*)\.([A-Z]\w*)/g)].map(m => [m[1], m[2]]);

/** 생성 부품의 공개 선언에 있는 부위 이름. 선언 파일이 없으면 null @param {string} component */
async function declared(component) {
  const dts = await fs.readFile(path.join(root, 'src/react', `${component}.d.ts`), 'utf8').catch(() => null);
  return dts === null ? null : new Set([...dts.matchAll(/^\s{2}([A-Z]\w*)\s*:/gm)].map(m => m[1]));
}

/** @returns {Promise<{ checked: number, problems: string[] }>} */
export async function check() {
  const problems = [];
  let checked = 0;
  for (const file of await docFiles()) {
    const md = await fs.readFile(path.join(root, file), 'utf8');
    for (const b of codeBlocks(md)) {
      const imported = reactImports(b.code);
      const used = dotParts(b.code).filter(([c]) => imported.has(c));
      if (!used.length) continue;
      checked++;
      const first = b.code.split('\n').find(l => l.trim() !== '') || '';
      if (!/^\s*["']use client["'];?\s*$/.test(first) && !FRAGMENT.test(b.marks)) {
        problems.push(`${file}:${b.line}: 점 표기 부위(<${used[0].join('.')}>)를 쓰는 예의 첫 줄이 "use client"; 가 아니다. 조각이면 블록 위에 <!-- doc-example-fragment --> 를 단다`);
      }
      for (const [c, p] of new Map(used.map(u => [u.join('.'), u])).values()) {
        const parts = await declared(c);
        if (parts === null) problems.push(`${file}:${b.line}: <${c}.${p}>: 부품 ${c} 의 선언(src/react/${c}.d.ts)이 없다`);
        else if (!parts.has(p)) problems.push(`${file}:${b.line}: <${c}.${p}>: 부품 ${c} 에 없는 부위다(있는 부위: ${[...parts].filter(n => n !== 'Headless').join(', ')})`);
      }
    }
  }
  return { checked, problems };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  // 양성 대조: 규칙이 실제로 잡는지 지어낸 문서로 먼저 본다
  const bad = codeBlocks('글\n\n```jsx\nimport { Dialog } from "@cherrie-labs/ui/react";\n<Dialog><Dialog.Trigger>열기</Dialog.Trigger></Dialog>\n```\n')[0];
  const ok = codeBlocks('<!-- doc-example-fragment -->\n```jsx\nimport { Dialog } from "@cherrie-labs/ui/react";\n<Dialog.Trigger />\n```\n')[0];
  if (!(reactImports(bad.code).has('Dialog') && dotParts(bad.code).length === 1 && !FRAGMENT.test(bad.marks) && FRAGMENT.test(ok.marks))) {
    console.log('FAIL: 양성 대조(지어낸 블록에서 가져오기·점 표기·표지를 읽지 못했다)');
    process.exit(1);
  }
  const { checked, problems } = await check();
  for (const { name, file } of EXAMPLES) {
    const got = execFileSync('sh', [path.join(root, 'tools/ci/needs-browser.sh')], { input: `${file}\n`, encoding: 'utf8' }).trim();
    if (got !== 'heavy=true') problems.push(`${file}: 예 ${name} 을 뽑는 문서인데 tools/ci/needs-browser.sh 가 브라우저 시험을 건너뛴다(${got})`);
  }
  problems.forEach(p => console.log(`  ✗ ${p}`));
  console.log(`${problems.length ? 'FAIL' : 'PASS'}: 문서의 React 예 ${checked}개 — "use client" 안내와 부위 이름`);
  if (problems.length) process.exitCode = 1;
}
