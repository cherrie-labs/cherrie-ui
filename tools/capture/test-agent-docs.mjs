// 에이전트용 짝 문서(examples/sample-site/system/agents/**/*.md)와 llms.txt · 쪽 <head> 의 짝 문서 링크 · 쪽 머리 「에이전트용 문서」를 시험한다.
//   node tools/capture/test-agent-docs.mjs
// 사람은 문서 사이트 쪽 주소를 에이전트에게 주고, 에이전트는 주소 규칙(루트 AGENTS.md 의 표)으로 짝 문서 주소를 구해 연다.
// 규칙과 파일이 어긋나면 에이전트가 없는 파일을 열거나 다른 부품의 문서를 읽는다. 본다:
// - 짝 문서 수 = 문서 사이트 쪽 수(탐색의 쪽 + 컴포넌트 상세 + 템플릿 상세 + 샘플 사이트 설명). 남는 파일도 모자란 파일도 없다.
// - 쪽마다 주소 규칙(아래 pairOf, agents.py 와 따로 쓴 것)으로 구한 짝 문서가 있다.
// - 짝 문서 · llms.txt · AGENTS.md · SKILL.md 의 공개 주소(https://cherrie-labs.github.io/cherrie-ui/…) 링크가 모두 저장소의 실제 파일을 가리킨다. 짝 문서끼리는 절대 주소다(상대 링크 0).
// - 쪽 HTML <head> 의 rel="alternate" type="text/markdown" 링크가 그 쪽의 짝 문서이고, file:// 로 연 쪽 머리의 「에이전트용 문서」가 실제 파일로 간다.
// - 문서 사이트 폴더의 HTML 파일마다(theme-preview.html 처럼 탐색에 없는 쪽 포함) 주소 규칙이 가리키는 짝 문서가 있다.
// - 부품 미리보기(components/<이름>/preview.html) · 샘플 사이트의 쪽 · 저장소 첫 주소 · 샘플 묶음 첫 주소의 <head> 링크가 주소 규칙과 같은 짝 문서다.
// - 템플릿 보기 창(templates.html#preview=Template<이름>)이 그 템플릿의 짝 문서 링크를 보인다.
// - 양성·음성: 링크 검사가 없는 파일과 index.html 없는 폴더 주소를 잡고, 주소 규칙이 템플릿 이름의 「Template」을 뗀다.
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
const PUBLIC = 'https://cherrie-labs.github.io/cherrie-ui/';
let checks = 0;

const ctx = { window: {} };
vm.runInNewContext(await fs.readFile(path.join(site, 'assets/data.js'), 'utf8'), ctx);
const data = ctx.window.SystemData;

// 주소 규칙(AGENTS.md 표): 받은 주소(system 기준 상대 주소, 또는 공개 주소 https://cherrie-labs.github.io/cherrie-ui/…) → 짝 문서(system 기준)
const tpl = name => name.startsWith('Template') && name.length > 8 ? `agents/templates/${name.slice(8)}.md` : `agents/components/${name}.md`;
function pairOf(url) {
  const u = new URL(url, PUBLIC + SYS + '/');
  const rel = u.pathname.slice(new URL(PUBLIC).pathname.length);
  if (rel === '' || rel === 'index.html' || rel === 'examples/sample-site/' || rel === 'examples/sample-site/index.html') return 'agents/index.md';
  let m = rel.match(/^components\/([^/]+)\/preview\.html$/);
  if (m) return tpl(m[1]);
  m = rel.match(/^examples\/sample-site\/([^/]+)\/[^/]+\.html$/);
  if (m && m[1] !== 'system') return `agents/samples/${m[1]}.md`;
  const file = u.pathname.split('/').pop() || 'index.html';
  const name = u.searchParams.get('name'), siteDir = u.searchParams.get('site');
  const preview = new URLSearchParams(u.hash.slice(1)).get('preview');
  if (file === 'component.html') return name ? tpl(name) : 'agents/components.md';
  if (file === 'templates.html' && preview) return tpl(preview);
  if (file === 'samples.html' && siteDir) return `agents/samples/${siteDir}.md`;
  if (file === 'theme-preview.html') return 'agents/themes.md';
  const stem = file.replace(/\.html$/, '');
  return stem.startsWith('foundations-') ? `agents/foundations/${stem.slice(12)}.md` : `agents/${stem}.md`;
}
assert.equal(pairOf('component.html?name=TemplateCalendar#s-a11y'), 'agents/templates/Calendar.md', '규칙: 템플릿은 Template 을 뗀다');
assert.equal(pairOf('component.html?name=Calendar'), 'agents/components/Calendar.md', '규칙: 같은 이름 부품은 components');
assert.equal(pairOf('foundations-color.html'), 'agents/foundations/color.md');
assert.equal(pairOf(''), 'agents/index.md', '규칙: 사이트 첫 주소(system/)는 개요');
assert.equal(pairOf('templates.html#preview=TemplateAnalytics&width=390'), 'agents/templates/Analytics.md', '규칙: 템플릿 보기 창은 그 템플릿');
assert.equal(pairOf('templates.html#s-dashboard'), 'agents/templates.md', '규칙: 템플릿 쪽의 절 주소는 목록');
assert.equal(pairOf(`${PUBLIC}components/Button/preview.html?example=sizes`), 'agents/components/Button.md', '규칙: 미리보기만 연 창은 그 부품');
assert.equal(pairOf(`${PUBLIC}components/TemplateCalendar/preview.html?theme=dark`), 'agents/templates/Calendar.md', '규칙: 템플릿 미리보기는 그 템플릿');
assert.equal(pairOf(`${PUBLIC}examples/sample-site/commerce/orders.html`), 'agents/samples/commerce.md', '규칙: 샘플 사이트의 쪽은 그 사이트');
assert.equal(pairOf(PUBLIC), 'agents/index.md', '규칙: 저장소 첫 주소는 개요');
assert.equal(pairOf(`${PUBLIC}examples/sample-site/`), 'agents/index.md', '규칙: 샘플 묶음 첫 주소는 개요');
assert.equal(pairOf('component.html'), 'agents/components.md', '규칙: 이름 없는 상세 쪽은 컴포넌트 목록');
assert.equal(pairOf('theme-preview.html?theme=dark&id=warm'), 'agents/themes.md', '규칙: 테마 견본 화면은 테마');
checks += 13;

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
const URL_RE = /https:\/\/cherrie-labs\.github\.io\/cherrie-ui\/[^\s)"'`<>|,]*/g;
// 주소 바로 뒤에 한글 조사가 붙으면(「…md를」) 에이전트가 조사까지 주소로 읽는다. 글 속 주소는 <…>·[…](…)·띄어쓰기로 끊는다
const GLUED = /https:\/\/cherrie-labs\.github\.io\/cherrie-ui\/[^\s)"'`<>|,]*[가-힣]/g;
function brokenLinks(text) {
  const bad = [];
  for (const m of text.matchAll(URL_RE)) {
    let u = m[0].replace(/[.。*]+$/, '');
    // 주소가 자리 글(<id>·<이름>) 앞에서 끊긴 것(「…/themes/<id>.css」)도 규칙 설명이다
    if (/[<>…]|%3C/.test(u) || u.includes('<') || text[m.index + m[0].length] === '<') continue;
    const p = repoPath(u);
    if (!existsSync(p)) bad.push(u);
    // 폴더 주소는 GitHub Pages 가 그 폴더의 index.html 을 보일 때만 산다(폴더 목록은 보이지 않아 404)
    else if (u.endsWith('/') && !(statSync(p).isDirectory() && existsSync(path.join(p, 'index.html')))) bad.push(u);
  }
  return bad;
}
// 음성 · 양성: 없는 파일은 잡고, 있는 파일은 넘긴다
assert.deepEqual(brokenLinks(`[x](${PUBLIC}components/NoSuchPart/README.md)`), [`${PUBLIC}components/NoSuchPart/README.md`], '링크 검사가 없는 파일을 잡는다');
assert.deepEqual(brokenLinks(`[x](${PUBLIC}components/Button/README.md) ${PUBLIC}dist/cherrie.css.`), [], '링크 검사가 있는 파일을 넘긴다');
assert.deepEqual(brokenLinks(`<${PUBLIC}components/>`), [`${PUBLIC}components/`], '링크 검사가 index.html 없는 폴더 주소를 잡는다');
assert.deepEqual(brokenLinks(`<${PUBLIC}${SYS}/> <${PUBLIC}>`), [], '링크 검사가 index.html 있는 폴더 주소를 넘긴다');
checks += 4;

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
for (const f of ['llms.txt', 'AGENTS.md', 'skills/cherrie/SKILL.md', 'README.md']) {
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
    if (forName) assert.equal(href, f === 'samples.html' ? pairOf(`samples.html?site=${forName}`) : pairOf(`${f === 'templates.html' ? 'templates.html#preview' : 'component.html?name'}=${forName}`), `${f}: ${forName} 의 짝 문서`);
  }
  if (f !== 'component.html') assert.equal(alts.find(a => !a[2])[1], pairOf(f), `${f}: 기본 짝 문서`);
  assert.ok(/<link rel="alternate" type="text\/plain" href="\.\.\/\.\.\/\.\.\/llms\.txt"/.test(head) && existsSync(path.join(site, '../../../llms.txt')), `${f}: llms.txt 링크`);
  assert.ok(/<noscript><p class="cherrie-page-header__meta">이 쪽은 스크립트로 그린다/.test(text), `${f}: 스크립트 없이 읽는 도구를 위한 안내`);
  if (f === 'component.html') assert.equal(alts.filter(a => a[2]).length, data.components.length + data.templates.length, 'component.html: 이름마다 한 줄');
  if (f === 'templates.html') assert.equal(alts.filter(a => a[2]).length, data.templates.length, 'templates.html: 보기 창이 쓸 템플릿마다 한 줄');
  checks += 4;
}

// 주소 규칙의 「그 밖의 쪽」까지: 문서 사이트 폴더의 HTML 파일마다 규칙이 가리키는 짝 문서가 실제로 있다.
// 문서 사이트에서 뺀 쪽의 옛 주소(changelog.html · contributing.html, <meta name="armatura-moved">)는 개요로 넘기기만 해서 짝 문서가 없다(test-public-scope.mjs 가 넘김을 본다)
for (const f of htmls) {
  if ((await fs.readFile(path.join(site, f), 'utf8')).includes('<meta name="armatura-moved"')) continue;
  assert.ok(existsSync(path.join(site, pairOf(f))), `${f}: 주소 규칙의 짝 문서 ${pairOf(f)} 가 있다`);
  checks++;
}

// 문서 사이트 밖 HTML 의 <head> 짝 문서 링크: 부품 미리보기, 샘플 사이트의 쪽, 저장소 첫 주소와 샘플 묶음 첫 주소.
// 그 주소를 받은 에이전트가 HTML 만 읽고도 짝 문서와 llms.txt 를 찾는다. 링크는 주소 규칙과 같은 파일을 가리킨다
const others = [];
for (const n of [...data.components.map(c => c.name), ...data.templates.map(t => t.name)]) others.push(`components/${n}/preview.html`);
for (const s of data.samples) for (const f of (await fs.readdir(path.join(root, 'examples/sample-site', s.dir))).filter(f => f.endsWith('.html'))) others.push(`examples/sample-site/${s.dir}/${f}`);
others.push('index.html', 'examples/sample-site/index.html');
for (const rel of others) {
  const text = await fs.readFile(path.join(root, rel), 'utf8');
  const head = text.slice(0, text.indexOf('</head>'));
  const md = [...head.matchAll(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/g)].map(m => m[1]);
  assert.equal(md.length, 1, `${rel}: <head> 에 짝 문서 링크 하나`);
  const target = path.resolve(path.dirname(path.join(root, rel)), md[0]);
  assert.equal(path.relative(site, target).split(path.sep).join('/'), pairOf(PUBLIC + rel), `${rel}: 짝 문서 링크가 주소 규칙과 같다`);
  assert.ok(existsSync(target), `${rel}: ${md[0]} 가 있다`);
  const llmsHref = (head.match(/<link rel="alternate" type="text\/plain" href="([^"]+)"/) || [])[1];
  assert.equal(llmsHref && path.resolve(path.dirname(path.join(root, rel)), llmsHref), path.join(root, 'llms.txt'), `${rel}: llms.txt 링크`);
  checks += 4;
}
// 넘김(meta refresh)을 따르지 않는 가져오기 도구는 본문만 본다. 첫 주소 둘은 본문에도 llms.txt · AGENTS.md 링크를 둔다
for (const [rel, up] of [['index.html', ''], ['examples/sample-site/index.html', '../../']]) {
  const body = (await fs.readFile(path.join(root, rel), 'utf8')).split('<body')[1];
  assert.ok(body.includes(`href="${up}llms.txt"`) && body.includes(`href="${up}AGENTS.md"`), `${rel}: 본문에 llms.txt · AGENTS.md 링크`);
  checks++;
}

// file:// 로 연 쪽 머리의 「에이전트용 문서」
const browser = await launchBrowser();
const visits = [['index.html', 'agents/index.md'], ['foundations-color.html', 'agents/foundations/color.md'], ['components.html', 'agents/components.md'],
  ['component.html?name=Button', 'agents/components/Button.md'], ['component.html?name=TemplateCalendar', 'agents/templates/Calendar.md'],
  ['samples.html', 'agents/samples.md'], ['samples.html?site=commerce', 'agents/samples/commerce.md'], ['samples.html?site=nope', 'agents/samples.md'],
  ['themes.html', 'agents/themes.md'], ['playground.html', 'agents/playground.md'], ['patterns.html', 'agents/patterns.md'],
  ['component.html?name=NoSuchPart', null]];
try {
  for (const [url, want] of visits) {
    const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await c.route(/^https?:\/\//, r => r.abort());
    const page = await c.newPage();
    const [file, q] = url.split('?');
    await page.goto(pathToFileURL(path.join(site, file)).href + (q ? `?${q}` : ''), { waitUntil: 'load' });
    await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(300);
    const got = await page.evaluate(() => [...document.querySelectorAll('.cherrie-page-header .app-agent-link')].map(a => ({ href: a.href, text: a.textContent })));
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
  // 템플릿 보기 창: 주소로 연 창과 카드를 눌러 연 창 모두 그 템플릿의 짝 문서 링크를 보인다
  for (const how of ['hash', 'click']) {
    const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await c.route(/^https?:\/\//, r => r.abort());
    const page = await c.newPage();
    const base = pathToFileURL(path.join(site, 'templates.html')).href;
    await page.goto(how === 'hash' ? `${base}#preview=TemplateAnalytics` : base, { waitUntil: 'load' });
    if (how === 'click') await page.locator('[data-tpl-view="TemplateAnalytics"]').first().click();
    await page.waitForFunction(() => document.querySelector('#tpl-viewer[open]'), null, { timeout: 15000 });
    assert.match(new URL(page.url()).hash, /^#preview=TemplateAnalytics/, `보기 창(${how}): 주소가 #preview=TemplateAnalytics`);
    const got = await page.evaluate(() => [...document.querySelectorAll('#tpl-viewer [data-tv-agent]')].filter(a => !a.hidden && a.offsetWidth > 0).map(a => ({ href: a.href, text: a.textContent })));
    assert.equal(got.length, 1, `보기 창(${how}): 「에이전트용 문서」 하나`);
    assert.equal(got[0].text, '에이전트용 문서');
    assert.equal(fileURLToPath(got[0].href), path.join(site, pairOf(`templates.html${new URL(page.url()).hash}`)), `보기 창(${how}): 링크가 주소 규칙의 짝 문서`);
    assert.equal(fileURLToPath(got[0].href), path.join(site, 'agents/templates/Analytics.md'));
    checks += 3;
    await c.close();
  }
} finally {
  await browser.close();
}
console.log(`test-agent-docs: 짝 문서 ${files.length}개 = 쪽 ${pages.length}개, 공개 주소 링크 ${links}개 모두 실제 파일, 문서 사이트 밖 HTML ${others.length}개의 <head> 링크, 쪽 ${visits.length}개와 템플릿 보기 창 둘의 file:// 링크, 검사 ${checks}개 통과`);
