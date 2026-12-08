// 에이전트용 짝 문서(examples/sample-site/system/agents/**/*.md)와 llms.txt · 쪽 <head> 의 짝 문서 링크 · 쪽 머리 「에이전트용 문서」를 시험한다.
//   node tools/capture/test-agent-docs.mjs
// 사람은 문서 사이트 쪽 주소를 에이전트에게 주고, 에이전트는 주소 규칙(루트 AGENTS.md 의 표)으로 짝 문서 주소를 구해 연다.
// 규칙과 파일이 어긋나면 에이전트가 없는 파일을 열거나 다른 부품의 문서를 읽는다. 본다:
// - 짝 문서 수 = 문서 사이트 쪽 수(탐색의 쪽 + 컴포넌트 상세 + 템플릿 상세 + 샘플 사이트 설명). 남는 파일도 모자란 파일도 없다.
// - 쪽마다 주소 규칙(아래 pairOf, agents.py 와 따로 쓴 것)으로 구한 짝 문서가 있다.
// - 짝 문서 · llms.txt · AGENTS.md · SKILL.md 의 공개 주소(https://yjun1806.github.io/armatura/…) 링크가 모두 저장소의 실제 파일을 가리킨다. 짝 문서끼리는 절대 주소다(상대 링크 0).
// - 쪽 HTML <head> 의 rel="alternate" type="text/markdown" 링크가 그 쪽의 짝 문서이고, file:// 로 연 쪽 머리의 「에이전트용 문서」가 실제 파일로 간다.
// - 양성·음성: 링크 검사가 없는 파일을 잡고, 주소 규칙이 템플릿 이름의 「Template」을 뗀다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SYS = 'examples/sample-site/system';
const site = path.join(root, SYS);
const PUBLIC = 'https://yjun1806.github.io/armatura/';
let checks = 0;

const ctx = { window: {} };
vm.runInNewContext(await fs.readFile(path.join(site, 'assets/data.js'), 'utf8'), ctx);
const data = ctx.window.SystemData;

// 주소 규칙(AGENTS.md 표): 문서 사이트 쪽 주소(system 기준) → 짝 문서(system 기준)
function pairOf(url) {
  const u = new URL(url, 'https://x/' + SYS + '/');
  const file = u.pathname.split('/').pop() || 'index.html';
  const name = u.searchParams.get('name'), siteDir = u.searchParams.get('site');
  if (file === 'component.html' && name) return name.startsWith('Template') && name.length > 8 ? `agents/templates/${name.slice(8)}.md` : `agents/components/${name}.md`;
  if (file === 'samples.html' && siteDir) return `agents/samples/${siteDir}.md`;
  const stem = file.replace(/\.html$/, '');
  return stem.startsWith('foundations-') ? `agents/foundations/${stem.slice(12)}.md` : `agents/${stem}.md`;
}
assert.equal(pairOf('component.html?name=TemplateCalendar#s-a11y'), 'agents/templates/Calendar.md', '규칙: 템플릿은 Template 을 뗀다');
assert.equal(pairOf('component.html?name=Calendar'), 'agents/components/Calendar.md', '규칙: 같은 이름 부품은 components');
assert.equal(pairOf('foundations-color.html'), 'agents/foundations/color.md');
assert.equal(pairOf(''), 'agents/index.md', '규칙: 사이트 첫 주소(system/)는 개요');
checks += 4;

// 문서 사이트 쪽 전부
const pages = [];
for (const g of data.nav.groups) for (const i of g.items) if (i.exists) pages.push(i.href);
for (const c of data.components) pages.push(`component.html?name=${c.name}`);
for (const t of data.templates) pages.push(`component.html?name=${t.name}`);
for (const s of data.samples) pages.push(`samples.html?site=${s.dir}`);

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else if (e.name.endsWith('.md')) out.push(path.relative(site, p).split(path.sep).join('/'));
  }
  return out.sort();
}
const files = await walk(path.join(site, 'agents'));
const expected = pages.map(pairOf).sort();
assert.equal(files.length, pages.length, `짝 문서 ${files.length}개 = 쪽 ${pages.length}개`);
assert.deepEqual(files, expected, '쪽마다 주소 규칙의 짝 문서가 있고 남는 파일이 없다');
checks += 2;

// 공개 주소 → 저장소 파일. 자리 글(<이름>·<id>)이 든 주소는 규칙 설명이라 넘긴다
function repoPath(url) {
  const rel = decodeURIComponent(url.slice(PUBLIC.length).split(/[?#]/)[0]);
  return path.join(root, rel);
}
const URL_RE = /https:\/\/yjun1806\.github\.io\/armatura\/[^\s)"'`<>|,]*/g;
// 주소 바로 뒤에 한글 조사가 붙으면(「…md를」) 에이전트가 조사까지 주소로 읽는다. 글 속 주소는 <…>·[…](…)·띄어쓰기로 끊는다
const GLUED = /https:\/\/yjun1806\.github\.io\/armatura\/[^\s)"'`<>|,]*[가-힣]/g;
function brokenLinks(text) {
  const bad = [];
  for (const m of text.matchAll(URL_RE)) {
    let u = m[0].replace(/[.。*]+$/, '');
    if (/[<>…]|%3C/.test(u) || u.includes('<')) continue;
    const p = repoPath(u);
    if (!existsSync(p)) bad.push(u);
    else if (u.endsWith('/') && !statSync(p).isDirectory()) bad.push(u);
  }
  return bad;
}
// 음성 · 양성: 없는 파일은 잡고, 있는 파일은 넘긴다
assert.deepEqual(brokenLinks(`[x](${PUBLIC}components/NoSuchPart/README.md)`), [`${PUBLIC}components/NoSuchPart/README.md`], '링크 검사가 없는 파일을 잡는다');
assert.deepEqual(brokenLinks(`[x](${PUBLIC}components/Button/README.md) ${PUBLIC}dist/armatura.css.`), [], '링크 검사가 있는 파일을 넘긴다');
checks += 2;

const RELATIVE = /\]\((?![a-z]+:|#)[^)]+\)/g;
let links = 0;
for (const f of files) {
  const text = await fs.readFile(path.join(site, f), 'utf8');
  // 울타리 밖 상대 링크(짝 문서 하나만 받으면 깨진다)
  const outside = text.split(/^ *```.*$/m).filter((_, i) => i % 2 === 0).join('\n').replace(/(^|[^\[])`[^`\n]*`/g, '$1');
  assert.deepEqual(outside.match(RELATIVE) || [], [], `${f}: 상대 링크 없이 절대 주소만 쓴다`);
  assert.deepEqual(brokenLinks(text), [], `${f}: 공개 주소 링크가 모두 실제 파일`);
  assert.deepEqual(text.match(GLUED) || [], [], `${f}: 주소 뒤에 글자가 붙지 않는다`);
  links += [...text.matchAll(URL_RE)].length;
  for (const h of ['## 불러올 파일', '## 끝나면 확인할 것']) if (/^agents\/(components|templates|foundations)\//.test(f)) assert.ok(text.includes(h), `${f}: 「${h.slice(3)}」 절`);
  if (/^agents\/(components|templates)\//.test(f)) for (const h of ['## 좁은 폭', '## 접근성', '## 관련', '## 하지 말 것']) assert.ok(text.includes(`\n${h}\n`), `${f}: 「${h.slice(3)}」 절`);
  if (f.startsWith('agents/templates/')) for (const h of ['## 이 템플릿 스타일로 만들기', '## 전체 마크업']) assert.ok(text.includes(h), `${f}: 「${h.slice(3)}」 절`);
  checks += 2;
}

// llms.txt(저장소 루트 = 공개 주소 /armatura/llms.txt, 문서 사이트 폴더에도 같은 글), AGENTS.md, SKILL.md
const llms = await fs.readFile(path.join(root, 'llms.txt'), 'utf8');
assert.equal(await fs.readFile(path.join(site, 'llms.txt'), 'utf8'), llms, '문서 사이트 폴더의 llms.txt 가 루트와 같다');
const listed = llms.split('\n').filter(l => l.startsWith('- [')).map(l => (l.match(/\]\(([^)]+)\)/) || [])[1]);
for (const f of files) assert.equal(listed.filter(u => u === `${PUBLIC}${SYS}/${f}`).length, 1, `llms.txt 목록이 ${f} 를 한 번 싣는다`);
for (const f of ['llms.txt', 'AGENTS.md', 'skills/armatura/SKILL.md', 'README.md']) {
  const text = await fs.readFile(path.join(root, f), 'utf8');
  assert.deepEqual(brokenLinks(text), [], `${f}: 공개 주소 링크가 모두 실제 파일`);
  if (f !== 'README.md' && f !== 'llms.txt') assert.ok(text.includes('`…/system/agents/templates/<이름>.md`'), `${f}: 주소 규칙 표`);
  checks += 2;
}
checks += files.length + 1;

// 쪽 HTML <head> 의 짝 문서 링크
const htmls = (await fs.readdir(site)).filter(f => f.endsWith('.html'));
for (const f of htmls) {
  const text = await fs.readFile(path.join(site, f), 'utf8');
  if (!text.includes('data-shell="frame"')) continue;
  const head = text.slice(0, text.indexOf('</head>'));
  const alts = [...head.matchAll(/<link rel="alternate" type="text\/markdown" href="([^"]+)"[^>]*?(?: data-agent-for="([^"]+)")?>/g)];
  assert.ok(alts.length > 0, `${f}: <head> 에 짝 문서 링크`);
  for (const [, href, forName] of alts) {
    assert.ok(existsSync(path.join(site, href)), `${f}: ${href} 가 있다`);
    if (forName) assert.equal(href, pairOf(`${f}?${f === 'component.html' ? 'name' : 'site'}=${forName}`), `${f}: ${forName} 의 짝 문서`);
  }
  if (f !== 'component.html') assert.equal(alts.find(a => !a[2])[1], pairOf(f), `${f}: 기본 짝 문서`);
  assert.ok(/<link rel="alternate" type="text\/plain" href="\.\.\/\.\.\/\.\.\/llms\.txt"/.test(head) && existsSync(path.join(site, '../../../llms.txt')), `${f}: llms.txt 링크`);
  assert.ok(/<noscript><p class="ui-page-header__meta">이 쪽은 스크립트로 그린다/.test(text), `${f}: 스크립트 없이 읽는 도구를 위한 안내`);
  if (f === 'component.html') assert.equal(alts.filter(a => a[2]).length, data.components.length + data.templates.length, 'component.html: 이름마다 한 줄');
  checks += 4;
}

// file:// 로 연 쪽 머리의 「에이전트용 문서」
const browser = await launchBrowser();
const visits = [['index.html', 'agents/index.md'], ['foundations-color.html', 'agents/foundations/color.md'], ['components.html', 'agents/components.md'],
  ['component.html?name=Button', 'agents/components/Button.md'], ['component.html?name=TemplateCalendar', 'agents/templates/Calendar.md'],
  ['samples.html', 'agents/samples.md'], ['samples.html?site=commerce', 'agents/samples/commerce.md'], ['samples.html?site=nope', 'agents/samples.md'],
  ['themes.html', 'agents/themes.md'], ['playground.html', 'agents/playground.md'], ['changelog.html', 'agents/changelog.md'],
  ['component.html?name=NoSuchPart', null]];
try {
  for (const [url, want] of visits) {
    const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await c.route(/^https?:\/\//, r => r.abort());
    const page = await c.newPage();
    const [file, q] = url.split('?');
    await page.goto(pathToFileURL(path.join(site, file)).href + (q ? `?${q}` : ''), { waitUntil: 'load' });
    await page.waitForFunction(() => !document.querySelector('#view .ui-skeleton'), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(300);
    const got = await page.evaluate(() => [...document.querySelectorAll('.ui-page-header .app-agent-link')].map(a => ({ href: a.href, text: a.textContent })));
    if (!want) assert.deepEqual(got, [], `${url}: 없는 컴포넌트에는 링크가 없다`);
    else {
      assert.equal(got.length, 1, `${url}: 쪽 머리에 「에이전트용 문서」 하나`);
      assert.equal(got[0].text, '에이전트용 문서');
      assert.equal(fileURLToPath(got[0].href), path.join(site, want), `${url}: 링크가 ${want}`);
      assert.ok(existsSync(fileURLToPath(got[0].href)), `${url}: 링크가 가리키는 파일이 있다`);
    }
    checks += 2;
    await c.close();
  }
} finally {
  await browser.close();
}
console.log(`test-agent-docs: 짝 문서 ${files.length}개 = 쪽 ${pages.length}개, 공개 주소 링크 ${links}개 모두 실제 파일, 쪽 ${visits.length}개 file:// 링크, 검사 ${checks}개 통과`);
