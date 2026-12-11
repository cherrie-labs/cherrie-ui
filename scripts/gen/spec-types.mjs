// 코어 명세의 타입 전용 정보(명령형 API·사건 표·부위 표·옵션 표·제어 값 표)를 공개 선언으로 옮긴다.
//   node scripts/gen/build.mjs 가 부른다.
// 원천
//   명령형 API·사건 표: 코어 모듈(src/headless/core/<모듈>.js)의 JSDoc typedef <부품>Api·<부품>Events 와
//                      그 모듈의 명세 타입 주석 ComponentSpec<<부품>Api, <부품>Events>
//   부위 표·옵션 표·제어 값 표: 실행 값(spec.parts 의 tag, spec.options, spec.controls)
// 만드는 것
//   src/headless/core/spec-types.d.ts   명세마다 <이름>Spec 타입 하나와 그것이 쓰는 Api·Events 타입
//   src/headless/core/index.d.ts        표지 사이의 명세 선언 줄(export declare const dialog: DialogSpec;)
// 옮긴 typedef 가 구현과 같은 타입인지는 tools/types/check-dts.mjs 가 구현에서 뽑은 선언과 견준다.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, optionType } from './model.mjs';

const CORE = path.join(root, 'src/headless/core');
export const SPEC_BEGIN = '/* 생성 시작: 명세 선언 — 고치지 않는다. 원천: 코어 모듈의 JSDoc 과 실행 값 + scripts/gen/spec-types.mjs. 다시 만들기: node scripts/gen/build.mjs */';
export const SPEC_END = '/* 생성 끝: 명세 선언 */';

const q = s => JSON.stringify(s);
const key = s => (/^[A-Za-z_$][\w$]*$/.test(s) ? s : q(s));
const upper = s => `${s[0].toUpperCase()}${s.slice(1)}`;

/** 제어 값이 알리는 값의 타입(ControlSpec.type). 알리는 값이 없음일 수 있으면(nullable) null 을 더한다 */
export const controlType = c => {
  const t = c.type === 'boolean' ? 'boolean' : c.type === 'string' ? 'string' : c.type === 'number' ? 'number' : c.type === 'string[]' ? 'readonly string[]' : 'unknown';
  return c.nullable ? `${t} | null` : t;
};

/** 부위의 기본 태그. 연결 층(src/headless/react/index.js 의 부위 컴포넌트)이 고르는 순서와 같다 */
const partTag = ps => ps.tag || (ps.generate && ps.generate.tag) || 'div';

/**
 * 모듈 글에서 JSDoc typedef 를 읽는다: { 이름: 타입 글 }. 여러 줄 typedef 의 줄 머리 별표는 걷는다
 * @param {string} text
 * @returns {Record<string, string>}
 */
export function typedefs(text) {
  /** @type {Record<string, string>} */
  const out = {};
  const re = /@typedef\s*\{/g;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    let depth = 1;
    let i = re.lastIndex;
    for (; i < text.length && depth; i++) {
      if (text[i] === '{') depth++;
      else if (text[i] === '}') depth--;
    }
    const name = /^\s*([A-Za-z_$][\w$]*)/.exec(text.slice(i));
    if (!name) continue;
    out[name[1]] = text.slice(re.lastIndex, i - 1).replace(/\n[ \t]*\* ?/g, '\n').trim();
  }
  return out;
}

/** typedef 글을 선언 파일에 맞게: 계약은 ./contract.js 로, 다른 코어 모듈의 타입은 이 파일 안의 같은 이름으로 */
function rewrite(type, need) {
  return type
    .replace(/import\("\.\/contract(?:\.js)?"\)/g, 'import("./contract.js")')
    .replace(/import\("\.\/(?!contract\.js")[\w-]+\.js"\)\.([A-Za-z_$][\w$]*)/g, (_, name) => { need.add(name); return name; });
}

/** @returns {Promise<{ dts: string, lines: string[], specs: { name: string, type: string }[] }>} */
export async function specTypes() {
  const index = await import(pathToFileURL(path.join(CORE, 'index.js')).href);
  const files = (await fs.readdir(CORE)).filter(f => f.endsWith('.js') && f !== 'index.js').sort();
  /** 명세 값 → { api, events } (그 모듈의 주석에서) */
  const owner = new Map();
  /** @type {Record<string, string>} 모든 코어 모듈의 Api·Events typedef */
  const defs = {};
  for (const f of files) {
    const text = await fs.readFile(path.join(CORE, f), 'utf8');
    const mod = await import(pathToFileURL(path.join(CORE, f)).href);
    const specs = Object.values(mod).filter(v => v && typeof v === 'object' && v.parts && typeof v.create === 'function');
    for (const [name, type] of Object.entries(typedefs(text))) {
      if (!/(Api|Events)$/.test(name)) continue;
      if (defs[name] !== undefined && defs[name] !== type) throw new Error(`typedef ${name} 이 코어 모듈 둘에 다르게 있다(${f})`);
      defs[name] = type;
    }
    if (!specs.length) continue;
    const marks = [...new Set([...text.matchAll(/ComponentSpec<\s*([^,<>]+?)\s*,\s*([^,<>]+?)\s*>/g)].map(m => `${m[1]}\n${m[2]}`))];
    if (marks.length !== 1) throw new Error(`src/headless/core/${f}: 명세 타입 주석 ComponentSpec<<부품>Api, <부품>Events> 이 하나여야 한다(지금 ${marks.length}개). 명세마다 API·사건이 다르면 모듈을 나눈다`);
    const [api, events] = marks[0].split('\n');
    specs.forEach(s => owner.set(s, { api, events, file: f }));
  }

  /** @type {Set<string>} */
  const need = new Set();
  /** @type {Map<unknown, string>} 명세 값 → 타입 이름(처음 내보낸 이름에서) */
  const typeName = new Map();
  const blocks = [];
  const lines = [];
  const specs = [];
  for (const [name, spec] of Object.entries(index)) {
    if (!spec || typeof spec !== 'object' || !spec.parts || typeof spec.create !== 'function') continue;
    if (!typeName.has(spec)) {
      const own = owner.get(spec);
      if (!own) throw new Error(`명세 ${name} 의 정의 모듈을 찾지 못했다`);
      const T = `${upper(name)}Spec`;
      typeName.set(spec, T);
      const api = rewrite(own.api, need);
      const events = rewrite(own.events, need);
      const parts = Object.entries(spec.parts).map(([n, ps]) => `${key(n)}: ${q(partTag(ps))}`).join('; ');
      const options = Object.entries(spec.options || {}).filter(([, rs]) => !rs.internal).map(([n, rs]) => `${key(n)}: ${optionType(rs)}`).join('; ');
      const controls = Object.entries(spec.controls || {}).map(([n, c]) => `${key(n)}: ${controlType(c)}`).join('; ');
      blocks.push(`/** ${spec.name} (src/headless/core/${own.file}) */\nexport type ${T} = ComponentSpec<\n  ${api},\n  ${events},\n  { ${parts} },\n  { ${options} },\n  { ${controls} }\n>;`);
    }
    lines.push(`export declare const ${name}: ${typeName.get(spec)};`);
    specs.push({ name, type: typeName.get(spec) });
  }
  // 명세가 쓰는 typedef 와 그 typedef 가 가리키는 typedef 를 닫힐 때까지 모은다
  const emitted = new Map();
  const add = name => {
    if (emitted.has(name) || !/^[A-Z]/.test(name) || defs[name] === undefined) return;
    emitted.set(name, '');
    emitted.set(name, rewrite(defs[name], need));
    [...need].forEach(add);
  };
  for (const own of new Set(owner.values())) [own.api, own.events].forEach(t => (t.match(/\b[A-Z]\w*(?:Api|Events)\b/g) || []).forEach(add));
  [...need].forEach(add);
  const types = [...emitted].sort(([a], [b]) => (a < b ? -1 : 1)).map(([name, type]) => `export type ${name} = ${type};`);
  const dts = `/* 생성물 — 고치지 않는다. 원천: src/headless/core/*.js 의 JSDoc(<부품>Api·<부품>Events)과 명세의 실행 값 + scripts/gen/spec-types.mjs. 다시 만들기: node scripts/gen/build.mjs */
/* 코어 명세의 타입. <이름>Spec 하나가 명령형 API, 사건 표(사건 이름 → detail), 부위 표(부위 이름 → 기본 태그), 옵션 표, 제어 값 표를 싣는다 */
import type { ComponentSpec } from "./contract.js";

${types.join('\n\n')}

${blocks.join('\n\n')}
`;
  return { dts, lines, specs };
}

/** index.d.ts 의 표지 사이를 명세 선언 줄로 바꾼 글 */
export function withSpecLines(text, lines) {
  const a = text.indexOf(SPEC_BEGIN);
  const b = text.indexOf(SPEC_END);
  if (a < 0 || b < a) throw new Error('src/headless/core/index.d.ts 에 명세 선언 표지(생성 시작·생성 끝)가 없다');
  return `${text.slice(0, a)}${SPEC_BEGIN}\n${lines.join('\n')}\n${text.slice(b)}`;
}

/** @param {Awaited<ReturnType<typeof specTypes>>} [made] 이미 만든 것 @returns {Promise<Record<string, string>>} { 경로: 내용 } */
export async function files(made) {
  const { dts, lines, specs } = made || await specTypes();
  const indexPath = 'src/headless/core/index.d.ts';
  const index = await fs.readFile(path.join(root, indexPath), 'utf8');
  const names = [...new Set(specs.map(s => s.type))];
  const head = [`import type { ${names.join(', ')} } from "./spec-types.js";`, 'export type * from "./spec-types.js";'];
  return { 'src/headless/core/spec-types.d.ts': dts, [indexPath]: withSpecLines(index, [...head, ...lines]) };
}
