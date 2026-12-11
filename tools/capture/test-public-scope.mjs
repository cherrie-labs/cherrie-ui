// 문서 사이트와 짝 문서에 저장소 개발용 글·개인 정보가 다시 나오지 않는지 본다.
//   node tools/capture/test-public-scope.mjs
// 문서 사이트(examples/sample-site/system/)와 짝 문서(agents/**/*.md, llms.txt)의 독자는 Armatura 를 가져다 쓰는 사람과 에이전트다.
// 2026-12-08 에 샘플 쪽 끝 「점검 순서」(build_bundle.py · capture.mjs), 짝 문서 머리마다 「build.py 가 만든다」, 시작하기의 개인 경로(~/Documents/…),
// 변경 기록·고치는 법 쪽이 공개 사이트에 있었다. 원천 README 에는 개발용 글이 그대로 있으므로, 옮기는 길(public_scope.py)이 빠지면 다시 샌다. 본다:
// - 짝 문서 전부 · llms.txt 둘 · 루트 AGENTS.md 의 링크 진입 부분(「이 저장소를 고치는 일이면」 앞) 글
// - 문서 사이트 쪽 전부(탐색의 쪽 · 컴포넌트와 템플릿 상세 · 샘플 사이트 설명)를 file:// 로 그린 본문(#view)과 쪽 머리, 예시 코드(<template>)의 글과 검사기 속성,
//   놀이터 · 상세 쪽 예시 코드 데이터(playground-data.js · component-docs.js)의 검사기 속성
// - 시작하기 「변형하고 확장하는 법」(docs/extending.md)이 같은 쪽 USING.md 와 같은 이름 규칙(제품 컴포넌트는 app-)을 말하고, 그 쪽에 없는 절을 가리키지 않는다
// - 탐색(왼쪽 · 위 막대 · 검색 색인)에 변경 기록 · 고치는 법이 없고, 옛 주소 changelog.html · contributing.html 이 개요로 넘어간다(#k-extend 는 시작하기 「변형하고 확장하는 법」)
// - 양성·음성: 금지 목록이 개발용 명령을 잡고, 가져다 쓰는 사람이 돌리는 명령(허용 목록)은 넘긴다
// 금지 목록은 examples/sample-site/system/public_scope.py 의 DEV 와 같은 뜻이다(함께 고친다).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const site = path.join(root, 'examples/sample-site/system');
let checks = 0;

// 저장소를 고치는 사람만 쓰는 이름. 개인 경로 · 저장소 빌드와 시험 스크립트 · 캡처 도구 · 저장소 유지 문서 · 문서 사이트에서 뺀 쪽
const FORBIDDEN = [
  ['개인 경로', /~\/Documents|\/Users\/|\borca\b/],
  ['저장소 빌드 스크립트', /\bbuild_(?!dist\.py|tokens\.py)[a-z_]+\.py|check_vars\.py|density\.py|check_js_syntax/],
  ['저장소 시험 스크립트', /\btest_[a-z0-9_]+\.py|\btest-[a-z0-9-]+\.mjs/],
  ['문서 사이트 빌드', /(?<![\w-])build\.py/],
  ['캡처 도구', /tools\/capture|\b[\w-]+\.mjs\b|capture\.json|\bauditPage\b|--page-advisory|캡처 (?:관문|검사|도구)/],
  ['저장소 유지 문서', /docs\/maintaining\.md|docs\/repository\.md|CONTRIBUTING\.md/],
  ['저장소 점검 절', /점검 순서|지금 보이는 결함|고친 기록/],
  // 2026-12-09 검토: 이름 없이 서술한 개발 기록(Page 「한쪽 빈 상자」의 고친 자리 표)과 할 일 메모(그림자 「현재 상태」, 샘플 「shared/images.js 가 생기면」 — 파일은 이미 있어 낡은 글이기도 했다)가 남았다
  ['저장소 할 일 · 고친 기록', /images\.js`?[^.\n]{0,80}(?:가 생기면|파일이 없어)|현재 상태:|아직 바꾸지 않았|일이 남았다|에 고친 곳이다|\d+건이 (?:더 )?걸렸|\d+건이 됐다/],
  ['캡처 판정 전용 속성', /data-audit-[a-z]/],
  ['문서 사이트에서 뺀 쪽', /system\/(?:changelog|contributing)\.(?:html|md)|agents\/(?:changelog|contributing)\.md|(?:^|[\s("'])(?:changelog|contributing)\.html/],
];
// 가져다 쓰는 사람이 자기 제품이나 원본을 받은 폴더에서 돌리는 명령. 금지 목록에 걸리면 안 된다
const ALLOWED = ['python3 scripts/brand.py "#e8590c"', 'python3 <원본을 받은 폴더>/scripts/check_spacing.py --root ./src --strict',
  'python3 scripts/check_contrast.py', 'python3 scripts/build_dist.py --pick Button -o <폴더>', 'python3 scripts/build_tokens.py',
  '390px 캡처에서 볼 것', 'https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/docs/changelog.html'];

function hits(text) {
  const out = [];
  for (const [what, re] of FORBIDDEN) {
    const m = text.match(re);
    if (m) {
      const at = m.index;
      out.push(`${what}: …${text.slice(Math.max(0, at - 40), at + m[0].length + 40).replace(/\s+/g, ' ')}…`);
    }
  }
  return out;
}

// 양성 · 음성
for (const cmd of ['python3 scripts/build_bundle.py', 'node tools/capture/capture.mjs --only Sample-*', 'python3 ~/Documents/projects/armatura/scripts/check_spacing.py',
  'python3 examples/sample-site/system/build.py', '## 점검 순서', '<a href="contributing.html">고치는 법</a>', 'python3 scripts/test_build_dist.py',
  '2026-12-07에 고친 곳이다. 판정을 처음 돌렸을 때 폭별로 168건이 걸렸고', '- 현재 상태: 샘플 사이트의 상품 사진은 아직 바꾸지 않았다.',
  '`../shared/images.js`가 생기면 사진을 쓴다.', '<div class="cherrie-card" data-audit-skip="한쪽 빈 상자: 견본">'])
  assert.ok(hits(cmd).length > 0, `금지 목록이 「${cmd}」를 잡는다`);
for (const ok of ALLOWED) assert.deepEqual(hits(ok), [], `허용: 「${ok}」`);
checks += 18;

// 짝 문서 · llms.txt · AGENTS.md 의 링크 진입 부분
async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else if (e.name.endsWith('.md')) out.push(p);
  }
  return out.sort();
}
const bad = [];
const agentFiles = await walk(path.join(site, 'agents'));
const texts = [...agentFiles, path.join(root, 'llms.txt'), path.join(site, 'llms.txt')];
for (const f of texts) {
  for (const h of hits(await fs.readFile(f, 'utf8'))) bad.push(`${path.relative(root, f)}: ${h}`);
  checks++;
}
const agentsMd = await fs.readFile(path.join(root, 'AGENTS.md'), 'utf8');
const entry = agentsMd.split('## 이 저장소를 고치는 일이면')[0];
assert.ok(entry.length < agentsMd.length, 'AGENTS.md 에 「이 저장소를 고치는 일이면」 절이 있다');
for (const h of hits(entry)) bad.push(`AGENTS.md(링크 진입 부분): ${h}`);
checks += 2;
assert.ok(!agentFiles.some(f => /agents\/(changelog|contributing)\.md$/.test(f)), '짝 문서에 변경 기록 · 고치는 법이 없다');
// 시작하기: 가져다 쓰는 사람에게 두 이름 규칙을 나란히 두지 않는다(2026-12-09 검토 — extending.md 「새 컴포넌트 만들기: 이름은 cherrie-<이름>」이 USING.md 「제품 접두 app-」와 부딪쳤다)
{
  const gs = await fs.readFile(path.join(site, 'agents/getting-started.md'), 'utf8');
  const ext = gs.split('## 변형하고 확장하는 법')[1]?.split(/\n## /)[0] ?? '';
  assert.ok(ext.length > 0, '시작하기 짝 문서에 「변형하고 확장하는 법」 절이 있다');
  assert.ok(/새 컴포넌트 만들기[^\n]*`app-<이름>`/.test(ext), '「새 컴포넌트 만들기」가 제품 접두 app- 를 쓴다');
  assert.ok(!/이름은 `cherrie-<이름>`/.test(ext), '「새 컴포넌트 만들기」가 cherrie- 이름을 시키지 않는다');
  assert.ok(gs.includes('`app-`'), 'USING.md 의 제품 접두(app-) 규칙이 같은 쪽에 있다');
  for (const ref of ['아래 「상태 표시」', '(「색 — 두 층」)']) assert.ok(!ext.includes(ref), `「변형하고 확장하는 법」이 시작하기 쪽에 없는 절 ${ref} 를 가리키지 않는다`);
  checks += 6;
}

// 놀이터 · 상세 쪽의 예시 코드 데이터: 복사해 가는 코드에 검사기 속성이 없다
for (const f of ['assets/playground-data.js', 'assets/component-docs.js']) {
  const m = (await fs.readFile(path.join(site, f), 'utf8')).match(/.{0,60}data-audit-[a-z-]+.{0,40}/);
  if (m) bad.push(`${f}: 캡처 판정 전용 속성: …${m[0]}…`);
  checks++;
}

// 문서 사이트 쪽 전부
const ctx = { window: {} };
vm.runInNewContext(await fs.readFile(path.join(site, 'assets/data.js'), 'utf8'), ctx);
const data = ctx.window.SystemData;
const navKeys = data.nav.groups.flatMap(g => g.items.map(i => i.href));
assert.ok(!navKeys.some(h => /changelog|contributing/.test(h)), '탐색에 변경 기록 · 고치는 법 쪽이 없다');
assert.ok(!JSON.stringify(data.search).match(/changelog\.html|contributing\.html/), '검색 색인에 뺀 쪽이 없다');
assert.ok(!('changelog' in data.guides) && !('contributing' in data.guides), 'data.js 에 뺀 쪽의 글이 없다');
checks += 3;
const pages = [];
for (const g of data.nav.groups) for (const i of g.items) if (i.exists) pages.push(i.href);
for (const c of data.components) pages.push(`component.html?name=${c.name}`);
for (const t of data.templates) pages.push(`component.html?name=${t.name}`);
for (const s of data.samples) pages.push(`samples.html?site=${s.dir}`);

const browser = await launchBrowser();
const url = rel => { const [f, q] = rel.split('?'); return pathToFileURL(path.join(site, f)).href + (q ? `?${q}` : ''); };
try {
  const queue = [...pages];
  const worker = async () => {
    const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await c.route(/^https?:\/\//, r => r.abort());
    const page = await c.newPage();
    while (queue.length) {
      const rel = queue.shift();
      await page.goto(url(rel), { waitUntil: 'load' });
      // 쪽 HTML 의 본문 뼈대(aria-hidden 덩어리)가 그린 본문으로 바뀔 때까지. Skeleton 상세처럼 본문에 뼈대 부품이 있는 쪽도 있어 뼈대 클래스로는 기다리지 않는다
      await page.waitForFunction(() => { const v = document.getElementById('view'); const f = v && v.firstElementChild;
        return v && !v.hasAttribute('aria-busy') && f && f.getAttribute('aria-hidden') !== 'true'; }, null, { timeout: 20000 })
        .catch(e => { throw new Error(`${rel}: 본문을 그리지 못했다(${e.message.split('\n')[0]})`); });
      const got = await page.evaluate(() => {
        const view = document.getElementById('view');
        const head = document.querySelector('.cherrie-page > .cherrie-page-header');
        // 예시 코드(<template>)는 글과 함께 속성까지 본다. 복사해 가는 마크업에 검사기 속성(data-audit-skip)이 남으면 안 된다
        const tpl = [...document.querySelectorAll('#view template')].map(t => `${t.content.textContent}\n${t.innerHTML.match(/data-audit-[a-z-]+/g)?.join(' ') ?? ''}`).join('\n');
        const nav = [...document.querySelectorAll('.cherrie-page-shell__nav a, .cherrie-top-nav a')].map(a => a.getAttribute('href') || '');
        return { text: `${head ? head.textContent : ''}\n${view.textContent}\n${tpl}`, nav, size: view.textContent.length };
      });
      assert.ok(got.size > 40, `${rel}: 본문을 그렸다`);
      for (const h of hits(got.text)) bad.push(`${rel}: ${h}`);
      assert.ok(!got.nav.some(h => /(?:^|\/)(?:changelog|contributing)\.html/.test(h)), `${rel}: 탐색에 뺀 쪽 링크가 없다`);
      checks += 3;
    }
    await c.close();
  };
  await Promise.all([worker(), worker(), worker(), worker()]);

  // 옛 주소 넘김
  const c = await browser.newContext({ viewport: { width: 1200, height: 800 } });
  await c.route(/^https?:\/\//, r => r.abort());
  const page = await c.newPage();
  for (const [from, to] of [['changelog.html', 'index.html'], ['changelog.html#d-2026-12-08', 'index.html'], ['contributing.html', 'index.html'],
    ['contributing.html#k-extend', 'getting-started.html#u-extend']]) {
    const [f, hash] = from.split('#');
    await page.goto(pathToFileURL(path.join(site, f)).href + (hash ? `#${hash}` : ''), { waitUntil: 'load' });
    await page.waitForURL(u => u.pathname.endsWith(`/${to.split('#')[0]}`), { timeout: 10000 });
    const now = new URL(page.url());
    assert.equal(now.pathname.split('/').pop() + now.hash, to, `${from} → ${to}`);
    if (to.includes('#')) {
      await page.waitForFunction(id => !!document.getElementById(id), to.split('#')[1], { timeout: 15000 });
      checks++;
    }
    checks++;
  }
  await c.close();
} finally {
  await browser.close();
}

assert.deepEqual(bad, [], `공개 쪽 · 짝 문서에 개발용 글이 ${bad.length}곳 남았다:\n${bad.slice(0, 40).join('\n')}`);
console.log(`test-public-scope: 짝 문서 ${agentFiles.length}개 · 쪽 ${pages.length}개에 개발용 글 0곳, 옛 주소 넘김 4건, 확인 ${checks}개 통과`);
