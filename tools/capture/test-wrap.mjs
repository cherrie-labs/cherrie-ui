// 줄바꿈 단위 검사(auditWrap)의 고정 HTML 시험. 「낱말 안 줄바꿈」과 글 문단의 「감긴 마지막 줄」이 걸릴 것만 걸리는지 본다.
// 빌드된 tokens.css·bundle.css 로 Armatura 규칙(표 안 code 를 꺾지 않음, 메타 구분점)이 판정을 통과하는지도 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditWrap, WRAP_WARNINGS } from './audit.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const css = (await fs.readFile(path.join(root, 'tokens.css'), 'utf8')) + (await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'));
assert.deepEqual(WRAP_WARNINGS, ['낱말 안 줄바꿈', '감긴 마지막 줄', '줄 끝 가운뎃점', '빈 들여쓰기 줄', '링크 밑줄 빠짐']);
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 800, height: 900 } });
  const run = async html => { await page.setContent(html); return page.evaluate(auditWrap); };
  const has = (r, category, id) => r.warnings.some(w => w.category === category && w.selector.startsWith('#' + id));

  // 1. 낱말 안 줄바꿈 — 맨 HTML(규칙 없음)에서 걸린다
  const raw = await run(`<!doctype html><style>body{margin:0;font:14px/20px Arial;word-break:keep-all}td,th{padding:0}</style><body>
    <table><tr><td id="hyphen" style="width:60px">radius-md</td></tr></table>
    <table><tr><td id="numbers" style="width:40px">12 / 24</td></tr></table>
    <table><tr><td id="datetime" style="width:50px">10-17 09:12</td></tr></table>
    <p style="width:90px">번호 <code id="code">JR-48452-AB</code></p>
    <table><tr><td id="words" style="width:60px">보기 전용 권한</td></tr></table>
    <table><tr><td id="slash" style="width:50px">읽기 / 쓰기</td></tr></table>
    <table><tr><td id="oneline">radius-md</td></tr></table>
    <table><tr><td id="dot" style="width:40px">값·옵션이</td></tr></table>
    <p id="pdate" style="width:175px">가장 가까운 예약은 내일 12-05(토) 11:00입니다.</p>
    <p id="pword" style="width:120px">가장 가까운 예약은 오늘 long-running 작업</p>
    <pre><code id="pre" style="display:block;width:40px;white-space:pre-wrap">a-b-c-d-e-f</code></pre>
    <table data-audit-skip="낱말 안 줄바꿈: 긴 URL 을 보인다"><tr><td id="skipped" style="width:60px">radius-md</td></tr></table>
    <div inert><table><tr><td id="inert" style="width:60px">radius-md</td></tr></table></div>
  </body>`);
  assert(has(raw, '낱말 안 줄바꿈', 'hyphen'), JSON.stringify(raw.warnings));
  assert(has(raw, '낱말 안 줄바꿈', 'numbers'));
  assert(has(raw, '낱말 안 줄바꿈', 'datetime'));
  assert(raw.warnings.some(w => w.category === '낱말 안 줄바꿈' && w.selector.includes('code')), '인라인 code 의 붙임표 꺾임');
  assert(!has(raw, '낱말 안 줄바꿈', 'words'), '공백에서 바뀐 글 줄은 괜찮다');
  assert(!has(raw, '낱말 안 줄바꿈', 'slash'), '숫자가 아닌 「/」 앞뒤는 괜찮다');
  assert(!has(raw, '낱말 안 줄바꿈', 'oneline'));
  assert(!has(raw, '낱말 안 줄바꿈', 'dot'), '가운뎃점 뒤는 글의 줄바꿈 자리다');
  assert(raw.warnings.some(w => w.selector === '#pdate' && w.kind === '번호·날짜 가운데'), '글 문단 안 날짜가 붙임표에서 갈렸다: ' + JSON.stringify(raw.warnings));
  assert(!has(raw, '낱말 안 줄바꿈', 'pword'), '글 낱말의 붙임표는 글 문단에서 보지 않는다');
  assert(!raw.warnings.some(w => w.selector.includes('pre')), 'pre 안 코드는 보지 않는다');
  assert(!has(raw, '낱말 안 줄바꿈', 'skipped'));
  assert(has(raw, '낱말 안 줄바꿈', 'inert'), 'inert 는 조작만 막고 화면에는 그려진다(첫 화면 목업)');
  // 줄 첫머리 쉼표: 코드 칩 뒤 쉼표가 넘쳐 다음 줄로 떨어진다(overflow-wrap: anywhere). 칩과 쉼표를 nowrap 으로 묶으면 통과
  await page.setContent(`<!doctype html><style>body{margin:0;font:14px/20px Arial}p{overflow-wrap:anywhere;margin:0 0 8px}code{display:inline-block;white-space:nowrap}</style><body>
    <span id="c1" style="white-space:nowrap">이름: <code>cherrie-btn--key</code></span><br>
    <p id="comma" class="c">이름: <code>cherrie-btn--key</code>, <code>cherrie-btn--text</code></p>
    <p id="glued" class="c">이름: <span style="white-space:nowrap"><code>cherrie-btn--key</code>,</span> <code>cherrie-btn--text</code></p>
  </body>`);
  await page.evaluate(() => { const w = Math.ceil(document.querySelector('#c1').getBoundingClientRect().width) + 1; document.querySelector('#c1').remove(); for (const p of document.querySelectorAll('.c')) p.style.width = w + 'px'; });
  const commas = await page.evaluate(auditWrap);
  assert(commas.warnings.some(w => w.selector === '#comma' && w.kind === '칩 뒤 갈림'), '쉼표가 줄 첫머리로 떨어진다: ' + JSON.stringify(commas.warnings));
  assert(!commas.warnings.some(w => w.selector === '#glued'), '칩과 쉼표를 묶으면 통과: ' + JSON.stringify(commas.warnings));
  // Armatura: bundle.js 가 cherrie-code 칩과 바로 뒤 글자를 cherrie-code-glue 로 감싼다. 스크립트 없이는 걸리고, 스크립트가 돌면 통과
  const gluePage = `<!doctype html><html data-theme="light"><style>${css}</style><body class="cherrie-root">
    <span id="g1" style="white-space:nowrap">이름: <code class="cherrie-code">surface</code></span><br>
    <p class="cherrie-text g" id="gl">이름: <code class="cherrie-code">surface</code>, <a class="cherrie-link" href="#"><code class="cherrie-code">TopNav</code></a>의 단추</p>
  </body></html>`;
  const fit = () => page.evaluate(() => { const w = Math.ceil(document.querySelector('#g1').getBoundingClientRect().width) + 1; document.querySelector('#g1').remove(); for (const p of document.querySelectorAll('.g')) p.style.width = w + 'px'; });
  await page.setContent(gluePage); await fit();
  const noJs = await page.evaluate(auditWrap);
  assert(noJs.warnings.some(w => w.selector === '#gl' && w.kind === '칩 뒤 갈림'), '스크립트 없이는 칩 뒤 쉼표가 떨어진다: ' + JSON.stringify(noJs.warnings));
  await page.setContent(gluePage); await page.addScriptTag({ content: await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8') }); await page.waitForFunction(() => document.querySelectorAll('.cherrie-code-glue').length === 2); await fit();
  const withJs = await page.evaluate(auditWrap);
  assert(!withJs.warnings.some(w => w.selector === '#gl'), 'bundle.js 가 칩과 쉼표를 묶는다: ' + JSON.stringify(withJs.warnings));
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('#gl .cherrie-code-glue')].map(s => s.textContent).join('|')), 'surface,|TopNav의', '칩(링크)과 바로 뒤 글자 조각만 감싼다');

  // 2. 감긴 마지막 줄 — 한 어절만 다음 줄
  // 문단 폭은 「… 확인해」까지 한 줄에 들어가고 「주세요.」는 넘치는 폭으로 잰다
  await page.setContent(`<!doctype html><style>body{margin:0;font:14px/20px Arial;word-break:keep-all}p{margin:0 0 8px}</style><body>
    <span id="m1" style="white-space:nowrap">요청하신 쪽을 찾지 못했습니다. 주소를 다시 확인해</span><br>
    <p id="orphan" class="w">요청하신 쪽을 찾지 못했습니다. 주소를 다시 확인해 주세요.</p>
    <p id="long" class="w">요청하신 쪽을 찾지 못했습니다. 주소를 다시 확인하고 처음 화면으로 돌아가 주세요.</p>
    <p id="single">한 줄 문장입니다.</p>
    <p id="pretty" class="w" style="text-wrap:pretty">요청하신 쪽을 찾지 못했습니다. 주소를 다시 확인해 주세요.</p>
    <p id="twowords" style="width:70px">이메일과 비밀번호</p>
    <div id="blocks" style="width:100px"><div>가나다라</div><div>마바</div></div>
    <p id="clamp" class="w" style="white-space:nowrap">요청하신 쪽을 찾지 못했습니다 주소를 다시 확인해 주세요</p>
  </body>`);
  await page.evaluate(() => { const w = Math.ceil(document.querySelector('#m1').getBoundingClientRect().width) + 4; document.querySelector('#m1').remove(); for (const p of document.querySelectorAll('.w')) p.style.width = w + 'px'; });
  const para = await page.evaluate(auditWrap);
  const orphan = para.warnings.find(w => w.category === '감긴 마지막 줄' && w.selector === '#orphan');
  assert(orphan, JSON.stringify(para.warnings));
  assert.equal(orphan.lastLine, '주세요.');
  assert(!has(para, '감긴 마지막 줄', 'long'), JSON.stringify(para.warnings));
  assert(!has(para, '감긴 마지막 줄', 'single'));
  assert(!has(para, '감긴 마지막 줄', 'twowords'), '앞 줄도 한 어절이면 옮길 어절이 없다');
  assert(!has(para, '감긴 마지막 줄', 'pretty'), 'text-wrap: pretty 는 마지막 줄을 두 어절 이상으로 채운다');
  assert(!has(para, '감긴 마지막 줄', 'blocks'), '블록 자식을 담은 덩어리는 글 문단이 아니다');
  assert(!has(para, '감긴 마지막 줄', 'clamp'));

  // 3. Armatura 규칙을 넣으면 통과한다: 표·글 안 인라인 code, 표 숫자 칸, 메타 줄
  const ok = await run(`<!doctype html><html data-theme="light"><style>${css}</style><body class="cherrie-root" style="width:390px">
    <div class="cherrie-prose"><table><thead><tr><th>이름</th><th>값</th><th>쓰는 곳</th><th>메모</th></tr></thead><tbody>
      <tr><td><code>radius-md</code></td><td>8px</td><td>입력 칸과 단추의 모서리</td><td><code>control-xs ~ lg</code></td></tr></tbody></table>
    <p>코드 이름은 <code>cherrie-btn--text</code> 처럼 붙임표가 두 번 들어가도 한 덩어리로 다음 줄로 넘어간다 <code>data-width</code> 와 <code>gap-aside</code>.</p>
    <p>줄보다 긴 코드 <code id="longcode">&lt;div class="cherrie-dialog__foot"&gt;&lt;button class="cherrie-btn cherrie-btn--primary"&gt;저장&lt;/button&gt;&lt;/div&gt;</code> 는 안에서 꺾인다.</p></div>
    <div class="cherrie-table-wrap"><table class="cherrie-table"><thead><tr><th class="cherrie-table__primary">밀도</th><th>행</th><th>마지막 접속</th></tr></thead><tbody>
      <tr><td>compact 밀도에서 쓰는 쪽 여백</td><td class="cherrie-table__num">12 / 24</td><td><time datetime="2026-10-17T09:12">10-17 09:12</time></td></tr></tbody></table></div>
    <div id="box" style="width:200px;margin-left:40px"><p class="cherrie-text cherrie-text--meta" id="meta"><span>사진</span><span>골목고양이</span><span>1시간 전</span><span>조회 141</span><span>담당 선이안</span></p></div>
  </body></html>`);
  assert(!ok.warnings.some(w => w.category === '낱말 안 줄바꿈'), JSON.stringify(ok.warnings));
  assert(await page.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('#longcode')); return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size > 1; }), '줄보다 긴 코드는 안에서 꺾이고 판정은 넘긴다');
  // 메타 줄: 항목은 꺾이지 않고, 줄 첫머리 항목의 글자는 상자 시작선(x=40)에서 시작하며 그 앞 점은 잘린 띠(x<40)에 있다
  const meta = await page.evaluate(() => {
    const box = document.querySelector('#box').getBoundingClientRect();
    const clip = getComputedStyle(document.querySelector('#meta')).clipPath;
    return { clip, left: box.left, right: box.right, items: [...document.querySelectorAll('#meta > span')].map(s => { const r = document.createRange(); r.selectNodeContents(s.firstChild); const rs = [...r.getClientRects()]; return { lines: new Set(rs.map(x => Math.round(x.top))).size, top: Math.round(rs[0].top), text: rs[0].left, right: rs.at(-1).right }; }) };
  });
  assert(meta.items.every(i => i.lines === 1 && i.right <= meta.right + .5), '항목은 한 줄로 상자 안에 있다: ' + JSON.stringify(meta));
  const starts = meta.items.filter((i, k) => k === 0 || i.top > meta.items[k - 1].top);
  assert(starts.length >= 2, '200px 에서 두 줄 이상으로 감긴다: ' + JSON.stringify(meta));
  assert(starts.every(i => Math.abs(i.text - meta.left) <= .5), '줄 첫머리 항목 글자는 시작선에서 시작한다: ' + JSON.stringify(meta));
  assert(/inset/.test(meta.clip), '시작선 왼쪽 점 띠를 잘라 숨긴다');
  assert(!ok.warnings.some(w => w.category === '줄 끝 가운뎃점'), '메타 줄(cherrie-text--meta)은 줄 끝에 점이 남지 않는다: ' + JSON.stringify(ok.warnings));

  // 4. 줄 끝 가운뎃점 — 글자 「 · 」로 이은 메타 줄은 걸리고, 문장 속 「 · 」와 빈칸 없는 「·」는 넘긴다
  // 칸 폭은 「13:25 등록 ·」까지 한 줄에 들어가고 다음 항목은 넘치는 폭으로 잰다
  await page.setContent(`<!doctype html><style>body{margin:0;font:14px/20px Arial;word-break:keep-all}p{margin:0 0 8px}</style><body>
    <span id="d1" style="white-space:nowrap">13:25 등록 ·</span><br>
    <p id="dotmeta" class="d">13:25 등록 · 뒷자리 4508</p>
    <p id="dotsentence" class="d">13:25 등록 · 뒷자리 4508 손님이 왔습니다.</p>
    <p id="dotword" class="d">13:25 등록·뒷자리 4508</p>
    <p id="dotskip" class="d" data-audit-skip="줄 끝 가운뎃점: 시험">13:25 등록 · 뒷자리 4508</p>
  </body>`);
  await page.evaluate(() => { const w = Math.ceil(document.querySelector('#d1').getBoundingClientRect().width) + 4; document.querySelector('#d1').remove(); for (const p of document.querySelectorAll('.d')) p.style.width = w + 'px'; });
  const dots = await page.evaluate(auditWrap);
  assert(has(dots, '줄 끝 가운뎃점', 'dotmeta'), JSON.stringify(dots.warnings));
  assert(!has(dots, '줄 끝 가운뎃점', 'dotsentence'), '문장 속 「 · 」는 쉼표처럼 줄 끝에 와도 된다');
  assert(!has(dots, '줄 끝 가운뎃점', 'dotword'), '빈칸 없는 「·」는 글이다');
  assert(!has(dots, '줄 끝 가운뎃점', 'dotskip'));

  // 5. 빈 들여쓰기 줄 — 코드 상자 줄바꿈(--wrap)에서 들여쓰기 뒤 첫 덩어리가 통째로 내려가면 걸린다
  const line = `<span class="cherrie-code-block__line">  <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">type</span>=<span class="hljs-string">"button"</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"cherrie-btn cherrie-btn--primary"</span>&gt;</span>저장<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>`;
  const codeBox = (id, extra = '') => `<figure class="cherrie-code-block cherrie-code-block--wrap" id="${id}" style="width:240px"><pre><code>${line}\n<span class="cherrie-code-block__line">  \`https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css\`</span></code></pre></figure>${extra}`;
  const blocks5 = await run(`<!doctype html><html data-theme="light"><style>${css}</style><body class="cherrie-root">
    ${codeBox('cbok')}
    <div class="old">${codeBox('cbold')}</div><style>.old .cherrie-code-block__line [class^="hljs-"] { display: inline-block; max-width: 100%; }</style>
  </body></html>`);
  assert(!blocks5.warnings.some(w => w.category === '빈 들여쓰기 줄' && w.selector.startsWith('#cbok')), 'Armatura 코드 상자는 들여쓰기를 지킨다: ' + JSON.stringify(blocks5.warnings));
  assert(blocks5.warnings.some(w => w.category === '빈 들여쓰기 줄' && w.selector.startsWith('#cbold') && /button/.test(w.message)), '태그 묶음을 통째로 덩어리로 만들면 걸린다: ' + JSON.stringify(blocks5.warnings));
  assert(!blocks5.warnings.some(w => w.category === '빈 들여쓰기 줄' && /https/.test(w.message)), '줄 폭보다 긴 첫 낱말(긴 주소)은 넘긴다');

  // 6. 링크 밑줄 빠짐 — 줄 안 상자 코드는 링크 밑줄을 받지 못한다. Armatura 규칙(text-decoration: inherit)이면 통과한다
  const links = await run(`<!doctype html><html data-theme="light"><style>${css}</style><body class="cherrie-root">
    <p><a href="#" style="text-decoration:underline"><code id="rawlink" style="display:inline-block">TopNav</code></a></p>
    <p><a class="cherrie-link" href="#"><code class="cherrie-code" id="uilink">TopNav</code></a></p>
    <div class="cherrie-prose"><p><a href="#"><code id="proselink">AppShell</code></a></p></div>
    <p><a href="#" style="text-decoration:none"><code id="nounder" style="display:inline-block">TopNav</code></a></p>
  </body></html>`);
  assert(has(links, '링크 밑줄 빠짐', 'rawlink'), JSON.stringify(links.warnings));
  assert(!has(links, '링크 밑줄 빠짐', 'uilink'), 'cherrie-link 안 cherrie-code 는 밑줄을 받는다: ' + JSON.stringify(links.warnings));
  assert(!has(links, '링크 밑줄 빠짐', 'proselink'), '글(cherrie-prose) 링크 안 code 는 밑줄을 받는다');
  assert(!has(links, '링크 밑줄 빠짐', 'nounder'), '밑줄 없는 링크는 보지 않는다');
  console.log(`PASS: 낱말 안 줄바꿈(붙임표·숫자 묶음·인라인 code·글 문단 안 날짜·inert 안·칩 뒤 쉼표, 공백·글 「/」·가운뎃점·pre·줄보다 긴 코드·건너뛰기 제외) · 감긴 마지막 줄(글 문단, pretty·블록·nowrap·한 어절씩 감긴 칸 제외) · Armatura 표·글 code·메타 줄 통과 · 줄 끝 가운뎃점(메타 줄, 문장·빈칸 없는 점·건너뛰기 제외) · 빈 들여쓰기 줄(태그 묶음 덩어리, 긴 주소 제외) · 링크 밑줄 빠짐(cherrie-link·cherrie-prose 통과)`);
} finally { await browser.close(); }
